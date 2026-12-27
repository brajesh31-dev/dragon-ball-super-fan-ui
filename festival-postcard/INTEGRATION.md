# Integrating Festival Postcard

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-festival-postcard@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the selector contract and use an isolated page/iframe. Load [CSS](festival-postcard.css) and deferred [script](festival-postcard.js) once after required markup is available. No module import or custom event API. No same-document multi-instance support guaranteed.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#event` | `HTMLInputElement` | maxlength=20 |
| `#name` | `HTMLInputElement` | maxlength=20 |
| `#day` | `HTMLInputElement` | type=date |
| `#color` | `HTMLSelectElement` |  |
| `#export` | `HTMLButtonElement` |  |

Event, guest, date and accent values mirror literal text or SVG fill; summary always FICTIONAL INVITATION even if empty fields. Export local festival-postcard.svg is current DOM SVG outerHTML, not sending invitations or source WebP. Existing branded guest default is in source HTML, not exact generic JS/CSS; excluded from new package.

Host persistence is independent; never enter real private data. [API](API.md) · [Data contract](DATA-CONTRACT.md)
