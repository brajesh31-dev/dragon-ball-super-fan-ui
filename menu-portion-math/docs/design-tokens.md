# Menu Portion Math: visual system and customization

[Stylesheet](../menu-portion-math.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three .card rows with orange border, bold text and rounded corners. Read category names and units independently of border; review typography at narrow widths. No physical menu or actual portion recommendation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Two fixed fictional menu-card sets A and B, three paper-token categories each. Native range diners1–10 multiplies each category count by selected number; fresh rows show name and units. Default A and4 yields8 rice cards,12 fruit cards,4 dessert cards. Export calls draw to serialize current category name/units pairs as JSON. These are paper counts, not portions of real food, ingredients, nutrition or preparation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
