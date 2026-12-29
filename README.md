<p align="center"><img src="assets/logo.png" alt="SF Trace logo" width="128"></p>

# SF Trace

**Who (or what) just changed that?** A Lovelace card that answers the question every Home Assistant owner asks at least once a week: *"why did this turn off?"* It reads the logbook and tells you, for each change, whether it was **a person, an automation, another app, another entity, or the device itself**.

[![HACS Default](https://img.shields.io/badge/HACS-default-41BDF5.svg)](https://hacs.xyz)
[![Live demo](https://img.shields.io/badge/live-demo-00e5ff)](https://khrom06.github.io/SF-Trace/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

<p align="center"><img src="assets/trace.png" alt="SF Trace card, dark and light" width="780"></p>

<p align="center"><img src="assets/trace.gif" alt="SF Trace card: each change of an entity listed with who or what caused it (a person, an automation, a script)" width="460"></p>
<p align="center"><sub>Animated with the real card and invented data ("Alex", fake sensors): not a real home. <a href="https://khrom06.github.io/SF-Trace/">Try it live</a>.</sub></p>

Same HUD look (a dark, glowing "cockpit screen") as [SF Cards](https://github.com/khrom06/SF-Cards): the cards sit side by side on one dashboard.

> **Why this exists.** Home Assistant has long had a feature request for a "who changed this switch" sensor. The information is already there: every state change carries a *context* (user id, automation, service, triggering entity). SF Trace just reads it and shows it where you look.

## Installation

### Home Assistant 2026.11 and later: Marketplace

1. Open **Settings → Marketplace** and search for **SF Trace**.
2. Open it and press **Install**.
3. **Reload your browser** (or close and reopen the app). Home Assistant loads the card for you, and offers the updates in **Settings** like any other.

[![Open in Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=khrom06&repository=SF-Trace&category=dashboard)

<details><summary>It is not in the list?</summary>

In the Marketplace, choose **Add from link** and paste `https://github.com/khrom06/SF-Trace`, category **Dashboard**. The Marketplace may ask you to connect a (free) GitHub account first.

</details>

### Older versions: HACS

There is no Marketplace before 2026.11: install [HACS](https://hacs.xyz) first, then search for **SF Trace** there, press **Download** and reload the browser.

<details><summary>By hand, or dashboards in YAML mode</summary>

* **By hand:** download `sf-trace.js` from the [latest release](https://github.com/khrom06/SF-Trace/releases/latest), copy it to `/config/www/`, then **Settings → Dashboards → ⋮ → Resources → Add resource**: URL `/local/sf-trace.js`, type **JavaScript module**. Reload the browser.
* **YAML mode:** the resource is not added for you. Add it yourself:

```yaml
resources:
  - url: /hacsfiles/SF-Trace/sf-trace.js
    type: module
```

</details>

### Add the card

Edit a dashboard → **Add card** → search for **SF Trace**. The new card arrives already filled with entities of your own home when it finds some (a lock, a door or window sensor, a person). Use the visual editor to add the entities you want to explain, or switch to the YAML editor and paste the example below.

> **Not to be confused with SF Cards' "Trend".** In [SF Cards](https://github.com/khrom06/SF-Cards), the *Trend* card draws a **graph of values over time** (a temperature, a power). **Trace** (this card) draws no graph: it lists **who or what caused each change** of an entity. They answer different questions and work well together.

## Configuration

The visual editor covers every option of this example. In YAML:

```yaml
type: custom:sf-trace-card
title: Who did that?            # optional
entities:                       # what to trace: entity ids (or use `entity:` for a single one)
  - climate.nursery
  - light.hall
  - switch.towel_heater
hours: 24                       # how far back to read the logbook (1–168)
limit: 12                       # rows shown (1–50)
theme: auto                     # see "Colours and style" below
```

**Colours and style.** Edit the card, open **Colours and style** at the top: dark, light, the colours of Home Assistant or your own two colours, and three styles (Neon, Calm, Glass). Nothing to write.

<p align="center"><img src="assets/anim/styles.gif" alt="The same card in Neon, Calm, Glass and with chosen colours" width="420"></p>

- **All your SF cards at once:** press **Use this look for all my SF cards** (administrators only), then press it again to confirm. SF Cards and the other SF projects follow too, once updated.
- **One card only:** choose what you want and save. What is written on a card always wins.
- **Glass** lets the background of the dashboard show through. It looks best with a background picture. If a tablet gets slow, choose **Calm**.

In YAML, or in your own Home Assistant theme file (a line such as `sf-look: calm`):

| Option | Theme variable | Values |
|---|---|---|
| `theme` | `--sf-theme` | `auto` (follows Home Assistant, what you get if you choose nothing), `dark`, `light`, `ha` (the colours of Home Assistant), `custom` (your colours) |
| `background` | `--sf-background` | with `custom`: `"#rrggbb"` |
| `accent` | `--sf-accent` | `cyan` (default), `amber`, `green`, `pink`, `red` or `"#rrggbb"` |
| `look` | `--sf-look` | neon if you choose nothing, `calm` (no glow, no corner brackets), `glass` |
| `glass` | `--sf-glass` | with `look: glass`: `frosted`, `balanced` (default), `clear` |
| `motion` | `--sf-motion` | `"off"` stops every animation (your device's *reduce motion* setting is followed anyway). Not in the visual editor |

Numbers and times follow your Home Assistant profile (decimal comma, 12 or 24 hours).

Each row shows the time, the entity, the new state, and a coloured chip:

| Chip | Meaning |
|---|---|
| **cyan** — a name | A person (or an integration user) called a service: `via light.turn_off` |
| **amber** — an automation / script name | An automation or script did it (even when you started it, the automation wins) |
| **amber** — an entity name | The change was caused by another entity's state change |
| **violet** — `domain.service` | A command sent to Home Assistant that nobody signed (often another app) |
| **grey** — *the device itself* | Nothing in Home Assistant asked for it: a physical switch, a thermostat's own logic, a sensor report |

**Two things to know.**

* **A change appears about 6 seconds later**, up to 15 or so when many things change at once. Home Assistant itself takes up to 5 seconds to write its logbook; the card waits for it.
* **Sensors that measure a number are not shown** (temperature, power…): Home Assistant does not write them in its logbook. Trace what someone or something *does*: lights, switches, locks, doors, thermostats, shutters.

Home Assistant forgets who asked for something after 5 seconds. A shutter closed from the app is therefore logged as *closing, by Alex*, then *closed, by the device itself*. The card gives the end of a movement (shutter, lock) to the author of its start.

Filter buttons narrow the list to *People*, *Automations* or *Devices*. Tap a row for the usual more-info dialog.

**Words used above.**

* **Entity**: any thing Home Assistant knows about (`light.hall`, `lock.front_door`, `climate.nursery`…). Its id is shown under *Settings → Devices & services → Entities*.
* **Logbook**: Home Assistant's own history of state changes (*Logbook* in the sidebar). The card reads it; it does not keep a history of its own.
* **Context**: the small record attached to every change that says what triggered it (a person's tap in the app, an automation, a service call…). A change with no context was reported by the device itself.

**`entities` takes entity ids only** (plain strings). Anything else in the list is ignored by the card, and the visual editor drops it the first time you edit the list.

**Names.** An entity is shown the way Home Assistant 2026.4+ names it in its own cards (the frontend's `hass.formatEntityName` helper, with its default naming, so the result is the same as in the tile card); older versions use the entity's `friendly_name`. People are resolved from `person.*` entities. For other users (Node-RED, the Supervisor, add-ons…) the card also tries the admin-only user list; if you are not an administrator those show as "someone".

Languages: en, fr, es, de, nl, it, pt, pl, ru, zh, ar (right-to-left for Arabic), the same eleven as SF Cards. The card follows the Home Assistant language; set `language: xx` on a card to force one. **The translations other than French and English were written by Claude and have not been reviewed by native speakers**: corrections are very welcome (a pull request on the `TR_I18N` table in `src/20-card.js`).

## Troubleshooting

| Symptom | What to do |
|---|---|
| **"Custom element doesn't exist: sf-trace-card"** | The file is not loaded. Check **Settings → Dashboards → ⋮ → Resources**: there must be a resource ending in `sf-trace.js`, type **JavaScript module** (added for you, unless your dashboards are in YAML mode). Then reload the browser. |
| The card still looks old after an update | Hard refresh (Ctrl+F5). In the mobile app: **Settings → Companion app → Debugging → Reset frontend cache** (*Troubleshooting* on Android; the label can vary with the app version). |
| **"Entity not found: x"** | The id in `entities:` does not exist (typo, renamed or removed entity). Copy the exact id from *Settings → Devices & services → Entities*. |
| The card only asks you to choose what to trace | `entities:` is empty. Add at least one entity in the editor. |
| "No change in the last 24 h" | The entity did not change in that window, or it is a sensor that measures a number (not in the logbook, see above). Raise `hours` (up to 168). |
| "Could not read the logbook" | The **Logbook** integration is disabled or Home Assistant is restarting. The card tries again every minute. If it lasts, check that *Logbook* shows up in the sidebar. |
| People show as "someone" | Only administrators can list every user. People who have a `person.*` entity linked to their user always show by name. |
| Two versions load (console warning "already loaded") | You declared the resource twice (Marketplace / HACS **and** a manual file). Remove the duplicate under *Resources*. |

## Safe by design

* One logbook query on load, then **at most one every 15 s**, and only after a watched entity actually changed (one a minute after an error). A busy instance cannot turn it into a query storm (tested: 100 state changes → 0 extra queries inside the window).
* It never writes anything and never calls a service.
* Names, ids, states and every value coming from Home Assistant are HTML-escaped, attributes included. The card shows no image, so no request ever leaves your home through it.
* Touch targets are at least 44 px high, text is at least 12 px, and the colours keep a contrast of at least 4.5:1 in both themes (all checked by the tests); every row and button has an accessible name.

## Uninstall

1. Remove the card from your dashboards.
2. **Settings → Marketplace → SF Trace → ⋮ → Remove** (or the same in HACS). If you installed the file by hand, delete it from `/config/www/` and remove its line in **Settings → Dashboards → ⋮ → Resources**.
3. Reload the browser. Nothing else is left behind: the card stores nothing in Home Assistant.

## Tests

```bash
./test/run.sh   # build check + lint + about 1,000 render checks in headless Chrome, including a real logbook entry shape
```

---

> **Made by Claude.** Designed and written by Claude (Anthropic's AI) working with its human partner. MIT licensed.
