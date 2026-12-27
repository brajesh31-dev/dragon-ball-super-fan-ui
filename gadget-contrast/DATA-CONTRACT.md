# Data contract: Gadget Contrast

Native two colors, sRGB relative luminance formula and ratio rendered to two decimals. Black and white sets 21:1; Swap exchanges colors while ratio invariant. Summary checks raw ratio>=4.5, not rounded display; only simple normal-text threshold, not full accessibility or WCAG certification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#gadget` | `HTMLDivElement` |  |
| `#screen` | `HTMLSpanElement` |  |
| `#ratio` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
