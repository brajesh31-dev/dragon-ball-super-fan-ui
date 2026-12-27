# Friendly Rounds: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Fixed fictional participant names are embedded in JS. Add local round token, winning sample series at two rounds for either participant; both add buttons disable on winner. Undo pops latest, can reopen series; Reset empties. This is benign fictional tally, no real competition, combat, wagering or advice. Held source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#goku` | `HTMLButtonElement` |  |
| `#beerus` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLElement` |  |
| `#b` | `HTMLElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#rounds` | `HTMLOListElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](friendly-rounds.js)
