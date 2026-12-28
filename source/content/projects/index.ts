import { folio } from './folio';
import { halflight } from './halflight';
import { peridotKernel } from './peridot-kernel';
import { secondShow } from './second-show';

/** From the top of the shaft to the bottom. */
export const projects = [peridotKernel, folio, halflight, secondShow];
export type { Project } from './types';
