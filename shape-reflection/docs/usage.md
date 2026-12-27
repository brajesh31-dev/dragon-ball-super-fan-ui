# Shape Reflection: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Reflect horizontal first: (-30, 50), (-80, 20), (-55, -30). Reflect vertical: (-30,-50),(-80,-20),(-55,30). Undo returns after first reflection. Undo again returns original values. No real-world geometry measurement.

## Exact native interaction walkthrough

1. Click `#flip-x`. Expect `#coords` text = `(-30, 50) · (-80, 20) · (-55, -30)`.
2. Click `#flip-y`. Expect `#coords` text = `(-30, -50) · (-80, -20) · (-55, 30)`.
3. Click `#undo`. Expect `#coords` text = `(-30, 50) · (-80, 20) · (-55, -30)`.
4. Click `#undo`. Expect `#coords` text = `(30, 50) · (80, 20) · (55, -30)`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Transform order matters; operations act on current coordinates, not fixed original points. Undo handles snapshots, no reset button; reload fresh sample. SVG y inversion is visual coordinate mapping, not navigation or engineering calibration. No export.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
