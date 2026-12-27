# Data contract: Food Token Wallet

Fictional budget 15 points, repeated selection allowed. Buttons disable if next cost exceeds budget; used sum and balance derived from selection list. Undo removes latest selection; Restore wallet clears. No payment, dietary choice, purchase or food service.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#menu` | `HTMLDivElement` |  |
| `#balance` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
