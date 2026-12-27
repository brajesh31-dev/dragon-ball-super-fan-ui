# Travel Leg Math: visual system and customization

[Stylesheet](../travel-leg-math.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Rounded card stack with blue left border and paired reorder buttons. Preserve step order, cumulative text, disabled state and focus cues; no geographic visualization or actual travel imagery.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed toy itinerary labels with invented units18,9,24,6. Each Earlier/Later moves row one position by swap, snapshot previous array; draw recalculates cumulative ordered sum. Total always57 model units. Undo restores previous ordering; Reset original order and clears history. Existing export writes ordered name/distance pairs local JSON. No actual travel, route, distance, transport or navigation service.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
