# Orbit Ellipse: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled angle/radius ranges and Advance button, persistent SVG and text. Coordinates readable independently of drawn point. No actual positions or spatial sensor feedback; attribute updates static. Standard keyboard controls.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Native angle360 is allowed as endpoint; Advance from360 gives90 via modulo. Trigonometric floating calculations rounded to one decimal; near-zero may display signed zero depending angle. No real orbit prediction, real location, guidance, or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
