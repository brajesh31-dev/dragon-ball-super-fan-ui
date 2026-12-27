# Festival Postcard: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Event, guest, date and accent values mirror literal text or SVG fill; summary always FICTIONAL INVITATION even if empty fields. Export local festival-postcard.svg is current DOM SVG outerHTML, not sending invitations or source WebP. Existing branded guest default is in source HTML, not exact generic JS/CSS; excluded from new package.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#event` | `HTMLInputElement` | maxlength=20 |
| `#name` | `HTMLInputElement` | maxlength=20 |
| `#day` | `HTMLInputElement` | type=date |
| `#color` | `HTMLSelectElement` |  |
| `#export` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#postcard` | `SVGSVGElement` |  |
| `#title` | `SVGTextElement` |  |
| `#guest` | `SVGTextElement` |  |
| `#date` | `SVGTextElement` |  |
| `#accent` | `SVGRectElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](festival-postcard.js)
