
# Test evidence and scope

The source gallery workflow uses Playwright 1.56.0 as development tooling only; runtime source has zero package dependencies. Browser installation can need network, separate from local archived install. In a permitted environment with installed Playwright and Chromium:

    node tools/verify-all.cjs
    bash tools/verify-pack.sh

Target a source control using the existing runner:

    TEST_ONLY=visitor-tickets,pixel-clues node tools/test-components.cjs

The source runner defines 25 native scenarios at 930, 390 and 320 CSS px (75 component cases), gallery at three widths (78 total). It decodes source images, checks initial overflow and page errors, and writes screenshots; reduced motion enabled at 320. The gallery uses actual iframe actions, search, category, count and responsive fit. This is not a guarantee for all browsers, all input combinations, post-action overflow or assistive technology. Historic source archive test independently packs/installs 26 illustrated manifests locally. Alternative neutral stage tooling (cosmic-festival-* names) tests rewritten HTML/replacement art, not the proposed strict code-only payload.

## Concrete native regression goals

Use the 25 [worked chapter interactions](../README.md#worked-chapter-interactions) for source reproduction and actual summary expectations. For schedule, test overlap list and undo latest accepted item; for visitor passes capacity and local JSON identity; round table and locker uniqueness/undo; travel order changes cumulative model values but not total. Gadget Shelf checks preserved counts with full target, Food Token Wallet disabled choice and Undo, toy check digit valid/invalid and menu paper count export.

Festival Checklist filters display but exports all name/done records, no category data. Planet Scale swaps ratio, Orbit Ellipse emits actual geometric coordinates (not physics), Moon Wheel fixed-cycle percentage, Planet Palette opposite hue and Star Degrees actual line count. Number Slide uses adjacency, Food Memory separates matched/revealed, Pixel Clues checks only row/column totals, Friendly Rounds closes local best-of-three-style two-win series with undo (no wagering), Shape Reflection shows actual coordinates. Gadget Contrast tests 21.00:1 and 1.00:1 without asserting compliance; verify SVG downloads as actual local files from Postcard/Bunting/Fountain-pattern. Countdown tests start, pause, reset; additional timing precision or completion behavior needs separate measured test, never represent as safety-critical timing service.

Use synthetic inputs, no real measurement, medical/food advice, astronomy prediction, navigation, combat, gambling, engineering instructions or external action. No audio generation/playback. For Postcard host test use original invented guest string rather than source named franchise value. The three named-runtime controls are source-only in strict package tests.

## Separate strict candidate verification

Build 23 original-code candidates per registry/scope form (22 eligible JS/CSS and umbrella; 69 variants only when built), archive allowlist excludes HTML, both art forms, examples, protected names beyond package identity, media/audio and new source-side types. Inspect exact candidate tar content, manifest/exports, original byte hashes and digest; install actual archive into clean offline consumer with lifecycle scripts disabled. Browser tests must load actual installed JS/CSS responses, verify paths and bytes, and exercise native state in individual/umbrella modes. Authorized source markup/art may be external test fixture only; no source runtime fallback. Source browser and neutral-stage results cannot verify installed strict runtime.

Record exact tested main SHA, artifact digest, browser version, command, count, result, time and unrun verification. Source, archive, installed browser, Pages deployment, online advisory/CodeQL and actual package visibility are separate gates. Baseline Pages workflow did not perform an independent advisory audit, so do not infer no vulnerabilities. Public npm staging deferred. See [Accessibility](ACCESSIBILITY.md), [Release](RELEASE.md) and [Security](../SECURITY.md).

## Recorded CI evidence

[Source contracts](https://github.com/brajesh31-dev/dragon-ball-super-fan-ui/actions/runs/52059577475): 75 browser cases, 282 actions, 519 assertions and strict TypeScript declarations. [Installed archives](https://github.com/brajesh31-dev/dragon-ball-super-fan-ui/actions/runs/52059577466): 132 browser cases across individual and umbrella, 264 actual response-byte checks. [Pages](https://github.com/brajesh31-dev/dragon-ball-super-fan-ui/actions/runs/52059577627) and [full CodeQL setup](https://github.com/brajesh31-dev/dragon-ball-super-fan-ui/actions/runs/52059637791) passed.
