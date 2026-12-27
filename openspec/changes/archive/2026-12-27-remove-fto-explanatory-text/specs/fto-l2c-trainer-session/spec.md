## REMOVED Requirements

### Requirement: Unverified cases are disclosed
**Reason**: The user wants no explanatory text on the screen.
**Migration**: None; the README keeps the statement.

## ADDED Requirements

### Requirement: No explanatory text
Like the other trainers, the screen SHALL show only the heading, the hold statement, the scramble, the buttons and, when shown, the solution and the case. It SHALL NOT carry notes about the checkpoint, the starting state or how the cases were checked.

#### Scenario: Nothing extra on the screen
- **WHEN** the screen is open, with or without the case shown
- **THEN** no note or description of the case is visible

## MODIFIED Requirements

### Requirement: The case can be revealed
"Show case" SHALL reveal a two-hexagon picture of the case in the chosen hold, drawn as SVG from the data: top hexagon above bottom hexagon; each shows its three edges (sticker colour with an outside tab in the other colour) and three triangles in the data's positions; and "Case N of 39". No other text SHALL be visible with the picture; the colours in words SHALL be the picture's accessible label. While shown the toggle reads "Hide case". It is never disabled.

#### Scenario: Picture matches the data
- **WHEN** the case is revealed for case 1 with Orange on top
- **THEN** the top edge `left` has sticker Grey and tab Yellow, top triangle `backLeft` is Grey, bottom edge `under` has sticker Grey and tab Red, and so on for every position in the data

#### Scenario: Hide and show
- **WHEN** the user selects "Show case", then "Hide case", then "Show case"
- **THEN** the same case is shown each time
