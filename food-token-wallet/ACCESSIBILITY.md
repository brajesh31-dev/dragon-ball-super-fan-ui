# Accessibility: Food Token Wallet

Generated Select buttons identify item, display cost and count; redraw may lose focus; Undo disabled empty.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#menu` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](food-token-wallet.css) · [Testing](TESTING.md)
