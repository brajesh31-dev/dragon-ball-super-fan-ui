# Accessibility: Festival Bunting

Labelled range/select, summary counts flags. Export is explicit and local. Shape and color not the sole count cues.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#repeat` | `HTMLInputElement` | type=range, min=3, max=10 |
| `#shape` | `HTMLSelectElement` |  |
| `#color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](festival-bunting.css) · [Testing](TESTING.md)
