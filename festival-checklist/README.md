# Festival Checklist

![Existing authorized source illustration](assets/festival-checklist.webp)

Maintain an editable fictional festival setup checklist with categories, completion progress, filtering and JSON export.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Starts with two tasks, one complete. Add trims nonempty text and appends incomplete task; duplicates allowed, input remains. Incomplete only filters display but progress and exported array use all records. Clear completion resets done flags not tasks or filter. Export festival-tasks.json array of name/done records.

Cards and native progress meter; text fraction remains authoritative.

Open [index.html](index.html) or serve the authorized source. The deferred [classic script](festival-checklist.js) uses document-scoped selectors. No runtime dependencies, custom element, exported API, remote service or persistent store. Reload restores state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#task` | `HTMLInputElement` | maxlength=40 |
| `#add` | `HTMLButtonElement` |  |
| `#todo` | `HTMLInputElement` | type=checkbox |
| `#clear` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#list` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#list` | `HTMLDivElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#progress-text` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-festival-checklist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project, not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign local festival and decorative models only.
