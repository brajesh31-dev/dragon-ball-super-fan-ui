# Visitor Tickets

Issue incrementing fictional visitor passes with selected gate and group size; prevent capacity overflow and cancel the most recent issuance.

Dashed blue/orange pass cards identify the chosen gate with both visible text and a color treatment. The live capacity strip uses a real sum of group sizes, so the model distinguishes issued passes from the number of visitors.

## Open or integrate locally

- [Standalone demonstration](https://brajesh31-dev.github.io/dragon-ball-super-fan-ui/visitor-tickets/)
- [Source document](index.html), [style sheet](visitor-tickets.css), [local script](visitor-tickets.js), [manifest](package.json), [license notice](LICENSE)
- [Gallery and repository overview](../README.md), [design guidance](../DESIGN.md), [contribution and test setup](../CONTRIBUTING.md), [security policy](../SECURITY.md)

From the repository root, use a local server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/visitor-tickets/`. The original panel can also be opened as its own document. It is not a framework plugin or native custom element: the script queries fixed IDs in the component document and initializes when its deferred script runs. Embed the complete document, for example `<iframe src="./visitor-tickets/index.html" title="Visitor Tickets"></iframe>`, and size the iframe to suit the host layout. Do not load two copies of this panel's script into the same document or expect an exported constructor, properties, custom events or a public JavaScript API.

The existing illustrated source manifest declares `@brajesh31-dev/dbs-visitor-tickets`, version `0.1.0`. For local development only, create and install its archive in an isolated temporary project without registry access or lifecycle scripts:

```sh
PACK_DIR="$(mktemp -d)"
INSTALL_DIR="$(mktemp -d)"
npm pack ./visitor-tickets --offline --ignore-scripts --pack-destination "$PACK_DIR"
npm install --prefix "$INSTALL_DIR" --offline --ignore-scripts --no-audit --no-fund "$PACK_DIR/brajesh31-dev-dbs-visitor-tickets-0.1.0.tgz"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$INSTALL_DIR/node_modules/@brajesh31-dev/dbs-visitor-tickets"
```

Open `http://127.0.0.1:8080/` when serving the installed standalone folder. This command uses local source archives, not published registry versions. Do not distribute illustrated archives as original-code-only packages. The MIT notice applies to original software; the unofficial fan-inspired illustrations and underlying anime property are not relicensed.

## Current DOM and state contract

These are existing DOM integration and test selectors, not a public JavaScript API.

| Selector | Native element and initial value | Actual effect |
| --- | --- | --- |
| `#gate` | Native select; Blue or Orange; initial Blue | Gate label stored on each newly issued pass. |
| `#size` | Range; 1–5, initial 3, native default step 1 | Determines the number of visitors in the new group. |
| `#issue` | Issue passes button | Appends one group pass if capacity allows it. |
| `#undo` | Cancel latest button, disabled initially | Removes the most recently issued group pass. |
| `#export` | Export passes button | Downloads the current JSON array as `visitor-passes.json`. |
| `#tickets` | Rendered pass-card container | Displays ascending issuance order and the selected gate in text and `data-gate`. |
| `#capacity` | Text render target | Shows the remaining number, initially `12 spaces remaining`. |
| `#summary` | Text render target | Displays visitors used, initially `0/12 VISITORS`. |
| `#status` | Paragraph with `role="status"` | Displays `Group exceeds remaining capacity.` on overflow. |

The closure starts with an empty ticket array and next numeric ID 1. Each accepted group creates one object with `id` (incrementing integer), `gate` (Blue or Orange), and `size` (native range value as a number). Total used is the sum of all current sizes, with a fixed capacity of 12 shared across both gates. Issuance is accepted when used plus size is at most 12; the rejected attempt does not consume a new ID or alter existing tickets.

Cancel latest removes the last accepted group and frees all its spaces. It does not rewind the ID counter, and it is not an arbitrary search/delete feature. Display labels are padded to three digits, such as `PASS 001`; saved JSON stores the numeric ID without that formatting. Export does not consume capacity or modify state, and an empty state exports an empty JSON array. The model has no import, database, authentication, real QR code, payments, or gate-specific capacity. Reload resets both the tickets and the counter.

## Worked interaction and export

Start fresh, using only example groups.

| Action | Expected visible state |
| --- | --- |
| Observe initial state | 0/12 VISITORS; 12 spaces remaining; no passes; Cancel latest disabled. |
| Issue default Blue group of 3 | PASS 001; Blue gate · 3 visitors; 3/12 VISITORS; 9 spaces remaining. |
| Select Orange and size 5, then issue | PASS 002; Orange gate · 5 visitors; 8/12 VISITORS; 4 spaces remaining. |
| Attempt another group of 5 | Rejected with `Group exceeds remaining capacity.`; still 8/12 and 4 spaces. |
| Activate Cancel latest | PASS 002 removed; 3/12 and 9 spaces remaining. |
| Select Orange size 2 and issue | PASS 003, not PASS 002; 5/12 VISITORS and 7 spaces remaining. |
| Activate Export passes | Browser downloads `visitor-passes.json`, without modifying the two active passes. |

The example export, formatted by the implementation, is:

```json
[
  {
    "id": 1,
    "gate": "Blue",
    "size": 3
  },
  {
    "id": 3,
    "gate": "Orange",
    "size": 2
  }
]
```

To test the exact capacity boundary, start fresh, issue groups of 5, 5 and 2; 12/12 VISITORS is accepted. Attempt one additional visitor and confirm the original groups remain intact.

The export helper constructs a local JSON Blob and temporary object URL, activates a download link, removes that link and revokes the URL after a short delay. It does not upload records or call a service. Browser download handling can vary; inspect the resulting file before sharing it, and use only fictional data.

## Keyboard, layout and feedback

Tab to the gate select, group-size range and buttons. Use native select and slider keyboard commands, then activate Issue passes, Cancel latest or Export passes with Enter or Space. Buttons and inputs are styled with a visible focus outline and a 44-pixel minimum height. Ticket cards identify both the gate and group size in text; color is supplemental. The panel becomes one-column at 660 CSS pixels and below, with reduced-motion rules available.

The existing `#status` live region provides validation text, but capacity changes, new cards and export completion do not have authored live announcements. A previous overflow error can remain even after a successful subsequent issuance; inspect the actual count and card list. Do not claim formal accessibility conformance from this markup alone.

## Troubleshooting

- **Issue fails:** compare the selected group size with total remaining spaces; changing gate does not reset capacity.
- **Pass number skips:** cancellation restores capacity but not the increasing ID counter. This is expected.
- **Export appears absent:** check the browser's download permission and downloads list; the local state is unchanged even if the download is blocked.
- **Unexpected data in export:** inspect whether the last group was canceled; exported objects are only the active group records, in issuance order.
- **No passes after reload:** this model deliberately starts empty and has no saved storage or import.

## Verification and scope

The existing browser suite exercises the actual panel at 930, 390 and 320 CSS pixel widths, including image decoding, overflow and page-error assertions. With the development test runner prepared using [the repository contribution guide](../CONTRIBUTING.md), run the focused existing test from the repository root:

```sh
TEST_ONLY=visitor-tickets node tools/test-components.cjs
```

Use the complete existing verification suite for repository-wide changes. The additional worked examples in this document are source-derived manual regression scenarios, not a claim that each is a separate automated test. Record observed results before claiming verification. Use only fictional inputs: this is a local educational demonstration, not a production system, external service, security control or official franchise product.

