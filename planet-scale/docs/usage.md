# Planet Scale: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Swap defaults to60/30, ratio0.25×. Set both radii30, ratio1.00×. Select r2=60, ratio4.00×. Compare model ratio, not actual visual scaling due responsive SVG.

## Exact native interaction walkthrough

1. Click `#swap`. Expect `#summary` text = `MODEL RADII 60 / 30`; `#ratio` text = `Cyan/orange area ratio: 0.25×`.
2. Fill `#r1` to `30`. Expect `#ratio` text = `Cyan/orange area ratio: 1.00×`.
3. Fill `#r2` to `60`. Expect `#ratio` text = `Cyan/orange area ratio: 4.00×`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Ratio orientation is second (cyan) over first (orange), not larger over smaller. Native bounds positive so no zero division under ordinary controls. Decimal display rounded two places; visual overlap does not change abstract circle areas. No scale measurement, calibration or download.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
