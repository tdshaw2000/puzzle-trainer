# fto-l2c-scramble-generation Specification

## Purpose

Generates FTO scrambles that leave the puzzle in a random case of the Bencisco last two centres step (big trapezoid placed), in a random one of the three holds with white in the left palm.

## Requirements

### Requirement: The 39 cases
The trainer SHALL contain exactly the 39 cases of the supplied data, numbered 1 to 39 in its order, each with its setup alg, solution alg and sticker colours for the Orange-, Green- and Grey-top holds. Each solution SHALL be the inverse of its setup.

#### Scenario: Case data is intact
- **WHEN** the case data is loaded
- **THEN** there are 39 cases with ids 1 to 39, each solution inverts its setup, and each of the three holds has 3 top edges, 3 top triangles, 3 bottom edges and 3 bottom triangles

### Requirement: A scramble is a case setup
Each scramble SHALL be a case's setup alg exactly as listed (R and U moves only), with no added moves. The case SHALL be chosen uniformly at random from the 39, and the top colour uniformly from Orange, Green and Grey.

#### Scenario: Scramble text
- **WHEN** a scramble is generated for case 7
- **THEN** its text is `R U R' U R U R'`

#### Scenario: Variety
- **WHEN** many scrambles are generated with varied seeds
- **THEN** every case and every top colour appears

### Requirement: The hold is stated as the top colour
Above the scramble the screen SHALL state the hold only as "Top: Orange", "Top: Green" or "Top: Grey", for the chosen top colour. White is always to the left, which the user knows, so the statement SHALL NOT mention it or the bottom and back colours. The picture SHALL show the case in that hold: with Orange, Green or Grey on top the bottom centre is Grey, Orange or Green and the back centre Green, Grey or Orange respectively.

#### Scenario: Orange top
- **WHEN** the top colour is Orange
- **THEN** the hold text reads exactly "Top: Orange"
