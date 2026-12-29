# fto-l2c-scramble-generation Specification

## Purpose

Generates FTO scrambles that leave the puzzle in a random case of the Bencisco last two centres step (big trapezoid placed), in a random one of the three holds with white in the left palm.

## Requirements

### Requirement: The 39 cases
The trainer SHALL contain exactly 39 cases, numbered 1 to 39, each with its setup alg, solution alg and sticker colours for the Orange-, Green- and Grey-top holds. They are the supplied data in its order, except that these two cases have their own algs:

| Case | Setup | Solution |
|---|---|---|
| 37 | `U' R U R' U' R U' R' U R U' R'` | `R U R' U' R U R' U R U' R' U` |
| 38 | `U R U' R' U R U R' U' R U R'` | `R U' R' U R U' R' U' R U R' U'` |

Each solution SHALL be the inverse of its setup, and each setup SHALL lead from a solved puzzle to the pictured colours in every hold. In every setup and solution, successive R-face turns SHALL alternate between R and R', ignoring the U turns between them.

#### Scenario: Case data is intact
- **WHEN** the case data is loaded
- **THEN** there are 39 cases with ids 1 to 39, each solution inverts its setup, and each of the three holds has 3 top edges, 3 top triangles, 3 bottom edges and 3 bottom triangles

#### Scenario: Setups lead to the pictures
- **WHEN** a case's setup is applied to a solved puzzle in any of the three holds
- **THEN** the two centres have the colours in the case's data for that hold

#### Scenario: No chained R turns
- **WHEN** the R-face turns of any setup or solution are read in order
- **THEN** no R follows an R, and no R' follows an R'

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
