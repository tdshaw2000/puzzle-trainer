import { FTO_CASES, FTO_HOLDS, type FtoFace } from './cases';
import { FTO_COLOUR } from './colours';

const invert = (alg: string) =>
  alg.split(' ').reverse().map((m) => (m.endsWith("'") ? m[0] : `${m}'`)).join(' ');

describe('FTO L2C cases', () => {
  it('are the 39 supplied cases, numbered 1 to 39', () => {
    expect(FTO_CASES.map((c) => c.id)).toEqual(Array.from({ length: 39 }, (_, i) => i + 1));
    expect(new Set(FTO_CASES.map((c) => c.setup)).size).toBe(39);
  });

  it('have R/U setups that their solutions invert', () => {
    for (const c of FTO_CASES) {
      expect(c.setup).toMatch(/^[RU]'?( [RU]'?)*$/);
      expect(c.solution).toBe(invert(c.setup));
    }
  });

  it('list the three holds with their bottom and back colours', () => {
    expect(FTO_HOLDS).toEqual([
      { top: 'Orange', bottom: 'Grey', back: 'Green' },
      { top: 'Green', bottom: 'Orange', back: 'Grey' },
      { top: 'Grey', bottom: 'Green', back: 'Orange' },
    ]);
  });

  it('picture every position of both centres in every hold, in known colours', () => {
    const colours = Object.keys(FTO_COLOUR);
    for (const c of FTO_CASES) {
      expect(Object.keys(c.views).sort()).toEqual(['Green', 'Grey', 'Orange']);
      for (const { top, bottom, back } of FTO_HOLDS) {
        const view = c.views[top];
        expect([view.bottomColour, view.backColour]).toEqual([bottom, back]);
        expect(Object.keys(view.top.edges).sort()).toEqual(['back', 'left', 'right']);
        expect(Object.keys(view.top.triangles).sort()).toEqual(['backLeft', 'backRight', 'front']);
        expect(Object.keys(view.bottom.edges).sort()).toEqual(['left', 'right', 'under']);
        expect(Object.keys(view.bottom.triangles).sort()).toEqual(['front', 'underLeft', 'underRight']);

        const faces: FtoFace[] = [view.top, view.bottom];
        const stickers = faces.flatMap((f) => [...Object.values(f.edges).map((e) => e.sticker), ...Object.values(f.triangles)]);
        // The two centres only swap stickers with each other: six of each colour.
        expect(stickers.filter((s) => s === top)).toHaveLength(6);
        expect(stickers.filter((s) => s === bottom)).toHaveLength(6);
        for (const f of faces) for (const e of Object.values(f.edges)) expect(colours).toContain(e.tab);
      }
    }
  });
});
