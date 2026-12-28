'use client';

import { useEffect } from 'react';
import { lookAt } from '@/lib/eyes';

/** Lets everything with eyes watch the pointer. */
export function Eyes() {
  useEffect(() => {
    const follow = (e: PointerEvent) => lookAt(e.clientX, e.clientY);
    addEventListener('pointermove', follow, { passive: true });
    return () => removeEventListener('pointermove', follow);
  }, []);
  return null;
}
