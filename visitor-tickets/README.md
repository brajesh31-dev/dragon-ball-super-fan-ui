# Visitor Tickets

![Original fan-inspired decorative folio illustration](assets/visitor-tickets.webp)

Issue incrementing fictional visitor passes with selected gate and group size; prevent capacity overflow and cancel the most recent issuance.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private fictional passes array, next ID starts1. Issue reads group size1–5 and gate; if sum of groups plus requested size exceeds12 rejects without adding/incrementing ID. Accepted pass gets next ID, gate and size; summary total visitors and remaining spaces. Undo cancels latest accepted pass but does not decrement next ID. Export current array even empty. No actual admission, ticket purchase, event security or identity.

## Worked interaction

Issue default group3 Blue: first PASS 001 and3/12 VISITORS. Change size5 and issue:8/12. Issue another5 rejected, stays8. Cancel latest returns3. Issue second request5 now new PASS 003 (ID2 canceled, not reused). No real ticket.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](visitor-tickets.js), [stylesheet](visitor-tickets.css) and its source illustration path. This is a fictional independent festival and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/dbs-visitor-tickets@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/dbs-visitor-tickets@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
