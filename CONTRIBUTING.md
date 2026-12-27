# Contributing to Dragon Ball Super Fan UI

## What belongs here

This is an unofficial browser UI library built around fictional festival, household and decorative geometry models. The 25 independent panels use native HTML, CSS and JavaScript. Please improve real interaction, accessibility, source clarity, reusable integration, documentation or verification. Do not replace working controls with static images or rename a component to manufacture a new one.

The visual reference is [the existing design handbook](DESIGN.md): cobalt/cyan panels, orange controls, clear black typography, and original fan-inspired illustrations supporting rather than replacing functional controls. Preserve the existing visual language and responsive layouts unless a specific UX problem calls for a reviewed change.

Keep the original-code MIT notice separate from the anime property's rights and generated fan-inspired illustration notices. Never introduce official frames, copied artwork, logos, dialogue, private assets or protected music. Only propose material whose provenance and applicable rights are documented. Do not interpret the root license as permission to redistribute the illustrations. See [security and distribution boundaries](SECURITY.md).

## Work locally

Review the current `main` revision first. The source repository's default branch is `main`; avoid creating unnecessary maintenance branches or rewriting existing public history. Follow the maintainer's review process and keep each change independently understandable.

```sh
git clone https://github.com/brajesh31-dev/dragon-ball-super-fan-ui.git
cd dragon-ball-super-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/` and choose a component. The relative component entry points also work independently. Keep each component's markup, style, script, local assets and package manifest together; do not assume a shared global component API. If embedding, use a standalone document or iframe to avoid colliding panel-local selectors.

### Verify actual changes

The repository's existing workflow uses Playwright 1.56.0. A local equivalent can use an isolated temporary development dependency directory, without altering the project's manifests:

```sh
BROWSER_DIR="$(mktemp -d)"
npm install --prefix "$BROWSER_DIR" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_DIR/node_modules/.bin/playwright" install --only-shell chromium
PLAYWRIGHT_MODULE="$BROWSER_DIR/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The installation step requires access to the development package and Chromium download; the package-install verification uses local archives and offline npm installation. If the runner cannot install, start or decode assets, document the exact blocker. Do not weaken the browser suite, delete tests, or describe a static check as a browser pass.

Check the affected control's actual state and boundary behavior. For example:

- In [Visitor Tickets](visitor-tickets/), verify that a fictional issuance cannot exceed capacity and can be canceled.
- In [Round Table](round-table/), confirm duplicate guests are rejected and rotation preserves the complete assignment.
- In [Gadget Contrast](gadget-contrast/), inspect the actual numeric contrast ratio as colors change; do not claim full accessibility compliance merely from a contrast metric.
- In [Number Slide](number-slide/), verify only an adjacent move is accepted and undo restores the prior board.
- In [Festival Postcard](festival-postcard/), verify the user-triggered export is a standalone decorative SVG and does not transmit data.

Review 930, 390 and 320 CSS pixel widths; the suite exercises these existing viewports. Use a keyboard, visible focus, named controls, readable feedback and reduced-motion preferences. Confirm search/filter/preview behavior still works and that local export and undo preserve state as documented. If the change affects source packaging, inspect the exact archive file list and installation output.

### Distribution and review

Use registry-neutral local pack/install commands when exercising existing illustrated source packages. Their manifests include image assets; do not publish those archives to GitHub Packages or the public npm registry. The proposed strict original-code-only v0.1.0 candidate uses separate exact eligible JS/CSS, approved docs/license/metadata and excludes art/neutral placeholders, HTML/examples, named franchise data beyond identity and new source-side types. Historic cosmic-festival-* neutral tooling is local-only historical, not strict prep. Do not silently change the license or label an unofficial project as affiliated.

A review should include the actual changed path, problem addressed, reproduction, test commands and observed results. Keep missing verification explicit. Preserve all existing meaningful checks and protected main history; do not force-push, bypass failed gates, create empty/duplicate work or close a bug as fixed without evidence. Report security findings according to [SECURITY.md](SECURITY.md), not a public exploit issue.

A successful source check is not the same as a deployed Pages artifact. The existing [Pages workflow](.github/workflows/gallery.yml) also verifies offline local archive installations and the complete artifact before deployment. After a valid merge or authorized main update, confirm the actual workflow outcome and live gallery before claiming the change is published.

## Genuine model and package checks

Festival Checklist stores name/done records and filters display, not category metadata; document actual state and verify complete export. Pixel Clues checks row/column totals rather than unique solved picture. Travel Leg Math reorder changes cumulative fictional distances, not total or real navigation. Gadget Shelf conserves mock tokens, not actual household equipment. Cosmic Countdown is local monotonic timer only; no safety or notification service. Keep all recipes synthetic and never add real-world hazardous technical, medical, dietary, chemical, weapons or navigation advice.

Round Table, Locker Station and Friendly Rounds contain named franchise runtime values and remain entirely source-only in proposed strict packages. Festival Postcard reads user-supplied name; package script must stay generic and host tests use synthetic values independent of the source names. Original artwork and source manifests remain protected; keep original identity/version and private guard. Strict packages have no HTML, media or new source-side types. Compare archive bytes and actual installed JS/CSS response paths in separate consumers, not fallback source. Public npm staging deferred. No registry/release or Pages claim without exact verified outcome.
