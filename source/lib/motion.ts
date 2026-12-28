export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (t: number) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};

/** True for visitors who asked their system for less movement. */
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
