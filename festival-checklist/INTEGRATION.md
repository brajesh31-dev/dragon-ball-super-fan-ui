# Integrating Festival Checklist

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-festival-checklist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Keep [source markup](index.html) as the selector contract and use an isolated page/iframe. Load [CSS](festival-checklist.css) and deferred [script](festival-checklist.js) once after required markup is available. No module import or custom event API. No same-document multi-instance support guaranteed.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#task` | `HTMLInputElement` | maxlength=40 |
| `#add` | `HTMLButtonElement` |  |
| `#todo` | `HTMLInputElement` | type=checkbox |
| `#clear` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#list` | `HTMLDivElement` |  |

Starts with two tasks, one complete. Add trims nonempty text and appends incomplete task; duplicates allowed, input remains. Incomplete only filters display but progress and exported array use all records. Clear completion resets done flags not tasks or filter. Export festival-tasks.json array of name/done records.

Host persistence is independent; never enter real private data. [API](API.md) · [Data contract](DATA-CONTRACT.md)
