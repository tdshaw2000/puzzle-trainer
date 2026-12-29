import { FTO_CASES, FTO_TOP_COLOURS, type FtoTopColour } from './cases';
import type { FtoColour } from './colours';

/**
 * A small FTO model, to check that each setup leads to its picture. The puzzle is the octahedron |x|+|y|+|z| = 9.
 * A face is named by the signs of its outward normal, and a sticker by its face and the middle of its triangle.
 */
type Vec = readonly [number, number, number];
type Face = 'U' | 'B' | 'R' | 'L' | 'F' | 'BL' | 'BR' | 'D';

const NORMAL: Record<Face, Vec> = {
  U: [1, 1, 1],
  B: [-1, 1, 1],
  R: [1, 1, -1],
  L: [1, -1, 1],
  F: [1, -1, -1],
  BL: [-1, -1, 1],
  BR: [-1, 1, -1],
  D: [-1, -1, -1],
};
const FACES = Object.keys(NORMAL) as Face[];

/** Colours of the solved faces in each hold, white always on BL. The other holds turn the whole puzzle about BL. */
const SOLVED: Record<FtoTopColour, Record<Face, FtoColour>> = {
  Orange: { U: 'Orange', F: 'Grey', BR: 'Green', BL: 'White', B: 'Purple', L: 'Blue', R: 'Yellow', D: 'Red' },
  Green: { U: 'Green', F: 'Orange', BR: 'Grey', BL: 'White', B: 'Red', L: 'Purple', R: 'Yellow', D: 'Blue' },
  Grey: { U: 'Grey', F: 'Green', BR: 'Orange', BL: 'White', B: 'Blue', L: 'Red', R: 'Yellow', D: 'Purple' },
};

const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const times = (a: Vec, b: Vec): Vec => [a[0] * b[0], a[1] * b[1], a[2] * b[2]];

/** Middles of the nine triangles of the all-positive face: six pointing one way, three the other. */
const TRIANGLES: Vec[] = [[7, 1, 1], [1, 7, 1], [1, 1, 7], [4, 4, 1], [4, 1, 4], [1, 4, 4], [5, 2, 2], [2, 5, 2], [2, 2, 5]];

type State = Map<string, FtoColour>;
const key = (p: Vec) => p.join();

function solvedState(top: FtoTopColour): State {
  return new Map(FACES.flatMap((f) => TRIANGLES.map((t) => [key(times(t, NORMAL[f])), SOLVED[top][f]] as const)));
}

/** A third of a turn clockwise, seen from outside `face`. */
function rotate(p: Vec, face: Face): Vec {
  const n = NORMAL[face];
  const [x, y, z] = times(p, n);
  return times(n[0] * n[1] * n[2] > 0 ? [y, z, x] : [z, x, y], n);
}

function turn(state: State, move: string): State {
  const face = move[0] as Face;
  const next: State = new Map(state);
  for (const [k, colour] of state) {
    let p = k.split(',').map(Number) as unknown as Vec;
    if (dot(p, NORMAL[face]) <= 3) continue; // outside the face's layer
    p = rotate(p, face);
    if (move.endsWith("'")) p = rotate(p, face);
    next.set(key(p), colour);
  }
  return next;
}

const apply = (state: State, alg: string) => alg.split(' ').reduce(turn, state);

/** The sticker on `face` along its side with the neighbouring face `other`. */
function edge(state: State, face: Face, other: Face) {
  const [n, m] = [NORMAL[face], NORMAL[other]];
  return state.get(key(n.map((s, i) => (s === m[i] ? 4 : 1) * s) as unknown as Vec))!;
}

/** The sticker on `face` pointing at the corner where it meets only a point of `other`. */
function triangle(state: State, face: Face, other: Face) {
  const [n, m] = [NORMAL[face], NORMAL[other]];
  return state.get(key(n.map((s, i) => (s === m[i] ? 5 : 2) * s) as unknown as Vec))!;
}

function picture(state: State) {
  const piece = (face: Face, other: Face) => ({ sticker: edge(state, face, other), tab: edge(state, other, face) });
  return {
    top: {
      edges: { back: piece('U', 'B'), left: piece('U', 'L'), right: piece('U', 'R') },
      triangles: { front: triangle(state, 'U', 'F'), backLeft: triangle(state, 'U', 'BL'), backRight: triangle(state, 'U', 'BR') },
    },
    bottom: {
      edges: { left: piece('F', 'L'), right: piece('F', 'R'), under: piece('F', 'D') },
      triangles: { front: triangle(state, 'F', 'U'), underLeft: triangle(state, 'F', 'BL'), underRight: triangle(state, 'F', 'BR') },
    },
  };
}

describe('FTO L2C pictures', () => {
  it('uses a model whose turns keep every sticker on the puzzle and repeat after three', () => {
    const solved = solvedState('Orange');
    expect(solved.size).toBe(72);
    for (const face of ['R', 'U']) {
      expect(turn(solved, face).size).toBe(72);
      expect(turn(solved, face)).not.toEqual(solved);
      expect(apply(solved, `${face} ${face} ${face}`)).toEqual(solved);
      expect(apply(solved, `${face} ${face}'`)).toEqual(solved);
    }
  });

  it.each(FTO_CASES.map((c) => [c.id, c] as const))('case %i: the setup leads to the picture in every hold', (_id, c) => {
    for (const top of FTO_TOP_COLOURS) {
      const state = apply(solvedState(top), c.setup);
      expect(picture(state)).toEqual({ top: c.views[top].top, bottom: c.views[top].bottom });
      expect(apply(state, c.solution)).toEqual(solvedState(top));
    }
  });
});
