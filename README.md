# Dragon Ball Super – Unofficial Fan UI

25 independent functional festival, household, astronomical and puzzle instruments. Inspired by Dragon Ball Super: Beerus, ranked #8 on [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not combat, hazardous, gambling or medical advice.
![Existing source festival cover](art/festival-cover.webp)

[Live gallery](https://brajesh31-dev.github.io/dragon-ball-super-fan-ui/) · [Design handbook](DESIGN.md) · [Security policy](SECURITY.md) · [Contributing](CONTRIBUTING.md)

## Contents

- [Run locally](#run-locally)
- [Components](#components)
- [Worked chapter interactions](#worked-chapter-interactions)
- [Architecture and governance](#architecture-and-governance)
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

The five real gallery categories have five controls each. All 25 original source illustrations remain; the proposed strict code-only edition excludes all art and HTML. Three named-runtime controls are held in their original source pages. The package row below is a candidate identity, not actual availability of any new registry version.

| Chapter | Control | Local behavior | Strict v0.1.0 candidate |
|---|---|---|---|
| Festival operations | ![Existing Festival Schedule illustration](festival-schedule/assets/festival-schedule.webp) [Festival Schedule](festival-schedule/) | Arrange fictional festival events with chosen start and duration; identify actual overlaps and remove the most recently added event. | @brajesh31-dev/dbs-festival-schedule@0.1.0 (GitHub verified) |
| Festival operations | ![Existing Visitor Tickets illustration](visitor-tickets/assets/visitor-tickets.webp) [Visitor Tickets](visitor-tickets/) | Issue incrementing fictional visitor passes with selected gate and group size; prevent capacity overflow and cancel the most recent issuance. | @brajesh31-dev/dbs-visitor-tickets@0.1.0 (GitHub verified) |
| Festival operations | ![Existing Round Table illustration](round-table/assets/round-table.webp) [Round Table](round-table/) | Arrange fictional dining guest tokens around six circular seats, rotate the complete table, and prevent duplicate assignments. | Source-only (named runtime) |
| Festival operations | ![Existing Travel Leg Math illustration](travel-leg-math/assets/travel-leg-math.webp) [Travel Leg Math](travel-leg-math/) | Reorder fictional interplanetary travel legs and calculate cumulative model distance, tracking the exact order and total. | @brajesh31-dev/dbs-travel-leg-math@0.1.0 (GitHub verified) |
| Festival operations | ![Existing Locker Station illustration](locker-station/assets/locker-station.webp) [Locker Station](locker-station/) | Assign each fictional guest a unique locker number, reject occupied slots, and release a locker with undo. | Source-only (named runtime) |
| Household lab | ![Existing Gadget Shelf illustration](gadget-shelf/assets/gadget-shelf.webp) [Gadget Shelf](gadget-shelf/) | Transfer fictional household gadget tokens between display and storage shelves without losing units or exceeding capacities. | @brajesh31-dev/dbs-gadget-shelf@0.1.0 (GitHub verified) |
| Household lab | ![Existing Food Token Wallet illustration](food-token-wallet/assets/food-token-wallet.webp) [Food Token Wallet](food-token-wallet/) | Allocate pretend festival food points among decorative menu cards with exact costs, remaining balance and undo; no purchases. | @brajesh31-dev/dbs-food-token-wallet@0.1.0 (GitHub verified) |
| Household lab | ![Existing Menu Portion Math illustration](menu-portion-math/assets/menu-portion-math.webp) [Menu Portion Math](menu-portion-math/) | Scale fictional decorative menu-card quantities by the number of diners; display exact model totals, not cooking instructions. | @brajesh31-dev/dbs-menu-portion-math@0.1.0 (GitHub verified) |
| Household lab | ![Existing Gadget Label Check illustration](gadget-label-check/assets/gadget-label-check.webp) [Gadget Label Check](gadget-label-check/) | Generate and validate a toy gadget-label check digit using a weighted digit-sum model. Not a real barcode standard. | @brajesh31-dev/dbs-gadget-label-check@0.1.0 (GitHub verified) |
| Household lab | ![Existing Festival Checklist illustration](festival-checklist/assets/festival-checklist.webp) [Festival Checklist](festival-checklist/) | Editable fictional setup checklist with completion progress, filtering and full local JSON export (no category model). | @brajesh31-dev/dbs-festival-checklist@0.1.0 (GitHub verified) |
| Cosmic models | ![Existing Planet Scale illustration](planet-scale/assets/planet-scale.webp) [Planet Scale](planet-scale/) | Compare decorative fictional planet disks using actual radius scaling and mathematical area ratios; not real astronomy data. | @brajesh31-dev/dbs-planet-scale@0.1.0 (GitHub verified) |
| Cosmic models | ![Existing Orbit Ellipse illustration](orbit-ellipse/assets/orbit-ellipse.webp) [Orbit Ellipse](orbit-ellipse/) | Move an illustrative point around a geometric ellipse, change its vertical radius, and display actual model coordinates; not orbital physics. | @brajesh31-dev/dbs-orbit-ellipse@0.1.0 (GitHub verified) |
| Cosmic models | ![Existing Moon Wheel illustration](moon-wheel/assets/moon-wheel.webp) [Moon Wheel](moon-wheel/) | Select a normalized lunar-cycle position and compute illuminated percentage with a changing series of decorative phase cards. | @brajesh31-dev/dbs-moon-wheel@0.1.0 (GitHub verified) |
| Cosmic models | ![Existing Planet Palette illustration](planet-palette/assets/planet-palette.webp) [Planet Palette](planet-palette/) | Customize a digital planet palette using hue, saturation and lightness, and calculate a contrasting opposite hue. | @brajesh31-dev/dbs-planet-palette@0.1.0 (GitHub verified) |
| Cosmic models | ![Existing Star Degrees illustration](star-degrees/assets/star-degrees.webp) [Star Degrees](star-degrees/) | Build a decorative constellation by toggling connections between fictional stars; show each star’s degree and total links. | @brajesh31-dev/dbs-star-degrees@0.1.0 (GitHub verified) |
| Puzzle zone | ![Existing Number Slide illustration](number-slide/assets/number-slide.webp) [Number Slide](number-slide/) | Slide a numbered tile into the empty neighbor to solve a preset 4×4 puzzle, with move count and reversible history. | @brajesh31-dev/dbs-number-slide@0.1.0 (GitHub verified) |
| Puzzle zone | ![Existing Food Memory illustration](food-memory/assets/food-memory.webp) [Food Memory](food-memory/) | Reveal and match pairs of fictional food-icon cards, count attempts, and restart a fixed sample memory board. | @brajesh31-dev/dbs-food-memory@0.1.0 (GitHub verified) |
| Puzzle zone | ![Existing Pixel Clues illustration](pixel-clues/assets/pixel-clues.webp) [Pixel Clues](pixel-clues/) | Toggle cells matching fixed row and column totals; not a unique-pattern validator. | @brajesh31-dev/dbs-pixel-clues@0.1.0 (GitHub verified) |
| Puzzle zone | ![Existing Friendly Rounds illustration](friendly-rounds/assets/friendly-rounds.webp) [Friendly Rounds](friendly-rounds/) | Record winners of a fictional noncompetitive tabletop point game using a best-of-three round tally; undo a round and reset. | Source-only (named runtime) |
| Puzzle zone | ![Existing Shape Reflection illustration](shape-reflection/assets/shape-reflection.webp) [Shape Reflection](shape-reflection/) | Reflect a colored geometric shape across horizontal or vertical axes and rotate it by 90 degrees; inspect transformed point coordinates. | @brajesh31-dev/dbs-shape-reflection@0.1.0 (GitHub verified) |
| Design console | ![Existing Gadget Contrast illustration](gadget-contrast/assets/gadget-contrast.webp) [Gadget Contrast](gadget-contrast/) | Change a decorative household gadget casing and label color; calculate actual WCAG contrast ratio on a live vector display. | @brajesh31-dev/dbs-gadget-contrast@0.1.0 (GitHub verified) |
| Design console | ![Existing Festival Postcard illustration](festival-postcard/assets/festival-postcard.webp) [Festival Postcard](festival-postcard/) | Create a fictional festival invitation with editable name, date and color; export the exact standalone SVG. | @brajesh31-dev/dbs-festival-postcard@0.1.0 (GitHub verified) |
| Design console | ![Existing Festival Bunting illustration](festival-bunting/assets/festival-bunting.webp) [Festival Bunting](festival-bunting/) | Design decorative pennants with selectable pattern repetition, flag shape and alternating color; export the SVG. | @brajesh31-dev/dbs-festival-bunting@0.1.0 (GitHub verified) |
| Design console | ![Existing Cosmic Countdown illustration](cosmic-countdown/assets/cosmic-countdown.webp) [Cosmic Countdown](cosmic-countdown/) | Operate a local model festival countdown with start, pause, resume and reset; the radial progress represents remaining time. | @brajesh31-dev/dbs-cosmic-countdown@0.1.0 (GitHub verified) |
| Design console | ![Existing Fountain Pattern illustration](fountain-pattern/assets/fountain-pattern.webp) [Fountain Pattern](fountain-pattern/) | Configure an original decorative fountain diagram with symmetric curves and selectable colors; export the exact visual model, not an engineering design. | @brajesh31-dev/dbs-fountain-pattern@0.1.0 (GitHub verified) |

## Worked chapter interactions

All input values below are invented and local. These source scenarios reflect actual native handlers and the existing browser test expectations; no new test pass is claimed.

### Festival Schedule

**Try:** Add default event, observe overlap, then Undo.

**Expected:** Garden tour / Cosmic music; then No overlaps.

**Model boundary:** The display sorts by start time and computes overlap pairs from accepted records. Undo removes the most recently added item, not necessarily last chronologically. This is a fictional same-day list. See [source page](festival-schedule/index.html), [runtime](festival-schedule/festival-schedule.js) and [style](festival-schedule/festival-schedule.css).

### Visitor Tickets

**Try:** Issue default three-person pass, choose Orange gate and issue again; export, then Undo.

**Expected:** 9 spaces remaining after first, second export has Orange gate, then 3/12 VISITORS after undo.

**Model boundary:** Capacity is 12 synthetic spaces. Pass ID increments and export is local JSON, not a reservation, access credential or purchase. See [source page](visitor-tickets/index.html), [runtime](visitor-tickets/visitor-tickets.js) and [style](visitor-tickets/visitor-tickets.css).

### Round Table

**Try:** Choose an unseated source sample token and seat option value 1; Place, Rotate, then Clear.

**Expected:** Second seat receives token, then third after rotation, then 0/6 SEATED.

**Model boundary:** The seat option is zero-indexed, labels one-indexed. Distinct assignments, rotation and clear operate on the six-element local array. Named literals in the existing source are not new package content. See [source page](round-table/index.html), [runtime](round-table/round-table.js) and [style](round-table/round-table.css).

### Travel Leg Math

**Try:** Move Blue planet later; inspect first leg; Undo and export.

**Expected:** Orange moon first, cumulative 9, restored export first name Blue planet.

**Model boundary:** Four fixed fictional distance tokens have total 57 model units; reorder changes intermediate cumulative values, not total. No route, navigation or actual distance calculation. See [source page](travel-leg-math/index.html), [runtime](travel-leg-math/travel-leg-math.js) and [style](travel-leg-math/travel-leg-math.css).

### Locker Station

**Try:** Assign the default source sample value to locker option value 1; release visible second locker; Undo.

**Expected:** 3/6 USED, then 2/6 USED, then 3/6 USED.

**Model boundary:** Zero-indexed options, one-indexed labels; reject occupied locker and duplicate name; undo restores array snapshot. Fictional token slot only, not physical access control. See [source page](locker-station/index.html), [runtime](locker-station/locker-station.js) and [style](locker-station/locker-station.css).

### Gadget Shelf

**Try:** Move selected gadget to display twice; try once more; Undo.

**Expected:** 5/6 then 6/6 display, full warning; 9 conserved tokens.

**Model boundary:** The two shelf maps conserve a fixed nine tokens; reject target capacity or empty source. No wiring, device or practical engineering advice. See [source page](gadget-shelf/index.html), [runtime](gadget-shelf/gadget-shelf.js) and [style](gadget-shelf/gadget-shelf.css).

### Food Token Wallet

**Try:** Select Noodle card three times; inspect disabled choices; Undo.

**Expected:** 0 points left; Fruit card disabled; 5 points left after undo.

**Model boundary:** 15 model points and repeat card selections with exact symbolic costs. No food intake, real currency, dietary claims or purchases. See [source page](food-token-wallet/index.html), [runtime](food-token-wallet/food-token-wallet.js) and [style](food-token-wallet/food-token-wallet.css).

### Menu Portion Math

**Try:** Set model diners 6, select menu B and export.

**Expected:** Menu A first row shows 12; menu B first exported units 18.

**Model boundary:** Counts multiply mock paper cards, not ingredients or serving guidance. JSON names and units are local synthetic values. See [source page](menu-portion-math/index.html), [runtime](menu-portion-math/menu-portion-math.js) and [style](menu-portion-math/menu-portion-math.css).

### Gadget Label Check

**Try:** Observe default toy label; Generate and Check; test 123450.

**Expected:** 123453, Valid toy code, Invalid toy code.

**Model boundary:** Five input digits produce a weighted toy check digit; this is not a standardized identifier, security token or real barcode. See [source page](gadget-label-check/index.html), [runtime](gadget-label-check/gadget-label-check.js) and [style](gadget-label-check/gadget-label-check.css).

### Festival Checklist

**Try:** Add default, mark Place signs complete, enable To do filter, export.

**Expected:** 2/3 complete, one visible card, third exported record done=true.

**Model boundary:** The actual data is name/done only, not a categorized checklist despite old catalog phrasing. Filtering hides completed records without removing them; export uses full model. See [source page](festival-checklist/index.html), [runtime](festival-checklist/festival-checklist.js) and [style](festival-checklist/festival-checklist.css).

### Planet Scale

**Try:** Observe ratio, then Swap radii.

**Expected:** 4.00×, then 0.25×, first SVG radius 60.

**Model boundary:** Ratio compares abstract disk areas based on squared radii; no physical planetary size or astronomy data. See [source page](planet-scale/index.html), [runtime](planet-scale/planet-scale.js) and [style](planet-scale/planet-scale.css).

### Orbit Ellipse

**Try:** Observe initial coordinates, press quarter turn, set vertical radius 40.

**Expected:** 120.0, 0.0 → 0.0, 70.0 model coordinates; point cy=160 after radius change.

**Model boundary:** The browser SVG point follows a purely decorative ellipse, not an orbit prediction, trajectory or navigation system. See [source page](orbit-ellipse/index.html), [runtime](orbit-ellipse/orbit-ellipse.js) and [style](orbit-ellipse/orbit-ellipse.css).

### Moon Wheel

**Try:** Choose Full, then Next.

**Expected:** 50.0% initial First quarter, 100.0% Full, then 85.4%.

**Model boundary:** A normalized fixed eight-step illustration sequence. This is not the current moon, an astronomical calendar or observation forecast. See [source page](moon-wheel/index.html), [runtime](moon-wheel/moon-wheel.js) and [style](moon-wheel/moon-wheel.css).

### Planet Palette

**Try:** Observe initial hues, Swap and export.

**Expected:** 210° / 30° becomes 30° / 210°; export oppositeHue 210.

**Model boundary:** HSL visual opposite hue retains saturation/lightness, not guaranteed contrast or real planetary color. See [source page](planet-palette/index.html), [runtime](planet-palette/planet-palette.js) and [style](planet-palette/planet-palette.css).

### Star Degrees

**Try:** Toggle A–B and A–C, then Reset.

**Expected:** A degree 2, two SVG lines, then 0 LINKS.

**Model boundary:** A Set of fixed optional decorative edges; degree derives from endpoints. No celestial data, star navigation or actual constellation model. See [source page](star-degrees/index.html), [runtime](star-degrees/star-degrees.js) and [style](star-degrees/star-degrees.css).

### Number Slide

**Try:** Select adjacent tiles 13, 14, 15, then Undo.

**Expected:** Solved!, then Move an adjacent tile.

**Model boundary:** Preset 4×4 board, nonadjacent moves disabled, previous grid snapshot restored. See [source page](number-slide/index.html), [runtime](number-slide/number-slide.js) and [style](number-slide/number-slide.css).

### Food Memory

**Try:** Reveal cards 1 and 4, then 2 and 3; Hide unmatched.

**Expected:** 1/4 pairs; Card 2 returns to hidden state after Hide.

**Model boundary:** Fixed sample deck. Match and mismatch are distinct; attempt count independent of matching. No dietary or food information. See [source page](food-memory/index.html), [runtime](food-memory/food-memory.js) and [style](food-memory/food-memory.css).

### Pixel Clues

**Try:** Toggle cells 1, 2, 6, 7, 11, 16, then Undo.

**Expected:** All clues match!, then Match row and column totals.

**Model boundary:** The validator compares only row/column count vectors, so any configuration matching both qualifies; it does not check a unique hidden layout. See [source page](pixel-clues/index.html), [runtime](pixel-clues/pixel-clues.js) and [style](pixel-clues/pixel-clues.css).

### Friendly Rounds

**Try:** Choose first sample side once and second twice; Undo.

**Expected:** Second side wins sample series, first side disabled until Undo; Series open afterward.

**Model boundary:** A local two-win limit on fictional tabletop rounds, no wagers, combat or real competition. Named franchise literals in source are held from new archive. See [source page](friendly-rounds/index.html), [runtime](friendly-rounds/friendly-rounds.js) and [style](friendly-rounds/friendly-rounds.css).

### Shape Reflection

**Try:** Use Flip X, Rotate, then Undo.

**Expected:** Coordinates include (-30, 50), then (-50, -30), then (-30, 50).

**Model boundary:** Pure decorative point transformations, no actuator, equipment, engineering or spatial navigation model. See [source page](shape-reflection/index.html), [runtime](shape-reflection/shape-reflection.js) and [style](shape-reflection/shape-reflection.css).

### Gadget Contrast

**Try:** Use black/white preset, Swap, then set label white.

**Expected:** 21.00:1 remains on swap, then 1.00:1.

**Model boundary:** A numeric contrast example for two selected colors, not a certification of the wider UI or a color recommendation for real equipment. See [source page](gadget-contrast/index.html), [runtime](gadget-contrast/gadget-contrast.js) and [style](gadget-contrast/gadget-contrast.css).

### Festival Postcard

**Try:** Enter Space party and a synthetic guest name; choose color and download.

**Expected:** Greeting shows the entered name; SVG contains Space party.

**Model boundary:** Source uses host text values; generic script has no fixed franchise value. User-triggered SVG is local and not sent to a guest. Use independently cleared synthetic names. See [source page](festival-postcard/index.html), [runtime](festival-postcard/festival-postcard.js) and [style](festival-postcard/festival-postcard.css).

### Festival Bunting

**Try:** Set repeat 8, select Swallowtail and export.

**Expected:** Eight SVG paths; first path differs; SVG contains paths.

**Model boundary:** A local decorative geometric drawing generated from parameters, not source artwork or construction instructions. See [source page](festival-bunting/index.html), [runtime](festival-bunting/festival-bunting.js) and [style](festival-bunting/festival-bunting.css).

### Cosmic Countdown

**Try:** Choose 20 seconds, Start, Pause, then Reset.

**Expected:** 20.0, RUNNING, READY / PAUSED, then 20.0.

**Model boundary:** Uses browser monotonic timing and deadline, radial progress and pause/resume. Not a real alarm, safety timer, event scheduler or external notification. See [source page](cosmic-countdown/index.html), [runtime](cosmic-countdown/cosmic-countdown.js) and [style](cosmic-countdown/cosmic-countdown.css).

### Fountain Pattern

**Try:** Set 6 decorative pairs, choose orange and export.

**Expected:** 12 SVG paths, first path stroke orange, downloaded SVG contains selected color.

**Model boundary:** Symmetric drawn curves only; no physical fountain, hydraulic, pressure, material or engineering design. See [source page](fountain-pattern/index.html), [runtime](fountain-pattern/fountain-pattern.js) and [style](fountain-pattern/fountain-pattern.css).

## Architecture and governance

    Gallery category + search
               |
       same-origin iframe / standalone
               |
        actual native control action
               |
       local model and validation
               |
     DOM text / SVG / CSS / optional local file

    Strict code-only candidate
               |
     exact installed JS/CSS response
               |
       compatible synthetic host DOM
               |
         native-state verification

The 25 independent source pages load document-global IIFEs. They are not exported class instances, custom elements, imported functions or a documented custom-event API. Each requires its own document and compatible inputs/labels. A strict installed consumer supplies authorized markup and independently cleared artwork; test fixtures are separate from packaging. See [Architecture](docs/ARCHITECTURE.md).

| Guide | What it covers |
|---|---|
| [Installation](docs/INSTALLATION.md) and [Package inventory](docs/PACKAGES.md) | Source versus strict runtime, eligible identities and holds |
| [Testing](docs/TESTING.md) | Actual source scenarios and installed response provenance |
| [Accessibility](docs/ACCESSIBILITY.md) | Keyboard, focus, readable state, motion and responsive boundaries |
| [Release](docs/RELEASE.md) | Exact SHA/content gates and independent publication verification |
| [Security](SECURITY.md) and [Privacy](PRIVACY.md) | Safe synthetic data and private reporting |
| [Design](DESIGN.md) and [Notice](NOTICE.md) | Visual language and original software/art boundary |
| [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md), [Code of conduct](CODE_OF_CONDUCT.md) | Actual issue/PR evidence and rights-respecting support |

## Local package integration

The 26 illustrated source manifests retain their exact names and version 0.1.0, with a private guard against accidental registry publication. Each has local source HTML, CSS, JS, art, README and license. Existing isolated pack/install tests check illustrated source content; no production runtime dependencies. These aren't strict candidate artifacts or evidence of registry availability.

The existing neutral offline staging tooling under tools creates alternative cosmic-festival-* names, rewrites selected literals and prepares HTML and neutral replacement SVG content. Preserve the historic tooling and local-only context; it is not the new strict artifact gate and is not authorized for publication. No historical release was observed at audited source baseline 5289bf6fedb9cc25fc519ece2ce0c242914c9741.

Verified GitHub strict **v0.1.0** uses original manifest names @brajesh31-dev/dbs-<slug> for eligible generic code and umbrella @brajesh31-dev/dragon-ball-super-fan-ui. Three named-runtime controls are held entirely source-only: Round Table, Locker Station and Friendly Rounds. All original 25 source controls remain. Verified package inventory has 22 eligible original JS/CSS pairs and one umbrella, 23 archives per destination/scope form, 69 verified offline variants across GitHub organization, personal npm and organization npm. All 23 GitHub package versions and named prereleases were independently verified. Public npm staging remains deferred.

Strict archives contain audited original JS/CSS only plus approved code-focused docs/license/metadata. No HTML, art, neutral replacement artwork, examples, franchise names beyond required existing identity, new source-side types, media/audio or tools. Consumers provide compatible native markup in a separate document, labels and independent lawfully usable imagery. Existing guide/type declarations may document source UI but are not part of distributed runtime. Once you possess an actual verified archive, install it offline in an isolated consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Verify installed manifest paths/exports, exact JS/CSS bytes and actual browser response provenance separately for each single and umbrella form. See [Package inventory](docs/PACKAGES.md), [Installation](docs/INSTALLATION.md) and [Release](docs/RELEASE.md). Do not treat source fixtures as installed runtime; they can be authorized test host markup/art only outside package.

## Verification and publishing boundaries

The baseline [Pages verification workflow](.github/workflows/gallery.yml) runs the real component and gallery browsers at 930, 390 and 320 CSS pixels, performs clean offline local archive installations, assembles the gallery, and checks the expected 26 HTML entry points and 26 WebP files before deployment. See [contributing guidance](CONTRIBUTING.md) for a local equivalent using the workflow's Playwright version and [security policy](SECURITY.md) for responsible private reporting.

```sh
node tools/verify-all.cjs  # with Playwright and Chromium installed
bash tools/verify-pack.sh
```

A working browser demo is not a security certification. The local archive suite checks installability, not registry publication or illustration rights. The baseline workflow did not perform an independent advisory audit; current hosted results require separate evidence. Keep the original-software license and fan-inspired art notices separate, and do not assert browser, package, advisory or deployment success before observing the corresponding actual result. Do not enter real personal or financial information in a fictional panel. Public npm staging remains deferred. Source, candidate archive, installed native browser, live Pages, security/advisory and actual registry/release results each need independent verification. No new publication claim.

## Verified release and archive inventory

The [v0.1.0 distribution inventory](docs/STAGING-INVENTORY.md) records 23 verified public GitHub package versions and named prereleases with all 69 exact matching release attachments. 46 public npm scope-specific archive variants are prepared offline, not submitted. All 26 canonical Pages URLs, sitemap and robots.txt responded successfully.

    npm install @brajesh31-dev/dragon-ball-super-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
