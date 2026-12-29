# Design: keep the screen awake

## Context

Every route goes through `renderRoute` in `src/app/router.ts`, which knows whether the page is a trainer. Trainers themselves know nothing about the page around them. The app is served over HTTPS, which the Screen Wake Lock API requires, and no header in `nginx.conf` or the reference Caddy config blocks it.

## Decisions

- **One app-level module, not per trainer.** `src/app/wake.ts` holds the wanted/not-wanted state and the current lock. The entry point tells it whether the current route is a trainer after each render. The alternative, calling it in each trainer's `mount`, repeats the code nine times and is easy to forget for a new trainer.
- **Ask at three moments:** when a trainer opens, when the page becomes visible, and on a tap or key press if no lock is held. The first is enough on Chrome; the last covers Safari, which may require a tap.
- **One request at a time.** If the user leaves while a request is pending, the lock is released as soon as it arrives. Moving between trainers keeps the existing lock.
- **Failures are silent.** Refusals are caught and ignored. There is no timer-based retry, so a phone on battery saver isn't asked over and over.
- **No dependency or video fallback.** Current Chrome, Samsung Internet, Firefox and Safari all support the feature.

## Risks

- A forgotten phone stays lit. Accepted by the user; an inactivity limit could be added later in the same module.
- Tests with a fake lock can't prove a real phone stays lit. The user's own phone is the final check, after deployment.
