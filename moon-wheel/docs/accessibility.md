# Moon Wheel: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled phase range and eight generated buttons with aria-pressed. Clicking rebuilds buttons without explicit focus restoration; Next/Reset remain persistent. Read percentage/name and selected value. No actual observation, scheduling or audio.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Index8 shares visual choice0 but is an actual native endpoint; Next from8 becomes1 rather than0. Choice button New writes0. Formula is a decorative periodic model, not real ephemeris, time/date or observation. No download.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
