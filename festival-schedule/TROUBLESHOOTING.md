# Troubleshooting Festival Schedule

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](festival-schedule.js) and load order. |
| Programmatic input has no effect | Dispatch actual native event; property assignment alone does not dispatch. |
| Unexpected model state | Starts with Garden tour fixed 10:00–11:00. Add trimmed name and same-day interval, rejects missing name/time or end>1440. Displays sorted by start; overlap pair list uses strict half-open comparisons so touching endpoints allowed. Undo removes last added row, preserves initial row. Invalid status can remain after successful draw. No calendar or notification. |
| State missing after reload | Expected ephemeral source demonstration. |
| Missing source art | Existing illustrated source asset is deliberately excluded from new strict packages. |

Report revision, browser, viewport, native action and exact observed result with invented inputs only. [Testing](TESTING.md)
