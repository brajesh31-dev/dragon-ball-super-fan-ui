# Getting support

Dragon Ball Super Fan UI is an unofficial demonstration library of 25 standalone browser controls. It is not an official anime service, an account platform, or a production booking or payment system. This guide explains how to distinguish a setup question from a reproducible defect.

## Start with the smallest reproducible example

1. Open the [deployed gallery](https://brajesh31-dev.github.io/dragon-ball-super-fan-ui/) and select the affected panel. Note the component name, browser version and approximate viewport width.
2. Open that panel's standalone link. If the problem only appears in the gallery preview, report that distinction.
3. Compare the current source revision with the [README](README.md) and [design handbook](DESIGN.md). If reproducing locally, use the local server instructions in [CONTRIBUTING.md](CONTRIBUTING.md). File URLs, outdated cached pages and an incorrectly rooted server can produce different behavior.
4. Use only fictional sample data. Try the documented operation with a keyboard and at a narrow viewport when relevant. Include the expected result and the actual result.

## Troubleshooting by symptom

| Symptom | What to check |
| --- | --- |
| Blank gallery or missing illustration | Confirm the correct Pages URL or local server root, and check the browser's console and Network panel for failed relative paths. Include the filename and HTTP status, not any private headers. |
| Component appears but a control has no effect | Open its standalone document and try the same action. Report the input, visible state, and whether the console shows an exception. |
| Unexpected validation | Use a tiny sample: for [Visitor Tickets](visitor-tickets/) try an issuance beyond capacity; for [Round Table](round-table/) try a duplicate guest. Rejection can be intentional. Describe the message and whether the prior valid state remains intact. |
| Export is missing | Check the browser's download area and permission prompt. [Festival Postcard](festival-postcard/) creates a local decorative SVG; it does not send information to a server. Report the exact export action and a sanitized example if applicable. |
| Layout, focus or contrast problem | Record the viewport, zoom, input method and reduced-motion preference. A screenshot of fictional data and the focused control's accessible name are helpful. [Gadget Contrast](gadget-contrast/) measures a ratio but is not an accessibility certification. |
| Local archive will not install | Identify the exact package manifest, Node/npm versions, command, and sanitized error. The existing illustrated archives are for local verification; no registry availability is implied. |

## Choose the right reporting route

- For a non-sensitive defect, use [GitHub issues](https://github.com/brajesh31-dev/dragon-ball-super-fan-ui/issues). Search existing reports first and include one reproducible problem per issue.
- For a proposed improvement, explain the interaction or integration problem, the intended behavior, and how to verify it. A useful feature can be small; a component count or cosmetic rename alone is not a reason to add one.
- For a vulnerability, sensitive disclosure or private security impact, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.
- For conduct concerns, follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for the reporting route. Do not publish private identifying details.
- For a contribution or source change, read [CONTRIBUTING.md](CONTRIBUTING.md) and include actual verification appropriate to the changed path.

No guaranteed response time, paid help desk, or official anime support is offered by this repository. Keep questions within the scope of this UI source. If the issue is an external service or framework problem, identify the boundary without attributing it to this repository prematurely.

When resolving an issue, link the verified fix or explain why the reported behavior is intentional. A merged source change does not necessarily mean the live Pages deployment has been updated; consult the repository's [Actions history](https://github.com/brajesh31-dev/dragon-ball-super-fan-ui/actions) and confirm the actual deployed behavior.

## Strict candidate troubleshooting

Historical local illustrated archives and earlier alternative cosmic-festival-* neutral offline tooling have different payloads from proposed strict v0.1.0. The strict archive has no full HTML, artwork or placeholder art. A consumer must supply compatible native markup and independent lawfully usable art, with exact installed JS/CSS paths. Round Table, Locker Station and Friendly Rounds stay source-only due to named runtime literals; all 25 chapters remain in original source gallery.

If installed code does not start, check required document-global selectors before deferred script execution, native input types and actual resource bytes. If registry version unavailable, verify actual independently published identity; a local tarball is not availability. Public npm staging remains deferred. For package problem, provide name, version, archive digest, source SHA, package form, actual installed paths and synthetic reproduction.

Festival Checklist filter affects visible records, not export; Pixel Clues success indicates matching row/column totals, not unique target image. Countdown is local only. Gadget Contrast ratio is not whole-page accessibility certification. For SVG downloads inspect contents before sharing and remove unsuited synthetic data; no external communication is made. See [Testing](docs/TESTING.md), [Privacy](PRIVACY.md) and [Package inventory](docs/PACKAGES.md).
