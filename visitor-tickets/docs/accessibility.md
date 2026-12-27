# Visitor Tickets: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native gate select, size range, Issue/Cancel/Export; cards static. Cancellation disabled only empty. Status on rejected issue can remain stale after successful issue/cancel because draw does not clear it; read summary/remaining count. No actual service.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Capacity is fixed twelve toy slots; rejected issue preserves count and ID sequence. Cancel is LIFO and does not reuse ID. Gate affects category, not separate capacity. Export JSON includes local id/gate/size even for empty, no personal records. No actual event or booking.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
