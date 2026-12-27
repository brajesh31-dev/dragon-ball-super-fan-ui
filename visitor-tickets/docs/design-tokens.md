# Visitor Tickets: visual system and customization

[Stylesheet](../visitor-tickets.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Dashed ticket card border with gate-specific blue/orange background and text ID/group. Keep category names and numeric capacity; style does not certify official pass or admission. No new artwork or download.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private fictional passes array, next ID starts1. Issue reads group size1–5 and gate; if sum of groups plus requested size exceeds12 rejects without adding/incrementing ID. Accepted pass gets next ID, gate and size; summary total visitors and remaining spaces. Undo cancels latest accepted pass but does not decrement next ID. Export current array even empty. No actual admission, ticket purchase, event security or identity.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
