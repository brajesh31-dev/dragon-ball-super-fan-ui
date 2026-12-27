# Planet Scale: native DOM API

[Source](index.html) · [Runtime](planet-scale.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#r1` | input; type=range; min=10; max=70; value=30 | input: first toy radius |
| `#r2` | input; type=range; min=10; max=70; value=60 | input: second toy radius |
| `#swap` | button; no declared attributes | click: exchange native values |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#planets` (svg)
- `#p1` (circle)
- `#p2` (circle)
- `#ratio` (p)
- `#status` (p) role=status

Two native model radius sliders10–70. Changes SVG circle radii r1/r2; output ratio cyan area divided by orange area follows b²/a² because shared π cancels. Initial30/60 gives4.00×. Swap exchanges values. These circles are decorative abstract geometry, not real planet properties, sizes, gravitation, or physical measurement.

Ratio orientation is second (cyan) over first (orange), not larger over smaller. Native bounds positive so no zero division under ordinary controls. Decimal display rounded two places; visual overlap does not change abstract circle areas. No scale measurement, calibration or download.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
