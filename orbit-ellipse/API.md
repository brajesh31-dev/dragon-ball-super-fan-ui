# Orbit Ellipse: native DOM API

[Source](index.html) · [Runtime](orbit-ellipse.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#angle` | input; type=range; min=0; max=360; value=0 | input: model angle |
| `#radius` | input; type=range; min=20; max=90; value=70 | input: toy vertical radius |
| `#quarter` | button; no declared attributes | click: add90 modulo360 |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#orbit` (svg)
- `#track` (ellipse)
- `#point` (circle)
- `#coords` (p)
- `#status` (p) role=status

Decorative ellipse centered (160,120), horizontal model radius120, vertical radius native20–90. Angle0–360 converted to radians; point offsets x=120cos(angle), y=r sin(angle), with SVG center added. Summary angle and coordinates one decimal. Advance90 modulo360. This is abstract coordinate drawing only, not real orbital mechanics, navigation, flight, physics calibration or engineering guidance.

Native angle360 is allowed as endpoint; Advance from360 gives90 via modulo. Trigonometric floating calculations rounded to one decimal; near-zero may display signed zero depending angle. No real orbit prediction, real location, guidance, or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
