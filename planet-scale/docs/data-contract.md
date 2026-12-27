# Planet Scale: actual DOM state and data contract

[Implementation](../planet-scale.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#r1` | input; type=range; min=10; max=70; value=30 | input: first toy radius |
| `#r2` | input; type=range; min=10; max=70; value=60 | input: second toy radius |
| `#swap` | button; no declared attributes | click: exchange native values |

No native select options.

## Declared outputs

- `#summary` (span)
- `#planets` (svg)
- `#p1` (circle)
- `#p2` (circle)
- `#ratio` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two native model radius sliders10–70. Changes SVG circle radii r1/r2; output ratio cyan area divided by orange area follows b²/a² because shared π cancels. Initial30/60 gives4.00×. Swap exchanges values. These circles are decorative abstract geometry, not real planet properties, sizes, gravitation, or physical measurement.

## Edge behavior

Ratio orientation is second (cyan) over first (orange), not larger over smaller. Native bounds positive so no zero division under ordinary controls. Decimal display rounded two places; visual overlap does not change abstract circle areas. No scale measurement, calibration or download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
