# Round Table: actual DOM state and data contract

[Implementation](../round-table.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#guest` | select; no declared attributes | read existing source preset on Place |
| `#seat` | select; no declared attributes | read zero-based seat index on Place |
| `#place` | button; no declared attributes | click: unique guest placement |
| `#rotate` | button; no declared attributes | click: rotate slot array |
| `#clear` | button; no declared attributes | click: empty slot array |

- `#guest`: Goku (`Goku`), Beerus (`Beerus`), Whis (`Whis`), Bulma (`Bulma`)
- `#seat`: 1 (`0`), 2 (`1`), 3 (`2`), 4 (`3`), 5 (`4`), 6 (`5`)

## Declared outputs

- `#summary` (span)
- `#table` (svg)
- `#seats` (g)
- `#labels` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Six fictional seats with three initialized character presets. Place reads selected guest and zero-based seat index. If target contains a different guest, reject with status. Otherwise clear previous occurrence of same guest across all seats and set target. Rotate cyclically shifts last seat to first; count unchanged. Clear empties all, leaves native selections. Original JS embeds named franchise characters and must remain source-gallery-only. No actual booking or eligibility.

## Edge behavior

Seat choices display1–6 but underlying native values0–5. Target already occupied by different guest blocks; same guest can be moved to any open target. Clear only state, not chosen controls; rotation is index shift not real table movement. This component is held from strict package because exact JS contains character names. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
