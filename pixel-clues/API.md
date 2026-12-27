# Pixel Clues: native DOM API

[Source](index.html) · [Runtime](pixel-clues.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore prior binary grid |
| `#reset` | button; no declared attributes | click: empty and clear history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#grid` (div)
- `#result` (p)
- `#status` (p) role=status

Private 4×4 binary grid, target row totals2,2,1,1 and columns1,2,2,1. Each activation snapshots previous array and toggles cell. Draw computes row/column progress and tests equality for all totals; many valid patterns can satisfy, not a specific hidden image. Summary count filled. Undo restores prior snapshot; Reset empty and clears history.

Completed puzzle remains editable; matching totals only, not a unique arrangement or proof. Undo tracks every toggle, reset discards history. Counts include all four rows/columns. No actual classification, investigation or download.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
