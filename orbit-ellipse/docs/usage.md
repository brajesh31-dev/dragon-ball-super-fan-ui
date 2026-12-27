# Orbit Ellipse: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default angle0/radius70 gives120.0, 0.0 model coordinates. Set radius50 with angle0 unchanged; Advance90 yields0.0, 50.0 model coordinates. Reset by reloading. No physical interpretation.

## Exact native interaction walkthrough

1. Fill `#radius` to `50`. Expect `#summary` text = `0°`; `#track` attribute = `50`.
2. Click `#quarter`. Expect `#summary` text = `90°`; `#coords` text = `0.0, 50.0 model coordinates`.
3. Fill `#angle` to `0`. Expect `#summary` text = `0°`; `#coords` text = `120.0, 0.0 model coordinates`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native angle360 is allowed as endpoint; Advance from360 gives90 via modulo. Trigonometric floating calculations rounded to one decimal; near-zero may display signed zero depending angle. No real orbit prediction, real location, guidance, or export.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
