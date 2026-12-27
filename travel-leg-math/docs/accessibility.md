# Travel Leg Math: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Rows contain named Earlier/Later buttons, disabled at bounds and text distance/cumulative count. Redraw recreates rows without explicit focus restoration. Persistent Undo/Reset/Export. Native labels and totals indicate actual model order; no drag gesture needed.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Total invariant under reorder; cumulative intermediates change. Native disabled is the callback guard at bounds, do not manually invoke disabled moves. Export uses ordered array and individual toy distance, not cumulative, real geographic information or calculation of real route. No export executed.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
