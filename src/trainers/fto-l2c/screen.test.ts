import { seeded, type Random } from '../../lib/random';
import { FTO_CASES } from './cases';
import { FTO_COLOUR } from './colours';
import { mountFtoL2C } from './screen';

let cleanup = () => {};

function mount(random: Random = seeded(7)) {
  const root = document.createElement('div');
  document.body.append(root);
  cleanup = mountFtoL2C(root, random);
  const $ = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  return {
    root,
    text: (selector: string) => $(selector).textContent!,
    caseSection: $('.case'),
    solution: $('.solution'),
    show: $<HTMLButtonElement>('button.show'),
    showSolution: $<HTMLButtonElement>('button.show-solution'),
    next: $<HTMLButtonElement>('button.next'),
  };
}

/** Random source that picks the given case and hold (0 Orange, 1 Green, 2 Grey top) each time. */
const always = (id: number, hold = 0): Random => {
  let call = 0;
  return () => (call++ % 2 === 0 ? (id - 0.5) / 39 : (hold + 0.5) / 3);
};

const press = (target: EventTarget, type = 'keydown', init: KeyboardEventInit = {}) => {
  const e = new KeyboardEvent(type, { key: ' ', code: 'Space', bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(e);
  return e;
};

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
});

describe('FTO L2C trainer screen', () => {
  it('opens with a scramble, the hold and the notes, and the case and solution hidden', () => {
    const s = mount(always(7));
    expect(s.text('.scramble')).toBe("R U R' U R U R'");
    expect(s.caseSection.hidden).toBe(true);
    expect(s.solution.hidden).toBe(true);
    expect(s.show.textContent).toBe('Show case');
    expect(s.showSolution.textContent).toBe('Show solution');
    expect(s.text('.about')).toMatch(/not yet been verified on a physical FTO/);
    expect(s.text('.about')).toMatch(/big trapezoid/);
  });

  it.each([
    [0, 'Orange on top, grey at the bottom, green at the back'],
    [1, 'Green on top, orange at the bottom, grey at the back'],
    [2, 'Grey on top, green at the bottom, orange at the back'],
  ])('states hold %i, starting from a solved FTO', (hold, colours) => {
    const s = mount(always(1, hold));
    expect(s.text('.hold')).toContain(colours);
    expect(s.text('.hold')).toContain('solved FTO');
    expect(s.text('.hold')).toContain('white centre in your left palm');
  });

  it('announces both the hold and the scramble, since both change', () => {
    const s = mount();
    for (const c of ['.hold', '.scramble']) expect(s.root.querySelector(c)!.getAttribute('aria-live')).toBe('polite');
  });

  it('shows the case number, picture and colour names, and hides them again', () => {
    const s = mount(always(1));
    s.show.click();
    expect(s.caseSection.hidden).toBe(false);
    expect(s.show.textContent).toBe('Hide case');
    expect(s.show.getAttribute('aria-expanded')).toBe('true');
    expect(s.text('.case h2')).toBe('Case 1 of 39');
    const fill = (selector: string) => s.root.querySelector(`.case svg ${selector}`)!.getAttribute('fill');
    expect(fill('[data-face="top"][data-kind="edge"][data-pos="left"]')).toBe(FTO_COLOUR.Grey);
    expect(fill('[data-face="top"][data-kind="tab"][data-pos="left"]')).toBe(FTO_COLOUR.Yellow);
    expect(fill('[data-face="bottom"][data-kind="tab"][data-pos="under"]')).toBe(FTO_COLOUR.Red);
    const [top, bottom] = [...s.root.querySelectorAll('.case .details li')].map((li) => li.textContent);
    expect(top).toBe(
      'Top centre: edges back orange/blue, left grey/yellow, right orange/yellow; triangles front orange, back left grey, back right orange',
    );
    expect(bottom).toBe(
      'Bottom centre: edges left grey/blue, right orange/purple, under grey/red; triangles front orange, under left grey, under right grey',
    );
    const shown = s.caseSection.innerHTML;
    s.show.click();
    expect(s.caseSection.hidden).toBe(true);
    expect(s.show.textContent).toBe('Show case');
    s.show.click();
    expect(s.caseSection.innerHTML).toBe(shown);
  });

  it('shows only the solution alg, independently of the case', () => {
    const s = mount(always(3));
    s.showSolution.click();
    expect(s.solution.hidden).toBe(false);
    expect(s.solution.textContent).toBe("R U' R' U'");
    expect(s.showSolution.textContent).toBe('Hide solution');
    expect(s.caseSection.hidden).toBe(true);
    s.show.click();
    s.showSolution.click();
    expect(s.solution.hidden).toBe(true);
    expect(s.caseSection.hidden).toBe(false);
  });

  it.each(['Next', 'space'])('%s gives one new scramble and hides the case and solution', (how) => {
    // Case 3, then case 7, then case 1 if a second scramble is wrongly made.
    const values = [2.5 / 39, 0, 6.5 / 39, 0.5, 0.5 / 39, 0];
    const s = mount(() => values.shift()!);
    s.show.click();
    s.showSolution.click();
    if (how === 'Next') s.next.click();
    else press(document.body);
    expect(s.text('.scramble')).toBe(FTO_CASES[6].setup);
    expect(s.text('.hold')).toContain('Green on top');
    expect(s.caseSection.hidden).toBe(true);
    expect(s.solution.hidden).toBe(true);
    expect(s.show.textContent).toBe('Show case');
    expect(s.showSolution.textContent).toBe('Show solution');
    s.showSolution.click();
    expect(s.solution.textContent).toBe(FTO_CASES[6].solution);
  });

  it('does not let space also click the focused button, repeat, or fire with a modifier or in the skin menu', () => {
    let calls = 0;
    const random = seeded(5);
    const s = mount(() => (calls++, random()));
    const made = () => calls / 2;
    expect(made()).toBe(1);
    expect(press(s.next).defaultPrevented).toBe(true);
    expect(press(s.next, 'keyup').defaultPrevented).toBe(true);
    expect(made()).toBe(2);
    press(s.next, 'keydown', { repeat: true });
    press(document.body, 'keydown', { ctrlKey: true });
    const menu = document.createElement('div');
    menu.className = 'skin-picker';
    document.body.append(menu);
    expect(press(menu).defaultPrevented).toBe(false);
    expect(made()).toBe(2);
  });

  it('moves focus to the shown case, and back to the button when it goes', () => {
    const s = mount();
    s.show.click();
    expect(document.activeElement).toBe(s.caseSection);
    press(s.caseSection);
    expect(document.activeElement).toBe(s.show);
  });

  it('stops listening for space after cleanup', () => {
    let calls = 0;
    mount(() => (calls++, 0));
    cleanup();
    const before = calls;
    expect(press(document.body).defaultPrevented).toBe(false);
    expect(calls).toBe(before);
  });
});
