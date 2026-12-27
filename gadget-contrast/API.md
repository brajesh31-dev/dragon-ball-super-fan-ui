# Gadget Contrast: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Native two colors, sRGB relative luminance formula and ratio rendered to two decimals. Black and white sets 21:1; Swap exchanges colors while ratio invariant. Summary checks raw ratio>=4.5, not rounded display; only simple normal-text threshold, not full accessibility or WCAG certification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#case` | `HTMLInputElement` | type=color |
| `#label` | `HTMLInputElement` | type=color |
| `#bw` | `HTMLButtonElement` |  |
| `#swap` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#gadget` | `HTMLDivElement` |  |
| `#screen` | `HTMLSpanElement` |  |
| `#ratio` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](gadget-contrast.js)
