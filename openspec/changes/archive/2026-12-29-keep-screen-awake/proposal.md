# Proposal: keep the screen awake while a trainer is open

## Why

While the user solves on a real puzzle, the phone isn't touched, so it dims and locks and the scramble or case is lost from view. The user wants the phone to stay awake while the trainer is being used.

## What Changes

- While any trainer screen is open and in view, the app asks the browser to keep the screen on, using the browser's Screen Wake Lock feature. This lasts the whole time the trainer is open, with no time limit (user's decision, 2026-12-29).
- Going to the home page or a not-found page lets the screen time out as normal.
- After switching apps or locking the phone, the screen is kept on again once the trainer is back in view.
- If the browser or phone refuses, the trainer works exactly as it does today, with no message.
- Nothing new is shown on screen: no switch, icon or text.

## Capabilities

### New Capabilities

- `screen-wake`: when the app keeps the device's screen on, and what happens when it can't.

### Modified Capabilities

None.

## Impact

- A new small module in `src/app/`, wired in where routes are rendered, so all nine current trainers and any future one get it without changes of their own.
- `scripts/check-mobile.cjs` gains a check in a real browser.
- No change to the trainers, scrambles, skins, server configuration or dependencies.
- Battery: a phone left unattended on a trainer stays lit until the user leaves the trainer, locks the phone, or the phone itself steps in (for example on low battery).

## Out of scope

- An inactivity limit, or a setting to turn this on or off.
- Workarounds for browsers without the feature, such as playing a hidden video.
- Stopping the power button from locking the phone, which a web page can't do.
