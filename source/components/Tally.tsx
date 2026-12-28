'use client';

import { useTally } from '@/lib/tally';

export function Tally() {
  const knocked = useTally();
  return (
    knocked > 0 && (
      <p className="tally">
        You knocked over {knocked} {knocked === 1 ? 'letter' : 'letters'} on the way down. All 8 are fine.
      </p>
    )
  );
}
