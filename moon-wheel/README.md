# Moon Wheel

![Original fan-inspired decorative folio illustration](assets/moon-wheel.webp)

Select a normalized lunar-cycle position and compute illuminated percentage with a changing series of decorative phase cards.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Native range index0–8, with eight choice buttons indices0–7 and duplicate New label at index8. A toy percentage uses (1−cos(nπ/4))/2 times100 rounded one decimal, and displays fixed decorative name. Selection uses n mod8; Next increments then wraps modulo8; Reset returns0. No calendar dates, real moon illumination, astronomy prediction or navigation.

## Worked interaction

Default index2 shows50.0% · First quarter. Select index4 for100.0% · Full. Set index8 to duplicate New endpoint, 0.0% · New. Next gives index1, 14.6% · Wax crescent. Reset gives0.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](moon-wheel.js), [stylesheet](moon-wheel.css) and its source illustration path. This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/dbs-moon-wheel@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/dbs-moon-wheel@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
