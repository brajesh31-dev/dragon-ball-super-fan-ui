# Food Memory

![Existing authorized source illustration](assets/food-memory.webp)

Reveal and match pairs of fictional food-icon cards, count attempts, and restart a fixed sample memory board.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Eight fixed food word tokens; second distinct reveal counts attempt. Correct pair becomes permanently matched; mismatch locks all until Hide mismatch. Hide enabled only at two open mismatched cards, single reveal cannot be hidden. Restart clears open, matched and tries, fixed deck unchanged. No dietary or food-safety advice.

Grid word cards and text attempts/pairs.

Open [index.html](index.html) or serve the authorized source. The deferred [classic script](food-memory.js) uses document-scoped selectors. No runtime dependencies, custom element, exported API, remote service or persistent store. Reload restores state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#hide` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-food-memory@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project, not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign local festival and decorative models only.
