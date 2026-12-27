# Planet Scale: visual system and customization

[Stylesheet](../planet-scale.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Bordered 320×200 SVG and two circles with mutable radii; fixed center and viewBox stay original. Color plus text identifies each ratio term, preserve labels and responsive layout.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Two native model radius sliders10–70. Changes SVG circle radii r1/r2; output ratio cyan area divided by orange area follows b²/a² because shared π cancels. Initial30/60 gives4.00×. Swap exchanges values. These circles are decorative abstract geometry, not real planet properties, sizes, gravitation, or physical measurement.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
