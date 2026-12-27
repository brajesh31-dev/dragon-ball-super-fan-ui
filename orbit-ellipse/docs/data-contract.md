# Orbit Ellipse: actual DOM state and data contract

[Implementation](../orbit-ellipse.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#angle` | input; type=range; min=0; max=360; value=0 | input: model angle |
| `#radius` | input; type=range; min=20; max=90; value=70 | input: toy vertical radius |
| `#quarter` | button; no declared attributes | click: add90 modulo360 |

No native select options.

## Declared outputs

- `#summary` (span)
- `#orbit` (svg)
- `#track` (ellipse)
- `#point` (circle)
- `#coords` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Decorative ellipse centered (160,120), horizontal model radius120, vertical radius native20–90. Angle0–360 converted to radians; point offsets x=120cos(angle), y=r sin(angle), with SVG center added. Summary angle and coordinates one decimal. Advance90 modulo360. This is abstract coordinate drawing only, not real orbital mechanics, navigation, flight, physics calibration or engineering guidance.

## Edge behavior

Native angle360 is allowed as endpoint; Advance from360 gives90 via modulo. Trigonometric floating calculations rounded to one decimal; near-zero may display signed zero depending angle. No real orbit prediction, real location, guidance, or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
