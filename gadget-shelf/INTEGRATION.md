# Integrating Gadget Shelf

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-gadget-shelf@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the selector contract and use an isolated page/iframe. Load [CSS](gadget-shelf.css) and deferred [script](gadget-shelf.js) once after required markup is available. No module import or custom event API. No same-document multi-instance support guaranteed.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kind` | `HTMLSelectElement` |  |
| `#display` | `HTMLButtonElement` |  |
| `#storage` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Two fictional shelves each max six tokens, total nine conserved. Transfer selected kind if available and destination not full; successful transfer snapshots both maps. Undo restores snapshot. Invalid rejected without new history; previous status may persist after valid redraw. No inventory, machinery or real logistics.

Host persistence is independent; never enter real private data. [API](API.md) · [Data contract](DATA-CONTRACT.md)
