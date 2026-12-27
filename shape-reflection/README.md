# Shape Reflection

![Original fan-inspired decorative folio illustration](assets/shape-reflection.webp)

Reflect a colored geometric shape across horizontal or vertical axes and rotate it by 90 degrees; inspect transformed point coordinates.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Three fixed abstract coordinate pairs (30,50),(80,20),(55,−30). Horizontal reflection negates x, vertical reflection negates y, 90° rotate maps (x,y)→(−y,x), each snapshots prior array before transformation. SVG polygon positions translate around (140,140) with y reversed for screen coordinates. Undo restores prior array; no actual object, map, instrument or fabrication instructions.

## Worked interaction

Reflect horizontal first: (-30, 50), (-80, 20), (-55, -30). Reflect vertical: (-30,-50),(-80,-20),(-55,30). Undo returns after first reflection. Undo again returns original values. No real-world geometry measurement.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](shape-reflection.js), [stylesheet](shape-reflection.css) and its source illustration path. This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/dbs-shape-reflection@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/dbs-shape-reflection@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
