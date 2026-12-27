# Menu Portion Math: actual DOM state and data contract

[Implementation](../menu-portion-math.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#diners` | input; type=range; min=1; max=10; value=4 | input: multiply fictional paper counts |
| `#menu` | select; no declared attributes | input: choose fixed A/B paper list |
| `#export` | button; no declared attributes | click: local JSON snapshot |

- `#menu`: Festival A (`A`), Festival B (`B`)

## Declared outputs

- `#summary` (span)
- `#portions` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two fixed fictional menu-card sets A and B, three paper-token categories each. Native range diners1–10 multiplies each category count by selected number; fresh rows show name and units. Default A and4 yields8 rice cards,12 fruit cards,4 dessert cards. Export calls draw to serialize current category name/units pairs as JSON. These are paper counts, not portions of real food, ingredients, nutrition or preparation.

## Edge behavior

Multiplication is independent per category; aggregate summary is number of fictional diners, not total card quantities. Native range/select bounds expected; no actual orders, food preparation or serving instructions. Export only current local model and no real records.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
