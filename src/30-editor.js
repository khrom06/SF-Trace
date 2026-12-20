// Visual editor (Home Assistant's own ha-form), so nobody has to write YAML. It only edits the options the card documents.
// ha-form and its selectors are loaded on demand by Home Assistant; sfLoadHaForm() asks for them the way SF-Cards does.
let _sfFormReady;
function sfLoadHaForm() {
  if (!_sfFormReady) _sfFormReady = (async () => {
    try {
      if (customElements.get("ha-form") && customElements.get("ha-entity-picker")) return;
      const h = await window.loadCardHelpers();
      const c = await h.createCardElement({ type: "entities", entities: [] });
      await c.constructor.getConfigElement();
    } catch (e) { /* the form shows up as soon as Home Assistant has loaded its components */ }
  })();
  return _sfFormReady;
}

class SFTraceEditor extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); this._cfg = {}; this._hass = null; this._form = null; }
  setConfig(c) { this._cfg = { ...(c || {}) }; this._sync(); }
  set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
  get hass() { return this._hass; }
  _lang() { const o = this._cfg.language; return typeof o === "string" && o ? o.slice(0, 2).toLowerCase() : sfLang(this._hass); }
  _t(k) { return sfT(TR_I18N, this._lang(), k); }
  _schema() {
    return [
      { name: "title", selector: { text: {} } },
      { name: "entities", selector: { entity: { multiple: true } } },
      { type: "grid", name: "", schema: [
        { name: "hours", selector: { number: { min: 1, max: 168, step: 1, mode: "box" } } },
        { name: "limit", selector: { number: { min: 1, max: 50, step: 1, mode: "box" } } },
      ] },
      { name: "theme", selector: { select: { mode: "dropdown", options: [["auto", "ed_auto"], ["dark", "ed_dark"], ["light", "ed_light"]].map(([value, k]) => ({ value, label: this._t(k) })) } } },
    ];
  }
  _data() {
    const c = this._cfg, d = { entities: [].concat(c.entities || [], c.entity || []).filter((x) => typeof x === "string"), theme: c.theme === "dark" || c.theme === "light" ? c.theme : "auto" };
    for (const k of ["title", "hours", "limit"]) if (c[k] !== undefined && c[k] !== null) d[k] = c[k];
    return d;
  }
  _sync() {
    if (!this._form) {
      const f = document.createElement("ha-form");
      f.addEventListener("value-changed", (ev) => { ev.stopPropagation(); this._changed(ev.detail && ev.detail.value); });
      this.shadowRoot.appendChild(f); this._form = f;
    }
    const f = this._form;
    f.hass = this._hass; f.schema = this._schema(); f.data = this._data();
    f.computeLabel = (s) => this._t("ed_" + s.name);
  }
  _changed(v) {
    if (!v || typeof v !== "object") return;
    const c = { ...this._cfg }; delete c.entity;   // the single-entity shorthand is folded into `entities`
    c.entities = Array.isArray(v.entities) ? v.entities.filter((x) => typeof x === "string") : [];
    for (const k of ["title", "hours", "limit"]) { if (v[k] === undefined || v[k] === null || v[k] === "") delete c[k]; else c[k] = v[k]; }
    if (v.theme === "dark" || v.theme === "light") c.theme = v.theme; else delete c.theme;
    this._cfg = c;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: c }, bubbles: true, composed: true }));
  }
}
if (!customElements.get("sf-trace-card-editor")) customElements.define("sf-trace-card-editor", SFTraceEditor);
