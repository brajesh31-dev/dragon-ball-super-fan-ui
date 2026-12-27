# Testing Gadget Shelf

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test gadget-shelf/tests/contract.test.cjs
TEST_ONLY=gadget-shelf node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. click `#display` → `#count` text `9 conserved tokens`.
2. click `#display` → `#count` text `9 conserved tokens`.
3. click `#display` → `#status` text `No token available or destination full.`.
4. click `#undo` → `#count` text `9 conserved tokens`.

Labelled kind and move buttons; shelf headings and per-type text; Undo disabled when no accepted transfer.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
