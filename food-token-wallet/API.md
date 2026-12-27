# Food Token Wallet: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Fictional budget 15 points, repeated selection allowed. Buttons disable if next cost exceeds budget; used sum and balance derived from selection list. Undo removes latest selection; Restore wallet clears. No payment, dietary choice, purchase or food service.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#menu` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#menu` | `HTMLDivElement` |  |
| `#balance` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](food-token-wallet.js)
