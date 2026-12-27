# Troubleshooting Food Token Wallet

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](food-token-wallet.js) and load order. |
| Programmatic input has no effect | Dispatch actual native event; property assignment alone does not dispatch. |
| Unexpected model state | Fictional budget 15 points, repeated selection allowed. Buttons disable if next cost exceeds budget; used sum and balance derived from selection list. Undo removes latest selection; Restore wallet clears. No payment, dietary choice, purchase or food service. |
| State missing after reload | Expected ephemeral source demonstration. |
| Missing source art | Existing illustrated source asset is deliberately excluded from new strict packages. |

Report revision, browser, viewport, native action and exact observed result with invented inputs only. [Testing](TESTING.md)
