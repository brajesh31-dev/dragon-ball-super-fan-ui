# Accessibility: Gadget Shelf

Labelled kind and move buttons; shelf headings and per-type text; Undo disabled when no accepted transfer.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kind` | `HTMLSelectElement` |  |
| `#display` | `HTMLButtonElement` |  |
| `#storage` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](gadget-shelf.css) · [Testing](TESTING.md)
