# Star Degrees: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click first edge A–B and second B–C: two links, degrees A1 B2 C1 D0 E0. Turn off first: one link, A0 B1 C1. Reset all zero. No physical map.

## Exact native interaction walkthrough

1. Click `#choices button:first-child`. Expect `#summary` text = `1 LINKS`; `#degrees` text = `A: 1 · B: 1 · C: 0 · D: 0 · E: 0`.
2. Click `#choices button:nth-child(2)`. Expect `#summary` text = `2 LINKS`; `#degrees` text = `A: 1 · B: 2 · C: 1 · D: 0 · E: 0`.
3. Click `#choices button:first-child`. Expect `#summary` text = `1 LINKS`; `#degrees` text = `A: 0 · B: 1 · C: 1 · D: 0 · E: 0`.
4. Click `#reset`. Expect `#summary` text = `0 LINKS`; `#links line` count = `0`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Degrees count endpoints, not distance, paths or graph connectivity. Graph has fixed allowed edges; no arbitrary connector or physical coordinate output. Empty graph retains all vertices with degree0. No scientific inference or export.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
