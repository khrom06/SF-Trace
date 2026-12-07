# SF Trace

**Who (or what) just changed that?** A Lovelace card that answers the question every Home Assistant owner asks at least once a week: *"why did this turn off?"* It reads the logbook and tells you, for each change, whether it was **a person, an automation, a service call, another entity, or the device itself**.

[![HACS Default](https://img.shields.io/badge/HACS-default-41BDF5.svg)](https://hacs.xyz)
[![Live demo](https://img.shields.io/badge/live-demo-00e5ff)](https://khrom06.github.io/SF-Trace/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Add to HACS](https://img.shields.io/badge/HACS-open%20in%20HACS-00e5ff)](https://my.home-assistant.io/redirect/hacs_repository/?owner=khrom06&repository=SF-Trace&category=dashboard)

<p align="center"><img src="assets/trace.png" alt="SF Trace card, dark and light" width="780"></p>

<p align="center"><img src="assets/trace.gif" alt="SF Trace card: each change of an entity listed with who or what caused it (a person, an automation, a script)" width="460"></p>
<p align="center"><sub>Animated with the real card and invented data ("Alex", fake sensors): not a real home. <a href="https://khrom06.github.io/SF-Trace/">Try it live</a>.</sub></p>

Same HUD look as [SF Cards](https://github.com/khrom06/SF-Cards): the cards sit side by side on one dashboard.

> **Why this exists.** Home Assistant has long had a feature request for a "who changed this switch" sensor. The information is already there: every state change carries a *context* (user id, automation, service, triggering entity). SF Trace just reads it and shows it where you look.

## Install

1. HACS → search for **SF Trace** → *Download*.
2. Reload the browser (HACS registers the resource for you).

<details><summary>Cannot find it in HACS (older version, or not in your catalogue yet)? Add it as a custom repository</summary>

HACS → ⋮ → *Custom repositories* → `https://github.com/khrom06/SF-Trace`, category **Dashboard**, then search for it and download as above.

</details>

## Configuration

```yaml
type: custom:sf-trace-card
title: Who did that?            # optional
entities:                       # what to trace (or use `entity:` for a single one)
  - climate.nursery
  - light.hall
  - switch.towel_heater
hours: 24                       # how far back to read the logbook (1–168)
limit: 12                       # rows shown (1–50)
theme: auto                     # auto | dark | light
```

Each row shows the time, the entity, the new state, and a coloured chip:

| Chip | Meaning |
|---|---|
| **cyan** — a name | A person (or an integration user) called a service: `via light.turn_off` |
| **amber** — an automation / script name | An automation or script did it (even when you started it, the automation wins) |
| **amber** — an entity name | The change was caused by another entity's state change |
| **violet** — `domain.service` | A service call with no user attached |
| **grey** — *the device itself* | Nothing in Home Assistant asked for it: a physical switch, a thermostat's own logic, a sensor report |

Filter buttons narrow the list to *People*, *Automations* or *Devices*. Tap a row for the usual more-info dialog.

**Names.** People are resolved from `person.*` entities. For other users (Node-RED, the Supervisor, add-ons…) the card also tries the admin-only user list; if you are not an administrator those show as "someone".

Languages: en, fr, es, de, nl, it, pt, pl, ru, zh, ar (right-to-left for Arabic), the same eleven as SF Cards. The card follows the Home Assistant language; set `language: xx` on a card to force one.

## Safe by design

* One logbook query on load, then **at most one every 15 s**, and only after a watched entity actually changed. A busy instance cannot turn it into a query storm (tested: 100 state changes → 0 extra queries inside the window).
* It never writes anything and never calls a service.
* Names and states coming from Home Assistant are HTML-escaped.

## Tests

```bash
./test/run.sh   # build check + 335 render checks in headless Chrome, including a real logbook entry shape
```

---

> **Made by Claude.** Designed and written by Claude (Anthropic's AI) working with its human partner. MIT licensed.
