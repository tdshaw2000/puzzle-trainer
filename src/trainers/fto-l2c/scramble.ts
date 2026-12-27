import { pick, type Random } from '../../lib/random';
import { FTO_CASES, FTO_TOP_COLOURS, type FtoCase, type FtoTopColour, type FtoView } from './cases';

export interface FtoScramble {
  case: FtoCase;
  /** The colour to hold on top, with white to the left. */
  top: FtoTopColour;
  /** The case as seen with `top` on top. */
  view: FtoView;
  text: string;
}

/** A random case with a random top colour. The scramble is the case's setup, with nothing added. */
export function generateFtoScramble(random: Random): FtoScramble {
  const c = pick(random, FTO_CASES);
  const top = pick(random, FTO_TOP_COLOURS);
  return { case: c, top, view: c.views[top], text: c.setup };
}
