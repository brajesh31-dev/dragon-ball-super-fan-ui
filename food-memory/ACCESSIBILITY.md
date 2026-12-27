# Accessibility: Food Memory

Named generated card buttons show one-based index and revealed word, disable while open/matched/mismatch; redraw may lose focus, use Hide/Restart.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#hide` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](food-memory.css) · [Testing](TESTING.md)
