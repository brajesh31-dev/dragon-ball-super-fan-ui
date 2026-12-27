# Integrating Food Token Wallet

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-food-token-wallet@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the selector contract and use an isolated page/iframe. Load [CSS](food-token-wallet.css) and deferred [script](food-token-wallet.js) once after required markup is available. No module import or custom event API. No same-document multi-instance support guaranteed.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#menu` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Fictional budget 15 points, repeated selection allowed. Buttons disable if next cost exceeds budget; used sum and balance derived from selection list. Undo removes latest selection; Restore wallet clears. No payment, dietary choice, purchase or food service.

Host persistence is independent; never enter real private data. [API](API.md) · [Data contract](DATA-CONTRACT.md)
