# Moon Wheel: native DOM API

[Source](index.html) · [Runtime](moon-wheel.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#phase` | input; type=range; min=0; max=8; value=2 | input: choose toy phase index0–8 |
| `#next` | button; no declared attributes | click: increment modulo8 |
| `#reset` | button; no declared attributes | click: set0 |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#phases` (div)
- `#illum` (p)
- `#status` (p) role=status

Native range index0–8, with eight choice buttons indices0–7 and duplicate New label at index8. A toy percentage uses (1−cos(nπ/4))/2 times100 rounded one decimal, and displays fixed decorative name. Selection uses n mod8; Next increments then wraps modulo8; Reset returns0. No calendar dates, real moon illumination, astronomy prediction or navigation.

Index8 shares visual choice0 but is an actual native endpoint; Next from8 becomes1 rather than0. Choice button New writes0. Formula is a decorative periodic model, not real ephemeris, time/date or observation. No download.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
