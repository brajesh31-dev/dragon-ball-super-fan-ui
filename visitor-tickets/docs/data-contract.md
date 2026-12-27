# Visitor Tickets: actual DOM state and data contract

[Implementation](../visitor-tickets.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#gate` | select; no declared attributes | read selected fictional gate on Issue |
| `#size` | input; type=range; min=1; max=5; value=3 | read group count1–5 on Issue |
| `#issue` | button; no declared attributes | click: add if within12 |
| `#undo` | button; no declared attributes | click: cancel latest |
| `#export` | button; no declared attributes | click: local JSON snapshot |

- `#gate`: Blue (`Blue`), Orange (`Orange`)

## Declared outputs

- `#summary` (span)
- `#tickets` (div)
- `#capacity` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private fictional passes array, next ID starts1. Issue reads group size1–5 and gate; if sum of groups plus requested size exceeds12 rejects without adding/incrementing ID. Accepted pass gets next ID, gate and size; summary total visitors and remaining spaces. Undo cancels latest accepted pass but does not decrement next ID. Export current array even empty. No actual admission, ticket purchase, event security or identity.

## Edge behavior

Capacity is fixed twelve toy slots; rejected issue preserves count and ID sequence. Cancel is LIFO and does not reuse ID. Gate affects category, not separate capacity. Export JSON includes local id/gate/size even for empty, no personal records. No actual event or booking.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
