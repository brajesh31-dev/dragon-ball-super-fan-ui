# Testing Festival Schedule

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test festival-schedule/tests/contract.test.cjs
TEST_ONLY=festival-schedule node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. click `#add` → `#summary` text `2 EVENTS`.
2. click `#undo` → `#conflicts` text `No overlaps`.
3. fill `#name` with `Sample exhibit` → `#summary` text `1 EVENTS`.

Native time/name/duration labels; each overlapping pair appears as text. Undo disabled at initial row.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
