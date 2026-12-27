# Visitor Tickets: standalone integration and software distribution

[Source](../index.html) · [DOM contract](data-contract.md) · [Package manifest](../package.json)

Serve collection on loopback HTTP and open `/visitor-tickets/index.html`.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

```html
<iframe src="visitor-tickets/index.html" title="Visitor Tickets interactive panel"></iframe>
```

The illustrated source has sibling HTML, JS, CSS and raster assets. It is not a reusable module or custom element: its private IIFE queries the whole document. Use independent iframe documents for multiple instances, unique IDs, same-origin access for inspected fixture DOM only, and native events rather than global state writes. No cross-origin message bridge.

## Verified original-code GitHub preview

Reserved name `@brajesh31-dev/dbs-visitor-tickets`, source manifest v0.1.0. The illustrated manifest includes assets and is not proof of publication. The verified v0.1.0 original JS/CSS edition omits artwork, neutral SVG, HTML, examples and generated docs/type files unless independently approved. New `types/component.d.ts` here is a source-only selector contract, not runtime or automatically packaged API. Supply independently authorized host markup and decoration. The verified package exports script `.` or `./script.js`, CSS `./style.css` as verified in the actual artifact; no class or auto-mount export.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/dbs-visitor-tickets@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This command refers to a verified public GitHub Packages version. Public npm submission deferred. Preserve the existing original source and its rights notice.

## Host-specific constraints

Capacity is fixed twelve toy slots; rejected issue preserves count and ID sequence. Cancel is LIFO and does not reuse ID. Gate affects category, not separate capacity. Export JSON includes local id/gate/size even for empty, no personal records. No actual event or booking.

The [scenario](../tests/fixtures/scenario.json) describes the exact initial and post-action observations expected from a compatible isolated native host.
