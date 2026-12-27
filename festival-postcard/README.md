# Festival Postcard

![Existing authorized source illustration](assets/festival-postcard.webp)

Create a fictional festival invitation with editable name, date and color; export the exact standalone SVG.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Event, guest, date and accent values mirror literal text or SVG fill; summary always FICTIONAL INVITATION even if empty fields. Export local festival-postcard.svg is current DOM SVG outerHTML, not sending invitations or source WebP. Existing branded guest default is in source HTML, not exact generic JS/CSS; excluded from new package.

SVG editable title, recipient, date and accent layer.

Open [index.html](index.html) or serve the authorized source. The deferred [classic script](festival-postcard.js) uses document-scoped selectors. No runtime dependencies, custom element, exported API, remote service or persistent store. Reload restores state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#event` | `HTMLInputElement` | maxlength=20 |
| `#name` | `HTMLInputElement` | maxlength=20 |
| `#day` | `HTMLInputElement` | type=date |
| `#color` | `HTMLSelectElement` |  |
| `#export` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#postcard` | `SVGSVGElement` |  |
| `#title` | `SVGTextElement` |  |
| `#guest` | `SVGTextElement` |  |
| `#date` | `SVGTextElement` |  |
| `#accent` | `SVGRectElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-festival-postcard@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project, not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign local festival and decorative models only.
