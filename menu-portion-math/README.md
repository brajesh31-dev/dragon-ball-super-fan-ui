# Menu Portion Math

![Original fan-inspired decorative folio illustration](assets/menu-portion-math.webp)

Scale fictional decorative menu-card quantities by the number of diners; display exact model totals, not cooking instructions.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Two fixed fictional menu-card sets A and B, three paper-token categories each. Native range diners1–10 multiplies each category count by selected number; fresh rows show name and units. Default A and4 yields8 rice cards,12 fruit cards,4 dessert cards. Export calls draw to serialize current category name/units pairs as JSON. These are paper counts, not portions of real food, ingredients, nutrition or preparation.

## Worked interaction

Set diners5: A first row10 and summary5 MODEL DINERS. Choose Festival B for15 paper noodle cards,5 fruit cards,10 drink cards. Set diners2 to see six, two, four cards.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](menu-portion-math.js), [stylesheet](menu-portion-math.css) and its source illustration path. This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/dbs-menu-portion-math@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/dbs-menu-portion-math@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
