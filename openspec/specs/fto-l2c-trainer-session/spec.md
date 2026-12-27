# fto-l2c-trainer-session Specification

## Purpose

Defines the practice loop on the FTO Last Two Centres screen: show a scramble and its hold, let the user reveal (and hide again) the case and the solution, then move on to the next scramble.

## Requirements

### Requirement: A scramble is shown on arrival
Opening the screen SHALL show a fresh scramble in a large readable font with the hold text. The case and solution SHALL be hidden and the toggles read "Show case" and "Show solution".

#### Scenario: Opening the trainer
- **WHEN** the user opens FTO › Last Two Centres
- **THEN** a scramble and the hold are displayed and the case and solution are hidden

### Requirement: The case can be revealed
"Show case" SHALL reveal a two-hexagon picture of the case in the chosen hold, drawn as SVG from the data: top hexagon above bottom hexagon; each shows its three edges (sticker colour with an outside tab in the other colour) and three triangles in the data's positions; and "Case N of 39". No other text SHALL be visible with the picture; the colours in words SHALL be the picture's accessible label. While shown the toggle reads "Hide case". It is never disabled.

#### Scenario: Picture matches the data
- **WHEN** the case is revealed for case 1 with Orange on top
- **THEN** the top edge `left` has sticker Grey and tab Yellow, top triangle `backLeft` is Grey, bottom edge `under` has sticker Grey and tab Red, and so on for every position in the data

#### Scenario: Hide and show
- **WHEN** the user selects "Show case", then "Hide case", then "Show case"
- **THEN** the same case is shown each time

### Requirement: The solution can be shown on demand
"Show solution" SHALL show only the case's solution alg, independent of "Show case"; while shown it reads "Hide solution". Each new scramble starts with it hidden.

#### Scenario: Solution text
- **WHEN** the solution is shown for case 3
- **THEN** it reads `R U' R' U'`

### Requirement: Moving to the next scramble
"Next" and the space bar SHALL show a new scramble with case and solution hidden. One space press produces exactly one scramble, even with the Next button focused, and space inside the skin menu is not Next.

#### Scenario: Next
- **WHEN** the user selects Next or presses space
- **THEN** a new scramble is shown with both toggles reset

### Requirement: No explanatory text
Like the other trainers, the screen SHALL show only the heading, the hold statement, the scramble, the buttons and, when shown, the solution and the case. It SHALL NOT carry notes about the checkpoint, the starting state or how the cases were checked.

#### Scenario: Nothing extra on the screen
- **WHEN** the screen is open, with or without the case shown
- **THEN** no note or description of the case is visible

### Requirement: Usable on a phone
The screen SHALL fit 375px wide with no horizontal scrolling, case and solution both shown.

#### Scenario: Narrow viewport
- **WHEN** viewed 375px wide with case and solution shown
- **THEN** nothing overflows horizontally
