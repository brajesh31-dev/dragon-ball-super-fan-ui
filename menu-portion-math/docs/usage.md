# Menu Portion Math: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set diners5: A first row10 and summary5 MODEL DINERS. Choose Festival B for15 paper noodle cards,5 fruit cards,10 drink cards. Set diners2 to see six, two, four cards.

## Exact native interaction walkthrough

1. Fill `#diners` to `5`. Expect `#summary` text = `5 MODEL DINERS`; `#portions .card:first-child` text = `Paper rice cards · 10`.
2. Select `#menu` to `B`. Expect `#portions .card:first-child` text = `Paper noodle cards · 15`; `#portions .card:last-child` text = `Paper drink cards · 10`.
3. Fill `#diners` to `2`. Expect `#summary` text = `2 MODEL DINERS`; `#portions .card:first-child` text = `Paper noodle cards · 6`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Multiplication is independent per category; aggregate summary is number of fictional diners, not total card quantities. Native range/select bounds expected; no actual orders, food preparation or serving instructions. Export only current local model and no real records.

This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
