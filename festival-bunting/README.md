# Festival Bunting

![Existing authorized source illustration](assets/festival-bunting.webp)

Design decorative pennants with selectable pattern repetition, flag shape and alternating color; export the SVG.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Repeat 3–10, Point/Swallowtail shape and first-color selector rebuild one SVG path per flag. Alternating flags use fixed cyan; first color applies even index only. Export saves existing SVG outerHTML as festival-bunting.svg, not source illustration. No physical production specification.

Decorative flags along a curved visual baseline, orange/blue first color and fixed cyan alternate.

Open [index.html](index.html) or serve the authorized source. The deferred [classic script](festival-bunting.js) uses document-scoped selectors. No runtime dependencies, custom element, exported API, remote service or persistent store. Reload restores state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#repeat` | `HTMLInputElement` | type=range, min=3, max=10 |
| `#shape` | `HTMLSelectElement` |  |
| `#color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flags` | `SVGGElement` |  |
| `#bunting` | `SVGSVGElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-festival-bunting@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project, not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign local festival and decorative models only.
