# Locker Station: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Six fictional slots, two initial occupied by fixed named franchise values in JS; Assign trimmed unique name only to empty slot. Release snapshots all slots then clears selected slot. Undo restores prior occupants while preserving later assignments, rejects restore if target conflict or old name already elsewhere; blocked undo retains history, successful pops. Assignment itself not undoable. No actual access, security, booking or personal record. Held source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=24 |
| `#slot` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#lockers` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#lockers` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](locker-station.js)
