# Number Slide: actual DOM state and data contract

[Implementation](../number-slide.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: pop prior board |
| `#reset` | button; no declared attributes | click: fixed sample and empty history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#grid` (div)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed 4×4 puzzle initially blank at position13 with final row [0,13,14,15]. A legal tile is nonzero and Manhattan-adjacent to blank; click stores prior array and swaps. Solved iff exact target sequence1–15 then blank. Summary counts history length (current un-undone moves), Undo pops and can leave solved state. Reset fixed sample and empty history, not a shuffle.

## Edge behavior

Raw callback assumes enabled legal tile, do not manually invoke disabled buttons. Solved state disables every tile but Undo remains until history empty. Move count reflects undo history, not lifetime attempts. No randomized game or network scoring.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
