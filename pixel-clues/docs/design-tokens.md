# Pixel Clues: visual system and customization

[Stylesheet](../pixel-clues.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

5-column grid includes clue labels along top/left and square cells; pale blue versus orange based on data-filled. Preserve symbols, text counts and focus cues independent of color.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private 4×4 binary grid, target row totals2,2,1,1 and columns1,2,2,1. Each activation snapshots previous array and toggles cell. Draw computes row/column progress and tests equality for all totals; many valid patterns can satisfy, not a specific hidden image. Summary count filled. Undo restores prior snapshot; Reset empty and clears history.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
