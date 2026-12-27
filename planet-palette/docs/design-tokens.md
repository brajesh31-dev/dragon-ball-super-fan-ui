# Planet Palette: visual system and customization

[Stylesheet](../planet-palette.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Two-column swatches with centered white labels/text shadow, blue border and rounded corners. CSS background changes; label contrast needs human review. Preserve numeric readout.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native hue0–359, saturation0–100, lightness10–90; opposite hue=(h+180) mod360, builds CSS HSL strings with same sat/light for both. Swap writes opposite hue and redraws; second swap restores original. Existing Save serializes numeric hues/sat/light and both CSS strings. No actual planet color science, optics, accessibility certification or image export.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
