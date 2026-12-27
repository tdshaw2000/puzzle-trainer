import { pick, type Random } from '../../lib/random';
import { FTO_CASES, FTO_HOLDS, type FtoCase, type FtoHold, type FtoView } from './cases';

export interface FtoScramble {
  case: FtoCase;
  hold: FtoHold;
  /** The case as seen in `hold`. */
  view: FtoView;
  text: string;
}

/** A random case in a random hold. The scramble is the case's setup, with nothing added. */
export function generateFtoScramble(random: Random): FtoScramble {
  const c = pick(random, FTO_CASES);
  const hold = pick(random, FTO_HOLDS);
  return { case: c, hold, view: c.views[hold.top], text: c.setup };
}
