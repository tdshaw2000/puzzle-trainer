## MODIFIED Requirements

### Requirement: Trainers are grouped by puzzle
The home page SHALL list groups in this order: "4x4", "5x5", "6x6", "FTO". The FTO group contains "Last Two Centres".

#### Scenario: Home lists FTO
- **WHEN** the user opens the home page
- **THEN** the groups appear in that order and FTO contains a link "Last Two Centres"

### Requirement: Each trainer has a stable, bookmarkable address
The FTO trainer SHALL live at `#/fto/l2c`, opening directly, with breadcrumb "FTO › Last Two Centres".

#### Scenario: Direct address
- **WHEN** the app loads at `#/fto/l2c`
- **THEN** the FTO Last Two Centres screen opens
