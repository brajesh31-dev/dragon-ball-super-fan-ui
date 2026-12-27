# Troubleshooting Gadget Label Check

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](gadget-label-check.js) and load order. |
| Programmatic input has no effect | Dispatch actual native event; property assignment alone does not dispatch. |
| Unexpected model state | Only five ASCII digits accepted for toy payload; generated six-digit string with deterministic check digit, decorative stripe widths are not a barcode. Generate copies displayed code into validation field; Check validates current independent input. Invalid payload clears stripes and disables Generate but may leave prior summary/validation. No credential, security, product identifier or external verification. |
| State missing after reload | Expected ephemeral source demonstration. |
| Missing source art | Existing illustrated source asset is deliberately excluded from new strict packages. |

Report revision, browser, viewport, native action and exact observed result with invented inputs only. [Testing](TESTING.md)
