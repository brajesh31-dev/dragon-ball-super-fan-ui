# Food Memory: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Eight fixed food word tokens; second distinct reveal counts attempt. Correct pair becomes permanently matched; mismatch locks all until Hide mismatch. Hide enabled only at two open mismatched cards, single reveal cannot be hidden. Restart clears open, matched and tries, fixed deck unchanged. No dietary or food-safety advice.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#hide` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](food-memory.js)
