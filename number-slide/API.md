# Number Slide: native DOM API

[Source](index.html) · [Runtime](number-slide.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: pop prior board |
| `#reset` | button; no declared attributes | click: fixed sample and empty history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#grid` (div)
- `#result` (p)
- `#status` (p) role=status

Fixed 4×4 puzzle initially blank at position13 with final row [0,13,14,15]. A legal tile is nonzero and Manhattan-adjacent to blank; click stores prior array and swaps. Solved iff exact target sequence1–15 then blank. Summary counts history length (current un-undone moves), Undo pops and can leave solved state. Reset fixed sample and empty history, not a shuffle.

Raw callback assumes enabled legal tile, do not manually invoke disabled buttons. Solved state disables every tile but Undo remains until history empty. Move count reflects undo history, not lifetime attempts. No randomized game or network scoring.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
