# Testing Locker Station

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test locker-station/tests/contract.test.cjs
TEST_ONLY=locker-station node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. select `#slot` with `1` → `#summary` text `2/6 USED`.
2. fill `#name` with `Sample guest` → `#summary` text `2/6 USED`.
3. click `#assign` → `#summary` text `3/6 USED`.
4. named `Release locker 2 Sample guest` → `#summary` text `2/6 USED`.
5. click `#undo` → `#summary` text `3/6 USED`.

Generated Release buttons name index and displayed occupant, disabled empty; redraw can lose focus. Use textual occupied count and status.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
