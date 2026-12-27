# Accessibility: Festival Checklist

Generated checkboxes are labelled by task text; duplicate names need context, rebuild may remove focus. Progress text counts all records including hidden.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#task` | `HTMLInputElement` | maxlength=40 |
| `#add` | `HTMLButtonElement` |  |
| `#todo` | `HTMLInputElement` | type=checkbox |
| `#clear` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#list` | `HTMLDivElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](festival-checklist.css) · [Testing](TESTING.md)
