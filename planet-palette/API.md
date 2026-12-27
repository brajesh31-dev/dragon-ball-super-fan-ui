# Planet Palette: native DOM API

[Source](index.html) · [Runtime](planet-palette.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#hue` | input; type=range; min=0; max=359; value=210 | input: set base HSL hue |
| `#sat` | input; type=range; min=0; max=100; value=80 | input: shared saturation |
| `#light` | input; type=range; min=10; max=90; value=50 | input: shared lightness |
| `#swap` | button; no declared attributes | click: add180 modulo360 |
| `#save` | button; no declared attributes | click: local JSON snapshot |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#swatches` (div)
- `#primary` (div)
- `#opposite` (div)
- `#value` (p)
- `#status` (p) role=status

Native hue0–359, saturation0–100, lightness10–90; opposite hue=(h+180) mod360, builds CSS HSL strings with same sat/light for both. Swap writes opposite hue and redraws; second swap restores original. Existing Save serializes numeric hues/sat/light and both CSS strings. No actual planet color science, optics, accessibility certification or image export.

Hue numeric modulo wraps, not color space perceptual compensation. HSL strings are chosen CSS values rather than rendered pixel or material measurement. Save calls draw and serializes current local settings, no external service or actual exported file in audit.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
