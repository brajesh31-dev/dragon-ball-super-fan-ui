# Testing Fountain Pattern

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test fountain-pattern/tests/contract.test.cjs
TEST_ONLY=fountain-pattern node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. fill `#pairs` with `4` → `#summary` text `8 DECORATIVE ARCS`.
2. fill `#height` with `100` → `#summary` text `8 DECORATIVE ARCS`.
3. fill `#pairs` with `1` → `#summary` text `2 DECORATIVE ARCS`.

Native range/select, numeric text summary; Download is explicit local only.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
