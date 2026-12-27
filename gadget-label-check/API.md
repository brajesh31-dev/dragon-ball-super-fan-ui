# Gadget Label Check: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Only five ASCII digits accepted for toy payload; generated six-digit string with deterministic check digit, decorative stripe widths are not a barcode. Generate copies displayed code into validation field; Check validates current independent input. Invalid payload clears stripes and disables Generate but may leave prior summary/validation. No credential, security, product identifier or external verification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#payload` | `HTMLInputElement` | maxlength=5 |
| `#generate` | `HTMLButtonElement` |  |
| `#input` | `HTMLInputElement` | maxlength=6 |
| `#check` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#code` | `HTMLElement` |  |
| `#stripes` | `HTMLDivElement` |  |
| `#validation` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](gadget-label-check.js)
