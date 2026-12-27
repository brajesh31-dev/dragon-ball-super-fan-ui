# Festival Bunting: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Repeat 3–10, Point/Swallowtail shape and first-color selector rebuild one SVG path per flag. Alternating flags use fixed cyan; first color applies even index only. Export saves existing SVG outerHTML as festival-bunting.svg, not source illustration. No physical production specification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#repeat` | `HTMLInputElement` | type=range, min=3, max=10 |
| `#shape` | `HTMLSelectElement` |  |
| `#color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flags` | `SVGGElement` |  |
| `#bunting` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](festival-bunting.js)
