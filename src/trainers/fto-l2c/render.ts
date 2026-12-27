import type { FtoFace, FtoView } from './cases';
import { FTO_COLOUR, type FtoColour } from './colours';

const SVG_NS = 'http://www.w3.org/2000/svg';
/** Side of a sticker, which is an equilateral triangle; six of them meet in the middle of a centre. */
const SIDE = 60;
const HEIGHT = (SIDE * Math.sqrt(3)) / 2;
const TAB_GAP = 4;
const TAB_DEPTH = 11;
const FACE_GAP = 16;
const MARGIN = 3;
const WIDTH = 160;
/** From a centre's middle to the outside of its tabs. */
const REACH = HEIGHT + TAB_GAP + TAB_DEPTH;

/** Direction of each sticker from the middle of its centre, in degrees anticlockwise from the right. */
const TOP_DIRECTION: Record<string, number> = { backRight: 30, back: 90, backLeft: 150, left: 210, front: 270, right: 330 };
const BOTTOM_DIRECTION: Record<string, number> = { right: 30, front: 90, left: 150, underLeft: 210, under: 270, underRight: 330 };

function drawCentre(svg: SVGSVGElement, face: 'top' | 'bottom', centre: FtoFace, directions: Record<string, number>, middleY: number) {
  /** Adds a polygon whose points are [distance outwards, distance sideways] along the direction of `pos`. */
  const add = (kind: string, pos: string, colour: FtoColour, points: [number, number][]) => {
    const angle = (directions[pos] * Math.PI) / 180;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    const polygon = document.createElementNS(SVG_NS, 'polygon');
    polygon.setAttribute(
      'points',
      points
        .map(([out, side]) => `${(WIDTH / 2 + out * cos - side * sin).toFixed(2)},${(middleY - out * sin - side * cos).toFixed(2)}`)
        .join(' '),
    );
    polygon.setAttribute('fill', FTO_COLOUR[colour]);
    polygon.setAttribute('stroke', '#222222');
    polygon.setAttribute('stroke-width', '1.5');
    polygon.setAttribute('stroke-linejoin', 'round');
    polygon.dataset.face = face;
    polygon.dataset.kind = kind;
    polygon.dataset.pos = pos;
    svg.append(polygon);
  };
  const sticker: [number, number][] = [[0, 0], [HEIGHT, SIDE / 2], [HEIGHT, -SIDE / 2]];
  const tab: [number, number][] = [
    [HEIGHT + TAB_GAP, SIDE / 2],
    [HEIGHT + TAB_GAP, -SIDE / 2],
    [REACH, -SIDE / 2],
    [REACH, SIDE / 2],
  ];

  for (const [pos, colour] of Object.entries(centre.triangles)) add('triangle', pos, colour, sticker);
  for (const [pos, edge] of Object.entries(centre.edges)) {
    add('edge', pos, edge.sticker, sticker);
    add('tab', pos, edge.tab, tab);
  }
}

/**
 * Draws the two unsolved centres as hexagons, the top one above the bottom one. Each edge has a tab outside it
 * in the piece's other colour. Shapes carry data-face, data-kind (edge, tab or triangle) and data-pos.
 */
export function renderFtoCase(view: FtoView): SVGSVGElement {
  const topY = MARGIN + REACH;
  const bottomY = topY + 2 * HEIGHT + FACE_GAP;
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${WIDTH} ${Math.ceil(bottomY + REACH + MARGIN)}`);
  svg.setAttribute('role', 'img');
  drawCentre(svg, 'top', view.top, TOP_DIRECTION, topY);
  drawCentre(svg, 'bottom', view.bottom, BOTTOM_DIRECTION, bottomY);
  return svg;
}
