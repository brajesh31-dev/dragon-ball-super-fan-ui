# Accessibility: Festival Schedule

Native time/name/duration labels; each overlapping pair appears as text. Undo disabled at initial row.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=35 |
| `#time` | `HTMLInputElement` | type=time |
| `#duration` | `HTMLInputElement` | type=range, min=15, max=120 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](festival-schedule.css) · [Testing](TESTING.md)
