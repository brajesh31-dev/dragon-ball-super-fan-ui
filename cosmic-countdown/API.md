# Cosmic Countdown: native DOM API

The existing IDs and native input/change/click handlers are the interface, not a custom element or JS SDK.

Native duration 10/20/30 seconds. Start uses performance.now deadline; Pause stores remaining time, Resume starts new deadline, Reset returns current selected duration. A 50ms interval redraws ring and one-decimal remaining even when paused; only actual elapsed time is counted, not ticks. At zero COMPLETE disables Start until Reset. Changing duration resets only when not running. Local countdown, not a real astronomical/event timer.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#duration` | `HTMLSelectElement` |  |
| `#start` | `HTMLButtonElement` |  |
| `#pause` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ring` | `SVGCircleElement` |  |
| `#time` | `SVGTextElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes can be replaced by draw; avoid holding stale references. Direct value assignment does not dispatch the actual native event. Document-wide selectors require compatible unique markup and independent document isolation.

[Exact contract](contracts/component.json) · [Source-only type map](types/component.d.ts) · [Script](cosmic-countdown.js)
