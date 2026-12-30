import { cans } from './cans';
import { folio } from './folio';
import { halflight } from './halflight';
import { hum } from './hum';
import { peridotKernel } from './peridot-kernel';
import { secondShow } from './second-show';

/** From the top of the shaft to the bottom. */
export const projects = [peridotKernel, folio, hum, halflight, secondShow, cans];
export type { Project } from './types';
