# Menu Portion Math: native DOM API

[Source](index.html) · [Runtime](menu-portion-math.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#diners` | input; type=range; min=1; max=10; value=4 | input: multiply fictional paper counts |
| `#menu` | select; no declared attributes | input: choose fixed A/B paper list |
| `#export` | button; no declared attributes | click: local JSON snapshot |

- `#menu`: Festival A (`A`), Festival B (`B`)

Declared output nodes:

- `#summary` (span)
- `#portions` (div)
- `#status` (p) role=status

Two fixed fictional menu-card sets A and B, three paper-token categories each. Native range diners1–10 multiplies each category count by selected number; fresh rows show name and units. Default A and4 yields8 rice cards,12 fruit cards,4 dessert cards. Export calls draw to serialize current category name/units pairs as JSON. These are paper counts, not portions of real food, ingredients, nutrition or preparation.

Multiplication is independent per category; aggregate summary is number of fictional diners, not total card quantities. Native range/select bounds expected; no actual orders, food preparation or serving instructions. Export only current local model and no real records.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
