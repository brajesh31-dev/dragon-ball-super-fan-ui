# Pixel Clues: actual DOM state and data contract

[Implementation](../pixel-clues.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore prior binary grid |
| `#reset` | button; no declared attributes | click: empty and clear history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#grid` (div)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private 4×4 binary grid, target row totals2,2,1,1 and columns1,2,2,1. Each activation snapshots previous array and toggles cell. Draw computes row/column progress and tests equality for all totals; many valid patterns can satisfy, not a specific hidden image. Summary count filled. Undo restores prior snapshot; Reset empty and clears history.

## Edge behavior

Completed puzzle remains editable; matching totals only, not a unique arrangement or proof. Undo tracks every toggle, reset discards history. Counts include all four rows/columns. No actual classification, investigation or download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
