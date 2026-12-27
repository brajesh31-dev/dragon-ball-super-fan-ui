# Data contract: Friendly Rounds

Fixed fictional participant names are embedded in JS. Add local round token, winning sample series at two rounds for either participant; both add buttons disable on winner. Undo pops latest, can reopen series; Reset empties. This is benign fictional tally, no real competition, combat, wagering or advice. Held source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLElement` |  |
| `#b` | `HTMLElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#rounds` | `HTMLOListElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
