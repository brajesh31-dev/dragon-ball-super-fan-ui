# Round Table: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Use the existing illustrated source and Rotate default three occupied seats: summary remains3/6 SEATED. Clear seats gives0/6 and every label Open. Rotate empty remains0. Only use authorized original source; fixture deliberately avoids restating franchise character presets.

## Exact native interaction walkthrough

1. Click `#rotate`. Expect `#summary` text = `3/6 SEATED`; `#seats circle` count = `6`.
2. Click `#clear`. Expect `#summary` text = `0/6 SEATED`; `#labels` text = `1: Open · 2: Open · 3: Open · 4: Open · 5: Open · 6: Open`.
3. Click `#rotate`. Expect `#summary` text = `0/6 SEATED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Seat choices display1–6 but underlying native values0–5. Target already occupied by different guest blocks; same guest can be moved to any open target. Clear only state, not chosen controls; rotation is index shift not real table movement. This component is held from strict package because exact JS contains character names. No export.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
