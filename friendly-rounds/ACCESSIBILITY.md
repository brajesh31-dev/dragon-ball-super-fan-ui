# Accessibility: Friendly Rounds

Native named buttons and explicit tally/result text; undo enabled only after history exists.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#goku` | `HTMLButtonElement` |  |
| `#beerus` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](friendly-rounds.css) · [Testing](TESTING.md)
