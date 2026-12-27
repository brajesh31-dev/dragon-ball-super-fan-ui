# Gadget Shelf

![Existing authorized source illustration](assets/gadget-shelf.webp)

Transfer fictional household gadget tokens between display and storage shelves without losing units or exceeding capacities.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Two fictional shelves each max six tokens, total nine conserved. Transfer selected kind if available and destination not full; successful transfer snapshots both maps. Undo restores snapshot. Invalid rejected without new history; previous status may persist after valid redraw. No inventory, machinery or real logistics.

Two cards with quantity/capacity text; conserved count independent.

Open [index.html](index.html) or serve the authorized source. The deferred [classic script](gadget-shelf.js) uses document-scoped selectors. No runtime dependencies, custom element, exported API, remote service or persistent store. Reload restores state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kind` | `HTMLSelectElement` |  |
| `#display` | `HTMLButtonElement` |  |
| `#storage` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shelves` | `HTMLDivElement` |  |
| `#count` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-gadget-shelf@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project, not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign local festival and decorative models only.
