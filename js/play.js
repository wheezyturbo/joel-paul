// Everything you can poke. The page reads fine without it.
(() => {
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id) => document.getElementById(id), all = (s, e = document) => [...e.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };

/* Eyes follow the pointer, or whichever letter is in trouble. */
const pupils = all('.pupil'), target = { x: innerWidth / 2, y: innerHeight / 2 };
let look = 0;
function watch() {
  look ||= requestAnimationFrame(() => {
    look = 0; const boxes = pupils.map((p) => p.parentNode.getBoundingClientRect());
    pupils.forEach((pupil, i) => {
      const b = boxes[i]; if (!b.width || b.bottom < -50 || b.top > innerHeight + 50) return;
      const x = target.x - b.x - b.width / 2, y = target.y - b.y - b.height / 2, far = Math.hypot(x, y) || 1, reach = Math.min(1, far / 60) * (pupil.classList.contains('big') ? 13 : 5.2);
      pupil.style.transform = `translate(${((x / far) * reach).toFixed(1)}px, ${((y / far) * reach).toFixed(1)}px)`;
    });
  });
}
addEventListener('pointermove', (e) => { target.x = e.clientX; target.y = e.clientY; watch(); }, { passive: true });

/* Toys play once when they come into view, and again whenever they are poked. */
function play(toy) {
  toy.classList.remove('go'); void toy.getBoundingClientRect(); toy.classList.add('go');
  clearTimeout(toy.rest); toy.rest = setTimeout(() => toy.classList.remove('go'), 3000);
}
const seen = new IntersectionObserver((es) => es.forEach(({ isIntersecting, target: t }) => { if (isIntersecting) { seen.unobserve(t); if (!calm) setTimeout(play, 350, t); } }), { threshold: 0.75 });
all('.toy').forEach((t) => { t.addEventListener('click', () => play(t)); seen.observe(t); });

/* The crowd at the bottom jumps, all together when you arrive and one by one when poked. */
const crowd = $('crowd');
if (crowd) {
  all('.hopper').forEach((h) => { h.addEventListener('click', () => { h.classList.remove('jump'); void h.offsetWidth; h.classList.add('jump'); }); h.addEventListener('animationend', (e) => { if (e.animationName === 'hop') h.classList.remove('jump'); }); });
  if (!calm) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); crowd.classList.add('party'); setTimeout(() => crowd.classList.remove('party'), 3000); } }, { threshold: 0.6 }).observe(crowd);
}

/* The letter you can post: it folds itself up, grows legs and jumps down the hole. Netlify can take the letter in; anywhere else it opens in the visitor's own email app, and the page says so. */
const mailer = $('mailer');
if (mailer) {
  const sheet = $('sheet'), told = $('told'), drop = $('drop'), flyer = $('flyer'), keeper = $('keeper'), button = mailer.querySelector('.stamp');
  const run = (el, frames, duration, easing = 'ease-in-out') => el.animate(frames, { duration, easing, fill: 'forwards' }).finished;
  let busy = false;

  // Three strips of the same page, so the words are still on it while it folds.
  function strips() {
    const height = sheet.offsetHeight / 3;
    return [0, 1, 2].map((i) => {
      const strip = document.createElement('div'), front = document.createElement('div'), back = document.createElement('div'), copy = sheet.cloneNode(true);
      strip.className = 'fold'; back.className = 'back';
      strip.style.cssText = `top:${i * height}px;height:${height + 0.5}px;transform-origin:50% ${i ? 0 : 100}%;z-index:${[6, 4, 5][i]}`;
      copy.removeAttribute('id'); copy.inert = true; copy.style.top = `${-i * height}px`;
      const typed = sheet.querySelectorAll('input, textarea');
      copy.querySelectorAll('input, textarea').forEach((field, n) => { field.value = typed[n].value; field.removeAttribute('name'); field.removeAttribute('id'); });
      copy.querySelector('textarea').style.height = `${sheet.querySelector('textarea').offsetHeight}px`;
      front.append(copy); strip.append(front, back); mailer.append(strip);
      return strip;
    });
  }
  async function away() {
    const [top, middle, bottom] = strips();
    mailer.classList.add('gone');
    await run(bottom, [{ transform: 'rotateX(0)' }, { transform: 'rotateX(179deg)' }], 420);
    await run(top, [{ transform: 'rotateX(0)' }, { transform: 'rotateX(-179deg) translateZ(-1px)' }], 420);
    // Swap the folded page for the envelope, in the same place.
    const start = -(mailer.offsetHeight - middle.offsetTop - middle.offsetHeight / 2) + 110;
    middle.remove();
    // Fading flattens the strips, so only their blank backs may be left by now.
    for (const strip of [top, bottom]) { strip.firstChild.remove(); strip.firstChild.style.cssText = 'transform:none;backface-visibility:visible'; }
    for (const strip of [top, bottom]) run(strip, [{ opacity: 1, scale: '1' }, { opacity: 0, scale: '.45' }], 170).then(() => strip.remove());
    flyer.style.visibility = 'visible'; flyer.classList.add('up');
    await run(flyer, [{ transform: `translateY(${start}px) scale(2, .4)` }, { transform: `translateY(${start}px) scale(.85, 1.2)`, offset: 0.4 }, { transform: `translateY(${start}px) scale(1.06, .95)`, offset: 0.7 }, { transform: `translateY(${start}px)` }], 460, 'ease-out');
    await run(flyer, [
      { transform: `translateY(${start}px)`, easing: 'ease-out' },
      { transform: `translateY(${start - 60}px) rotate(-10deg)`, offset: 0.35, easing: 'ease-in' },
      { transform: 'translateY(150%) rotate(8deg)' },
    ], 760);
    flyer.style.visibility = 'hidden'; flyer.classList.remove('up');
  }
  async function back() {
    if (calm) return;
    flyer.style.visibility = 'visible';
    await run(flyer, [{ transform: 'translateY(150%)' }, { transform: 'translateY(-140%) rotate(-14deg)', offset: 0.6 }, { transform: 'translateY(-110%) scale(1.3)', opacity: 0 }], 620, 'ease-out');
    flyer.style.visibility = 'hidden'; flyer.getAnimations().forEach((a) => a.cancel());
  }
  async function pop() {
    keeper.style.visibility = 'visible';
    if (!calm) await run(keeper, [{ transform: 'translateY(105%)' }, { transform: 'translateY(-14%) scaleY(1.08)', offset: 0.6 }, { transform: 'translateY(20%)' }], 640, 'ease-out');
  }
  function tell(bad, title, text, action) {
    told.replaceChildren(); told.classList.toggle('bad', bad);
    if (title) { const h = document.createElement('h3'); h.textContent = title; told.append(h); }
    const p = document.createElement('p'); p.textContent = text; told.append(p);
    if (action) told.append(action);
    told.focus({ preventScroll: true });
    told.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  }

  function asMail() {
    const { message, name, email } = mailer.elements;
    const body = `${message.value}\n\n${name.value}\n${email.value}`;
    return `${document.querySelector('.core a[href^="mailto:"]').href}?subject=${encodeURIComponent('A letter from your portfolio')}&body=${encodeURIComponent(body)}`;
  }

  async function post() {
    const data = new FormData(mailer);
    if ('preview' in mailer.dataset) return 'preview';
    if (!location.hostname.endsWith('.netlify.app')) { location.href = asMail(); return 'email'; }
    const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString(), signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw new Error(response.status);
    return 'sent';
  }
  mailer.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    busy = true; button.disabled = true;
    told.replaceChildren(); told.classList.remove('bad');
    const email = mailer.elements.email.value;
    const sending = post().catch(() => 'failed');
    if (!calm) await away().catch(() => {});
    const result = await sending;
    mailer.querySelectorAll('.fold').forEach((strip) => strip.remove());
    if (result === 'failed') {
      await back();
      mailer.classList.remove('gone');
      const link = document.createElement('a');
      link.href = asMail(); link.textContent = 'Send it as an email instead';
      tell(true, '', 'The tunnel is blocked and your letter came back. Nothing was lost, so you can try again. ', link);
    } else {
      mailer.classList.add('done');
      const again = document.createElement('button');
      again.type = 'button'; again.className = 'stamp'; again.textContent = 'Write another';
      again.addEventListener('click', () => { mailer.classList.remove('done', 'gone'); keeper.style.visibility = 'hidden'; told.replaceChildren(); mailer.elements.message.value = ''; mailer.elements.message.focus(); });
      if (result === 'email') {
        const open = document.createElement('a'); open.href = asMail(); open.textContent = 'Open it again';
        const both = document.createElement('div'); both.append(open, again);
        tell(false, 'Nearly there!', 'Your letter should be waiting in your email app. Press send there and it’s on its way to Joel.', both);
      } else if (result === 'preview') tell(false, 'Got it!', 'This is only a preview, so the letter went nowhere. On the real site it lands in Joel’s post.', again);
      else tell(false, 'Got it!', `Your letter reached the bottom. The reply will come to ${email}.`, again);
      await pop();
    }
    busy = false; button.disabled = false;
  });
}

/* The name. Letters are solid: they can be thrown, they knock each other over, roll down the hill and pile up.
   Whatever happens, a little crane brings each one back, or fetches a new one. */
const scene = $('scene');
const start = () => {
  const M = window.Matter; if (!M) return;
  const { Engine, Bodies, Body, Composite, Constraint, Events } = M;
  const engine = Engine.create({ enableSleeping: false, positionIterations: 8, velocityIterations: 6 }), world = engine.world;
  const L = all('.letter', scene).map((el, i) => ({ el, i, art: el.firstElementChild, row: i < 4 ? 0 : 1, mode: 'home', at: 0, x: 0, y: 0, r: 0, sq: 0 }));
  const scraps = [], cranes = L.map(() => { const c = document.createElement('div'); c.className = 'crane'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<svg viewBox="0 0 40 52"><path d="M20 0 V16" stroke="#1d1220" stroke-width="3"/><path d="M12 10 h16 v12 h-16Z" fill="#ffb21a" stroke="#1d1220" stroke-width="3" stroke-linejoin="round"/><path d="M20 22 V32 Q34 33 32 42 Q28 52 16 47" fill="none" stroke="#1d1220" stroke-width="5" stroke-linecap="round"/></svg>'; scene.append(c); return c; });
  let size = { w: 0, h: 0 }, wide = true, floor = [0, 0], w = 0, h = 0, k = 1, ground = [], knocked = 0, down = 0, held = null, raf = 0, last = 0, debt = 0;

  // ---- where things are
  function measure() {
    size = { w: scene.clientWidth, h: scene.clientHeight }; wide = innerWidth > 832; const a = L[0].el; w = a.offsetWidth; h = a.offsetHeight; k = h / 224;
    L.forEach((l) => { const p = l.el.offsetParent; l.left = p.offsetLeft + l.el.offsetLeft; l.top = p.offsetTop + l.el.offsetTop; l.hx = l.left + w * 0.493; l.hy = l.top + h * 0.571; });
    const foot = (182 - 92) * k; floor = [L[0].hy + foot, L[4].hy + foot];
    Composite.remove(world, ground); ground = [];
    const slab = (x0, y0, x1, y1, row) => { const len = Math.hypot(x1 - x0, y1 - y0), a2 = Math.atan2(y1 - y0, x1 - x0), t = 240; return Bodies.rectangle((x0 + x1) / 2 - Math.sin(a2) * t / 2, (y0 + y1) / 2 + Math.cos(a2) * t / 2, len + 6, t, { isStatic: true, angle: a2, friction: 0.7, restitution: 0.25, collisionFilter: { category: wide ? 1 : row ? 4 : 2, mask: 0xffff } }); };
    const W = size.w, [f, g] = floor, far = W * 0.9;
    ground = wide ? [slab(-far, f, W * 0.535, f), slab(W * 0.535, f, W * 0.6, f + (g - f) * 0.24), slab(W * 0.6, f + (g - f) * 0.24, W * 0.69, g), slab(W * 0.69, g, W + far, g)] : [slab(-far, f, W + far, f, 0), slab(-far, g, W + far, g, 1)];
    for (const x of [-120 - w * 0.12, W + 120 + w * 0.12]) ground.push(Bodies.rectangle(x, 0, 240, 6000, { isStatic: true, friction: 0.1, restitution: 0.5, collisionFilter: { category: 7, mask: 0xffff } })); // the sides of the page
    Composite.add(world, ground); engine.gravity.scale = 0.001 * clamp(h / 170, 0.55, 1.15);
    L.forEach((l) => { if (l.body) Composite.remove(world, l.body); l.body = Bodies.rectangle(l.hx, l.hy, 104 * k, 180 * k, { chamfer: { radius: 14 * k }, friction: 0.6, frictionAir: 0.006, restitution: 0.38, density: 0.001, collisionFilter: { category: wide ? 1 : l.row ? 4 : 2, mask: wide ? 1 : l.row ? 4 : 2 } }); l.body.letter = l; Body.setStatic(l.body, true); Composite.add(world, l.body); if (l.mode !== 'home') { l.mode = 'home'; } show(l); });
  }
  function show(l) {
    const b = l.body, home = l.mode === 'home'; l.el.style.translate = home ? '' : `${(l.x - l.hx).toFixed(1)}px ${(l.y - l.hy).toFixed(1)}px`; l.el.style.rotate = home ? '' : `${l.r.toFixed(3)}rad`;
    l.art.style.scale = l.sq ? `${1 + l.sq * 0.5} ${1 - l.sq}` : '';
  }
  const place = (l) => { Body.setPosition(l.body, { x: l.x, y: l.y }); Body.setAngle(l.body, l.r); };
  function set(l, mode) {
    l.mode = mode; l.at = clock; const c = l.el.classList;
    c.toggle('gone', mode === 'gone'); c.toggle('up', mode === 'held'); c.toggle('loose', mode === 'free'); c.toggle('hung', mode === 'crane'); c.remove('rest'); if (mode !== 'home') c.remove('scared');
    l.body.isSensor = mode === 'crane' || mode === 'gone'; tell(); wake();
  }
  let clock = 0;
  function loosen(l, vx, vy, spin) {
    if (l.mode === 'gone') return; if (l.mode === 'home') { l.x = l.hx; l.y = l.hy - 2; l.r = 0; knocked++; } if (l.mode === 'crane') cranes[l.i].style.visibility = 'hidden';
    place(l); if (l.body.isStatic) Body.setStatic(l.body, false); Body.setVelocity(l.body, { x: vx, y: vy }); Body.setAngularVelocity(l.body, spin); l.still = 0; set(l, 'free');
  }
  function tell() {
    const n = L.filter((l) => l.mode === 'home').length; $('up').textContent = `${n} of 8`; const s = $('downtime');
    if (!n && !down) down = performance.now();
    if (n && down) { s.textContent = `Down for ${((performance.now() - down) / 1000).toFixed(1)}s. My fault.`; down = 0; } else if (!n) s.textContent = 'Give me a second'; else if (knocked && !s.textContent.startsWith('Down for')) s.textContent = `Knocked over: ${knocked}. Outages: 0`;
    if (knocked) { const t = $('tally'); t.hidden = false; t.textContent = `You knocked over ${knocked} ${knocked === 1 ? 'letter' : 'letters'} on the way down. All 8 are fine.`; }
  }

  // ---- ripping one up
  function rip(l) {
    if (l.mode === 'gone') return; const x = l.mode === 'home' ? l.hx : l.x, y = l.mode === 'home' ? l.hy : l.y, v = l.mode === 'free' ? l.body.velocity : { x: 0, y: 0 }; if (l.mode === 'home') knocked++;
    cranes[l.i].style.visibility = 'hidden'; if (!l.body.isStatic) Body.setStatic(l.body, true); l.x = x; l.y = y; set(l, 'gone');
    if (calm) { setTimeout(() => set(l, 'home'), 900); return; }
    for (let i = 0; i < 15; i++) {
      const el = document.createElement('div'), ball = i < 2, s = ball ? 25 * k : 108 * k * (0.15 + Math.random() * 0.22), jag = () => (Math.random() * 30) | 0, a = Math.random() * 6.28; el.className = ball ? 'scrap ball' : 'scrap';
      el.style.cssText = `width:${s}px;height:${s}px;background:${i % 3 ? l.el.dataset.color : l.el.dataset.dark};clip-path:polygon(${jag()}% ${jag()}%, ${100 - jag()}% ${jag()}%, ${100 - jag()}% ${100 - jag()}%, ${jag()}% ${100 - jag()}%)`;
      scene.append(el); scraps.push({ el, ball, s, x: x + Math.cos(a) * 30 * k, y: y + Math.sin(a) * 50 * k, r: 0, vx: Math.cos(a) * 7 + v.x * 0.4, vy: -4 - Math.random() * 10 + v.y * 0.3, vr: Math.random() * 16 - 8, p: Math.random() * 6, base: level(x) - s * 0.4, age: 0 });
    }
  }
  const level = (x) => { if (!wide) return floor[held?.row ?? 1]; const t = clamp((x / size.w - 0.535) / 0.155); return floor[0] + (floor[1] - floor[0]) * t; };

  // ---- the crane
  function lift(l, dt) {
    const c = cranes[l.i], t = (clock - l.at) / 1000, up = 96 * k, top = l.hy - up; let s = l.s;
    if (!s) { const fresh = l.fresh; s = l.s = { fresh, x: fresh ? l.hx : l.x + Math.sin(l.r) * up, y: fresh ? -h : l.y - Math.cos(l.r) * up, a: fresh ? 0.12 : Math.atan2(Math.sin(l.r), Math.cos(l.r)), v: 0, hx: 0, hy: 0 }; s.hx = s.x; s.hy = s.fresh ? s.y : -40; s.sky = Math.min(s.y, top) - h * 0.42; s.go = 0.3 + Math.abs(s.x - l.hx) / 1100; c.style.visibility = 'visible'; }
    const px = s.hx; let grab = true, end = 0;
    if (s.fresh) { s.hy = -h + (top + h) * ease(t / 0.85); end = 0.85; }
    else if (t < 0.45) { s.hy = -40 + (s.y + 40) * ease(t / 0.45); grab = false; }
    else if (t < 0.85) s.hy = s.y + (s.sky - s.y) * ease((t - 0.45) / 0.4);
    else if (t < 0.85 + s.go) { s.hx = s.x + (l.hx - s.x) * ease((t - 0.85) / s.go); s.hy = s.sky; }
    else { s.hx = l.hx; s.hy = s.sky + (top - s.sky) * ease((t - 0.85 - s.go) / 0.34); }
    end ||= 1.19 + s.go;
    if (grab) { const pull = clamp((s.hx - px) / Math.max(dt, 0.001) / 2600, -0.5, 0.5); s.v += (-(s.a - pull) * 70 - s.v * 6) * dt; s.a += s.v * dt; if (t > end - 0.16) s.a *= 0.8; l.r = s.a; l.x = s.hx - Math.sin(s.a) * up; l.y = s.hy + Math.cos(s.a) * up; place(l); }
    c.style.translate = `${s.hx.toFixed(1)}px ${s.hy.toFixed(1)}px`;
    if (t >= end) { l.s = null; l.fresh = false; l.x = l.hx; l.y = l.hy; l.r = 0; place(l); if (!l.body.isStatic) Body.setStatic(l.body, true); l.bounce = clock; set(l, 'home'); c.away = { y: s.hy, at: clock }; if (l.said) { $('said').textContent = `The letter ${'JOELPAUL'[l.i]} is back.`; l.said = false; } }
  }

  // ---- hits: a moving letter takes standing ones with it
  Events.on(engine, 'collisionStart', ({ pairs }) => { for (const { bodyA: a, bodyB: b } of pairs) for (const [p, q] of [[a, b], [b, a]]) { const l = p.letter, o = q.letter; if (l && o && o.mode === 'home' && ['free', 'held'].includes(l.mode) && l.speed > 3.2 * (k / 0.75)) o.hit = { x: l.vx * 0.72, y: Math.min(-2, l.vy * 0.3 - 3), s: clamp(l.vx * 0.012, -0.25, 0.25) }; } });

  // ---- one frame
  function tick(now) {
    raf = 0; const dt = Math.min(0.034, (now - last) / 1000 || 0.016); last = now; clock += dt * 1000; debt = Math.min(debt + dt * 60, 3);
    while (debt >= 1) { debt--; L.forEach((l) => { l.vx = l.body.velocity.x; l.vy = l.body.velocity.y; l.speed = Math.hypot(l.vx, l.vy); if (l.speed > 46) Body.setVelocity(l.body, { x: l.vx * 46 / l.speed, y: l.vy * 46 / l.speed }); }); Engine.update(engine, 1000 / 60); }
    let busy = scraps.length > 0, eyes = null;
    for (const l of L) {
      if (l.hit) { const f = l.hit; l.hit = null; loosen(l, f.x, f.y, f.s); }
      if (l.mode === 'free' || l.mode === 'held') {
        l.x = l.body.position.x; l.y = l.body.position.y; l.r = l.body.angle; eyes = l;
        if (l.mode === 'free') {
          if (l.x < -w * 0.8 || l.x > size.w + w * 0.8 || l.y > size.h + h) { Body.setStatic(l.body, true); set(l, 'gone'); }
          else if (l.body.speed < 0.7 && Math.abs(l.body.angularVelocity) < 0.02) { l.still += dt; if (l.still > 0.25) l.el.classList.add('rest'); if (l.still > 0.7 + l.i * 0.09) { Body.setStatic(l.body, true); l.s = null; set(l, 'crane'); } } else l.still = Math.max(0, l.still - dt * 2);
          if (clock - l.at > 6500) { Body.setStatic(l.body, true); l.s = null; set(l, 'crane'); }
        }
      } else if (l.mode === 'gone' && !calm && clock - l.at > 650 + l.i * 40) { l.fresh = true; l.s = null; set(l, 'crane'); }
      if (l.mode === 'crane') { lift(l, dt); eyes ||= l; }
      if (l.bounce) { const t = (clock - l.bounce) / 1000; l.sq = t < 0.42 ? Math.exp(-t * 9) * Math.cos(t * 26) * 0.2 : 0; if (!l.sq) l.bounce = 0; else busy = true; }
      if (l.mode !== 'home') busy = true; if (l.mode !== 'gone') show(l);
    }
    cranes.forEach((c) => { if (c.away) { const t = (clock - c.away.at) / 450; c.style.translate = `${c.style.translate.split(' ')[0]} ${(c.away.y - ease(t) * (c.away.y + 80)).toFixed(1)}px`; if (t >= 1) { c.away = null; c.style.visibility = 'hidden'; } else busy = true; } });
    if (eyes) { const s = scene.getBoundingClientRect(); if (s.bottom > 0) { target.x = s.x + eyes.x; target.y = s.y + eyes.y; watch(); } L.forEach((o) => { if (o.mode === 'home') o.el.classList.toggle('scared', eyes.mode !== 'crane' && Math.hypot(eyes.x - o.hx, eyes.y - o.hy) < w * 1.5); }); } else if (!hovering) L.forEach((o) => o.el.classList.remove('scared'));
    for (let i = scraps.length; i--;) {
      const s = scraps[i], f = dt * 60; s.age += dt; s.vy += 0.55 * f; if (!s.ball) { s.vx *= 0.985; s.vy = Math.min(s.vy, 5.5); s.x += Math.sin(s.age * 9 + s.p) * 1.4 * f; } s.x += s.vx * f; s.y += s.vy * f; s.r += s.vr * f;
      if (s.y > s.base && s.vy > 0) { s.y = s.base; s.vy *= s.ball ? -0.6 : -0.15; s.vx *= s.ball ? 0.8 : 0.3; s.vr *= 0.4; }
      s.el.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%) rotate(${s.r}deg)`; s.el.style.opacity = Math.min(1, (2.6 - s.age) * 3); if (s.age > 2.6) { s.el.remove(); scraps.splice(i, 1); }
    }
    if (busy || held) wake();
  }
  function wake() { if (!raf) { if (performance.now() - last > 200) last = performance.now(); raf = requestAnimationFrame(tick); } }

  // ---- pick up, throw, or tap
  let hovering = false;
  for (const l of L) {
    const spot = (e) => { const s = scene.getBoundingClientRect(); return { x: e.clientX - s.x, y: e.clientY - s.y }; };
    l.el.addEventListener('pointerdown', (e) => { if (e.button || held || calm || l.mode === 'gone') return; l.el.setPointerCapture(e.pointerId); const p = spot(e); held = { l, row: l.row, id: e.pointerId, ox: p.x, oy: p.y, moved: false }; });
    l.el.addEventListener('pointermove', (e) => {
      if (held?.l !== l || held.id !== e.pointerId) return; const p = spot(e);
      if (!held.moved) {
        if (Math.hypot(p.x - held.ox, p.y - held.oy) < 7) return; held.moved = true; if (l.mode === 'home') { l.x = l.hx; l.y = l.hy; l.r = 0; knocked++; } cranes[l.i].style.visibility = 'hidden'; l.s = null; l.fresh = false;
        place(l); if (l.body.isStatic) Body.setStatic(l.body, false); set(l, 'held'); const c = Math.cos(-l.r), s = Math.sin(-l.r), dx = held.ox - l.x, dy = held.oy - l.y;
        held.rope = Constraint.create({ pointA: { x: p.x, y: p.y }, bodyB: l.body, pointB: { x: dx * c - dy * s, y: dx * s + dy * c }, length: 0, stiffness: 0.32, damping: 0.12 }); held.rope.angleB = l.r; Composite.add(world, held.rope);
      }
      held.rope.pointA.x = p.x; held.rope.pointA.y = p.y; wake();
    });
    const drop = (e) => { if (held?.l !== l || held.id !== e.pointerId) return; const { moved, rope } = held; held = null; if (!moved) return; l.swallow = performance.now(); Composite.remove(world, rope); l.still = 0; set(l, 'free'); };
    l.el.addEventListener('pointerup', drop); l.el.addEventListener('pointercancel', drop);
    l.el.addEventListener('click', (e) => { if (l.swallow && performance.now() - l.swallow < 90) return; l.said = e.detail === 0; if (l.said) $('said').textContent = `The letter ${'JOELPAUL'[l.i]} is ripped up. Another one is coming.`; rip(l); });
  }
  scene.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch' || held) return; hovering = true; const s = scene.getBoundingClientRect(); L.forEach((l) => { if (l.mode === 'home') l.el.classList.toggle('scared', Math.hypot(e.clientX - s.x - l.hx, e.clientY - s.y - l.hy) < w * 0.62); }); }, { passive: true });
  scene.addEventListener('pointerleave', () => { hovering = false; L.forEach((l) => l.el.classList.remove('scared')); });
  const btn = $('all'); btn.hidden = false;
  btn.addEventListener('click', () => L.forEach((l, i) => setTimeout(() => { if (l.mode !== 'home') return; if (calm) return rip(l); const u = Math.sqrt(k / 0.75); loosen(l, (i % 2 ? 1 : -1) * (2 + Math.random() * 7) * u, (-9 - Math.random() * 9) * u, (Math.random() - 0.5) * 0.4); }, i * 50)));
  let vw = innerWidth; addEventListener('resize', () => { if (innerWidth !== vw) { vw = innerWidth; measure(); } }); measure(); document.fonts?.ready.then(measure);
  scene.play = { L, tick, get size() { return size; } }; // handy when testing by hand in the console
};
if (scene) (window.Matter ? start() : addEventListener('load', start));
})();
