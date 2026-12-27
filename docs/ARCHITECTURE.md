
# Native festival architecture

The source gallery defines 25 cards in five groups and updates category/search state, active preview title/link and same-origin iframe source. It is a catalog of separate live documents, not a combined state store. A ResizeObserver adjusts the preview frame height to its active content. Each chapter has its own HTML, deferred JS closure, CSS, illustration, source manifest, README and license.

Component scripts use document-global selectors, native click/input/change, DOM text construction and SVG creation. No callable module export, custom element or documented custom event API exists. Keep each control in its own document. State normally resets on reloading or changing iframe. A consumer cannot load multiple unmodified controls with colliding IDs into one DOM.

## Behavior families

- Festival operations: schedule stores entries and computes overlap pairs; tickets maintain a capacity-bound list and incrementing local pass IDs; round table and lockers model unique slot assignments with named source values; travel leg order derives cumulative mock distance. These are fictional, not real scheduling, payments, access control or navigation.
- Household lab: Gadget Shelf moves counted tokens between maps and preserves total; Food Token Wallet stores symbolic cost selections; Menu Portion Math multiplies paper/card quantities; Gadget Label Check uses a toy checksum, not a security identifier; Festival Checklist stores name/done pairs and filters visibility, but not categories.
- Cosmic models: Planet Scale compares geometric disk areas, Orbit Ellipse moves decorative SVG point around a drawn track, Moon Wheel uses fixed normalized steps, Planet Palette derives opposite HSL hue, Star Degrees counts selected abstract edges. No real astronomy or physical prediction.
- Puzzle zone: Number Slide checks legal neighboring move and goal, Food Memory tracks open/matched card indices, Pixel Clues compares row and column totals (not unique hidden pattern), Friendly Rounds accepts fictional side choices and closes series at two wins with Undo, Shape Reflection transforms decorative points. No combat, wagering or hazardous technical application.
- Design console: Gadget Contrast computes an actual two-color metric; Postcard and Bunting render decorative vectors, Fountain Pattern draws symmetric curves only. Cosmic Countdown uses browser performance.now deadline, pauses and resets local remaining duration; interval tick is not a safety/alarm service.

## Strict installed contract

Proposed v0.1.0 retains exact generic eligible JS/CSS bytes and approved docs/license/metadata. Three named-runtime controls remain source-only (Round Table, Locker Station, Friendly Rounds). Festival Postcard receives host text rather than hardcoded franchise literal. New source-side guide/types describe selectors/state only and do not become strict archive runtime payload. No archived markup, art or examples.

The strict consumer must supply compatible native labels, input/select options, IDs, result containers and isolated document before the IIFE starts. Use independently cleared artwork. Source markup/art can be authorized external test fixtures only; actual JS/CSS must be served from installed individual or umbrella paths and byte-verified. Do not fallback to source scripts while claiming installed proof. See [Installation](INSTALLATION.md), [Package inventory](PACKAGES.md) and [Privacy](../PRIVACY.md).
