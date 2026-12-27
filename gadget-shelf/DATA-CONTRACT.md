# Data contract: Gadget Shelf

Two fictional shelves each max six tokens, total nine conserved. Transfer selected kind if available and destination not full; successful transfer snapshots both maps. Undo restores snapshot. Invalid rejected without new history; previous status may persist after valid redraw. No inventory, machinery or real logistics.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shelves` | `HTMLDivElement` |  |
| `#count` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
