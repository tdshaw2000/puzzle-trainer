# Tasks

Every task is test-first.

## 1. Data and scramble
- [x] 1.1 Tests then loader: 39 cases, inverse property, 3+3+3+3 positions per view, three holds' back/bottom colours per the table
- [x] 1.2 Tests then `generateFtoScramble`: text equals setup, uniform coverage over seeds, colours from the three holds

## 2. Picture and screen
- [x] 2.1 Tests then `renderFtoCase`: two hexagons, 6 stickers each, 3 tabs each, positions and colours match the JSON for every case and hold
- [x] 2.2 DOM tests then `mountFtoL2C`: arrival, toggles, solution text, Next and space, disclosure note, cleanup of listeners
- [x] 2.3 Styles for the screen and picture; skins checked (Minimal, Dark, DOS, Mario, Monkey, VHS)

## 3. Navigation and wrap-up
- [x] 3.1 Tests then registry: FTO group last, `#/fto/l2c`, breadcrumb, title
- [x] 3.2 Extend `scripts/check-mobile.cjs` to the FTO screen at 375px; README updated; `npm test`, `npm run build`, `npm run check:mobile`
- [x] 3.3 Reviewer subagent reviews the code; address findings; merge (deploys); archive into `openspec/specs`
