import type { Random } from '../../lib/random';
import { FTO_CASES, type FtoFace } from './cases';
import { renderFtoCase } from './render';
import { generateFtoScramble, type FtoScramble } from './scramble';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** The colours of a centre in words, for example "edges back orange/blue, …; triangles front orange, …". */
function describe<E extends string, T extends string>(centre: FtoFace<E, T>, edges: E[], triangles: T[]): string {
  const words = (pos: string) => pos.replace(/[A-Z]/g, (c) => ` ${c.toLowerCase()}`);
  const edgeList = edges.map((pos) => `${words(pos)} ${centre.edges[pos].sticker}/${centre.edges[pos].tab}`.toLowerCase());
  const triangleList = triangles.map((pos) => `${words(pos)} ${centre.triangles[pos]}`.toLowerCase());
  return `edges ${edgeList.join(', ')}; triangles ${triangleList.join(', ')}`;
}

/** Mounts the FTO Last Two Centres trainer. Returns a cleanup function. */
export function mountFtoL2C(container: HTMLElement, random: Random = Math.random): () => void {
  // shares the other Last Two Centres screens' layout and skin styles
  const screen = el('section', 'l2c fto-l2c');
  const heading = el('h1', undefined, 'Last Two Centres');
  const hold = el('p', 'hold');
  hold.setAttribute('aria-live', 'polite');
  const scrambleText = el('p', 'scramble');
  scrambleText.setAttribute('aria-live', 'polite');
  const show = el('button', 'show', 'Show case');
  const showSolution = el('button', 'show-solution', 'Show solution');
  const next = el('button', 'next primary', 'Next');
  const actions = el('div', 'actions');
  actions.append(show, showSolution, next);
  const solution = el('p', 'solution');
  solution.id = 'fto-l2c-solution';
  showSolution.setAttribute('aria-controls', solution.id);
  const caseSection = el('section', 'case');
  caseSection.id = 'fto-l2c-case';
  caseSection.tabIndex = -1;
  show.setAttribute('aria-controls', caseSection.id);
  const about = el(
    'p',
    'about',
    'After the scramble, the white and back centres are solved, as are the triples at the back and lower left of the bottom face, and the big trapezoid is on the bottom centre. ' +
      'These cases have not yet been verified on a physical FTO.',
  );
  screen.append(heading, hold, scrambleText, actions, solution, caseSection, about);
  container.append(screen);

  let current: FtoScramble;

  function renderCase(s: FtoScramble) {
    const picture = renderFtoCase(s.view);
    picture.classList.add('scrambled');
    picture.setAttribute('aria-label', 'The top centre above the bottom centre, after the scramble');
    const figure = el('figure', 'scrambled-block');
    figure.append(picture, el('figcaption', 'face-labels', "Top centre above bottom centre. Tabs show the edges' other colours."));
    const details = el('ul', 'details');
    details.append(
      el('li', undefined, `Top centre: ${describe(s.view.top, ['back', 'left', 'right'], ['front', 'backLeft', 'backRight'])}`),
      el('li', undefined, `Bottom centre: ${describe(s.view.bottom, ['left', 'right', 'under'], ['front', 'underLeft', 'underRight'])}`),
    );
    caseSection.replaceChildren(el('h2', undefined, `Case ${s.case.id} of ${FTO_CASES.length}`), figure, details);
  }

  function setSolutionShown(shown: boolean) {
    solution.textContent = shown ? current.case.solution : '';
    solution.hidden = !shown;
    showSolution.textContent = shown ? 'Hide solution' : 'Show solution';
    showSolution.setAttribute('aria-expanded', String(shown));
  }

  function setShown(shown: boolean) {
    caseSection.hidden = !shown;
    show.textContent = shown ? 'Hide case' : 'Show case';
    show.setAttribute('aria-expanded', String(shown));
  }

  function newScramble() {
    const focusWasInCase = caseSection.contains(document.activeElement);
    current = generateFtoScramble(random);
    const { top, bottom, back } = current.hold;
    hold.textContent =
      `Start from a solved FTO with the white centre in your left palm. ` +
      `${top} on top, ${bottom.toLowerCase()} at the bottom, ${back.toLowerCase()} at the back.`;
    scrambleText.textContent = current.text;
    setShown(false);
    caseSection.replaceChildren();
    setSolutionShown(false);
    if (focusWasInCase) show.focus();
  }

  show.addEventListener('click', () => {
    if (caseSection.hidden) {
      renderCase(current);
      setShown(true);
      caseSection.focus();
    } else {
      setShown(false);
      show.focus();
    }
  });
  showSolution.addEventListener('click', () => setSolutionShown(solution.hidden));
  next.addEventListener('click', newScramble);

  // Space inside the skin menu opens it or picks a skin, so it isn't Next there.
  const isSpace = (e: KeyboardEvent) =>
    (e.key === ' ' || e.code === 'Space') &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !(e.target instanceof Element && e.target.closest('.skin-picker'));
  const onKeyDown = (e: KeyboardEvent) => {
    if (!isSpace(e)) return;
    e.preventDefault();
    if (!e.repeat) newScramble();
  };
  // Stops a focused button from also turning the space press into a click.
  const onKeyUp = (e: KeyboardEvent) => {
    if (isSpace(e)) e.preventDefault();
  };
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup', onKeyUp);

  newScramble();
  return () => {
    document.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('keyup', onKeyUp);
  };
}
