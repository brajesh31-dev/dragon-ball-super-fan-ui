# Number Slide

![Original fan-inspired decorative folio illustration](assets/number-slide.webp)

Slide a numbered tile into the empty neighbor to solve a preset 4×4 puzzle, with move count and reversible history.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Fixed 4×4 puzzle initially blank at position13 with final row [0,13,14,15]. A legal tile is nonzero and Manhattan-adjacent to blank; click stores prior array and swaps. Solved iff exact target sequence1–15 then blank. Summary counts history length (current un-undone moves), Undo pops and can leave solved state. Reset fixed sample and empty history, not a shuffle.

## Worked interaction

From fresh puzzle, click tile13, then14, then15 through their current positions; result Solved! and3 MOVES. All tiles disabled. Undo restores preceding arrangement and2 MOVES. Reset returns0 MOVES.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](number-slide.js), [stylesheet](number-slide.css) and its source illustration path. This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/dbs-number-slide@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/dbs-number-slide@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
