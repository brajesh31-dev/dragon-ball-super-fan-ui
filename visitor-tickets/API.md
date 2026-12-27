# Visitor Tickets: native DOM API

[Source](index.html) · [Runtime](visitor-tickets.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#gate` | select; no declared attributes | read selected fictional gate on Issue |
| `#size` | input; type=range; min=1; max=5; value=3 | read group count1–5 on Issue |
| `#issue` | button; no declared attributes | click: add if within12 |
| `#undo` | button; no declared attributes | click: cancel latest |
| `#export` | button; no declared attributes | click: local JSON snapshot |

- `#gate`: Blue (`Blue`), Orange (`Orange`)

Declared output nodes:

- `#summary` (span)
- `#tickets` (div)
- `#capacity` (p)
- `#status` (p) role=status

Private fictional passes array, next ID starts1. Issue reads group size1–5 and gate; if sum of groups plus requested size exceeds12 rejects without adding/incrementing ID. Accepted pass gets next ID, gate and size; summary total visitors and remaining spaces. Undo cancels latest accepted pass but does not decrement next ID. Export current array even empty. No actual admission, ticket purchase, event security or identity.

Capacity is fixed twelve toy slots; rejected issue preserves count and ID sequence. Cancel is LIFO and does not reuse ID. Gate affects category, not separate capacity. Export JSON includes local id/gate/size even for empty, no personal records. No actual event or booking.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
