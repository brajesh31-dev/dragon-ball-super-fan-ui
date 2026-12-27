# Menu Portion Math: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native range and select use input events; static rows rebuild but fields persist. Text quantities and summary convey exact counts without artwork. Existing Export is explicit; no automatic send or download performed in documentation review.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Multiplication is independent per category; aggregate summary is number of fictional diners, not total card quantities. Native range/select bounds expected; no actual orders, food preparation or serving instructions. Export only current local model and no real records.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
