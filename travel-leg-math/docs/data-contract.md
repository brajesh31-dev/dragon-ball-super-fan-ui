# Travel Leg Math: actual DOM state and data contract

[Implementation](../travel-leg-math.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: pop reorder snapshot |
| `#reset` | button; no declared attributes | click: restore fixed list/history |
| `#save` | button; no declared attributes | click: local JSON ordered names/distances |

No native select options.

## Declared outputs

- `#summary` (span)
- `#legs` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed toy itinerary labels with invented units18,9,24,6. Each Earlier/Later moves row one position by swap, snapshot previous array; draw recalculates cumulative ordered sum. Total always57 model units. Undo restores previous ordering; Reset original order and clears history. Existing export writes ordered name/distance pairs local JSON. No actual travel, route, distance, transport or navigation service.

## Edge behavior

Total invariant under reorder; cumulative intermediates change. Native disabled is the callback guard at bounds, do not manually invoke disabled moves. Export uses ordered array and individual toy distance, not cumulative, real geographic information or calculation of real route. No export executed.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
