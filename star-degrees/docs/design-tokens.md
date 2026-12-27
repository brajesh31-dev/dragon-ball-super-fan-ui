# Star Degrees: visual system and customization

[Stylesheet](../star-degrees.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Bordered decorative sky with selected cyan edges and orange circles; original vertex labels and text counts remain. Preserve native button pressed cues and names. Geometry is in arbitrary local SVG units.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Five fixed abstract vertices A–E and seven allowed undirected edges. Each edge button toggles its index in private Set. Draw reconstructs selected lines and vertex labels, counts degree by incrementing both endpoints, including zeros; summary number selected links. Reset clears Set. This is a decorative graph model, not actual stars, navigation, route optimization or real astronomy.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
