# Fountain Pattern: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Pair count 1–6 produces two symmetric decorative paths per pair. Height/color adjust path geometry and stroke; summary reports total arcs twice pair count. Export current SVG as fountain.svg, not real hydraulic/engineering design or source artwork.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pairs` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#height` | `HTMLInputElement` | type=range, min=40, max=140 |
| `#color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#arcs` | `SVGGElement` |  |
| `#fountain` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](fountain-pattern.js)
