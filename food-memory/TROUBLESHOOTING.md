# Troubleshooting Food Memory

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](food-memory.js) and load order. |
| Programmatic input has no effect | Dispatch actual native event; property assignment alone does not dispatch. |
| Unexpected model state | Eight fixed food word tokens; second distinct reveal counts attempt. Correct pair becomes permanently matched; mismatch locks all until Hide mismatch. Hide enabled only at two open mismatched cards, single reveal cannot be hidden. Restart clears open, matched and tries, fixed deck unchanged. No dietary or food-safety advice. |
| State missing after reload | Expected ephemeral source demonstration. |
| Missing source art | Existing illustrated source asset is deliberately excluded from new strict packages. |

Report revision, browser, viewport, native action and exact observed result with invented inputs only. [Testing](TESTING.md)
