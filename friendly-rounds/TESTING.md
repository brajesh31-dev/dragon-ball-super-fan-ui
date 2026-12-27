# Testing Friendly Rounds

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test friendly-rounds/tests/contract.test.cjs
TEST_ONLY=friendly-rounds node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. click `#goku` → `#summary` text `1 ROUNDS`.
2. click `#beerus` → `#summary` text `2 ROUNDS`.
3. click `#beerus` → `#result` text `Beerus wins the sample series`.
4. click `#undo` → `#result` text `Series open`.

Native named buttons and explicit tally/result text; undo enabled only after history exists.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
