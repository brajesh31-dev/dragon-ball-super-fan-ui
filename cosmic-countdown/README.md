# Cosmic Countdown

![Existing authorized source illustration](assets/cosmic-countdown.webp)

Operate a local model festival countdown with start, pause, resume and reset; the radial progress represents remaining time.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native duration 10/20/30 seconds. Start uses performance.now deadline; Pause stores remaining time, Resume starts new deadline, Reset returns current selected duration. A 50ms interval redraws ring and one-decimal remaining even when paused; only actual elapsed time is counted, not ticks. At zero COMPLETE disables Start until Reset. Changing duration resets only when not running. Local countdown, not a real astronomical/event timer.

Circular SVG stroke offset depicts remaining fraction; numeric seconds and text are separate.

Open [index.html](index.html) or serve the authorized source. The deferred [classic script](cosmic-countdown.js) uses document-scoped selectors. No runtime dependencies, custom element, exported API, remote service or persistent store. Reload restores state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#duration` | `HTMLSelectElement` |  |
| `#start` | `HTMLButtonElement` |  |
| `#pause` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ring` | `SVGCircleElement` |  |
| `#time` | `SVGTextElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS only plus metadata/license. No HTML, art, neutral substitutions, examples, fixtures, types or other media. Compatible authorized host markup required. Historic local-only neutral stage preserved, GitHub package version and named release verified, public npm deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/dbs-cosmic-countdown@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project, not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign local festival and decorative models only.
