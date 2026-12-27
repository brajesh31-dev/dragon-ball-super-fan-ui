# Travel Leg Math: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click Later first row; new first leg Orange moon9 and cumulative9, second Blue planet18 cumulative27. Undo restores original first row Blue planet18. Reset keeps57 total. No route planning or actual kilometers.

## Exact native interaction walkthrough

1. Click `#legs .card:first-child button:nth-of-type(2)`. Expect `#legs .card:first-child h3` text = `Orange moon`; `#legs .card:first-child p` text = `9 units · cumulative 9`; `#summary` text = `57 MODEL UNITS`.
2. Click `#undo`. Expect `#legs .card:first-child h3` text = `Blue planet`; `#summary` text = `57 MODEL UNITS`.
3. Click `#reset`. Expect `#undo` disabled = `True`; `#summary` text = `57 MODEL UNITS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Total invariant under reorder; cumulative intermediates change. Native disabled is the callback guard at bounds, do not manually invoke disabled moves. Export uses ordered array and individual toy distance, not cumulative, real geographic information or calculation of real route. No export executed.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
