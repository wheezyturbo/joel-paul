import type { CSSProperties } from 'react';

/** Lets a style object carry CSS custom properties. */
export const vars = (style: CSSProperties & Record<`--${string}`, string | number>) => style as CSSProperties;
