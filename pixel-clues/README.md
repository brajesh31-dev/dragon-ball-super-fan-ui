# Pixel Clues

![Original fan-inspired decorative folio illustration](assets/pixel-clues.webp)

Fill a 4×4 color puzzle by checking row and column totals against a fixed target pattern; reveal success only when all clue totals match.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private 4×4 binary grid, target row totals2,2,1,1 and columns1,2,2,1. Each activation snapshots previous array and toggles cell. Draw computes row/column progress and tests equality for all totals; many valid patterns can satisfy, not a specific hidden image. Summary count filled. Undo restores prior snapshot; Reset empty and clears history.

## Worked interaction

From blank, fill cells1,2,6,7,11,16 yielding row counts2,2,1,1 and columns1,2,2,1. Result All clues match! Undo removes last filled cell and returns mismatch. Clear returns0 filled.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](pixel-clues.js), [stylesheet](pixel-clues.css) and its source illustration path. This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/dbs-pixel-clues@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/dbs-pixel-clues@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
