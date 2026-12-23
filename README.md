# Dragon Ball Super – Unofficial Fan UI

25 independent functional festival, household, astronomical and puzzle instruments. Inspired by Dragon Ball Super A new title, Beerus, ranked #8 on the chart of [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not combat, hazardous, gambling or medical advice.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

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

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.
