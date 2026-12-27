# Testing Festival Bunting

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test festival-bunting/tests/contract.test.cjs
TEST_ONLY=festival-bunting node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. fill `#repeat` with `8` → `#summary` text `8 FLAGS`.
2. select `#shape` with `Swallowtail` → `#summary` text `8 FLAGS`.
3. fill `#repeat` with `3` → `#summary` text `3 FLAGS`.

Labelled range/select, summary counts flags. Export is explicit and local. Shape and color not the sole count cues.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
