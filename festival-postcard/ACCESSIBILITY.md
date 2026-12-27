# Accessibility: Festival Postcard

Use named native inputs and explicit local Download; read text content separately from accent. No readiness validation or actual communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#event` | `HTMLInputElement` | maxlength=20 |
| `#name` | `HTMLInputElement` | maxlength=20 |
| `#day` | `HTMLInputElement` | type=date |
| `#color` | `HTMLSelectElement` |  |
| `#export` | `HTMLButtonElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](festival-postcard.css) · [Testing](TESTING.md)
