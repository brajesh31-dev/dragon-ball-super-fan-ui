# Festival Checklist: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Starts with two tasks, one complete. Add trims nonempty text and appends incomplete task; duplicates allowed, input remains. Incomplete only filters display but progress and exported array use all records. Clear completion resets done flags not tasks or filter. Export festival-tasks.json array of name/done records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#task` | `HTMLInputElement` | maxlength=40 |
| `#add` | `HTMLButtonElement` |  |
| `#todo` | `HTMLInputElement` | type=checkbox |
| `#clear` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#list` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#list` | `HTMLDivElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#progress-text` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](festival-checklist.js)
