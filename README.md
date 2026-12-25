# Dragon Ball Super – Unofficial Fan UI

25 independent functional festival, household, astronomical and puzzle instruments. Inspired by Dragon Ball Super: Beerus, ranked #8 on [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not combat, hazardous, gambling or medical advice.
[Live gallery](https://brajesh31-dev.github.io/dragon-ball-super-fan-ui/) · [Design handbook](DESIGN.md) · [Security policy](SECURITY.md) · [Contributing](CONTRIBUTING.md)

## Contents

- [Run locally](#run-locally)
- [Components](#components)
- [Local package integration](#local-package-integration)
- [Verification and publishing boundaries](#verification-and-publishing-boundaries)

## Run locally

Clone the source and serve the relative files over loopback:

```sh
git clone https://github.com/brajesh31-dev/dragon-ball-super-fan-ui.git
cd dragon-ball-super-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/`. Search and filter the gallery, choose a component, or open a standalone folder. Each component also works directly from its folder without a network or production package dependencies. The separate document owns its native DOM selectors, model state and local exports; avoid loading multiple panel scripts into a single host document. The cobalt/cyan and bright orange design establishes a playful fictional festival scene; the illustration never substitutes for actual state feedback.


## Components

- [Festival Schedule](festival-schedule/): Arrange fictional festival events with chosen start and duration; identify actual overlaps and remove the most recently added event.
- [Visitor Tickets](visitor-tickets/): Issue incrementing fictional visitor passes with selected gate and group size; prevent capacity overflow and cancel the most recent issuance.
- [Round Table](round-table/): Arrange fictional dining guest tokens around six circular seats, rotate the complete table, and prevent duplicate assignments.
- [Travel Leg Math](travel-leg-math/): Reorder fictional interplanetary travel legs and calculate cumulative model distance, tracking the exact order and total.
- [Locker Station](locker-station/): Assign each fictional guest a unique locker number, reject occupied slots, and release a locker with undo.
- [Gadget Shelf](gadget-shelf/): Transfer fictional household gadget tokens between display and storage shelves without losing units or exceeding capacities.
- [Food Token Wallet](food-token-wallet/): Allocate pretend festival food points among decorative menu cards with exact costs, remaining balance and undo; no purchases.
- [Menu Portion Math](menu-portion-math/): Scale fictional decorative menu-card quantities by the number of diners; display exact model totals, not cooking instructions.
- [Gadget Label Check](gadget-label-check/): Generate and validate a toy gadget-label check digit using a weighted digit-sum model. Not a real barcode standard.
- [Festival Checklist](festival-checklist/): Maintain an editable fictional festival setup checklist with categories, completion progress, filtering and JSON export.
- [Planet Scale](planet-scale/): Compare decorative fictional planet disks using actual radius scaling and mathematical area ratios; not real astronomy data.
- [Orbit Ellipse](orbit-ellipse/): Move an illustrative point around a geometric ellipse, change its vertical radius, and display actual model coordinates; not orbital physics.
- [Moon Wheel](moon-wheel/): Select a normalized lunar-cycle position and compute illuminated percentage with a changing series of decorative phase cards.
- [Planet Palette](planet-palette/): Customize a digital planet palette using hue, saturation and lightness, and calculate a contrasting opposite hue.
- [Star Degrees](star-degrees/): Build a decorative constellation by toggling connections between fictional stars; show each star’s degree and total links.
- [Number Slide](number-slide/): Slide a numbered tile into the empty neighbor to solve a preset 4×4 puzzle, with move count and reversible history.
- [Food Memory](food-memory/): Reveal and match pairs of fictional food-icon cards, count attempts, and restart a fixed sample memory board.
- [Pixel Clues](pixel-clues/): Fill a 4×4 color puzzle by checking row and column totals against a fixed target pattern; reveal success only when all clue totals match.
- [Friendly Rounds](friendly-rounds/): Record winners of a fictional noncompetitive tabletop point game using a best-of-three round tally; undo a round and reset.
- [Shape Reflection](shape-reflection/): Reflect a colored geometric shape across horizontal or vertical axes and rotate it by 90 degrees; inspect transformed point coordinates.
- [Gadget Contrast](gadget-contrast/): Change a decorative household gadget casing and label color; calculate actual WCAG contrast ratio on a live vector display.
- [Festival Postcard](festival-postcard/): Create a fictional festival invitation with editable name, date and color; export the exact standalone SVG.
- [Festival Bunting](festival-bunting/): Design decorative pennants with selectable pattern repetition, flag shape and alternating color; export the SVG.
- [Cosmic Countdown](cosmic-countdown/): Operate a local model festival countdown with start, pause, resume and reset; the radial progress represents remaining time.
- [Fountain Pattern](fountain-pattern/): Configure an original decorative fountain diagram with symmetric curves and selectable colors; export the exact visual model, not an engineering design.

## Local package integration

All 25 component manifests currently declare version `0.1.0`, with no runtime dependency entries. These are **local illustrated source archives**, not verified public registry versions. Use the actual manifest package names below to locate the installed package; no registry install command is implied.

```sh
PACK_DIR="$(mktemp -d)"
INSTALL_DIR="$(mktemp -d)"
npm pack ./festival-schedule --offline --ignore-scripts --pack-destination "$PACK_DIR"
npm install --prefix "$INSTALL_DIR" --offline --ignore-scripts --no-audit --no-fund "$PACK_DIR/brajesh31-dev-dbs-festival-schedule-0.1.0.tgz"
```

The umbrella is `@brajesh31-dev/dragon-ball-super-fan-ui`. To test a different root or component archive, use its corresponding path and inspect the archive name and contents. Run local installs only in an appropriate isolated project. The manifest includes illustrated assets; do not publish these archives to GitHub Packages or public npm. An original-code-only edition would require separate staged artifacts, appropriate rights notices, and real browser/archive/registry verification.

| Standalone folder | Exact package name (local manifest) |
| --- | --- |
| [festival-schedule](festival-schedule/) | `@brajesh31-dev/dbs-festival-schedule` |
| [visitor-tickets](visitor-tickets/) | `@brajesh31-dev/dbs-visitor-tickets` |
| [round-table](round-table/) | `@brajesh31-dev/dbs-round-table` |
| [travel-leg-math](travel-leg-math/) | `@brajesh31-dev/dbs-travel-leg-math` |
| [locker-station](locker-station/) | `@brajesh31-dev/dbs-locker-station` |
| [gadget-shelf](gadget-shelf/) | `@brajesh31-dev/dbs-gadget-shelf` |
| [food-token-wallet](food-token-wallet/) | `@brajesh31-dev/dbs-food-token-wallet` |
| [menu-portion-math](menu-portion-math/) | `@brajesh31-dev/dbs-menu-portion-math` |
| [gadget-label-check](gadget-label-check/) | `@brajesh31-dev/dbs-gadget-label-check` |
| [festival-checklist](festival-checklist/) | `@brajesh31-dev/dbs-festival-checklist` |
| [planet-scale](planet-scale/) | `@brajesh31-dev/dbs-planet-scale` |
| [orbit-ellipse](orbit-ellipse/) | `@brajesh31-dev/dbs-orbit-ellipse` |
| [moon-wheel](moon-wheel/) | `@brajesh31-dev/dbs-moon-wheel` |
| [planet-palette](planet-palette/) | `@brajesh31-dev/dbs-planet-palette` |
| [star-degrees](star-degrees/) | `@brajesh31-dev/dbs-star-degrees` |
| [number-slide](number-slide/) | `@brajesh31-dev/dbs-number-slide` |
| [food-memory](food-memory/) | `@brajesh31-dev/dbs-food-memory` |
| [pixel-clues](pixel-clues/) | `@brajesh31-dev/dbs-pixel-clues` |
| [friendly-rounds](friendly-rounds/) | `@brajesh31-dev/dbs-friendly-rounds` |
| [shape-reflection](shape-reflection/) | `@brajesh31-dev/dbs-shape-reflection` |
| [gadget-contrast](gadget-contrast/) | `@brajesh31-dev/dbs-gadget-contrast` |
| [festival-postcard](festival-postcard/) | `@brajesh31-dev/dbs-festival-postcard` |
| [festival-bunting](festival-bunting/) | `@brajesh31-dev/dbs-festival-bunting` |
| [cosmic-countdown](cosmic-countdown/) | `@brajesh31-dev/dbs-cosmic-countdown` |
| [fountain-pattern](fountain-pattern/) | `@brajesh31-dev/dbs-fountain-pattern` |

## Verification and publishing boundaries

The existing [Pages verification workflow](.github/workflows/gallery.yml) runs the real component and gallery browsers at 930, 390 and 320 CSS pixels, performs clean offline local archive installations, assembles the gallery, and checks the expected 26 HTML entry points and 26 WebP files before deployment. See [contributing guidance](CONTRIBUTING.md) for a local equivalent using the workflow's Playwright version and [security policy](SECURITY.md) for responsible private reporting.

```sh
node tools/verify-all.cjs  # with Playwright and Chromium installed
bash tools/verify-pack.sh
```

A working browser demo is not a security certification. The local archive suite checks installability, not registry publication or illustration rights. The current workflow does not perform an independent advisory audit. Keep the original-software license and fan-inspired art notices separate, and do not assert browser, package, advisory or deployment success before observing the corresponding actual result. Do not enter real personal or financial information in a fictional panel. No public npm registry publication is authorized by these instructions.

