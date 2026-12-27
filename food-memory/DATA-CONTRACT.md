# Data contract: Food Memory

Eight fixed food word tokens; second distinct reveal counts attempt. Correct pair becomes permanently matched; mismatch locks all until Hide mismatch. Hide enabled only at two open mismatched cards, single reveal cannot be hidden. Restart clears open, matched and tries, fixed deck unchanged. No dietary or food-safety advice.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
