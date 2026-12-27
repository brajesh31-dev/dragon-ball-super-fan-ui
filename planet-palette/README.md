# Planet Palette

![Original fan-inspired decorative folio illustration](assets/planet-palette.webp)

Customize a digital planet palette using hue, saturation and lightness, and calculate a contrasting opposite hue.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Native hue0–359, saturation0–100, lightness10–90; opposite hue=(h+180) mod360, builds CSS HSL strings with same sat/light for both. Swap writes opposite hue and redraws; second swap restores original. Existing Save serializes numeric hues/sat/light and both CSS strings. No actual planet color science, optics, accessibility certification or image export.

## Worked interaction

Default210/30,80% sat,50% light. Swap shows30/210. Set saturation40; selected hue remains30 and sat changes both. Set lightness70; read exact summary value. No palette download in review.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](planet-palette.js), [stylesheet](planet-palette.css) and its source illustration path. This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/dbs-planet-palette@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/dbs-planet-palette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
