# Round Table: visual system and customization

[Stylesheet](../round-table.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Decorative table SVG bounded330px with circles around center, textual seat labels below. Colors signal open/occupied but text mirrors state. Preserve existing source and artwork rights, no new art or licensed character duplication.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Six fictional seats with three initialized character presets. Place reads selected guest and zero-based seat index. If target contains a different guest, reject with status. Otherwise clear previous occurrence of same guest across all seats and set target. Rotate cyclically shifts last seat to first; count unchanged. Clear empties all, leaves native selections. Original JS embeds named franchise characters and must remain source-gallery-only. No actual booking or eligibility.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
