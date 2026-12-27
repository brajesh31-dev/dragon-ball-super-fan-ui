# Data contract: Gadget Label Check

Only five ASCII digits accepted for toy payload; generated six-digit string with deterministic check digit, decorative stripe widths are not a barcode. Generate copies displayed code into validation field; Check validates current independent input. Invalid payload clears stripes and disables Generate but may leave prior summary/validation. No credential, security, product identifier or external verification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#code` | `HTMLElement` |  |
| `#stripes` | `HTMLDivElement` |  |
| `#validation` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Source state is local closure/native input/DOM only. No account, persistent store, marketplace, payment, physical device, external network or actual invitation. A shared Blob helper does not imply a wired export; only an explicit available Download action can produce local output. Input strings are literal text. Reload restores defaults.

[Exact contract and hashes](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
