# Round Table: standalone integration and software distribution

[Source](../index.html) · [DOM contract](data-contract.md) · [Package manifest](../package.json)

Serve collection on loopback HTTP and open `/round-table/index.html`.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

```html
<iframe src="round-table/index.html" title="Round Table interactive panel"></iframe>
```

The illustrated source has sibling HTML, JS, CSS and raster assets. It is not a reusable module or custom element: its private IIFE queries the whole document. Use independent iframe documents for multiple instances, unique IDs, same-origin access for inspected fixture DOM only, and native events rather than global state writes. No cross-origin message bridge.

## Source-gallery-only boundary

Reserved historical name `@brajesh31-dev/dbs-round-table` v0.1.0; existing illustrated source and historical neutral staging remain unchanged. Exact original runtime embeds franchise character labels, so this component is excluded from the strict new code-only candidate even if artwork is omitted. Do not redistribute source presets or assume an artwork-free archive resolves that boundary. The new selector declarations are source documentation only. No registry install or public npm submission offered.

## Host-specific constraints

Seat choices display1–6 but underlying native values0–5. Target already occupied by different guest blocks; same guest can be moved to any open target. Clear only state, not chosen controls; rotation is index shift not real table movement. This component is held from strict package because exact JS contains character names. No export.

The [scenario](../tests/fixtures/scenario.json) describes the exact initial and post-action observations expected from a compatible isolated native host.
