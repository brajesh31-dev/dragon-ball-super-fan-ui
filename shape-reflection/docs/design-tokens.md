# Shape Reflection: visual system and customization

[Stylesheet](../shape-reflection.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Original polygon orange fill and blue outline in bordered plane viewBox280×280, position changes from SVG points attribute. Keep coordinate text beside picture and visible focus cues; no new rendering.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three fixed abstract coordinate pairs (30,50),(80,20),(55,−30). Horizontal reflection negates x, vertical reflection negates y, 90° rotate maps (x,y)→(−y,x), each snapshots prior array before transformation. SVG polygon positions translate around (140,140) with y reversed for screen coordinates. Undo restores prior array; no actual object, map, instrument or fabrication instructions.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
