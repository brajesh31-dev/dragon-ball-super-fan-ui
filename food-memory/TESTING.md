# Testing Food Memory

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test food-memory/tests/contract.test.cjs
TEST_ONLY=food-memory node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. named `Card 1` → `#result` text `0/4 pairs · 0 attempts`.
2. named `Card 4` → `#result` text `1/4 pairs · 1 attempts`.
3. click `#reset` → `#result` text `0/4 pairs · 0 attempts`.

Named generated card buttons show one-based index and revealed word, disable while open/matched/mismatch; redraw may lose focus, use Hide/Restart.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
