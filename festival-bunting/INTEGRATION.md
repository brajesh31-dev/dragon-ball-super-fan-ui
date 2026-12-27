# Integrating Festival Bunting

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-festival-bunting@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the selector contract and use an isolated page/iframe. Load [CSS](festival-bunting.css) and deferred [script](festival-bunting.js) once after required markup is available. No module import or custom event API. No same-document multi-instance support guaranteed.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#repeat` | `HTMLInputElement` | type=range, min=3, max=10 |
| `#shape` | `HTMLSelectElement` |  |
| `#color` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

Repeat 3–10, Point/Swallowtail shape and first-color selector rebuild one SVG path per flag. Alternating flags use fixed cyan; first color applies even index only. Export saves existing SVG outerHTML as festival-bunting.svg, not source illustration. No physical production specification.

Host persistence is independent; never enter real private data. [API](API.md) · [Data contract](DATA-CONTRACT.md)
