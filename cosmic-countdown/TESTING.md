# Testing Cosmic Countdown

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test cosmic-countdown/tests/contract.test.cjs
TEST_ONLY=cosmic-countdown node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. select `#duration` with `20` → `#time` text `20.0`.
2. click `#reset` → `#time` text `20.0`.
3. select `#duration` with `10` → `#time` text `10.0`.

Duration select disabled while running, Start/Pause disabled as appropriate; textual remaining and status independently expose ring state.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
