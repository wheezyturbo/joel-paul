'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { Report, startLetters } from '@/lib/letters';
import { calm } from '@/lib/motion';
import { addToTally } from '@/lib/tally';

type News = Report & { ready: boolean; knockAll: () => void };
const SceneContext = createContext<News>({ up: 8, knocked: 0, downFor: null, ready: false, knockAll: () => {} });

/** The hills with the name on them. The physics loads after the page has been drawn, so the words never wait for it. */
export function Scene({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const play = useRef<ReturnType<typeof startLetters> | null>(null);
  const [ready, setReady] = useState(false);
  const [news, setNews] = useState<Report>({ up: 8, knocked: 0, downFor: null });
  const [said, setSaid] = useState('');

  useEffect(() => {
    let here = true,
      counted = 0;
    Promise.all([import('matter-js'), import('@/lib/letters')]).then(([matter, { startLetters }]) => {
      if (!here || !ref.current) return;
      play.current = startLetters(matter.default ?? matter, ref.current, calm(), (report) => {
        setNews((old) => (old.up === report.up && old.knocked === report.knocked && old.downFor === report.downFor ? old : report));
        if (report.said) setSaid(report.said);
        if (report.knocked > counted) {
          addToTally(report.knocked - counted);
          counted = report.knocked;
        }
      });
      setReady(true);
    });
    return () => {
      here = false;
      play.current?.stop();
      play.current = null;
    };
  }, []);

  return (
    <section className="scene" id="scene" ref={ref}>
      <SceneContext value={{ ...news, ready, knockAll: () => play.current?.knockAll() }}>{children}</SceneContext>
      <p className="hush" role="status">
        {said}
      </p>
    </section>
  );
}

export function KnockButton() {
  const { ready, knockAll } = useContext(SceneContext);
  return (
    <button className="tag plain" type="button" disabled={!ready} onClick={knockAll}>
      Knock them over
    </button>
  );
}

/** The sign in the grass that keeps the uptime. */
export function Signpost() {
  const { up, knocked, downFor } = useContext(SceneContext);
  const uptime = !up ? 'Give me a second' : downFor !== null ? `Down for ${downFor.toFixed(1)}s. My fault.` : knocked ? `Knocked over: ${knocked}. Outages: 0` : 'Never been down';
  return (
    <div className="post">
      <p>
        <b>{up} of 8</b> letters up
      </p>
      <p>{uptime}</p>
    </div>
  );
}
