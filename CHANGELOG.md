# Changelog

## [Unreleased]

## [1.3.0] - 2026-12-29
**Choose the colours and the style of the card, or of all your SF cards at once.**

### What you need to do
Nothing. If you had chosen nothing, your card looks the same as before.

### Added
- **Colours and style**, a new section at the top of the visual editor: dark, light, the colours of Home Assistant, or your own two colours. It replaces the "Theme" field.
- **Glass style**: the background of the dashboard shows through the card, with three levels of transparency.
- **One button for all your SF cards**, those of SF Cards and of the other SF projects included (once updated). It can be undone.

### Changed
- If you already chose a look for all your cards in SF Cards, this project now follows it. To keep a card as it was, choose its own colours and style.
- The file is bigger (about 57 KB more): it now contains the colours and the Glass style.

## [1.2.0] - 2026-12-22
**The latest change is always there, and what you do from the app is credited to you.**

### What you need to do
Nothing. Update, then reload the browser. Your cards keep their settings.

### Fixed
- **The latest change could be missing.** Home Assistant writes its logbook up to 5 seconds late and the card read it at once. It now waits 6 seconds.
- **A shutter or a lock operated from the app was attributed to "the device itself"** at the end of its movement. The end now has the same author as the start.
- After an error, the card tries again every minute (it waited for the next change), and no longer says "No change" when it could not read the logbook.
- Rows older than `hours` no longer stay on screen.
- With a large font, the state was cut: rows now wrap.
- Numbers, durations and hours follow your Home Assistant profile (decimal comma, translated units, 12 / 24 h).
- The keyboard focus stays where it was when the card updates, and a warning already on screen is not read out again by screen readers.
- In Arabic, durations such as "5 h 11" were written in the wrong order.

### Added
- `look: calm`, `accent` and `motion: off`, on the card or for a whole dashboard with the theme variables of SF Cards (`--sf-theme`, `--sf-look`, `--sf-accent`, `--sf-motion`).
- The description in the card picker is translated, with a link to the documentation; the card gives its size to the *Sections* layout.
- README: installation for the Marketplace of 2026.11, uninstall. `SECURITY.md`.

### Maintenance
- GitHub Actions pinned to a commit, kept up to date by Dependabot; the duplicate HACS workflow is removed.

## [1.1.0] - 2026-12-20
### Added
- Visual editor (`getConfigElement`, built on Home Assistant's `ha-form`): title, entities (multi-select), hours, rows, theme; labels in the 11 languages. No more YAML-only configuration. Tested against a stand-in `ha-form`; not yet exercised inside a live Home Assistant frontend.
- `getStubConfig(hass)` pre-fills a freshly added card with real entities of the instance: a lock, a door / window / garage-door sensor and a person (when they exist and are not unavailable).
- An entity id that does not exist is now reported ("Entity not found: x", translated) instead of silently showing "No change in the last 24 h" as if it were calm.
- README: "who is it for", Marketplace-first installation (HACS as the alternative, same wording as SF-Cards), the difference between SF Trace and SF Cards' Trend card, a short glossary (entity, logbook, context) and a troubleshooting table.

### Changed
- Entity names go through one helper, `sfName(state, id, hass)`: `hass.formatEntityName(state)` when the frontend provides it (Home Assistant 2026.4+), called without a component list or separator so the frontend's own default naming applies, exactly as in the built-in cards (an explicit list would disable its name-part context and can repeat a device name on legacy entities; `friendly_name` is being phased out), otherwise `friendly_name`, otherwise the entity id. A helper that throws or returns nothing falls back the same way. The live entity name now wins over the name stored in the logbook entry, and `person.*` names (used to label who did what) use the helper too.
- An empty `entities` list shows a translated welcome message instead of the raw text `entities: [ … ]`.
- Accessibility: buttons and rows are at least 44 px high, all text is at least 12 px, every row has an accessible name, the filter group is labelled, and the origin chips keep a contrast of at least 4.5:1 in both themes (the chip text uses the main text colour; the kind is carried by the border and a tint). The checks run on the rendered card in both themes. The 44 px minimum is now unconditional in the shared kit (it was 40 px on touch screens only), and the kit's `.head .tag` text is 12 px (was 10 px).
- Colour tokens, aligned with the rest of the SF family: dark red `#ff4d6a` (was `#ff3355`, 4.36:1 on the lightest dark background), light cyan `#006f84` (was `#00798f`, 4.28:1), light amber `#9a5700` (was `#a85f00`, 4.44:1); their `-rgb` variables regenerated from the hex values. `test/lint.js` now fails if any text colour token falls under 4.5:1 on any of the three backgrounds in either theme, if `--sf-grey` is used as a text colour, or if any font size is under 12 px.
- The visual editor keeps only entity ids in `entities` (the card ignores anything else anyway); documented in the README.
- README: note that translations other than French and English were written by Claude.
- `SF-kit` copy in `00-kit.js`: `sfName` gained an optional third argument. The other SF-* repositories keep their own copy until they take the same change.

### Tests
- 982 render checks (was 335): name helper with and without `formatEntityName`, welcome and missing-entity messages, stub config, editor, hostile values in ids / names / states / configuration (no injected element or event attribute), and, in both themes, target size, font size and contrast measured on the rendered card. The row / button `min-height: 44px` is asserted on the computed style (their content alone is already taller than 44 px, so measuring the height could not catch its removal). Each new guard was checked to fail when its fix is removed.

## [1.0.1]
### Changed
- The file HACS loads (`dist/`) is now minified at build time (esbuild): ~18% smaller raw. No behaviour change — `src/` stays the readable source of truth; all 335 render checks pass unchanged.
- The loaded file now prints its version to the console (`SF-TRACE v1.0.1`) and warns, instead of silently redefining the cards, if the resource is declared twice (HACS + a manual file) — same pattern as SF-Cards. Verified in a real browser: second load is ignored with a clear warning, version banner confirmed.
- `test/lint.js` (new, run by `./test/run.sh`): reliability rules from SF-Cards, adapted — every `setInterval` kept in `this.X` has a matching `clearInterval`, and no hard-coded colour outside the theme tokens (`00-kit.js`). No existing violation; verified with a mutation test (a hard-coded colour injected in a scratch copy is caught).

## [1.0.0] — 2026-11-04
### Added
- `sf-trace-card`: origin of every state change (person, automation, service, entity, device), filters, light and dark themes, en/fr/de/es.
- Throttled logbook reads (15 s minimum interval), error state, render tests in headless Chrome.
