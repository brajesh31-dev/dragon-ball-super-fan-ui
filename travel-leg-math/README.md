# Travel Leg Math

![Original fan-inspired decorative folio illustration](assets/travel-leg-math.webp)

Reorder fictional interplanetary travel legs and calculate cumulative model distance, tracking the exact order and total.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four fixed toy itinerary labels with invented units18,9,24,6. Each Earlier/Later moves row one position by swap, snapshot previous array; draw recalculates cumulative ordered sum. Total always57 model units. Undo restores previous ordering; Reset original order and clears history. Existing export writes ordered name/distance pairs local JSON. No actual travel, route, distance, transport or navigation service.

## Worked interaction

Click Later first row; new first leg Orange moon9 and cumulative9, second Blue planet18 cumulative27. Undo restores original first row Blue planet18. Reset keeps57 total. No route planning or actual kilometers.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](travel-leg-math.js), [stylesheet](travel-leg-math.css) and its source illustration path. This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/dbs-travel-leg-math@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/dbs-travel-leg-math@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
