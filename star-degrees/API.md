# Star Degrees: native DOM API

[Source](index.html) · [Runtime](star-degrees.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: clear selected edges |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#sky` (svg)
- `#links` (g)
- `#stars` (g)
- `#degrees` (div)
- `#choices` (div)
- `#status` (p) role=status

Five fixed abstract vertices A–E and seven allowed undirected edges. Each edge button toggles its index in private Set. Draw reconstructs selected lines and vertex labels, counts degree by incrementing both endpoints, including zeros; summary number selected links. Reset clears Set. This is a decorative graph model, not actual stars, navigation, route optimization or real astronomy.

Degrees count endpoints, not distance, paths or graph connectivity. Graph has fixed allowed edges; no arbitrary connector or physical coordinate output. Empty graph retains all vertices with degree0. No scientific inference or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
