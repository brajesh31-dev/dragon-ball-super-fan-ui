# Testing Gadget Label Check

Existing [browser suite](../tools/test-components.cjs) covers this control at 930/390/320 CSS pixels, source image decode, overflow and errors. From repository root with existing Playwright setup:

```sh
node --test gadget-label-check/tests/contract.test.cjs
TEST_ONLY=gadget-label-check node tools/test-components.cjs
```

Static contract checks exact source/artwork hashes, actual IDs and fixture structure without browser.

1. click `#generate` → `#code` text `123453`.
2. click `#check` → `#validation` text `Valid toy code`.
3. fill `#input` with `123450` → `#code` text `123453`.
4. click `#check` → `#validation` text `Invalid toy code`.

Native text inputs numeric inputmode and maxlength; explicit Generate/Validate buttons, result text independent of decorative stripe.

These added expectations are source-derived, not new hosted results. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs).
