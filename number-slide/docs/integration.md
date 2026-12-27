# Number Slide: standalone integration and software distribution

[Source](../index.html) · [DOM contract](data-contract.md) · [Package manifest](../package.json)

Serve collection on loopback HTTP and open `/number-slide/index.html`.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

```html
<iframe src="number-slide/index.html" title="Number Slide interactive panel"></iframe>
```

The illustrated source has sibling HTML, JS, CSS and raster assets. It is not a reusable module or custom element: its private IIFE queries the whole document. Use independent iframe documents for multiple instances, unique IDs, same-origin access for inspected fixture DOM only, and native events rather than global state writes. No cross-origin message bridge.

## Original code-only candidate

Reserved name `@brajesh31-dev/dbs-number-slide`, source manifest v0.1.0. The illustrated manifest includes assets and is not proof of publication. A separately reviewed v0.1.0 exact original JS/CSS candidate must omit artwork, neutral SVG, HTML, examples and generated docs/type files unless independently approved. New `types/component.d.ts` here is a source-only selector contract, not runtime or automatically packaged API. Supply independently authorized host markup and decoration. Candidate package exports script `.` or `./script.js`, CSS `./style.css` only if verified in the actual artifact; no class or auto-mount export.

Only after that exact eligible artifact is visibly published and access is available:

```sh
npm install @brajesh31-dev/dbs-number-slide@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Conditional command, not a claim of successful registry installation. Public npm submission deferred. Preserve the existing original source and its rights notice. No registry write made here.

## Host-specific constraints

Raw callback assumes enabled legal tile, do not manually invoke disabled buttons. Solved state disables every tile but Undo remains until history empty. Move count reflects undo history, not lifetime attempts. No randomized game or network scoring.

The [scenario](../tests/fixtures/scenario.json) describes the exact initial and post-action observations expected from a compatible isolated native host.
