# Gadget Contrast

![Existing authorized source illustration](assets/gadget-contrast.webp)

Change a decorative household gadget casing and label color; calculate actual WCAG contrast ratio on a live vector display.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native two colors, sRGB relative luminance formula and ratio rendered to two decimals. Black and white sets 21:1; Swap exchanges colors while ratio invariant. Summary checks raw ratio>=4.5, not rounded display; only simple normal-text threshold, not full accessibility or WCAG certification.

Two editable visual layers and readable ratio.

Open [index.html](index.html) or serve the authorized source. The deferred [classic script](gadget-contrast.js) uses document-scoped selectors. No runtime dependencies, custom element, exported API, remote service or persistent store. Reload restores state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#case` | `HTMLInputElement` | type=color |
| `#label` | `HTMLInputElement` | type=color |
| `#bw` | `HTMLButtonElement` |  |
| `#swap` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#gadget` | `HTMLDivElement` |  |
| `#screen` | `HTMLSpanElement` |  |
| `#ratio` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-gadget-contrast@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project, not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign local festival and decorative models only.
