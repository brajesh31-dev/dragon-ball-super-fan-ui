# Security policy

## Scope and support

This repository is an unofficial, static browser UI collection maintained on `main`. The current source package line is `0.1.x`; a version number in a local manifest is not evidence of a published registry or release version. Review the exact revision and workflow status when reporting a problem. No security response-time commitment or certification is implied.

The 25 standalone panels are fictional local festival records, household and decorative model controls. The gallery loads relative HTML, CSS, JavaScript and illustrative assets; each panel runs in its own document. These controls are not real reservation, payment, access-control, medical, safety, astronomy, engineering or record-management services. Never enter real credentials, personal identifiers, sensitive events or financial information. The illustrative assets and underlying anime IP are not covered by the original-software MIT license.

## Report privately

If GitHub private vulnerability reporting is enabled for this repository, use [the private advisory form](https://github.com/brajesh31-dev/dragon-ball-super-fan-ui/security/advisories/new). If it is unavailable, use the maintainer's verified [GitHub profile](https://github.com/brajesh31-dev) to request an appropriate private contact route. Do not disclose exploit payloads, secrets, personal information or private security findings in a public issue or pull request. A public issue can describe a non-sensitive bug after private coordination when appropriate.

Include only the evidence needed to understand the problem:

- The component directory, gallery, packaging script or GitHub Actions workflow affected, together with the commit SHA.
- Browser/version and operating system, using fictional local sample inputs where possible.
- Expected behavior, actual behavior, security/privacy impact and reproducible steps.
- Whether the problem affects the illustrated source, a local archive or deployed Pages artifact.
- A minimal sanitized reproduction; do not include a secret, real account details or a weaponized public exploit.

Keep the report factual and coordinated. After reporting, preserve useful evidence locally; do not test against another account, production service or unauthorized site.

## Data and trust boundaries

The reviewed source revision has 26 production manifests (root plus 25 components) with no runtime dependency entries. A read-only check of the 25 component scripts found no `fetch`, XMLHttpRequest, WebSocket, sendBeacon, localStorage, sessionStorage, IndexedDB or direct innerHTML assignment. This is a scoped source review, not a proof of the absence of vulnerabilities. The existing UI intentionally creates local downloads, including JSON or decorative SVG; user-triggered downloads are not server uploads. Inspect exported filenames, structure and content before sharing a file.

Maintainers should keep untrusted values in text nodes or known native form attributes, avoid interpolating user input into HTML or executable code, validate numeric boundaries and duplicate rules, and revoke temporary download URLs when the operation completes. Any new storage, network access, API or external library changes the trust boundary and needs explicit review and documentation. Keep examples fictional and prefer no runtime dependency unless there is a meaningful requirement.

The root and standalone illustrated local package manifests include assets. An offline npm pack/install test demonstrates installability of the source archive, not that it is safe or licensed for registry distribution. Do not publish these illustrated archives to any registry. The proposed strict v0.1.0 edition includes only eligible exact original JS/CSS, approved code-focused docs/license/metadata. Exclude all HTML, artwork and generated neutral placeholders, names from protected source data beyond required identity, examples, new source-side type declarations and media/audio. Hold three named-runtime controls entirely. Preserve historical cosmic-festival-* neutral offline tooling but do not use it to publish the new strict candidate. Source manifests remain private guard. Public npm staging remains deferred.

## Maintainer verification

Use the existing checks rather than weakening assertions or bypassing Pages deployment gates:

```sh
node tools/verify-all.cjs  # with Playwright and Chromium installed
bash tools/verify-pack.sh
```

The [current Pages workflow](.github/workflows/gallery.yml) tests real component and gallery interactions, clean offline local archive installations, and the assembled artifact's 26 HTML entry points and 26 WebP assets before deploying. It installs Playwright 1.56.0 as a development test runner, not a production dependency. The current workflow does not perform a separate online advisory audit, so a passed build must not be described as a vulnerability-free audit. Before a dependency or release change, review applicable advisories and confirm actual checks. See [contribution guidance](CONTRIBUTING.md) for the exact existing test commands and expectations.

If a gate fails, retain the prior verified deployment. Investigate the actual error, add a focused regression check when appropriate, and rerun the complete affected gates. Do not publish or assert a fix solely because the source compiles or a local archive installs.

## Strict archive and installed-runtime evidence

Compare actual archive entry allowlist, exact original code bytes and export paths to audited source; hash and clean-install each archive offline with no scripts. Candidate count is not proof of successful build or package existence. For actual installed browser evidence require installed JS/CSS request provenance and response-byte matching in single/umbrella forms; use authorized source markup/art as separate outside-package fixture, no source runtime fallback.

The source baseline did not include an independent advisory audit in Pages. Future scans need actual observed current results. Verify exact source SHA, registry destination, identity, integrity, visibility, billing and authorization independently before claiming any GitHub release/package action. Do not invoke legacy publisher, alter security settings or use alternate destinations as bypass. No publication claimed. Keep all examples fictional: no real transactions, dietary advice, navigation, actual scientific/medical/engineering procedure, hazardous guidance, credentials or player data. See [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md), [Privacy](PRIVACY.md).
