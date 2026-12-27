# Round Table

![Original fan-inspired decorative folio illustration](assets/round-table.webp)

Arrange fictional dining guest tokens around six circular seats, rotate the complete table, and prevent duplicate assignments.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Six fictional seats with three initialized character presets. Place reads selected guest and zero-based seat index. If target contains a different guest, reject with status. Otherwise clear previous occurrence of same guest across all seats and set target. Rotate cyclically shifts last seat to first; count unchanged. Clear empties all, leaves native selections. Original JS embeds named franchise characters and must remain source-gallery-only. No actual booking or eligibility.

## Worked interaction

Use the existing illustrated source and Rotate default three occupied seats: summary remains3/6 SEATED. Clear seats gives0/6 and every label Open. Rotate empty remains0. Only use authorized original source; fixture deliberately avoids restating franchise character presets.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](round-table.js), [stylesheet](round-table.css) and its source illustration path. This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/dbs-round-table@0.1.0`. This component is held from the strict code-only v0.1.0 candidate because original JS contains named franchise characters. Existing illustrated source and historical neutral stage are unchanged; no new package is offered. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; no publication asserted.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.
