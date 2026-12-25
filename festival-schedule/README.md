# Festival Schedule

Arrange fictional festival events with chosen start and duration; identify actual overlaps and remove the most recently added event.

The cobalt and cream schedule cards are a functional, same-day interval model. Their orange-edged cards are sorted by start time; the conflict strip names overlapping event pairs instead of merely marking an unspecified warning. The illustration is decorative and does not replace the actual state.

## Open or integrate locally

- [Standalone demonstration](https://brajesh31-dev.github.io/dragon-ball-super-fan-ui/festival-schedule/)
- [Source document](index.html), [style sheet](festival-schedule.css), [local script](festival-schedule.js), [manifest](package.json), [license notice](LICENSE)
- [Gallery and repository overview](../README.md), [design guidance](../DESIGN.md), [contribution and test setup](../CONTRIBUTING.md), [security policy](../SECURITY.md)

From the repository root, use a local server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/festival-schedule/`. The original panel can also be opened as its own document. It is not a framework plugin or native custom element: the script queries fixed IDs in the component document and initializes when its deferred script runs. Embed the complete document, for example `<iframe src="./festival-schedule/index.html" title="Festival Schedule"></iframe>`, and size the iframe to suit the host layout. Do not load two copies of this panel's script into the same document or expect an exported constructor, properties, custom events or a public JavaScript API.

The existing illustrated source manifest declares `@brajesh31-dev/dbs-festival-schedule`, version `0.1.0`. For local development only, create and install its archive in an isolated temporary project without registry access or lifecycle scripts:

```sh
PACK_DIR="$(mktemp -d)"
INSTALL_DIR="$(mktemp -d)"
npm pack ./festival-schedule --offline --ignore-scripts --pack-destination "$PACK_DIR"
npm install --prefix "$INSTALL_DIR" --offline --ignore-scripts --no-audit --no-fund "$PACK_DIR/brajesh31-dev-dbs-festival-schedule-0.1.0.tgz"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$INSTALL_DIR/node_modules/@brajesh31-dev/dbs-festival-schedule"
```

Open `http://127.0.0.1:8080/` when serving the installed standalone folder. This command uses local source archives, not published registry versions. Do not distribute illustrated archives as original-code-only packages. The MIT notice applies to original software; the unofficial fan-inspired illustrations and underlying anime property are not relicensed.

## Current DOM and state contract

The selectors below identify existing controls and render targets for embedding, maintenance and regression testing. They are not an exported imperative API.

| Selector | Native element and initial value | Actual effect |
| --- | --- | --- |
| `#name` | Text input; Cosmic music; maximum 35 characters in markup | Trimmed on add; empty name is rejected. |
| `#time` | Time input; 10:30 | Parsed as hours and minutes, with no date or timezone. |
| `#duration` | Range; 15–120 minutes, initial 45, native default step 1 | Added to the start in minutes. |
| `#add` | Add event button | Appends a valid event to internal insertion-order state and redraws. |
| `#undo` | Undo event button, disabled initially | Removes the most recently added event; the initial seed is protected by the disabled state. |
| `#events` | Generated event-card container | Contains event names and formatted start/end text sorted by start. |
| `#summary` | Text render target | Shows the current count as `1 EVENTS`, `2 EVENTS`, etc. |
| `#conflicts` | Text render target | Shows named overlapping pairs separated by middle dots or `No overlaps`. |
| `#status` | Paragraph with `role="status"` | Displays the validation message on rejected input. |

The local state starts with one row, `{name: "Garden tour", start: 600, end: 660}`, using integer minutes from midnight. Every document owns its own rows; a reload restores the initial row. The display sorts a copy of the rows, so the undo button acts on insertion order, not visual chronological order.

The overlap predicate for any two intervals is `a.start < b.end && b.start < a.end`. This treats adjacent intervals as non-overlapping. It enumerates every overlapping pair in insertion order; an overlap is reported, not blocked. The duration is limited by the native range, and the add handler rejects an empty name, empty time or end after 1440 minutes. A range ending at midnight is allowed and displayed as `24:00`; crossing midnight is rejected. There is no date, time-zone conversion, recurrence, collision prevention, individual edit/delete, export or persistence. Duplicate names are not rejected by this model.

## Worked interaction

Start with a fresh document.

| Action | Expected state |
| --- | --- |
| Observe the seed | Garden tour, 10:00–11:00; `1 EVENTS`; `No overlaps`; Undo disabled. |
| Use default name, time and duration and activate Add event | Cosmic music, 10:30–11:15; `2 EVENTS`; `Garden tour / Cosmic music` reported. |
| Add Early setup, 09:00, duration 15 | Three events; Early setup is visually first; existing Garden tour/Cosmic music conflict persists. |
| Activate Undo event | Early setup is removed despite being visually first; two events and the same conflict remain. |
| Activate Undo event again | Only Garden tour remains; `No overlaps`; Undo disabled. |
| Enter Adjacent study, 11:00, duration 15 and add | Two events; `No overlaps`, because the boundary touches but does not overlap. |
| Enter Late study, 23:50, duration 15 and add | Rejected with `Use a name and a same-day time range.`; prior two events unchanged. |

An additional boundary check is a 23:45 start with duration 15, which is permitted and ends at 24:00. Do not use actual bookings, personal appointments or operational deadlines.

## Keyboard, layout and feedback

Use Tab to reach the name, time and duration fields and the action buttons; enter text with the native input and use the platform's native time/range keyboard commands. Activate a focused enabled button with Enter or Space. The button and input styles use a three-pixel `focus-visible` outline; button and control minimum heights are 44 pixels. At widths up to 660 CSS pixels, the illustration and the form/model panels switch to single-column layout. Reduced-motion CSS disables animation, transitions and smooth scrolling.

Names are rendered using text nodes and `textContent`, not interpolated HTML. Screen-reader users can inspect the event headings and conflict text; only validation status has an authored live region. Counts and conflict changes are not automatically announced as live status, and a prior error can remain in the status line after a later successful action. Do not infer failure solely from a stale message: inspect the row count and cards. The source does not implement a separate focus-management controller or claim full accessibility conformance.

## Troubleshooting

- **No new card:** check that the trimmed name is nonempty, the native time field is filled and the event ends within the same day. The handler does not reject overlaps.
- **Wrong event appears to have been removed:** undo follows insertion order, not the sorted card position. Compare the event added just before undo.
- **Conflicts remain after adding another event:** conflict pairs describe all current overlaps, not just the selected/latest row.
- **Range ends at 24:00:** this is the model's numeric midnight boundary, not a date-aware appointment.
- **State disappeared:** reload creates the original starter row; this panel has no save/export or local persistence.

## Verification and scope

The existing browser suite exercises the actual panel at 930, 390 and 320 CSS pixel widths, including image decoding, overflow and page-error assertions. With the development test runner prepared using [the repository contribution guide](../CONTRIBUTING.md), run the focused existing test from the repository root:

```sh
TEST_ONLY=festival-schedule node tools/test-components.cjs
```

Use the complete existing verification suite for repository-wide changes. The additional worked examples in this document are source-derived manual regression scenarios, not a claim that each is a separate automated test. Record observed results before claiming verification. Use only fictional inputs: this is a local educational demonstration, not a production system, external service, security control or official franchise product.

