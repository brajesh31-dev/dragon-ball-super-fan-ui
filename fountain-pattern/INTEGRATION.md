# Integrating Fountain Pattern

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-fountain-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the selector contract and use an isolated page/iframe. Load [CSS](fountain-pattern.css) and deferred [script](fountain-pattern.js) once after required markup is available. No module import or custom event API. No same-document multi-instance support guaranteed.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pairs` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#height` | `HTMLInputElement` | type=range, min=40, max=140 |
| `#color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

Pair count 1–6 produces two symmetric decorative paths per pair. Height/color adjust path geometry and stroke; summary reports total arcs twice pair count. Export current SVG as fountain.svg, not real hydraulic/engineering design or source artwork.

Host persistence is independent; never enter real private data. [API](API.md) · [Data contract](DATA-CONTRACT.md)
