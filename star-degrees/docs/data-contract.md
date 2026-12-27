# Star Degrees: actual DOM state and data contract

[Implementation](../star-degrees.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: clear selected edges |

No native select options.

## Declared outputs

- `#summary` (span)
- `#sky` (svg)
- `#links` (g)
- `#stars` (g)
- `#degrees` (div)
- `#choices` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Five fixed abstract vertices A–E and seven allowed undirected edges. Each edge button toggles its index in private Set. Draw reconstructs selected lines and vertex labels, counts degree by incrementing both endpoints, including zeros; summary number selected links. Reset clears Set. This is a decorative graph model, not actual stars, navigation, route optimization or real astronomy.

## Edge behavior

Degrees count endpoints, not distance, paths or graph connectivity. Graph has fixed allowed edges; no arbitrary connector or physical coordinate output. Empty graph retains all vertices with degree0. No scientific inference or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
