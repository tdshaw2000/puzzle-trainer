# trainer-navigation Specification

## Purpose
Organises the app's trainers under the puzzle they belong to, so new puzzles and trainers can be added over time without restructuring navigation.

## Requirements

### Requirement: Trainers are grouped by puzzle
The app SHALL present its trainers grouped by puzzle. Each puzzle lists the trainers that belong to it. The catalogue SHALL contain four puzzles in this order: "4x4", with the trainers "Edge Pairing" and "Last Two Edges" in that order, "5x5", with the trainers "Last Two Centres", "Edge Pairing - Hoya", "Last Three Edges" and "Last Two Edges" in that order, "6x6", with the trainer "Last Two Centres", and "FTO", with the trainer "Last Two Centres".

#### Scenario: Home page lists puzzles and their trainers
- **WHEN** the user opens the app's home page
- **THEN** the page shows a "4x4" puzzle group followed by a "5x5" puzzle group
- **AND** the 5x5 group contains links named "Last Two Centres", "Edge Pairing - Hoya", "Last Three Edges" and "Last Two Edges", in that order
- **AND** the 4x4 group contains links named "Edge Pairing" and "Last Two Edges", in that order

#### Scenario: The 6x6 group
- **WHEN** the user opens the home page
- **THEN** a "6x6" group follows "5x5" and contains a link named "Last Two Centres"

#### Scenario: The FTO group
- **WHEN** the user opens the home page
- **THEN** an "FTO" group follows "6x6" and contains a link named "Last Two Centres"

#### Scenario: Selecting a trainer opens it
- **WHEN** the user selects "Last Three Edges" under "5x5"
- **THEN** the Last Three Edges trainer screen opens
### Requirement: Each trainer has a stable, bookmarkable address
Each trainer SHALL be reachable at an address made of its puzzle and trainer identifiers, and opening that address directly SHALL open the trainer. The 5x5 Last Two Centres trainer SHALL live at `#/5x5/l2c`, the 5x5 Last Three Edges trainer at `#/5x5/l3e`, the 5x5 Last Two Edges trainer at `#/5x5/l2e`, the 4x4 Edge Pairing trainer at `#/4x4/pairing`, the 4x4 Last Two Edges trainer at `#/4x4/l2e`, the 6x6 Last Two Centres trainer at `#/6x6/l2c`, and the FTO Last Two Centres trainer at `#/fto/l2c`.

#### Scenario: Opening the trainer address directly
- **WHEN** the user loads the app at `#/5x5/l3e`
- **THEN** the Last Three Edges trainer screen opens without going through the home page

#### Scenario: Unknown address
- **WHEN** the user loads an address that matches no puzzle or trainer
- **THEN** the app shows a not-found message with a link back to the home page
### Requirement: Trainer screens show where they sit in the hierarchy
Every trainer screen SHALL show its puzzle and trainer names (for example "5x5 › Last Two Centres"), and the puzzle part SHALL lead back to the home page.

#### Scenario: Breadcrumb on the L2C screen
- **WHEN** the Last Two Centres trainer screen is open
- **THEN** it shows "5x5 › Last Two Centres"
- **AND** selecting "5x5" returns to the home page

### Requirement: Every page shows the site title as a link home
Every page of the app (the home page, every trainer screen and the not-found page) SHALL show the title "Puzzle Trainer" at the top, in the same place and style on every page and in every skin. The title SHALL be a link to the home page (`#/`). On the home page the title SHALL be the page's main heading. The title SHALL stay readable and SHALL NOT overlap the skin menu at a 375px-wide viewport.

#### Scenario: Title on a trainer screen leads home
- **WHEN** the 4x4 Last Two Edges trainer screen is open
- **THEN** "Puzzle Trainer" is shown at the top of the page
- **AND** selecting it returns to the home page

#### Scenario: Title on the home page
- **WHEN** the user opens the home page
- **THEN** "Puzzle Trainer" is shown as the page's main heading and is a link to the home page

#### Scenario: Title on the not-found page
- **WHEN** the user loads an address that matches no puzzle or trainer
- **THEN** "Puzzle Trainer" is shown at the top of the page as a link to the home page

#### Scenario: Title at phone width in every skin
- **WHEN** any page is shown at 375px wide in any skin
- **THEN** the title is fully visible, does not overlap the skin menu, and causes no horizontal scrolling
