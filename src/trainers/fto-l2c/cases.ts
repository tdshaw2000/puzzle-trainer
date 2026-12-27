import type { FtoColour } from './colours';
import data from './cases.json';

/** The colours of the three centres that take turns on top; white stays in the left palm. */
export type FtoTopColour = 'Orange' | 'Green' | 'Grey';

export interface FtoFace<Edge extends string = string, Triangle extends string = string> {
  /** `sticker` is the colour on the centre's face, `tab` the piece's other colour. */
  edges: Record<Edge, { sticker: FtoColour; tab: FtoColour }>;
  triangles: Record<Triangle, FtoColour>;
}

/** The two unsolved centres as seen in one hold. */
export interface FtoView {
  bottomColour: FtoTopColour;
  backColour: FtoTopColour;
  top: FtoFace<'back' | 'left' | 'right', 'front' | 'backLeft' | 'backRight'>;
  bottom: FtoFace<'left' | 'right' | 'under', 'front' | 'underLeft' | 'underRight'>;
}

export interface FtoCase {
  id: number;
  /** Leads from a solved puzzle to the case, in any hold. */
  setup: string;
  solution: string;
  /** Keyed by the colour on top. */
  views: Record<FtoTopColour, FtoView>;
}

/**
 * The 39 last-two-centres cases of the Bencisco method once the big trapezoid is placed, exactly as supplied.
 * They were found by a computer search and are not yet verified on a physical puzzle.
 */
// JSON imports type every colour as a plain string; the tests check the values.
export const FTO_CASES = data.cases as readonly FtoCase[];

export interface FtoHold {
  top: FtoTopColour;
  bottom: FtoTopColour;
  back: FtoTopColour;
}

/** The three ways to hold the puzzle with the white centre in the left palm. */
export const FTO_HOLDS: readonly FtoHold[] = [
  { top: 'Orange', bottom: 'Grey', back: 'Green' },
  { top: 'Green', bottom: 'Orange', back: 'Grey' },
  { top: 'Grey', bottom: 'Green', back: 'Orange' },
];
