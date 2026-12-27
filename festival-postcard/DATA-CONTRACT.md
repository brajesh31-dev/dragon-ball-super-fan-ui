# Data contract: Festival Postcard

Event, guest, date and accent values mirror literal text or SVG fill; summary always FICTIONAL INVITATION even if empty fields. Export local festival-postcard.svg is current DOM SVG outerHTML, not sending invitations or source WebP. Existing branded guest default is in source HTML, not exact generic JS/CSS; excluded from new package.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#postcard` | `SVGSVGElement` |  |
| `#title` | `SVGTextElement` |  |
| `#guest` | `SVGTextElement` |  |
| `#date` | `SVGTextElement` |  |
| `#accent` | `SVGRectElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
