# Troubleshooting Locker Station

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](locker-station.js) and load order. |
| Programmatic input has no effect | Dispatch actual native event; property assignment alone does not dispatch. |
| Unexpected model state | Six fictional slots, two initial occupied by fixed named franchise values in JS; Assign trimmed unique name only to empty slot. Release snapshots all slots then clears selected slot. Undo restores prior occupants while preserving later assignments, rejects restore if target conflict or old name already elsewhere; blocked undo retains history, successful pops. Assignment itself not undoable. No actual access, security, booking or personal record. Held source-only. |
| State missing after reload | Expected ephemeral source demonstration. |
| Missing source art | Existing illustrated source asset is deliberately excluded from new strict packages. |

Report revision, browser, viewport, native action and exact observed result with invented inputs only. [Testing](TESTING.md)
