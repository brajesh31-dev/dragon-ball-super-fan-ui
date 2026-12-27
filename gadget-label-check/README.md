# Gadget Label Check

![Existing authorized source illustration](assets/gadget-label-check.webp)

Generate and validate a toy gadget-label check digit using a weighted digit-sum model. Not a real barcode standard.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Only five ASCII digits accepted for toy payload; generated six-digit string with deterministic check digit, decorative stripe widths are not a barcode. Generate copies displayed code into validation field; Check validates current independent input. Invalid payload clears stripes and disables Generate but may leave prior summary/validation. No credential, security, product identifier or external verification.

Toy stripes vary widths; code text is only fictional exercise.

Open [index.html](index.html) or serve the authorized source. The deferred [classic script](gadget-label-check.js) uses document-scoped selectors. No runtime dependencies, custom element, exported API, remote service or persistent store. Reload restores state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#payload` | `HTMLInputElement` | maxlength=5 |
| `#generate` | `HTMLButtonElement` |  |
| `#input` | `HTMLInputElement` | maxlength=6 |
| `#check` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#code` | `HTMLElement` |  |
| `#stripes` | `HTMLDivElement` |  |
| `#validation` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-gadget-label-check@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project, not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign local festival and decorative models only.
