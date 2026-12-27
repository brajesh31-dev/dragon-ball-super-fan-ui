# Troubleshooting Cosmic Countdown

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](cosmic-countdown.js) and load order. |
| Programmatic input has no effect | Dispatch actual native event; property assignment alone does not dispatch. |
| Unexpected model state | Native duration 10/20/30 seconds. Start uses performance.now deadline; Pause stores remaining time, Resume starts new deadline, Reset returns current selected duration. A 50ms interval redraws ring and one-decimal remaining even when paused; only actual elapsed time is counted, not ticks. At zero COMPLETE disables Start until Reset. Changing duration resets only when not running. Local countdown, not a real astronomical/event timer. |
| State missing after reload | Expected ephemeral source demonstration. |
| Missing source art | Existing illustrated source asset is deliberately excluded from new strict packages. |

Report revision, browser, viewport, native action and exact observed result with invented inputs only. [Testing](TESTING.md)
