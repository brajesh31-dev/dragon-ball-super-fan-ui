# Testing Festival Postcard

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test festival-postcard/tests/contract.test.cjs
TEST_ONLY=festival-postcard node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. fill `#event` with `Garden meetup` → `#title` text `Garden meetup`.
2. fill `#name` with `Sample guest` → `#guest` text `To Sample guest`.
3. fill `#day` with `2026-06-20` → `#date` text `2026-06-20`.

Use named native inputs and explicit local Download; read text content separately from accent. No readiness validation or actual communication.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
