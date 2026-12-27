# Travel Leg Math: native DOM API

[Source](index.html) · [Runtime](travel-leg-math.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: pop reorder snapshot |
| `#reset` | button; no declared attributes | click: restore fixed list/history |
| `#save` | button; no declared attributes | click: local JSON ordered names/distances |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#legs` (div)
- `#status` (p) role=status

Four fixed toy itinerary labels with invented units18,9,24,6. Each Earlier/Later moves row one position by swap, snapshot previous array; draw recalculates cumulative ordered sum. Total always57 model units. Undo restores previous ordering; Reset original order and clears history. Existing export writes ordered name/distance pairs local JSON. No actual travel, route, distance, transport or navigation service.

Total invariant under reorder; cumulative intermediates change. Native disabled is the callback guard at bounds, do not manually invoke disabled moves. Export uses ordered array and individual toy distance, not cumulative, real geographic information or calculation of real route. No export executed.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
