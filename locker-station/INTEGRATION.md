# Integrating Locker Station

Held source-only due fixed named franchise values in JS. No new package coordinate; existing source/gallery rights unchanged.

No new registry install command. Use authorized source.

Keep [source markup](index.html) as the selector contract and use an isolated page/iframe. Load [CSS](locker-station.css) and deferred [script](locker-station.js) once after required markup is available. No module import or custom event API. No same-document multi-instance support guaranteed.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=24 |
| `#slot` | `HTMLSelectElement` |  |
| `#assign` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#lockers` | `HTMLDivElement` |  |

Six fictional slots, two initial occupied by fixed named franchise values in JS; Assign trimmed unique name only to empty slot. Release snapshots all slots then clears selected slot. Undo restores prior occupants while preserving later assignments, rejects restore if target conflict or old name already elsewhere; blocked undo retains history, successful pops. Assignment itself not undoable. No actual access, security, booking or personal record. Held source-only.

Host persistence is independent; never enter real private data. [API](API.md) · [Data contract](DATA-CONTRACT.md)
