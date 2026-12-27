import { FTO_CASES, FTO_TOP_COLOURS } from './cases';
import { FTO_COLOUR } from './colours';
import { renderFtoCase } from './render';

type Point = [number, number];

function shape(svg: SVGSVGElement, face: string, kind: string, pos: string) {
  const found = svg.querySelectorAll(`[data-face="${face}"][data-kind="${kind}"][data-pos="${pos}"]`);
  expect(found).toHaveLength(1);
  const points = found[0].getAttribute('points')!.split(' ').map((p) => p.split(',').map(Number) as Point);
  const middle = [0, 1].map((i) => points.reduce((sum, p) => sum + p[i], 0) / points.length) as Point;
  return { fill: found[0].getAttribute('fill'), points, x: middle[0], y: middle[1] };
}

describe('renderFtoCase', () => {
  it('colours every sticker and tab as the data says, for every case and hold', () => {
    for (const c of FTO_CASES) {
      for (const top of FTO_TOP_COLOURS) {
        const svg = renderFtoCase(c.views[top]);
        expect(svg.querySelectorAll('polygon')).toHaveLength(18);
        for (const face of ['top', 'bottom'] as const) {
          const { edges, triangles } = c.views[top][face];
          for (const [pos, e] of Object.entries(edges)) {
            expect(shape(svg, face, 'edge', pos).fill).toBe(FTO_COLOUR[e.sticker]);
            expect(shape(svg, face, 'tab', pos).fill).toBe(FTO_COLOUR[e.tab]);
          }
          for (const [pos, colour] of Object.entries(triangles)) {
            expect(shape(svg, face, 'triangle', pos).fill).toBe(FTO_COLOUR[colour]);
          }
        }
      }
    }
  });

  it('places the pieces as seen in the hold: top centre above, front triangles facing each other', () => {
    const svg = renderFtoCase(FTO_CASES[0].views.Orange);
    const top = (kind: string, pos: string) => shape(svg, 'top', kind, pos);
    const bottom = (kind: string, pos: string) => shape(svg, 'bottom', kind, pos);
    const mid = top('triangle', 'front').x;

    expect(bottom('triangle', 'front').x).toBeCloseTo(mid);
    const down = [
      top('edge', 'back'), top('triangle', 'backLeft'), top('edge', 'left'), top('triangle', 'front'),
      bottom('triangle', 'front'), bottom('edge', 'left'), bottom('triangle', 'underLeft'), bottom('edge', 'under'),
    ].map((s) => s.y);
    expect(down).toEqual([...down].sort((a, b) => a - b));

    for (const [left, right] of [
      [top('edge', 'left'), top('edge', 'right')],
      [top('triangle', 'backLeft'), top('triangle', 'backRight')],
      [bottom('edge', 'left'), bottom('edge', 'right')],
      [bottom('triangle', 'underLeft'), bottom('triangle', 'underRight')],
    ]) {
      expect(left.x).toBeLessThan(mid);
      expect(right.x).toBeGreaterThan(mid);
      expect(left.y).toBeCloseTo(right.y);
    }
  });

  it('keeps the whole picture inside its viewBox', () => {
    const svg = renderFtoCase(FTO_CASES[0].views.Orange);
    const [, , w, h] = svg.getAttribute('viewBox')!.split(' ').map(Number);
    for (const p of svg.querySelectorAll('polygon')) {
      for (const [x, y] of p.getAttribute('points')!.split(' ').map((s) => s.split(',').map(Number))) {
        expect(x).toBeGreaterThanOrEqual(1);
        expect(x).toBeLessThanOrEqual(w - 1);
        expect(y).toBeGreaterThanOrEqual(1);
        expect(y).toBeLessThanOrEqual(h - 1);
      }
    }
  });
});
