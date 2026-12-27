# Round Table: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native select and persistent Place/Rotate/Clear buttons. SVG circles and text rebuilt but not interactive; separate textual seat list and count conveys state. Rejected status can remain after successful edits because draw does not clear it. Read live count and labels. No personal record.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Seat choices display1–6 but underlying native values0–5. Target already occupied by different guest blocks; same guest can be moved to any open target. Clear only state, not chosen controls; rotation is index shift not real table movement. This component is held from strict package because exact JS contains character names. No export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
