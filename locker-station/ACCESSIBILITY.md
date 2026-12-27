# Accessibility: Locker Station

Generated Release buttons name index and displayed occupant, disabled empty; redraw can lose focus. Use textual occupied count and status.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=24 |
| `#slot` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#lockers` | `HTMLDivElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](locker-station.css) · [Testing](TESTING.md)
