/* The name. Letters are solid: they can be thrown, they knock each other over, roll down the hill and pile up.
   Whatever happens, a little crane brings each one back, or fetches a new one. */

import type { Body as Solid, Constraint as Rope } from 'matter-js';
import { lookAt } from './eyes';
import { clamp, ease } from './motion';

type Mode = 'home' | 'held' | 'free' | 'crane' | 'gone';
type Lift = { fresh: boolean; x: number; y: number; a: number; v: number; hx: number; hy: number; sky: number; go: number };
type Letter = {
  el: HTMLElement;
  art: SVGElement;
  i: number;
  row: number;
  mode: Mode;
  body: Solid;
  x: number;
  y: number;
  r: number;
  hx: number;
  hy: number; // where it is now, and where it belongs
  vx: number;
  vy: number;
  speed: number;
  still: number;
  at: number;
  squash: number;
  bounce: number;
  swallow: number;
  fresh: boolean;
  said: boolean;
  lift: Lift | null;
  hit: { x: number; y: number; spin: number } | null;
};
type Crane = { el: HTMLElement; away: { y: number; at: number } | null };
type Scrap = { el: HTMLElement; ball: boolean; x: number; y: number; r: number; vx: number; vy: number; vr: number; phase: number; floor: number; age: number };
type Held = { l: Letter; row: number; id: number; ox: number; oy: number; moved: boolean; rope?: Rope };

const CRANE =
  '<svg viewBox="0 0 40 52"><path d="M20 0 V16" stroke="#1d1220" stroke-width="3"/><path d="M12 10 h16 v12 h-16Z" fill="#ffb21a" stroke="#1d1220" stroke-width="3" stroke-linejoin="round"/><path d="M20 22 V32 Q34 33 32 42 Q28 52 16 47" fill="none" stroke="#1d1220" stroke-width="5" stroke-linecap="round"/></svg>';

export type Report = { up: number; knocked: number; downFor: number | null; said?: string };

/** Brings the scene to life. `report` hears about every change; the returned function takes it all down again. */
export function startLetters(M: typeof import('matter-js'), scene: HTMLElement, calm: boolean, report: (news: Report) => void) {
  const { Engine, Bodies, Body, Composite, Constraint, Events } = M;
  const engine = Engine.create({ enableSleeping: false, positionIterations: 8, velocityIterations: 6 });
  const world = engine.world;
  const stop = new AbortController();
  const on = { signal: stop.signal };
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const later = (run: () => void, ms: number) => {
    const t = setTimeout(() => {
      timers.delete(t);
      run();
    }, ms);
    timers.add(t);
  };

  const letters = [...scene.querySelectorAll<HTMLElement>('.letter')].map(
    (el, i) =>
      ({
        el,
        i,
        art: el.firstElementChild,
        row: i < 4 ? 0 : 1,
        mode: 'home',
        at: 0,
        x: 0,
        y: 0,
        r: 0,
        squash: 0,
        bounce: 0,
        swallow: 0,
        still: 0,
        fresh: false,
        said: false,
        lift: null,
        hit: null,
      }) as unknown as Letter,
  );
  const cranes: Crane[] = letters.map(() => {
    const el = document.createElement('div');
    el.className = 'crane';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = CRANE;
    scene.append(el);
    return { el, away: null };
  });
  const scraps: Scrap[] = [];

  let size = { w: 0, h: 0 },
    wide = true,
    floor = [0, 0],
    w = 0,
    h = 0,
    k = 1,
    ground: Solid[] = [];
  let knocked = 0,
    downSince = 0,
    downFor: number | null = null,
    held: Held | null = null,
    hovering = false;
  let raf = 0,
    last = 0,
    debt = 0,
    clock = 0;

  // ---- where things are

  function measure() {
    size = { w: scene.clientWidth, h: scene.clientHeight };
    wide = innerWidth > 832;
    w = letters[0].el.offsetWidth;
    h = letters[0].el.offsetHeight;
    k = h / 224;
    for (const l of letters) {
      const word = l.el.offsetParent as HTMLElement;
      l.hx = word.offsetLeft + l.el.offsetLeft + w * 0.493;
      l.hy = word.offsetTop + l.el.offsetTop + h * 0.571;
    }
    const foot = (182 - 92) * k;
    floor = [letters[0].hy + foot, letters[4].hy + foot];

    Composite.remove(world, ground as never);
    const slab = (x0: number, y0: number, x1: number, y1: number, row = 0) => {
      const thick = 240,
        tilt = Math.atan2(y1 - y0, x1 - x0);
      return Bodies.rectangle((x0 + x1) / 2 - (Math.sin(tilt) * thick) / 2, (y0 + y1) / 2 + (Math.cos(tilt) * thick) / 2, Math.hypot(x1 - x0, y1 - y0) + 6, thick, {
        isStatic: true,
        angle: tilt,
        friction: 0.7,
        restitution: 0.25,
        collisionFilter: { category: wide ? 1 : row ? 4 : 2, mask: 0xffff },
      });
    };
    const W = size.w,
      [f, g] = floor,
      far = W * 0.9;
    // On a wide screen the top hill slopes down to the lower one. On a phone each row has its own ground.
    ground = wide
      ? [slab(-far, f, W * 0.535, f), slab(W * 0.535, f, W * 0.6, f + (g - f) * 0.24), slab(W * 0.6, f + (g - f) * 0.24, W * 0.69, g), slab(W * 0.69, g, W + far, g)]
      : [slab(-far, f, W + far, f, 0), slab(-far, g, W + far, g, 1)];
    for (const x of [-120 - w * 0.12, W + 120 + w * 0.12]) {
      // the sides of the page
      ground.push(Bodies.rectangle(x, 0, 240, 6000, { isStatic: true, friction: 0.1, restitution: 0.5, collisionFilter: { category: 7, mask: 0xffff } }));
    }
    Composite.add(world, ground);
    engine.gravity.scale = 0.001 * clamp(h / 170, 0.55, 1.15);

    for (const l of letters) {
      if (l.body) Composite.remove(world, l.body);
      const layer = wide ? 1 : l.row ? 4 : 2;
      l.body = Bodies.rectangle(l.hx, l.hy, 104 * k, 180 * k, {
        chamfer: { radius: 14 * k },
        friction: 0.6,
        frictionAir: 0.006,
        restitution: 0.38,
        density: 0.001,
        collisionFilter: { category: layer, mask: layer },
      });
      l.body.plugin.letter = l;
      Body.setStatic(l.body, true);
      Composite.add(world, l.body);
      l.mode = 'home';
      show(l);
    }
  }

  function show(l: Letter) {
    const home = l.mode === 'home';
    l.el.style.translate = home ? '' : `${(l.x - l.hx).toFixed(1)}px ${(l.y - l.hy).toFixed(1)}px`;
    l.el.style.rotate = home ? '' : `${l.r.toFixed(3)}rad`;
    l.art.style.scale = l.squash ? `${1 + l.squash * 0.5} ${1 - l.squash}` : '';
  }
  const place = (l: Letter) => {
    Body.setPosition(l.body, { x: l.x, y: l.y });
    Body.setAngle(l.body, l.r);
  };
  const freeze = (l: Letter) => {
    if (!l.body.isStatic) Body.setStatic(l.body, true);
  };
  const hide = (l: Letter) => {
    cranes[l.i].el.style.visibility = 'hidden';
  };

  function set(l: Letter, mode: Mode) {
    l.mode = mode;
    l.at = clock;
    const c = l.el.classList;
    c.toggle('gone', mode === 'gone');
    c.toggle('up', mode === 'held');
    c.toggle('loose', mode === 'free');
    c.toggle('hung', mode === 'crane');
    c.remove('rest');
    if (mode !== 'home') c.remove('scared');
    l.body.isSensor = mode === 'crane' || mode === 'gone';
    tell();
    wake();
  }

  function tell(said?: string) {
    const up = letters.filter((l) => l.mode === 'home').length;
    if (!up && !downSince) downSince = performance.now();
    if (up && downSince) {
      downFor = (performance.now() - downSince) / 1000;
      downSince = 0;
    }
    report({ up, knocked, downFor, said });
  }

  function loosen(l: Letter, vx: number, vy: number, spin: number) {
    if (l.mode === 'gone') return;
    if (l.mode === 'home') {
      l.x = l.hx;
      l.y = l.hy - 2;
      l.r = 0;
      knocked++;
    }
    if (l.mode === 'crane') hide(l);
    place(l);
    if (l.body.isStatic) Body.setStatic(l.body, false);
    Body.setVelocity(l.body, { x: vx, y: vy });
    Body.setAngularVelocity(l.body, spin);
    l.still = 0;
    set(l, 'free');
  }

  // ---- ripping one up

  function rip(l: Letter) {
    if (l.mode === 'gone') return;
    const home = l.mode === 'home',
      x = home ? l.hx : l.x,
      y = home ? l.hy : l.y;
    const v = l.mode === 'free' ? l.body.velocity : { x: 0, y: 0 };
    if (home) knocked++;
    hide(l);
    freeze(l);
    l.x = x;
    l.y = y;
    set(l, 'gone');
    if (calm) return later(() => set(l, 'home'), 900);
    for (let i = 0; i < 15; i++) {
      const el = document.createElement('div'),
        ball = i < 2; // the first two are its eyes
      const s = ball ? 25 * k : 108 * k * (0.15 + Math.random() * 0.22),
        a = Math.random() * 6.28,
        jag = () => (Math.random() * 30) | 0;
      el.className = ball ? 'scrap ball' : 'scrap';
      el.style.cssText = `width:${s}px;height:${s}px;background:${i % 3 ? l.el.dataset.color : l.el.dataset.dark};clip-path:polygon(${jag()}% ${jag()}%, ${100 - jag()}% ${jag()}%, ${100 - jag()}% ${100 - jag()}%, ${jag()}% ${100 - jag()}%)`;
      scene.append(el);
      scraps.push({
        el,
        ball,
        x: x + Math.cos(a) * 30 * k,
        y: y + Math.sin(a) * 50 * k,
        r: 0,
        vx: Math.cos(a) * 7 + v.x * 0.4,
        vy: -4 - Math.random() * 10 + v.y * 0.3,
        vr: Math.random() * 16 - 8,
        phase: Math.random() * 6,
        floor: level(x) - s * 0.4,
        age: 0,
      });
    }
  }
  function level(x: number) {
    if (!wide) return floor[held?.row ?? 1];
    return floor[0] + (floor[1] - floor[0]) * clamp((x / size.w - 0.535) / 0.155);
  }

  function drift(s: Scrap, dt: number) {
    const f = dt * 60;
    s.age += dt;
    s.vy += 0.55 * f;
    if (!s.ball) {
      s.vx *= 0.985;
      s.vy = Math.min(s.vy, 5.5);
      s.x += Math.sin(s.age * 9 + s.phase) * 1.4 * f;
    }
    s.x += s.vx * f;
    s.y += s.vy * f;
    s.r += s.vr * f;
    if (s.y > s.floor && s.vy > 0) {
      s.y = s.floor;
      s.vy *= s.ball ? -0.6 : -0.15;
      s.vx *= s.ball ? 0.8 : 0.3;
      s.vr *= 0.4;
    }
    s.el.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%) rotate(${s.r}deg)`;
    s.el.style.opacity = `${Math.min(1, (2.6 - s.age) * 3)}`;
  }

  // ---- the crane

  function hoist(l: Letter, dt: number) {
    const crane = cranes[l.i],
      t = (clock - l.at) / 1000,
      up = 96 * k,
      top = l.hy - up;
    if (!l.lift) {
      const fresh = l.fresh,
        x = fresh ? l.hx : l.x + Math.sin(l.r) * up,
        y = fresh ? -h : l.y - Math.cos(l.r) * up;
      l.lift = {
        fresh,
        x,
        y,
        a: fresh ? 0.12 : Math.atan2(Math.sin(l.r), Math.cos(l.r)),
        v: 0,
        hx: x,
        hy: fresh ? y : -40,
        sky: Math.min(y, top) - h * 0.42,
        go: 0.3 + Math.abs(x - l.hx) / 1100,
      };
      crane.el.style.visibility = 'visible';
    }
    const s = l.lift,
      before = s.hx;
    let grab = true;
    if (s.fresh) s.hy = -h + (top + h) * ease(t / 0.85);
    else if (t < 0.45) {
      s.hy = -40 + (s.y + 40) * ease(t / 0.45);
      grab = false;
    } else if (t < 0.85) s.hy = s.y + (s.sky - s.y) * ease((t - 0.45) / 0.4);
    else if (t < 0.85 + s.go) {
      s.hx = s.x + (l.hx - s.x) * ease((t - 0.85) / s.go);
      s.hy = s.sky;
    } else {
      s.hx = l.hx;
      s.hy = s.sky + (top - s.sky) * ease((t - 0.85 - s.go) / 0.34);
    }
    const end = s.fresh ? 0.85 : 1.19 + s.go;

    if (grab) {
      // it swings from the hook, and lags behind when the crane moves
      const pull = clamp((s.hx - before) / Math.max(dt, 0.001) / 2600, -0.5, 0.5);
      s.v += (-(s.a - pull) * 70 - s.v * 6) * dt;
      s.a += s.v * dt;
      if (t > end - 0.16) s.a *= 0.8;
      l.r = s.a;
      l.x = s.hx - Math.sin(s.a) * up;
      l.y = s.hy + Math.cos(s.a) * up;
      place(l);
    }
    crane.el.style.translate = `${s.hx.toFixed(1)}px ${s.hy.toFixed(1)}px`;
    if (t < end) return;

    l.lift = null;
    l.fresh = false;
    l.x = l.hx;
    l.y = l.hy;
    l.r = 0;
    place(l);
    freeze(l);
    l.bounce = clock;
    set(l, 'home');
    crane.away = { y: s.hy, at: clock };
    if (l.said) {
      tell(`The letter ${'JOELPAUL'[l.i]} is back.`);
      l.said = false;
    }
  }

  // ---- hits: a moving letter takes standing ones with it

  Events.on(engine, 'collisionStart', ({ pairs }) => {
    for (const { bodyA: a, bodyB: b } of pairs)
      for (const [p, q] of [
        [a, b],
        [b, a],
      ]) {
        const l: Letter | undefined = p.plugin.letter,
          other: Letter | undefined = q.plugin.letter;
        if (!l || !other || other.mode !== 'home' || (l.mode !== 'free' && l.mode !== 'held') || l.speed <= 3.2 * (k / 0.75)) continue;
        other.hit = { x: l.vx * 0.72, y: Math.min(-2, l.vy * 0.3 - 3), spin: clamp(l.vx * 0.012, -0.25, 0.25) };
      }
  });

  // ---- one frame

  function physics() {
    for (const l of letters) {
      l.vx = l.body.velocity.x;
      l.vy = l.body.velocity.y;
      l.speed = Math.hypot(l.vx, l.vy);
      if (l.speed > 46) Body.setVelocity(l.body, { x: (l.vx * 46) / l.speed, y: (l.vy * 46) / l.speed });
    }
    Engine.update(engine, 1000 / 60);
  }

  function fall(l: Letter, dt: number) {
    const call = () => {
      Body.setStatic(l.body, true);
      l.lift = null;
      set(l, 'crane');
    };
    if (l.x < -w * 0.8 || l.x > size.w + w * 0.8 || l.y > size.h + h) {
      Body.setStatic(l.body, true);
      set(l, 'gone');
    } else if (l.body.speed < 0.7 && Math.abs(l.body.angularVelocity) < 0.02) {
      l.still += dt;
      if (l.still > 0.25) l.el.classList.add('rest');
      if (l.still > 0.7 + l.i * 0.09) call();
    } else l.still = Math.max(0, l.still - dt * 2);
    if (clock - l.at > 6500) call();
  }

  function tick(now: number) {
    raf = 0;
    const dt = Math.min(0.034, (now - last) / 1000 || 0.016);
    last = now;
    clock += dt * 1000;
    debt = Math.min(debt + dt * 60, 3);
    while (debt >= 1) {
      debt--;
      physics();
    }

    let busy = scraps.length > 0,
      watched: Letter | null = null;
    for (const l of letters) {
      if (l.hit) {
        const { x, y, spin } = l.hit;
        l.hit = null;
        loosen(l, x, y, spin);
      }
      if (l.mode === 'free' || l.mode === 'held') {
        l.x = l.body.position.x;
        l.y = l.body.position.y;
        l.r = l.body.angle;
        watched = l;
        if (l.mode === 'free') fall(l, dt);
      } else if (l.mode === 'gone' && !calm && clock - l.at > 650 + l.i * 40) {
        l.fresh = true;
        l.lift = null;
        set(l, 'crane');
      }
      if (l.mode === 'crane') {
        hoist(l, dt);
        watched ||= l;
      }
      if (l.bounce) {
        const t = (clock - l.bounce) / 1000;
        l.squash = t < 0.42 ? Math.exp(-t * 9) * Math.cos(t * 26) * 0.2 : 0;
        if (l.squash) busy = true;
        else l.bounce = 0;
      }
      if (l.mode !== 'home') busy = true;
      if (l.mode !== 'gone') show(l);
    }
    for (const { el, away } of cranes)
      if (away) {
        const t = (clock - away.at) / 450;
        el.style.translate = `${el.style.translate.split(' ')[0]} ${(away.y - ease(t) * (away.y + 80)).toFixed(1)}px`;
        busy = true;
      }
    for (const crane of cranes)
      if (crane.away && clock - crane.away.at >= 450) {
        crane.away = null;
        crane.el.style.visibility = 'hidden';
      }

    if (watched) {
      const { x, y, mode } = watched,
        s = scene.getBoundingClientRect();
      if (s.bottom > 0) lookAt(s.x + x, s.y + y);
      for (const l of letters) if (l.mode === 'home') l.el.classList.toggle('scared', mode !== 'crane' && Math.hypot(x - l.hx, y - l.hy) < w * 1.5);
    } else if (!hovering) letters.forEach((l) => l.el.classList.remove('scared'));

    for (let i = scraps.length; i--;) {
      drift(scraps[i], dt);
      if (scraps[i].age > 2.6) scraps.splice(i, 1)[0].el.remove();
    }
    if (busy || held) wake();
  }
  function wake() {
    if (raf || stop.signal.aborted) return;
    if (performance.now() - last > 200) last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  // ---- pick up, throw, or tap

  const spot = (e: MouseEvent) => {
    const s = scene.getBoundingClientRect();
    return { x: e.clientX - s.x, y: e.clientY - s.y };
  };

  for (const l of letters) {
    l.el.addEventListener(
      'pointerdown',
      (e) => {
        if (e.button || held || calm || l.mode === 'gone') return;
        l.el.setPointerCapture(e.pointerId);
        const p = spot(e);
        held = { l, row: l.row, id: e.pointerId, ox: p.x, oy: p.y, moved: false };
      },
      on,
    );

    l.el.addEventListener(
      'pointermove',
      (e) => {
        if (held?.l !== l || held.id !== e.pointerId) return;
        const p = spot(e);
        if (!held.moved) {
          if (Math.hypot(p.x - held.ox, p.y - held.oy) < 7) return;
          held.moved = true;
          if (l.mode === 'home') {
            l.x = l.hx;
            l.y = l.hy;
            l.r = 0;
            knocked++;
          }
          hide(l);
          l.lift = null;
          l.fresh = false;
          place(l);
          if (l.body.isStatic) Body.setStatic(l.body, false);
          set(l, 'held');
          // Tie it to the finger at the spot where it was grabbed.
          const c = Math.cos(-l.r),
            s = Math.sin(-l.r),
            dx = held.ox - l.x,
            dy = held.oy - l.y;
          held.rope = Constraint.create({
            pointA: { x: p.x, y: p.y },
            bodyB: l.body,
            pointB: { x: dx * c - dy * s, y: dx * s + dy * c },
            length: 0,
            stiffness: 0.32,
            damping: 0.12,
          });
          (held.rope as Rope & { angleB: number }).angleB = l.r;
          Composite.add(world, held.rope);
        }
        held.rope!.pointA.x = p.x;
        held.rope!.pointA.y = p.y;
        wake();
      },
      on,
    );

    const drop = (e: PointerEvent) => {
      if (held?.l !== l || held.id !== e.pointerId) return;
      const { moved, rope } = held;
      held = null;
      if (!moved) return;
      l.swallow = performance.now(); // the click that follows a throw isn't a tap
      Composite.remove(world, rope!);
      l.still = 0;
      set(l, 'free');
    };
    l.el.addEventListener('pointerup', drop, on);
    l.el.addEventListener('pointercancel', drop, on);

    l.el.addEventListener(
      'click',
      (e) => {
        if (l.swallow && performance.now() - l.swallow < 90) return;
        l.said = e.detail === 0; // from the keyboard, so say it out loud
        rip(l);
        if (l.said) tell(`The letter ${'JOELPAUL'[l.i]} is ripped up. Another one is coming.`);
      },
      on,
    );
  }

  scene.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || held) return;
      hovering = true;
      const p = spot(e);
      for (const l of letters) if (l.mode === 'home') l.el.classList.toggle('scared', Math.hypot(p.x - l.hx, p.y - l.hy) < w * 0.62);
    },
    { passive: true, ...on },
  );
  scene.addEventListener(
    'pointerleave',
    () => {
      hovering = false;
      letters.forEach((l) => l.el.classList.remove('scared'));
    },
    on,
  );

  let width = innerWidth;
  addEventListener(
    'resize',
    () => {
      if (innerWidth !== width) {
        width = innerWidth;
        measure();
      }
    },
    on,
  );
  measure();
  document.fonts?.ready.then(() => {
    if (!stop.signal.aborted) measure();
  });

  return {
    knockAll() {
      letters.forEach((l, i) =>
        later(() => {
          if (l.mode !== 'home') return;
          if (calm) return rip(l);
          const u = Math.sqrt(k / 0.75);
          loosen(l, (i % 2 ? 1 : -1) * (2 + Math.random() * 7) * u, (-9 - Math.random() * 9) * u, (Math.random() - 0.5) * 0.4);
        }, i * 50),
      );
    },
    stop() {
      stop.abort();
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      Events.off(engine, 'collisionStart', undefined as never);
      Composite.clear(world, false);
      Engine.clear(engine);
      cranes.forEach(({ el }) => el.remove());
      scraps.forEach(({ el }) => el.remove());
    },
    /** For tests. */
    letters,
  };
}
