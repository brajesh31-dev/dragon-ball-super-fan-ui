# Orbit Ellipse: visual system and customization

[Stylesheet](../orbit-ellipse.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

SVG viewBox320×240 and bordered rounded panel; track ry and point cx/cy updated natively, original decorative geometry retained. Keep summary and coordinate labels visible; no generated diagram or actual measurements.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Decorative ellipse centered (160,120), horizontal model radius120, vertical radius native20–90. Angle0–360 converted to radians; point offsets x=120cos(angle), y=r sin(angle), with SVG center added. Summary angle and coordinates one decimal. Advance90 modulo360. This is abstract coordinate drawing only, not real orbital mechanics, navigation, flight, physics calibration or engineering guidance.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
