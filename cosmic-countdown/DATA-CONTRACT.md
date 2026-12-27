# Data contract: Cosmic Countdown

Native duration 10/20/30 seconds. Start uses performance.now deadline; Pause stores remaining time, Resume starts new deadline, Reset returns current selected duration. A 50ms interval redraws ring and one-decimal remaining even when paused; only actual elapsed time is counted, not ticks. At zero COMPLETE disables Start until Reset. Changing duration resets only when not running. Local countdown, not a real astronomical/event timer.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ring` | `SVGCircleElement` |  |
| `#time` | `SVGTextElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
