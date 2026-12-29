## MODIFIED Requirements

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
