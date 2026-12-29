# Proposal: alternate R and R' in every FTO Last Two Centres alg

Approved by the user 2026-12-29.

## Why

Cases 37 and 38 turn R the same way several times running, with only a U turn between (`R U R U R`). The user never does this on a real FTO. In the other 37 cases every R is already followed by R' and the reverse.

## What Changes

| Case | | Now | New |
|---|---|---|---|
| 37 | Setup | `R' U R' U R' U' R' U R' U R` | `U' R U R' U' R U' R' U R U' R'` |
| 37 | Solution | `R' U' R U' R U R U' R U' R` | `R U R' U' R U R' U R U' R' U` |
| 38 | Setup | `R' U' R' U' R' U R' U' R' U' R` | `U R U' R' U R U R' U' R U R'` |
| 38 | Solution | `R' U R U R U' R U R U R` | `R U' R' U R U' R' U' R U R' U'` |

Each solution is 12 turns instead of 11. Pictures, case numbers and the other 37 cases stay the same.

## What was checked (in a computer model of the FTO, not on a physical puzzle)

- The model reproduces all 39 existing pictures in all three holds.
- The new setups give exactly the existing pictures for cases 37 and 38 in all three holds, and setup then solution returns to a solved puzzle.
- The new solutions keep the solved centres and the two placed triples. The triples not yet placed at this step end up in different places than with the old algs, so use the new setup with the new solution.
- Rw was searched too, with a U turn between every two R or Rw turns. With R/Rw directions strictly alternating, the shortest solution using Rw is 17 turns. Without strict alternation (only the same turn twice running is barred), none exists up to 13 turns.
