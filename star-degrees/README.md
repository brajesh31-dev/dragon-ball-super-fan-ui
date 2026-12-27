# Star Degrees

![Original fan-inspired decorative folio illustration](assets/star-degrees.webp)

Build a decorative constellation by toggling connections between fictional stars; show each star’s degree and total links.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Five fixed abstract vertices A–E and seven allowed undirected edges. Each edge button toggles its index in private Set. Draw reconstructs selected lines and vertex labels, counts degree by incrementing both endpoints, including zeros; summary number selected links. Reset clears Set. This is a decorative graph model, not actual stars, navigation, route optimization or real astronomy.

## Worked interaction

Click first edge A–B and second B–C: two links, degrees A1 B2 C1 D0 E0. Turn off first: one link, A0 B1 C1. Reset all zero. No physical map.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](star-degrees.js), [stylesheet](star-degrees.css) and its source illustration path. This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/dbs-star-degrees@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/dbs-star-degrees@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
