# Testing Festival Checklist

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test festival-checklist/tests/contract.test.cjs
TEST_ONLY=festival-checklist node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. click `#add` → `#progress-text` text `1/3 complete`.
2. click `#clear` → `#progress-text` text `0/3 complete`.
3. click `#todo` → `#progress-text` text `0/3 complete`.

Generated checkboxes are labelled by task text; duplicate names need context, rebuild may remove focus. Progress text counts all records including hidden.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
