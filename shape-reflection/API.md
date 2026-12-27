# Shape Reflection: native DOM API

[Source](index.html) · [Runtime](shape-reflection.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#flip-x` | button; no declared attributes | click: negate abstract x |
| `#flip-y` | button; no declared attributes | click: negate abstract y |
| `#rotate` | button; no declared attributes | click: toy 90-degree coordinate transform |
| `#undo` | button; no declared attributes | click: previous coordinate snapshot |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#plane` (svg)
- `#shape` (polygon)
- `#coords` (p)
- `#status` (p) role=status

Three fixed abstract coordinate pairs (30,50),(80,20),(55,−30). Horizontal reflection negates x, vertical reflection negates y, 90° rotate maps (x,y)→(−y,x), each snapshots prior array before transformation. SVG polygon positions translate around (140,140) with y reversed for screen coordinates. Undo restores prior array; no actual object, map, instrument or fabrication instructions.

Transform order matters; operations act on current coordinates, not fixed original points. Undo handles snapshots, no reset button; reload fresh sample. SVG y inversion is visual coordinate mapping, not navigation or engineering calibration. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
