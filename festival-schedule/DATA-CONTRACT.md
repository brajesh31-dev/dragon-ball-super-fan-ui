# Data contract: Festival Schedule

Starts with Garden tour fixed 10:00–11:00. Add trimmed name and same-day interval, rejects missing name/time or end>1440. Displays sorted by start; overlap pair list uses strict half-open comparisons so touching endpoints allowed. Undo removes last added row, preserves initial row. Invalid status can remain after successful draw. No calendar or notification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#events` | `HTMLDivElement` |  |
| `#conflicts` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
