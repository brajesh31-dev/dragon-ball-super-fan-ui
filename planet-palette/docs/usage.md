# Planet Palette: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default210/30,80% sat,50% light. Swap shows30/210. Set saturation40; selected hue remains30 and sat changes both. Set lightness70; read exact summary value. No palette download in review.

## Exact native interaction walkthrough

1. Click `#swap`. Expect `#value` text = `30° / 210° · 80% saturation · 50% lightness`; `#hue` value = `30`.
2. Fill `#sat` to `40`. Expect `#value` text = `30° / 210° · 40% saturation · 50% lightness`.
3. Fill `#light` to `70`. Expect `#value` text = `30° / 210° · 40% saturation · 70% lightness`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Hue numeric modulo wraps, not color space perceptual compensation. HSL strings are chosen CSS values rather than rendered pixel or material measurement. Save calls draw and serializes current local settings, no external service or actual exported file in audit.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
