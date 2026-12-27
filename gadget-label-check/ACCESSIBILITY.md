# Accessibility: Gadget Label Check

Native text inputs numeric inputmode and maxlength; explicit Generate/Validate buttons, result text independent of decorative stripe.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#payload` | `HTMLInputElement` | maxlength=5 |
| `#generate` | `HTMLButtonElement` |  |
| `#input` | `HTMLInputElement` | maxlength=6 |
| `#check` | `HTMLButtonElement` |  |

Native controls accept ordinary keyboard input; summary is separate from status, so do not assume every redraw is announced. Review focus, dynamic node replacement, visible text, 930/390/320 CSS-pixel widths, zoom and reduced motion. These are review criteria, not a formal conformance claim.

[Markup](index.html) · [Styles](gadget-label-check.css) · [Testing](TESTING.md)
