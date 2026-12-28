'use client';

import { useEffect, useState } from 'react';

let arrived = false;

/** Between two pages, a sheet of paper is pulled away. The first page a visitor opens has nothing in front of it. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [turning, setTurning] = useState(arrived);
  useEffect(() => {
    arrived = true;
  }, []);
  return (
    <>
      {children}
      {turning && <div className="sheet-turn" aria-hidden onAnimationEnd={() => setTurning(false)} />}
    </>
  );
}
