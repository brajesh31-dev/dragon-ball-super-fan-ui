# Data contract: Festival Checklist

Starts with two tasks, one complete. Add trims nonempty text and appends incomplete task; duplicates allowed, input remains. Incomplete only filters display but progress and exported array use all records. Clear completion resets done flags not tasks or filter. Export festival-tasks.json array of name/done records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#list` | `HTMLDivElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#progress-text` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
