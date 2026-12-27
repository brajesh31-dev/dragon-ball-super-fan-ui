# Locker Station

![Existing authorized source illustration](assets/locker-station.webp)

Assign each fictional guest a unique locker number, reject occupied slots, and release a locker with undo.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Six fictional slots, two initial occupied by fixed named franchise values in JS; Assign trimmed unique name only to empty slot. Release snapshots all slots then clears selected slot. Undo restores prior occupants while preserving later assignments, rejects restore if target conflict or old name already elsewhere; blocked undo retains history, successful pops. Assignment itself not undoable. No actual access, security, booking or personal record. Held source-only.

Slot buttons show numbered state, used/open textual cue.

Open [index.html](index.html) or serve the authorized source. The deferred [classic script](locker-station.js) uses document-scoped selectors. No runtime dependencies, custom element, exported API, remote service or persistent store. Reload restores state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=24 |
| `#slot` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#lockers` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#lockers` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Held source-only due fixed named franchise values in JS. No new package coordinate; existing source/gallery rights unchanged.

No new registry install command. Use authorized source.

Original generated fan-inspired illustration; unofficial project, not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign local festival and decorative models only.
