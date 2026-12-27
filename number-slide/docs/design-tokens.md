# Number Slide: visual system and customization

[Stylesheet](../number-slide.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column square orange tile grid, dark blank state via data-empty, visible numbers and labels. Preserve distinction of disabled blank and legal choices, focus outlines and result message.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed 4×4 puzzle initially blank at position13 with final row [0,13,14,15]. A legal tile is nonzero and Manhattan-adjacent to blank; click stores prior array and swaps. Solved iff exact target sequence1–15 then blank. Summary counts history length (current un-undone moves), Undo pops and can leave solved state. Reset fixed sample and empty history, not a shuffle.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
