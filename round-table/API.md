# Round Table: native DOM API

[Source](index.html) · [Runtime](round-table.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#guest` | select; no declared attributes | read existing source preset on Place |
| `#seat` | select; no declared attributes | read zero-based seat index on Place |
| `#place` | button; no declared attributes | click: unique guest placement |
| `#rotate` | button; no declared attributes | click: rotate slot array |
| `#clear` | button; no declared attributes | click: empty slot array |

- `#guest`: Goku (`Goku`), Beerus (`Beerus`), Whis (`Whis`), Bulma (`Bulma`)
- `#seat`: 1 (`0`), 2 (`1`), 3 (`2`), 4 (`3`), 5 (`4`), 6 (`5`)

Declared output nodes:

- `#summary` (span)
- `#table` (svg)
- `#seats` (g)
- `#labels` (p)
- `#status` (p) role=status

Six fictional seats with three initialized character presets. Place reads selected guest and zero-based seat index. If target contains a different guest, reject with status. Otherwise clear previous occurrence of same guest across all seats and set target. Rotate cyclically shifts last seat to first; count unchanged. Clear empties all, leaves native selections. Original JS embeds named franchise characters and must remain source-gallery-only. No actual booking or eligibility.

Seat choices display1–6 but underlying native values0–5. Target already occupied by different guest blocks; same guest can be moved to any open target. Clear only state, not chosen controls; rotation is index shift not real table movement. This component is held from strict package because exact JS contains character names. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
