# Proposal: FTO Last Two Centres trainer

## Why

The user is learning the Face-Turning Octahedron (FTO) with the Bencisco method and wants to drill its Last Two Centres (L2C) step the way the other puzzles' steps are drilled. They supplied 39 cases (found by a search, not from a published sheet) with setup and solution algs and sticker colours for three holds: `fto_l2c_cases.json` (copy in this folder).

## What Changes

- A new puzzle group "FTO" on the home page, after 6x6, with one trainer "Last Two Centres" at `#/fto/l2c`.
- Each scramble is one of the 39 cases' setup algs (R and U turns only, 3 to 11 moves), applied to a solved FTO. The user reaches the checkpoint (white and back centres solved, triples solved at the back and lower-left of the bottom face, big trapezoid placed) just by doing the setup, so the practice state is exact with no filler.
- The top colour (Orange, Green or Grey) is picked at random each scramble, so the colours change every time. The scramble text is the same for the three holds; only the hold instruction and the pictured colours change.
- Practice loop as on the other L2C trainers: scramble on arrival, "Show case" / "Hide case" toggle, "Show solution" / "Hide solution" toggle, "Next" (also space). Skins apply. No timer or stats.
- "Show case" draws the README's two-hexagon picture as SVG from the JSON: top hexagon (3 edge stickers with outside tabs, 3 triangle stickers) above the bottom hexagon (same), plus "Case N of 39". "Show solution" shows the case's solution alg.
- A short note on the screen states the hold and the checkpoint.

### Hold (from the README)

White centre in the left palm (BL face). The two unsolved centres face the solver: top (U) and bottom (F), meeting point to point; the solved third centre is back right (BR).

| Top colour | Bottom | Back (solved) |
|---|---|---|
| Orange | Grey | Green |
| Green | Orange | Grey |
| Grey | Green | Orange |

Side faces with Orange on top: back-of-top Purple, left Blue, right Yellow, under Red. Other holds: colours from the JSON. Notation: `R`, `U` clockwise seen from outside, `'` anticlockwise.

### Limits to state in the app and the docs

- **Not yet verified on a physical FTO.** The 39 cases and algs were checked only in the author's code model. Case 1 and some long cases (28 to 39) should be tried on a real puzzle before relying on them; the trainer will say so on a small "About these cases" line.
- Solutions are shortest or joint shortest by move count; comfort of turning was not assessed.
- Only this checkpoint (this big-trapezoid placement) is covered; other placements and earlier L2C stages are not.
- A turn of the top face counts as the same case, so each case is shown in one fixed U orientation (see open question 1).

## Out of scope

Timer, stats, learned/unlearned tracking, case selection, alternative algs, other FTO steps.

## Questions put to the user (answered 2026-12-27: the defaults below stand)

1. **U orientation.** Other trainers randomise how the case sits on its faces. Here the JSON pictures one U orientation per case. Default: no randomisation (setup always as listed). Randomising would need the pictures turned too (a 3-fold rotation of top positions), which is doable but is new work and unverified data.
2. **Case selection.** Default: uniform random over all 39, like the other trainers, no way to pick or filter. A "practise only these cases" feature is a possible follow-up.
3. **Repeats.** Default: the same case can come twice in a row, as on the other trainers.
4. **Solution text.** Default: show the JSON solution alg (R/U moves) as is.
