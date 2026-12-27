# Festival Schedule: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Starts with Garden tour fixed 10:00–11:00. Add trimmed name and same-day interval, rejects missing name/time or end>1440. Displays sorted by start; overlap pair list uses strict half-open comparisons so touching endpoints allowed. Undo removes last added row, preserves initial row. Invalid status can remain after successful draw. No calendar or notification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=35 |
| `#time` | `HTMLInputElement` | type=time |
| `#duration` | `HTMLInputElement` | type=range, min=15, max=120 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#events` | `HTMLDivElement` |  |
| `#conflicts` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](festival-schedule.js)
