# Tasks

Every task is test-first: write the failing tests named in the task, then implement until they pass.

## 1. Keep the screen awake on trainers

- [x] 1.1 Module tests with a fake wake lock: asks when wanted; releases when no longer wanted; releases a lock that arrives after leaving; makes one request at a time; asks again when the page becomes visible, but only if wanted; after a refusal or a withdrawal, asks again on the next tap or key press and not on its own; does nothing, without errors, when the feature is missing. Then add `src/app/wake.ts`
- [x] 1.2 Navigation tests: every trainer in the catalogue wants the screen on; home and not-found don't; moving between trainers keeps the same lock. Then wire the module into the app's entry point
- [x] 1.3 Extend `scripts/check-mobile.cjs`: in Chromium, opening a trainer's address holds a lock without a tap, going home releases it, and opening a trainer again takes a new one
- [x] 1.4 Run `npm test`, `npm run build` and `npm run check:mobile`
- [x] 1.5 Add a line to the README on the behaviour and its limits
