# Travel Leg Math

Reorder fictional interplanetary travel legs and calculate cumulative model distance, tracking the exact order and total.

The itinerary cards show each leg's model distance and the cumulative distance up to that position. Reordering is real adjacent swapping, not a visual-only animation: the cumulative labels recompute from the changed order and the exported JSON preserves the current sequence.

## Open or integrate locally

- [Standalone demonstration](https://brajesh31-dev.github.io/dragon-ball-super-fan-ui/travel-leg-math/)
- [Source document](index.html), [style sheet](travel-leg-math.css), [local script](travel-leg-math.js), [manifest](package.json), [license notice](LICENSE)
- [Gallery and repository overview](../README.md), [design guidance](../DESIGN.md), [contribution and test setup](../CONTRIBUTING.md), [security policy](../SECURITY.md)

From the repository root, use a local server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/travel-leg-math/`. The original panel can also be opened as its own document. It is not a framework plugin or native custom element: the script queries fixed IDs in the component document and initializes when its deferred script runs. Embed the complete document, for example `<iframe src="./travel-leg-math/index.html" title="Travel Leg Math"></iframe>`, and size the iframe to suit the host layout. Do not load two copies of this panel's script into the same document or expect an exported constructor, properties, custom events or a public JavaScript API.

The existing illustrated source manifest declares `@brajesh31-dev/dbs-travel-leg-math`, version `0.1.0`. For local development only, create and install its archive in an isolated temporary project without registry access or lifecycle scripts:

```sh
PACK_DIR="$(mktemp -d)"
INSTALL_DIR="$(mktemp -d)"
npm pack ./travel-leg-math --offline --ignore-scripts --pack-destination "$PACK_DIR"
npm install --prefix "$INSTALL_DIR" --offline --ignore-scripts --no-audit --no-fund "$PACK_DIR/brajesh31-dev-dbs-travel-leg-math-0.1.0.tgz"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$INSTALL_DIR/node_modules/@brajesh31-dev/dbs-travel-leg-math"
```

Open `http://127.0.0.1:8080/` when serving the installed standalone folder. This command uses local source archives, not published registry versions. Do not distribute illustrated archives as original-code-only packages. The MIT notice applies to original software; the unofficial fan-inspired illustrations and underlying anime property are not relicensed.

## Current DOM and state contract

The following selectors describe the current standalone document and generated controls for maintenance and testing. They are not properties, custom events or a public imperative API.

| Selector / control | Current behavior |
| --- | --- |
| `#legs` | Generates one card for each current row, including a heading, distance/cumulative text and two reorder buttons. |
| Earlier [leg name] | Swaps the selected card with its previous neighbor; disabled for the first row. The generated button has the complete visible name. |
| Later [leg name] | Swaps the selected card with its next neighbor; disabled for the last row. |
| `#summary` | Displays total distance as `57 MODEL UNITS`. |
| `#undo` | Undo reorder; restores the previous complete order snapshot; disabled when history is empty. |
| `#reset` | Restore itinerary; copies the original four rows and clears all reorder history. |
| `#save` | Export itinerary; downloads `travel-legs.json` representing the current order. |
| `#status` | Existing paragraph with `role="status"`; normal reorder/reset/export do not write a message to it. |

The initial data is a fixed list of `[name, distance]` pairs:

| Position | Name | Model distance | Initial cumulative |
| --- | --- | ---: | ---: |
| 1 | Blue planet | 18 | 18 |
| 2 | Orange moon | 9 | 27 |
| 3 | Garden world | 24 | 51 |
| 4 | Festival station | 6 | 57 |

The script starts by copying these rows. A move saves a complete copied order in history and swaps two adjacent entries; it then redraws all cards and sums each numeric distance from the first position onward. The total remains 57 under every valid reordering. Undo pops the most recent snapshot; Restore itinerary clears all such snapshots and returns to the starting order. The fixed distances cannot be edited or extended through the current UI. There is no drag/drop, route calculation, map, network request, import or persistence; this is illustrative arithmetic, not real travel or navigation.

## Worked reorder and export

Start fresh and inspect the cumulative labels.

| Action | Expected order and cumulative values |
| --- | --- |
| Initial | Blue planet 18; Orange moon 27; Garden world 51; Festival station 57. |
| Activate Later Blue planet | Orange moon 9; Blue planet 27; Garden world 51; Festival station 57. |
| Activate Earlier Garden world | Orange moon 9; Garden world 33; Blue planet 51; Festival station 57. |
| Activate Undo reorder | Orange moon 9; Blue planet 27; Garden world 51; Festival station 57. |
| Activate Export itinerary | Downloads the current ordering as `travel-legs.json`, without changing history or total. |
| Activate Restore itinerary | Original order restored; Undo disabled because history is cleared. |

At the export step, the local JSON is:

```json
[
  {
    "name": "Orange moon",
    "distance": 9
  },
  {
    "name": "Blue planet",
    "distance": 18
  },
  {
    "name": "Garden world",
    "distance": 24
  },
  {
    "name": "Festival station",
    "distance": 6
  }
]
```

The exported fields are `name` and `distance`; the cumulative total is rendered from the ordering rather than written into each saved object. The native browser downloads a local Blob via a temporary object URL, which the script revokes shortly afterwards. No data is submitted to a server.

## Keyboard, layout and feedback

The generated Earlier and Later buttons are native buttons with descriptive names. Tab through the cards in DOM order; operation is possible using Enter or Space on an enabled button. Boundary controls are disabled, not loops: Earlier on the first row and Later on the last cannot make an out-of-range move through the normal UI. The controls use a 44-pixel minimum height and visible focus outlines. Cards and the main work area support the source's responsive single-column breakpoint at 660 CSS pixels, and reduced-motion CSS disables animation/transition effects.

Every reorder rebuilds the entire card container. The currently focused generated button may be removed and focus is not explicitly restored; use the keyboard to locate the new position after a move. The summary and cumulative labels are plain text without an authored live announcement. The existing status paragraph has `role="status"`, but normal operations do not set that text. These are actual limitations, not a guarantee of formal accessibility conformance.

## Troubleshooting

- **Reorder button disabled:** the card is already at that ordering boundary. Use the other direction or another row.
- **Total unchanged:** expected; the four distances are fixed, so only the cumulative values and sequence change.
- **Undo has no effect after Restore itinerary:** reset clears all reorder history. There is no redo.
- **Focus jumps after reorder:** cards and buttons are rebuilt on each draw; navigate again to the intended card's control.
- **Export missing:** check browser downloads and permission; the local document does not upload anything.
- **Custom distance cannot be entered:** this source intentionally demonstrates a fixed four-leg model. A configurable distance API would require a separately reviewed source enhancement.

## Verification and scope

The existing browser suite exercises the actual panel at 930, 390 and 320 CSS pixel widths, including image decoding, overflow and page-error assertions. With the development test runner prepared using [the repository contribution guide](../CONTRIBUTING.md), run the focused existing test from the repository root:

```sh
TEST_ONLY=travel-leg-math node tools/test-components.cjs
```

Use the complete existing verification suite for repository-wide changes. The additional worked examples in this document are source-derived manual regression scenarios, not a claim that each is a separate automated test. Record observed results before claiming verification. Use only fictional inputs: this is a local educational demonstration, not a production system, external service, security control or official franchise product.

