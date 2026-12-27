# Testing Gadget Contrast

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test gadget-contrast/tests/contract.test.cjs
TEST_ONLY=gadget-contrast node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. click `#bw` → `#ratio` text `21.00:1`.
2. click `#swap` → `#ratio` text `21.00:1`.
3. fill `#case` with `#000000` → `#ratio` text `1.00:1`.

Native color fields and numerical ratio/status supplement preview, test actual host text independently.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
