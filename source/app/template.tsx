'use client';

import { useEffect, useState } from 'react';
import { canTurn } from '@/components/Turn';

let arrived = false;

/** In a browser that can't crumple a page (see components/Turn.tsx), a plain sheet of paper is pulled away instead. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [turning, setTurning] = useState(() => arrived && !canTurn());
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
