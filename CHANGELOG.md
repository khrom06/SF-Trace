# Changelog

## [Unreleased]
### Added
- Visual editor (`getConfigElement`, built on Home Assistant's `ha-form`): title, entities (multi-select), hours, rows, theme; labels in the 11 languages. No more YAML-only configuration. Tested against a stand-in `ha-form`; not yet exercised inside a live Home Assistant frontend.
- `getStubConfig(hass)` pre-fills a freshly added card with real entities of the instance: a lock, a door / window / garage-door sensor and a person (when they exist and are not unavailable).
- An entity id that does not exist is now reported ("Entity not found: x", translated) instead of silently showing "No change in the last 24 h" as if it were calm.
- README: "who is it for", Marketplace-first installation (HACS as the alternative, same wording as SF-Cards), the difference between SF Trace and SF Cards' Trend card, a short glossary (entity, logbook, context) and a troubleshooting table.

### Changed
- Entity names go through one helper, `sfName(state, id, hass)`: `hass.formatEntityName(state, [{type:"device"},{type:"entity"}], {separator:" · "})` when the frontend provides it (Home Assistant 2026.4+, the same naming as the built-in cards; `friendly_name` is being phased out), otherwise `friendly_name`, otherwise the entity id. A helper that throws or returns nothing falls back the same way. The live entity name now wins over the name stored in the logbook entry, and `person.*` names (used to label who did what) use the helper too.
- An empty `entities` list shows a translated welcome message instead of the raw text `entities: [ … ]`.
- Accessibility: buttons and rows are at least 44 px high, all text is at least 12 px, every row has an accessible name, the filter group is labelled, and the origin chips keep a contrast of at least 4.5:1 in both themes (the chip text uses the main text colour; the kind is carried by the border and a tint). The checks run on the rendered card in both themes.
- `SF-kit` copy in `00-kit.js`: `sfName` gained an optional third argument. The other SF-* repositories keep their own copy until they take the same change.

### Tests
- 965 render checks (was 335): name helper with and without `formatEntityName`, welcome and missing-entity messages, stub config, editor, hostile values in ids / names / states / configuration (no injected element or event attribute), and, in both themes, target size, font size and contrast measured on the rendered card. Each new guard was checked to fail when its fix is removed.

## [1.0.1]
### Changed
- The file HACS loads (`dist/`) is now minified at build time (esbuild): ~18% smaller raw. No behaviour change — `src/` stays the readable source of truth; all 335 render checks pass unchanged.
- The loaded file now prints its version to the console (`SF-TRACE v1.0.1`) and warns, instead of silently redefining the cards, if the resource is declared twice (HACS + a manual file) — same pattern as SF-Cards. Verified in a real browser: second load is ignored with a clear warning, version banner confirmed.
- `test/lint.js` (new, run by `./test/run.sh`): reliability rules from SF-Cards, adapted — every `setInterval` kept in `this.X` has a matching `clearInterval`, and no hard-coded colour outside the theme tokens (`00-kit.js`). No existing violation; verified with a mutation test (a hard-coded colour injected in a scratch copy is caught).

## [1.0.0] — 2026-11-04
### Added
- `sf-trace-card`: origin of every state change (person, automation, service, entity, device), filters, light and dark themes, en/fr/de/es.
- Throttled logbook reads (15 s minimum interval), error state, render tests in headless Chrome.
