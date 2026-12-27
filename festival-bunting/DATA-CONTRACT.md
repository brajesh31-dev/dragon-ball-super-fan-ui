# Data contract: Festival Bunting

Repeat 3–10, Point/Swallowtail shape and first-color selector rebuild one SVG path per flag. Alternating flags use fixed cyan; first color applies even index only. Export saves existing SVG outerHTML as festival-bunting.svg, not source illustration. No physical production specification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flags` | `SVGGElement` |  |
| `#bunting` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
