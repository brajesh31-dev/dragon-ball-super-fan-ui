# Accessibility: Gadget Contrast

Native color fields and numerical ratio/status supplement preview, test actual host text independently.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#case` | `HTMLInputElement` | type=color |
| `#label` | `HTMLInputElement` | type=color |
| `#bw` | `HTMLButtonElement` |  |
| `#swap` | `HTMLButtonElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](gadget-contrast.css) · [Testing](TESTING.md)
