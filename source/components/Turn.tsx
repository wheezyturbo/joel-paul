'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect } from 'react';
import { BASE } from '@/content/me';
import { calm } from '@/lib/motion';
import { moveFor, stage, type Piece, type Scene } from '@/lib/moves';

/* Every page arrives in its own way, always the same one (lib/moves.ts has the list), and going back plays the move that brought you here in reverse.
   The browser takes the pictures of both pages (a view transition), so the new one is ready before anything moves,
   and it plays the whole move by itself: nothing here runs while a page is under way.
   Browsers without that get the plain sheet in app/template.tsx, and so does a move that the browser turns down. */

const [PATIENCE, RECALL] = [2500, 700]; // ms to wait for a page that isn't loaded yet, and for one that was open before. The browser gives up by itself after 4 seconds

let arrived: (() => void) | undefined;
let landing: number | string | undefined; // where to scroll to on the next page: how far down, or the id of a part of it
let turns = 0;
let paper: SVGSVGElement[] = [];
let running: ViewTransition | undefined;
let sheet: HTMLStyleElement | undefined;
let moved = () => {};
let passed = false; // a click has gone through the pictures of this move
let shown = ''; // the page that is on the screen
let owed = false; // the next page was too slow for its move, so a plain sheet is pulled off it when it comes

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

/** The toy of a project, on its own page or on its floor of the mine. It travels along if it's in sight on both. */
const toyOf = (slug: string) => {
  const toy = (document.getElementById(slug) ?? document.querySelector('.case-head'))?.querySelector<HTMLElement>('.toy');
  const box = toy?.getBoundingClientRect();
  return box && box.bottom > 60 && box.top < innerHeight - 60 ? toy : undefined;
};

/** The styles for one move: what lies on top of what, and nothing moves or fades by itself. */
function dress({ pieces, z, plays, length, floor, toy }: Scene) {
  const parts = [...pieces.map((piece) => [piece.name, piece.z] as const), ['root', z.root] as const, ['next', z.next] as const];
  sheet ??= document.head.appendChild(document.createElement('style'));
  sheet.textContent =
    parts
      .map(
        ([name, z]) => `
.turning::view-transition-group(${name}) { animation: none; z-index: ${z} }
.turning::view-transition-image-pair(${name}) { isolation: auto }
.turning::view-transition-old(${name}), .turning::view-transition-new(${name}) { animation: none; mix-blend-mode: normal; transform-origin: 0 0 }
${name !== 'root' && plays[name] ? `.turning::view-transition-new(${name}) { transform: translateY(-300vh) } /* out of the picture until the move starts */` : ''}`,
      )
      .join('') +
    `
.turning::view-transition { background: ${floor} }
.turning::view-transition-group(root) { animation: stay ${length + 120}ms } /* keeps the pictures up until the paper has been put away */
.turning::view-transition-group(toy) { z-index: 6 }
.turning::view-transition-group(toy), .turning::view-transition-old(toy), .turning::view-transition-new(toy) { animation-duration: ${toy?.ms ?? 0}ms; animation-timing-function: ${toy?.ease ?? 'ease'} }`;
}

const build = ({ name, x, y, width, height, art }: Piece) => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('moving');
  svg.style.cssText = `left: ${x}px; top: ${y}px; width: ${width}px; height: ${height}px; view-transition-name: ${name}`;
  svg.innerHTML = art;
  return svg;
};
const putAway = () => {
  paper.splice(0).forEach((svg) => svg.remove());
  document.querySelectorAll<HTMLElement>('.toy').forEach((toy) => (toy.style.viewTransitionName = ''));
};

const pullSheet = () => {
  const sheet = document.createElement('div');
  sheet.className = 'sheet-turn';
  sheet.setAttribute('aria-hidden', 'true');
  sheet.onanimationend = () => sheet.remove();
  document.body.append(sheet);
};

function turn(go: () => void, from: string, to: string, back: boolean, patience = PATIENCE) {
  const mine = ++turns;
  const root = document.documentElement;
  arrived?.(); // a click during the last turn ends that one
  owed = passed = false;
  putAway();
  root.classList.remove('turning', 'landed');
  if (calm()) {
    document.startViewTransition(() => land(go)).ready.catch(() => {});
    return;
  }

  const [before, after] = (back ? [to, from] : [from, to]).map((path) => path.slice(BASE.length)); // as it went the first time
  const scene = stage(moveFor(before, after), root.clientWidth, innerHeight, back);
  const { pieces, plays, length } = scene;
  dress(scene);
  root.classList.add('turning');
  const slug = `${from}${to}`.match(/\/projects\/([^/]+)\//)?.[1];
  const toy = scene.toy && slug && toyOf(slug);
  if (toy) toy.style.viewTransitionName = 'toy';
  let gone = false;
  const change = (running = document.startViewTransition(async () => {
    const late = setTimeout(() => {
      gone = owed = true;
      change.skipTransition();
      arrived?.(); // nothing waits for it any more, however long it takes
    }, patience);
    // going back in the middle of a move can end on the page that is already there, and then nothing new arrives
    const same = setInterval(() => shown === to && arrived?.(), 100);
    await land(go);
    clearInterval(same);
    clearTimeout(late);
    if (gone || mine !== turns) return;
    root.classList.add('landed'); // gives the new page a name of its own, so that paper can lie between the two
    const twin = toy && toyOf(slug);
    if (twin) twin.style.viewTransitionName = 'toy';
    paper = pieces.map(build);
    document.body.append(...paper);
  }));

  change.ready
    .then(() => {
      if (mine !== turns) return;
      for (const [part, moves] of Object.entries(plays))
        for (const { frames, ms, wait, ease, times = 1, from: into = 0 } of moves)
          root.animate(frames, { pseudoElement: `::view-transition-${part === 'root' ? 'old' : 'new'}(${part})`, duration: ms, delay: wait - into, easing: ease, iterations: times, direction: 'alternate', fill: 'both' });
      // when the pictures go, the real page shows for a moment with whatever lies on it, so the paper is hidden just before that
      for (const svg of paper) svg.animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { delay: length + 30, duration: 10_000 });
    })
    .catch(() => {
      if (mine === turns && !gone && !passed) pullSheet(); // the browser wouldn't play it
    });
  change.finished
    .catch(() => {})
    .finally(() => {
      if (mine !== turns) return;
      putAway();
      root.classList.remove('turning', 'landed');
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
      shown = location.pathname;
      moved();
      if (owed) pullSheet();
      owed = false;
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
    // the pages on both sides of this one, for browsers that don't say which way history moves
    const trail = [path];
    let spot = 0;
    let passing = false;
    moved = () => {
      path = location.pathname;
      place = key();
      index = entry()?.index ?? 0;
    };

    function click(e: MouseEvent) {
      if (running && e.target === document.documentElement) {
        // the picture of the page took the click, so finish the turn and pass it on
        putAway();
        passed = true;
        running.skipTransition();
        const [x, y] = [e.clientX, e.clientY];
        requestAnimationFrame(() => document.elementFromPoint(x, y)?.closest<HTMLElement>('a, button')?.click());
        return;
      }
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
      const to = new URL(a.href);
      if (to.origin !== location.origin || !to.pathname.startsWith(BASE + '/') || !to.pathname.endsWith('/') || to.pathname === location.pathname) return;
      if (document.querySelector('.lost')) return; // from the page for wrong addresses, Next loads the whole site afresh
      e.preventDefault(); // the link then leaves it to us
      remember(place);
      trail.splice(++spot, Infinity, to.pathname);
      landing = to.hash.slice(1) || 0;
      turn(() => router.push(to.pathname.slice(BASE.length) + to.hash), location.pathname, to.pathname, false);
    }

    function pop(e: PopStateEvent) {
      if (passing || location.pathname === path) return void (passing || moved());
      remember(place);
      const back = entry() ? entry()!.index <= index : trail[spot + 1] !== location.pathname || trail[spot - 1] === location.pathname;
      spot = Math.max(0, spot + (back ? -1 : 1));
      const from = path;
      moved();
      landing = scrolls()[place] ?? 0;
      if (e.hasUAVisualTransition) return; // the phone has already swiped the page away
      e.stopImmediatePropagation();
      turn(() => {
        passing = true;
        dispatchEvent(new PopStateEvent('popstate', { state: e.state }));
        passing = false;
      }, from, location.pathname, back, RECALL);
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
