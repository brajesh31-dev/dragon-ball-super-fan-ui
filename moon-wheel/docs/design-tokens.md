# Moon Wheel: visual system and customization

[Stylesheet](../moon-wheel.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Phases grid four columns with pale buttons on dark blue, selected orange via data-selected; preserve text/aria-pressed. Numeric display centered. Review touch targets and names at narrow widths, not a real sky chart.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native range index0–8, with eight choice buttons indices0–7 and duplicate New label at index8. A toy percentage uses (1−cos(nπ/4))/2 times100 rounded one decimal, and displays fixed decorative name. Selection uses n mod8; Next increments then wraps modulo8; Reset returns0. No calendar dates, real moon illumination, astronomy prediction or navigation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
