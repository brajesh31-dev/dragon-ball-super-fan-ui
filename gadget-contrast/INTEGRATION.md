# Integrating Gadget Contrast

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-gadget-contrast@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the selector contract and use an isolated page/iframe. Load [CSS](gadget-contrast.css) and deferred [script](gadget-contrast.js) once after required markup is available. No module import or custom event API. No same-document multi-instance support guaranteed.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#case` | `HTMLInputElement` | type=color |
| `#label` | `HTMLInputElement` | type=color |
| `#bw` | `HTMLButtonElement` |  |
| `#swap` | `HTMLButtonElement` |  |

Native two colors, sRGB relative luminance formula and ratio rendered to two decimals. Black and white sets 21:1; Swap exchanges colors while ratio invariant. Summary checks raw ratio>=4.5, not rounded display; only simple normal-text threshold, not full accessibility or WCAG certification.

Host persistence is independent; never enter real private data. [API](API.md) · [Data contract](DATA-CONTRACT.md)
