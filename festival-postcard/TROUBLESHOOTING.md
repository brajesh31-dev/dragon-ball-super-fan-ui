# Troubleshooting Festival Postcard

| Symptom | Review |
|---|---|
| Initial model missing | Verify [markup](index.html), [script](festival-postcard.js) and load order. |
| Programmatic input has no effect | Dispatch actual native event; property assignment alone does not dispatch. |
| Unexpected model state | Event, guest, date and accent values mirror literal text or SVG fill; summary always FICTIONAL INVITATION even if empty fields. Export local festival-postcard.svg is current DOM SVG outerHTML, not sending invitations or source WebP. Existing branded guest default is in source HTML, not exact generic JS/CSS; excluded from new package. |
| State missing after reload | Expected ephemeral source demonstration. |
| Missing source art | Existing illustrated source asset is deliberately excluded from new strict packages. |

Report revision, browser, viewport, native action and exact observed result with invented inputs only. [Testing](TESTING.md)
