# Gadget Shelf: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Two fictional shelves each max six tokens, total nine conserved. Transfer selected kind if available and destination not full; successful transfer snapshots both maps. Undo restores snapshot. Invalid rejected without new history; previous status may persist after valid redraw. No inventory, machinery or real logistics.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kind` | `HTMLSelectElement` |  |
| `#display` | `HTMLButtonElement` |  |
| `#storage` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shelves` | `HTMLDivElement` |  |
| `#count` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](gadget-shelf.js)
