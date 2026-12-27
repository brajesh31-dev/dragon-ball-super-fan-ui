# Moon Wheel: actual DOM state and data contract

[Implementation](../moon-wheel.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#phase` | input; type=range; min=0; max=8; value=2 | input: choose toy phase index0–8 |
| `#next` | button; no declared attributes | click: increment modulo8 |
| `#reset` | button; no declared attributes | click: set0 |

No native select options.

## Declared outputs

- `#summary` (span)
- `#phases` (div)
- `#illum` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native range index0–8, with eight choice buttons indices0–7 and duplicate New label at index8. A toy percentage uses (1−cos(nπ/4))/2 times100 rounded one decimal, and displays fixed decorative name. Selection uses n mod8; Next increments then wraps modulo8; Reset returns0. No calendar dates, real moon illumination, astronomy prediction or navigation.

## Edge behavior

Index8 shares visual choice0 but is an actual native endpoint; Next from8 becomes1 rather than0. Choice button New writes0. Formula is a decorative periodic model, not real ephemeris, time/date or observation. No download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
