'use client';

import { useEffect, useRef } from 'react';
import { calm } from '@/lib/motion';

/** A paper toy. It plays once when it comes into view, and again whenever it is poked. The moves are in styles/paper.css. */
export function Toy({ kind, label, children }: { kind: string; label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined);

  function play() {
    const toy = ref.current;
    if (!toy) return;
    toy.classList.remove('go');
    void toy.getBoundingClientRect(); // restarts the animation
    toy.classList.add('go');
    clearTimeout(rest.current);
    rest.current = setTimeout(() => toy.classList.remove('go'), 3000);
  }

  useEffect(() => {
    if (calm()) return;
    let wait: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        wait = setTimeout(play, 350);
      },
      { threshold: 0.75 },
    );
    seen.observe(ref.current!);
    return () => {
      seen.disconnect();
      clearTimeout(wait);
      clearTimeout(rest.current);
    };
  }, []);

  return (
    <button ref={ref} type="button" className={`toy ${kind}`} aria-label={label} onClick={play}>
      {children}
    </button>
  );
}
