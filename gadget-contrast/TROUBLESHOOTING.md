# Troubleshooting Gadget Contrast

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](gadget-contrast.js) and load order. |
| Programmatic input has no effect | Dispatch actual native event; property assignment alone does not dispatch. |
| Unexpected model state | Native two colors, sRGB relative luminance formula and ratio rendered to two decimals. Black and white sets 21:1; Swap exchanges colors while ratio invariant. Summary checks raw ratio>=4.5, not rounded display; only simple normal-text threshold, not full accessibility or WCAG certification. |
| State missing after reload | Expected ephemeral source demonstration. |
| Missing source art | Existing illustrated source asset is deliberately excluded from new strict packages. |

Report revision, browser, viewport, native action and exact observed result with invented inputs only. [Testing](TESTING.md)
