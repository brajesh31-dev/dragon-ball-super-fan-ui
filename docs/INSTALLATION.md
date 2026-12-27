
# Installation and native host requirements

Run the original checkout as a static local site:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080; standalone localhost:8080/visitor-tickets/ is independent. Keep original relative folder structure for the source gallery; do not serve arbitrary node_modules or an entire development machine publicly. Source private manifests can be checked locally offline; they include art and no source redistribution license for that art.

Historical alternative cosmic-festival-* neutral staging rewrites selected names and creates HTML and replacement SVGs. Preserve historical local-only tooling but do not publish those artifacts for strict v0.1.0. The verified strict GitHub edition retains original eligible dbs-<slug> identities and umbrella. Round Table, Locker Station, Friendly Rounds are source-only and omitted; all 25 remain in original gallery.

Once a real verified code-only archive exists, install in a disposable offline consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Verified GitHub package @brajesh31-dev/dbs-visitor-tickets@0.1.0; umbrella @brajesh31-dev/dragon-ball-super-fan-ui@0.1.0. The GitHub version and release were independently verified. Public npm variants remain offline only. Individual paths slug.js/css; umbrella slug/slug.js/css; inspect actual manifest exports. No HTML, source/neutral art, examples, source-side types or complete gallery in strict archive.

Provide a compatible native document with matching IDs/options and labels before loading script deferred: e.g. Visitor Tickets #gate, #size, #issue, #tickets, #capacity, #summary, #undo and #export as in [source page](../visitor-tickets/index.html). Read [runtime](../visitor-tickets/visitor-tickets.js) for exact selectors. This is a fictional capacity model only. Consumer supplies authorized presentation and synthetic values. The script is an IIFE, not importable UI factory. Keep each one isolated in its own document.

For installed verification ensure browser receives exact JS/CSS from package paths, not source fallback. Use source authorized markup/art separately only as test fixture outside archive; inspect original-vs-installed bytes. Production has zero npm runtime dependencies. Playwright is development tool only, follow [Contributing](../CONTRIBUTING.md) and [Testing](TESTING.md).

Public npm staging remains deferred. Verify actual separately authorized release and package visibility, scope, digest and version before reporting availability. Do not switch registry/provider, expose credentials or attempt a historical publisher to troubleshoot. Use original local source if no verified candidate archive is available.

## GitHub Packages umbrella

With appropriate registry authentication:

    npm install @brajesh31-dev/dragon-ball-super-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

See the [verified inventory](STAGING-INVENTORY.md) and individual component guides.
