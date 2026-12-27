# Planet Palette: actual DOM state and data contract

[Implementation](../planet-palette.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hue` | input; type=range; min=0; max=359; value=210 | input: set base HSL hue |
| `#sat` | input; type=range; min=0; max=100; value=80 | input: shared saturation |
| `#light` | input; type=range; min=10; max=90; value=50 | input: shared lightness |
| `#swap` | button; no declared attributes | click: add180 modulo360 |
| `#save` | button; no declared attributes | click: local JSON snapshot |

No native select options.

## Declared outputs

- `#summary` (span)
- `#swatches` (div)
- `#primary` (div)
- `#opposite` (div)
- `#value` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native hue0–359, saturation0–100, lightness10–90; opposite hue=(h+180) mod360, builds CSS HSL strings with same sat/light for both. Swap writes opposite hue and redraws; second swap restores original. Existing Save serializes numeric hues/sat/light and both CSS strings. No actual planet color science, optics, accessibility certification or image export.

## Edge behavior

Hue numeric modulo wraps, not color space perceptual compensation. HSL strings are chosen CSS values rather than rendered pixel or material measurement. Save calls draw and serializes current local settings, no external service or actual exported file in audit.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
