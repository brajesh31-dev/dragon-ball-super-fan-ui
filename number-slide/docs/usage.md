# Number Slide: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

From fresh puzzle, click tile13, then14, then15 through their current positions; result Solved! and3 MOVES. All tiles disabled. Undo restores preceding arrangement and2 MOVES. Reset returns0 MOVES.

## Exact native interaction walkthrough

1. Click `#grid button:nth-child(14)`. Expect `#summary` text = `1 MOVES`; `#result` text = `Move an adjacent tile`.
2. Click `#grid button:nth-child(15)`. Expect `#summary` text = `2 MOVES`.
3. Click `#grid button:nth-child(16)`. Expect `#result` text = `Solved!`; `#summary` text = `3 MOVES`; `#grid button:disabled` count = `16`.
4. Click `#undo`. Expect `#summary` text = `2 MOVES`; `#result` text = `Move an adjacent tile`.
5. Click `#reset`. Expect `#summary` text = `0 MOVES`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Raw callback assumes enabled legal tile, do not manually invoke disabled buttons. Solved state disables every tile but Undo remains until history empty. Move count reflects undo history, not lifetime attempts. No randomized game or network scoring.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
