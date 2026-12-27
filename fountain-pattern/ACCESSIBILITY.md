# Accessibility: Fountain Pattern

Native range/select, numeric text summary; Download is explicit local only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pairs` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#height` | `HTMLInputElement` | type=range, min=40, max=140 |
| `#color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](fountain-pattern.css) · [Testing](TESTING.md)
