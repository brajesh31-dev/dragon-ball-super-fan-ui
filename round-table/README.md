# Round Table

Arrange fictional dining guest tokens around six circular seats, rotate the complete table, and prevent duplicate assignments.

The round SVG diagram uses six labeled positions around a fixed decorative table. Occupied seats display names; open seats display their numbers. The adjacent text readout repeats the seat assignments, making the state understandable even without relying on the diagram color.

## Open or integrate locally

- [Standalone demonstration](https://brajesh31-dev.github.io/dragon-ball-super-fan-ui/round-table/)
- [Source document](index.html), [style sheet](round-table.css), [local script](round-table.js), [manifest](package.json), [license notice](LICENSE)
- [Gallery and repository overview](../README.md), [design guidance](../DESIGN.md), [contribution and test setup](../CONTRIBUTING.md), [security policy](../SECURITY.md)

From the repository root, use a local server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/round-table/`. The original panel can also be opened as its own document. It is not a framework plugin or native custom element: the script queries fixed IDs in the component document and initializes when its deferred script runs. Embed the complete document, for example `<iframe src="./round-table/index.html" title="Round Table"></iframe>`, and size the iframe to suit the host layout. Do not load two copies of this panel's script into the same document or expect an exported constructor, properties, custom events or a public JavaScript API.

The existing illustrated source manifest declares `@brajesh31-dev/dbs-round-table`, version `0.1.0`. For local development only, create and install its archive in an isolated temporary project without registry access or lifecycle scripts:

```sh
PACK_DIR="$(mktemp -d)"
INSTALL_DIR="$(mktemp -d)"
npm pack ./round-table --offline --ignore-scripts --pack-destination "$PACK_DIR"
npm install --prefix "$INSTALL_DIR" --offline --ignore-scripts --no-audit --no-fund "$PACK_DIR/brajesh31-dev-dbs-round-table-0.1.0.tgz"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$INSTALL_DIR/node_modules/@brajesh31-dev/dbs-round-table"
```

Open `http://127.0.0.1:8080/` when serving the installed standalone folder. This command uses local source archives, not published registry versions. Do not distribute illustrated archives as original-code-only packages. The MIT notice applies to original software; the unofficial fan-inspired illustrations and underlying anime property are not relicensed.

## Current DOM and state contract

The selectors identify the source document's existing controls and outputs, not a custom element API. The four guest options are the fixed fictional labels from this illustrated source; they are not real attendee information.

| Selector | Native element and initial value | Actual effect |
| --- | --- | --- |
| `#guest` | Select: Goku, Beerus, Whis, Bulma; initial first option | Chooses the fictional guest token to place or move. |
| `#seat` | Select: labels 1–6; values 0–5; initial first option | Chooses zero-based position in the six-entry internal array. |
| `#place` | Place guest button | Places a guest into an open seat, or moves the same guest from another position; rejects a seat occupied by a different guest. |
| `#rotate` | Rotate table button | Moves each complete entry one position clockwise, with seat 6 wrapping to seat 1. |
| `#clear` | Clear seats button | Clears all six positions immediately. |
| `#table`, `#seats` | SVG and generated SVG group | Rebuilds six circles and their name/number labels. These are not clickable controls. |
| `#labels` | Text render target | Lists all seat numbers and either the name or `Open`. |
| `#summary` | Text render target | Shows occupied positions out of six, such as `3/6 SEATED`. |
| `#status` | Paragraph with `role="status"` | Displays the occupied-seat rejection message. |

The initial internal assignment is `["Goku", "", "Beerus", "", "Whis", ""]`. Positions are zero-based in the array and one-based in the visible seat chooser/readout. An empty string represents an open seat. When placing a guest, the handler rejects a different existing occupant first; otherwise, it removes the selected guest's earlier occurrence and sets the selected position. This maintains uniqueness. Placing the same guest at their present seat is accepted without an observable occupancy change.

Rotation shifts the entire array right by one, including open seats. The diagram uses a fixed center (150, 140), radius 108 and angle `i * Math.PI / 3 - Math.PI / 2`; thus seat 1 begins at the top and subsequent positions proceed clockwise. Each occupied circle is blue and each open circle is white, with a text label in either case. The clear operation empties all six seats; there is no undo, export, persistence, arbitrary guest creation or drag/drop. To restore the original starter arrangement, reload the document.

## Worked interaction

Start with the source fixture exactly as shown below.

| Step | Readout |
| --- | --- |
| Initial | 1: Goku · 2: Open · 3: Beerus · 4: Open · 5: Whis · 6: Open; 3/6 SEATED. |
| Select Bulma, seat 2; Place guest | 1: Goku · 2: Bulma · 3: Beerus · 4: Open · 5: Whis · 6: Open; 4/6 SEATED. |
| With Bulma selected, choose seat 3 and place | Rejected with `Seat occupied. Choose an open seat.`; previous assignment unchanged. |
| With Bulma selected, choose seat 4 and place | 1: Goku · 2: Open · 3: Beerus · 4: Bulma · 5: Whis · 6: Open; still 4/6 SEATED. |
| Activate Rotate table | 1: Open · 2: Goku · 3: Open · 4: Beerus · 5: Bulma · 6: Whis; 4/6 SEATED. |
| Activate Clear seats | All six positions Open; 0/6 SEATED. |

For the separate original automated regression scenario, start fresh, place Bulma in seat 2, rotate, and confirm the readout moves Bulma to seat 3; clear and confirm 0/6 SEATED. The more detailed scenario above also exercises rejection and moving an existing token.

## Keyboard, layout and feedback

Use the two native select controls with the platform's keyboard commands and activate the focused Place guest, Rotate table and Clear seats buttons with Enter or Space. The diagram is not a keyboard seat picker; use the numbered select instead. The source uses native labels, visible focus outlines, a 44-pixel minimum control height and a single-column responsive breakpoint at 660 CSS pixels. Reduced-motion rules disable animation and transition effects.

The textual `#labels` readout provides a non-color representation of assignments, and errors are written to `#status` with `role="status"`. The SVG itself lacks a separately authored accessible title/description and the seat summary is not a live region. A previous rejection message can persist after successful actions. Clear seats has no confirmation or undo in the current model. These are known limitations to consider for accessible or destructive-action-sensitive integration; this is not a claim of conformance.

## Troubleshooting

- **Place guest rejected:** the selected seat contains a different guest. Move the selected guest to an open position instead; no existing assignment is overwritten.
- **Guest disappeared from an earlier seat:** this is expected when moving a token; the model rejects duplicates through unique assignment.
- **Numbers versus values seem off by one:** visible seat numbers are 1–6; native option values are 0–5.
- **Rotate changes the open position:** both occupied and open positions are rotated, with the last entry wrapping to the first.
- **Clear cannot be reversed:** reload restores the starter fixture, but does not restore a later custom arrangement.

## Verification and scope

The existing browser suite exercises the actual panel at 930, 390 and 320 CSS pixel widths, including image decoding, overflow and page-error assertions. With the development test runner prepared using [the repository contribution guide](../CONTRIBUTING.md), run the focused existing test from the repository root:

```sh
TEST_ONLY=round-table node tools/test-components.cjs
```

Use the complete existing verification suite for repository-wide changes. The additional worked examples in this document are source-derived manual regression scenarios, not a claim that each is a separate automated test. Record observed results before claiming verification. Use only fictional inputs: this is a local educational demonstration, not a production system, external service, security control or official franchise product.

