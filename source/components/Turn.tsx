'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect } from 'react';
import { BASE } from '@/content/me';
import { draw, LENGTH, pose, print, sheet, type Rgb, type Sheet } from '@/lib/crumple';
import { calm } from '@/lib/motion';

/* Going to another page crumples this one up and drops it. Going back picks it up and flattens it out.
   The browser takes the picture of the old page (a view transition), so the new one is ready before anything moves.
   Browsers without that get the plain sheet in app/template.tsx. */

const PATIENCE = 700; // ms to wait for a page that isn't loaded yet, before going there without the show

let arrived: (() => void) | undefined;
let landing: number | string | undefined; // where to scroll to on the next page: how far down, or the id of a part of it
let turns = 0;
let canvas: HTMLCanvasElement | undefined;
let running: ViewTransition | undefined;
let moved = () => {};

export const canTurn = () => 'startViewTransition' in document;

/* where each visited page was scrolled to */
const entry = () => (window as { navigation?: { currentEntry?: { key: string; index: number } } }).navigation?.currentEntry;
const key = () => entry()?.key ?? location.pathname;
const scrolls = (): Record<string, number> => {
  try {
    return JSON.parse(sessionStorage.getItem('scrolls') ?? '{}');
  } catch {
    return {};
  }
};
const remember = (where: string) => {
  try {
    sessionStorage.setItem('scrolls', JSON.stringify({ ...scrolls(), [where]: Math.round(scrollY) }));
  } catch {
    // no storage, so going back starts at the top
  }
};

/** The colour of the page at each facet, so that the ball is made of the page it was. */
function colorsOf({ faces, corners }: Sheet): Rgb[] {
  document.documentElement.classList.add('sampling'); // the hills usually let clicks through
  const colors = faces.map((face): Rgb => {
    const x = face.reduce((sum, k) => sum + corners[k].x, 0) / 3;
    const y = face.reduce((sum, k) => sum + corners[k].y, 0) / 3;
    for (const at of document.elementsFromPoint(x, y)) {
      const style = getComputedStyle(at);
      const paint = at instanceof SVGGeometryElement ? style.fill : style.backgroundColor;
      const [r, g, b, a = 1] = (paint.startsWith('rgb') && paint.match(/[\d.]+/g)?.map(Number)) || [0, 0, 0, 0];
      if (a > 0.5) return [r, g, b];
    }
    return [255, 185, 207];
  });
  document.documentElement.classList.remove('sampling');
  return colors;
}

function turn(go: () => void, back: boolean) {
  const mine = ++turns;
  const root = document.documentElement;
  arrived?.(); // a click during the last turn ends that one
  canvas?.remove();
  if (calm()) {
    document.startViewTransition(() => land(go)).ready.catch(() => {});
    return;
  }

  const [w, h] = [root.clientWidth, innerHeight];
  const page = sheet(w, h);
  let colors = back ? [] : colorsOf(page);
  const top = document.createElement('canvas');
  const dots = Math.min(devicePixelRatio || 1, 1.5);
  top.className = 'crease';
  top.width = w * dots;
  top.height = h * dots;
  canvas = top;
  const g = top.getContext('2d')!;
  const paint = (t: number) => {
    g.setTransform(dots, 0, 0, dots, 0, 0);
    g.clearRect(0, 0, w, h);
    draw(g, page, pose(page, t), colors);
  };

  root.classList.add('turning');
  root.classList.toggle('back', back);
  const change = (running = document.startViewTransition(async () => {
    let gone = false;
    const late = setTimeout(() => {
      gone = true;
      change.skipTransition();
    }, PATIENCE);
    await land(go);
    clearTimeout(late);
    if (gone || mine !== turns) return;
    if (back) colors = colorsOf(page);
    document.body.append(top);
    paint(back ? 1 : 0);
  }));

  change.ready
    .then(() => {
      // on a phone the picture starts above the page, behind the address bar
      const above = new DOMMatrix(getComputedStyle(root, '::view-transition-group(crease)').transform).m42 || 0;
      const steps: Keyframe[] = [];
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        const now = pose(page, t);
        const { sx, sy, dx, dy, cut } = print(page, now);
        steps.push({
          offset: back ? 1 - t : t,
          transform: `translate(${dx.toFixed(2)}px, ${(dy + above - above * sy).toFixed(2)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`,
          clipPath: `polygon(${cut.map(([x, y]) => `${x.toFixed(1)}px ${(y + above).toFixed(1)}px`).join()})`,
          opacity: now.pull < 0.64 ? 1 : 0,
        });
      }
      if (back) steps.reverse();
      const length = back ? LENGTH * 0.85 : LENGTH;
      const film = root.animate(steps, { pseudoElement: `::view-transition-${back ? 'new' : 'old'}(root)`, duration: length, fill: 'both' });
      const frame = () => {
        if (mine !== turns || !top.isConnected) return;
        const t = Math.min(1, Number(film.currentTime ?? 0) / length);
        paint(back ? 1 - t : t);
        if (t < 1) requestAnimationFrame(frame);
      };
      frame();
    })
    .catch(() => {});
  change.finished
    .catch(() => {})
    .finally(() => {
      top.remove();
      if (mine !== turns) return;
      root.classList.remove('turning', 'back');
      running = undefined;
    });
}

/** Resolves once the next page is in place. */
const land = (go: () => void) =>
  new Promise<void>((done) => {
    arrived = () => {
      arrived = undefined;
      done();
    };
    go();
  });

export function Turn() {
  const router = useRouter();
  const here = usePathname();

  useLayoutEffect(() => {
    // after the router's own scroll to the top
    const settle = () => {
      if (typeof landing === 'string') document.getElementById(landing)?.scrollIntoView({ behavior: 'instant' });
      else if (landing !== undefined) scrollTo({ top: landing, behavior: 'instant' });
      landing = undefined;
      moved();
      arrived?.();
    };
    const soon = setTimeout(settle);
    return () => clearTimeout(soon);
  }, [here]);

  useEffect(() => {
    if (!canTurn()) return;
    let path = location.pathname;
    let place = key();
    let index = entry()?.index ?? 0;
    let passing = false;
    moved = () => {
      path = location.pathname;
      place = key();
      index = entry()?.index ?? 0;
    };

    function click(e: MouseEvent) {
      if (running && e.target === document.documentElement) {
        // the picture of the page took the click, so finish the turn and pass it on
        running.skipTransition();
        const [x, y] = [e.clientX, e.clientY];
        requestAnimationFrame(() => document.elementFromPoint(x, y)?.closest<HTMLElement>('a, button')?.click());
        return;
      }
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
      const to = new URL(a.href);
      if (to.origin !== location.origin || !to.pathname.startsWith(BASE + '/') || !to.pathname.endsWith('/') || to.pathname === location.pathname) return;
      e.preventDefault(); // the link then leaves it to us
      remember(place);
      landing = to.hash.slice(1) || 0;
      turn(() => router.push(to.pathname.slice(BASE.length) + to.hash), false);
    }

    function pop(e: PopStateEvent) {
      if (passing || location.pathname === path) return void (passing || moved());
      remember(place);
      const back = (entry()?.index ?? 0) <= index;
      moved();
      landing = scrolls()[place] ?? 0;
      if (e.hasUAVisualTransition) return; // the phone has already swiped the page away
      e.stopImmediatePropagation();
      turn(() => {
        passing = true;
        dispatchEvent(new PopStateEvent('popstate', { state: e.state }));
        passing = false;
      }, back);
    }

    const leave = () => {
      remember(place);
      history.scrollRestoration = 'auto'; // a reload is the browser's to restore
    };
    const show = () => void (history.scrollRestoration = 'manual');
    show();
    addEventListener('click', click, true);
    addEventListener('popstate', pop, true);
    addEventListener('pagehide', leave);
    addEventListener('pageshow', show);
    return () => {
      removeEventListener('click', click, true);
      removeEventListener('popstate', pop, true);
      removeEventListener('pagehide', leave);
      removeEventListener('pageshow', show);
    };
  }, [router]);

  return null;
}
