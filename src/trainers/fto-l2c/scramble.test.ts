import { seeded } from '../../lib/random';
import { FTO_CASES, FTO_HOLDS } from './cases';
import { generateFtoScramble } from './scramble';

/** Yields the given values in turn. */
const fixed = (...values: number[]) => () => values.shift()!;

describe('generateFtoScramble', () => {
  it("gives case 7's setup as listed, with nothing added", () => {
    const s = generateFtoScramble(fixed(6.5 / 39, 0));
    expect(s.case.id).toBe(7);
    expect(s.text).toBe("R U R' U R U R'");
    expect(s.hold).toEqual({ top: 'Orange', bottom: 'Grey', back: 'Green' });
    expect(s.view).toBe(FTO_CASES[6].views.Orange);
  });

  it('picks every case with every top colour about equally often', () => {
    const random = seeded(1);
    const counts = new Map<string, number>();
    const runs = 39 * 3 * 200;
    for (let i = 0; i < runs; i++) {
      const s = generateFtoScramble(random);
      expect(s.text).toBe(s.case.setup);
      expect(s.view).toBe(s.case.views[s.hold.top]);
      const key = `${s.case.id} ${s.hold.top}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    expect(counts.size).toBe(FTO_CASES.length * FTO_HOLDS.length);
    expect(Math.min(...counts.values())).toBeGreaterThan(130);
    expect(Math.max(...counts.values())).toBeLessThan(270);
  });
});
