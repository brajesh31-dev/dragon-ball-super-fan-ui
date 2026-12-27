# Pixel Clues: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

From blank, fill cells1,2,6,7,11,16 yielding row counts2,2,1,1 and columns1,2,2,1. Result All clues match! Undo removes last filled cell and returns mismatch. Clear returns0 filled.

## Exact native interaction walkthrough

1. Click `#grid button:nth-of-type(1)`. Expect `#summary` text = `1 FILLED`.
2. Click `#grid button:nth-of-type(2)`. Expect `#summary` text = `2 FILLED`.
3. Click `#grid button:nth-of-type(6)`. Expect `#summary` text = `3 FILLED`.
4. Click `#grid button:nth-of-type(7)`. Expect `#summary` text = `4 FILLED`.
5. Click `#grid button:nth-of-type(11)`. Expect `#summary` text = `5 FILLED`.
6. Click `#grid button:nth-of-type(16)`. Expect `#summary` text = `6 FILLED`; `#result` text = `All clues match!`.
7. Click `#undo`. Expect `#summary` text = `5 FILLED`; `#result` text = `Match row and column totals`.
8. Click `#reset`. Expect `#summary` text = `0 FILLED`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Completed puzzle remains editable; matching totals only, not a unique arrangement or proof. Undo tracks every toggle, reset discards history. Counts include all four rows/columns. No actual classification, investigation or download.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
