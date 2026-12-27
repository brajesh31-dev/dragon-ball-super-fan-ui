# Shape Reflection: actual DOM state and data contract

[Implementation](../shape-reflection.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#flip-x` | button; no declared attributes | click: negate abstract x |
| `#flip-y` | button; no declared attributes | click: negate abstract y |
| `#rotate` | button; no declared attributes | click: toy 90-degree coordinate transform |
| `#undo` | button; no declared attributes | click: previous coordinate snapshot |

No native select options.

## Declared outputs

- `#summary` (span)
- `#plane` (svg)
- `#shape` (polygon)
- `#coords` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three fixed abstract coordinate pairs (30,50),(80,20),(55,−30). Horizontal reflection negates x, vertical reflection negates y, 90° rotate maps (x,y)→(−y,x), each snapshots prior array before transformation. SVG polygon positions translate around (140,140) with y reversed for screen coordinates. Undo restores prior array; no actual object, map, instrument or fabrication instructions.

## Edge behavior

Transform order matters; operations act on current coordinates, not fixed original points. Undo handles snapshots, no reset button; reload fresh sample. SVG y inversion is visual coordinate mapping, not navigation or engineering calibration. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
