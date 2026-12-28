'use client';

import { useEffect, useRef, useState } from 'react';

/** The lift hangs in the shaft while the ground scrolls past it (that part is only `position: sticky`). This makes it stop at each floor. */
export function Lift({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [floor, setFloor] = useState(1);

  useEffect(() => {
    const floors = [...document.querySelectorAll('.floor')];
    // A floor counts as reached when it crosses the line the lift hangs on.
    const passing = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) if (isIntersecting) setFloor(floors.indexOf(target) + 1);
      },
      { rootMargin: '-50% 0px -49% 0px' },
    );
    floors.forEach((el) => passing.observe(el));
    return () => passing.disconnect();
  }, []);

  useEffect(() => {
    const lift = ref.current!;
    lift.classList.remove('stop');
    void lift.offsetWidth;
    lift.classList.add('stop');
  }, [floor]);

  return (
    <div className="lift" ref={ref} aria-hidden>
      {children}
      <b>{floor}</b>
    </div>
  );
}
