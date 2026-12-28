'use client';

import { useEffect, useRef } from 'react';
import { calm } from '@/lib/motion';
import { vars } from './art/vars';

/** All eight letters in a row. They jump together when you arrive, and one by one when poked. */
export function Crowd({ letters }: { letters: { letter: string; art: React.ReactNode }[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const crowd = ref.current!;
    if (calm()) return;
    let over: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        crowd.classList.add('party');
        over = setTimeout(() => crowd.classList.remove('party'), 3000);
      },
      { threshold: 0.6 },
    );
    seen.observe(crowd);
    return () => {
      seen.disconnect();
      clearTimeout(over);
    };
  }, []);

  function jump({ currentTarget: hopper }: React.MouseEvent) {
    hopper.classList.remove('jump');
    void hopper.getBoundingClientRect();
    hopper.classList.add('jump');
  }

  return (
    <div className="crowd" ref={ref}>
      {letters.map(({ letter, art }, i) => (
        <button
          key={i}
          type="button"
          className="hopper"
          aria-label={`Make the letter ${letter} jump`}
          style={vars({ '--i': i })}
          onClick={jump}
          onAnimationEnd={(e) => {
            if (e.animationName === 'hop') e.currentTarget.classList.remove('jump');
          }}
        >
          {art}
        </button>
      ))}
    </div>
  );
}
