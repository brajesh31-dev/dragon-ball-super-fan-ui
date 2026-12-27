# Friendly Rounds

![Existing authorized source illustration](assets/friendly-rounds.webp)

Record winners of a fictional noncompetitive tabletop point game using a best-of-three round tally; undo a round and reset.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Fixed fictional participant names are embedded in JS. Add local round token, winning sample series at two rounds for either participant; both add buttons disable on winner. Undo pops latest, can reopen series; Reset empties. This is benign fictional tally, no real competition, combat, wagering or advice. Held source-only.

Two totals and ordered round list; winner text separate.

Open [index.html](index.html) or serve the authorized source. The deferred [classic script](friendly-rounds.js) uses document-scoped selectors. No runtime dependencies, custom element, exported API, remote service or persistent store. Reload restores state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#goku` | `HTMLButtonElement` |  |
| `#beerus` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLElement` |  |
| `#b` | `HTMLElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#rounds` | `HTMLOListElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Held source-only due fixed named franchise values in JS. No new package coordinate; existing source/gallery rights unchanged.

No new registry install command. Use authorized source.

Original generated fan-inspired illustration; unofficial project, not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign local festival and decorative models only.
