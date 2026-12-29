# screen-wake Specification

## Purpose

Says when the app keeps the device's screen on, and what happens when it can't.

## Requirements

### Requirement: The screen stays on while a trainer is open
While any trainer screen is open and visible, the app SHALL ask the device to keep its screen on, without the user having to switch anything on. It SHALL NOT apply a time limit. This SHALL apply to every trainer in the catalogue, including ones added later.

#### Scenario: Solving without touching the phone
- **WHEN** a trainer is open on a device that allows the screen to be kept on
- **AND** the user doesn't touch the device for longer than its normal screen timeout
- **THEN** the screen does not dim or lock

#### Scenario: Opening a trainer from its address
- **WHEN** the user loads the app directly at a trainer's address
- **THEN** the app asks for the screen to be kept on without waiting for a tap

#### Scenario: Moving from one trainer to another
- **WHEN** the user goes from one trainer to another
- **THEN** the screen is still kept on

### Requirement: The screen times out normally away from trainers
The app SHALL stop keeping the screen on when the user leaves a trainer for a page that is not a trainer, and SHALL NOT keep it on from the home page or the not-found page.

#### Scenario: Going back to the home page
- **WHEN** the user goes from a trainer to the home page
- **THEN** the app no longer keeps the screen on

#### Scenario: Leaving before the request is answered
- **WHEN** the user leaves a trainer for the home page before the device has answered the request
- **THEN** the screen is not kept on once the answer arrives

### Requirement: Keeping the screen on resumes when the trainer is back in view
The device stops keeping the screen on when the app is hidden. When a trainer comes back into view, the app SHALL ask again.

#### Scenario: Switching apps and back
- **WHEN** a trainer is open, and the user switches to another app and then returns
- **THEN** the app asks again for the screen to be kept on

#### Scenario: Returning to the home page
- **WHEN** the home page is open, and the user switches to another app and then returns
- **THEN** the app does not ask for the screen to be kept on

### Requirement: Trainers work unchanged when the screen can't be kept on
If the browser lacks the feature, or the device refuses or withdraws it, the trainer SHALL keep working as normal and SHALL NOT show an error or message. If the feature exists but the screen is not being kept on, the app SHALL ask again on the user's next tap or key press in a trainer. It SHALL NOT retry repeatedly on its own.

#### Scenario: Browser without the feature
- **WHEN** a trainer is opened in a browser that can't keep the screen on
- **THEN** the trainer works as normal and shows no message

#### Scenario: Browser that needs a tap first
- **WHEN** the browser refuses the request made as the trainer opens
- **AND** the user then taps anywhere on the page
- **THEN** the app asks again

#### Scenario: Device withdraws it
- **WHEN** the device stops keeping the screen on while a trainer is in view, for example because battery saver turned on
- **THEN** the trainer keeps working and shows no message
- **AND** the app asks again only on the user's next tap or key press, or when the trainer next comes back into view
