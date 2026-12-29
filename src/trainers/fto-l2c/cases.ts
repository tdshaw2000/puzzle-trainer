import type { FtoColour } from './colours';
import data from './cases.json';

/** The colours of the three centres that take turns on top; white stays to the left. */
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
 * The 39 last-two-centres cases of the Bencisco method once the big trapezoid is placed, as supplied
 * except for the algs of cases 37 and 38, which were replaced so that R and R' always alternate.
 * They were found by a computer search.
 */
// JSON imports type every colour as a plain string; the tests check the values.
export const FTO_CASES = data.cases as readonly FtoCase[];

/** The colours that can be on top, holding the puzzle with white to the left. Each fixes the rest of the hold. */
export const FTO_TOP_COLOURS: readonly FtoTopColour[] = ['Orange', 'Green', 'Grey'];
