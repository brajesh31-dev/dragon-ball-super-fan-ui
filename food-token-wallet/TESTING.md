# Testing Food Token Wallet

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test food-token-wallet/tests/contract.test.cjs
TEST_ONLY=food-token-wallet node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. named `Select Noodle card` → `#balance` text `10 points left`.
2. named `Select Noodle card` → `#balance` text `5 points left`.
3. named `Select Noodle card` → `#balance` text `0 points left`.
4. click `#undo` → `#balance` text `5 points left`.

Generated Select buttons identify item, display cost and count; redraw may lose focus; Undo disabled empty.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
