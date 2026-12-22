const TR_I18N = {
  en: { title: "Who did that?", all: "All", people: "People", automations: "Automations", devices: "Devices", none: "No change in the last {h} h", loading: "Loading…",
        err: "Could not read the logbook", device: "the device itself", user: "someone", ago: "{age} ago", via: "via",
        welcome: "Choose what to trace: in the card editor, add the entities (a lock, a door, a light…) whose changes you want to explain.", missing: "Entity not found: {id}",
        ed_title: "Title", ed_entities: "Entities to trace", ed_hours: "Hours to look back", ed_limit: "Rows shown", ed_theme: "Theme", ed_auto: "Automatic", ed_dark: "Dark", ed_light: "Light" },
  fr: { title: "Qui a fait ça ?", all: "Tout", people: "Personnes", automations: "Automatisations", devices: "Appareils", none: "Aucun changement ces {h} dernières heures", loading: "Chargement…",
        err: "Journal illisible", device: "l'appareil lui-même", user: "quelqu'un", ago: "il y a {age}", via: "via",
        welcome: "Choisissez quoi tracer : dans l'éditeur de la carte, ajoutez les entités (une serrure, une porte, une lumière…) dont vous voulez expliquer les changements.", missing: "Entité introuvable : {id}",
        ed_title: "Titre", ed_entities: "Entités à tracer", ed_hours: "Heures à remonter", ed_limit: "Lignes affichées", ed_theme: "Thème", ed_auto: "Automatique", ed_dark: "Sombre", ed_light: "Clair" },
  de: { title: "Wer war das?", all: "Alle", people: "Personen", automations: "Automationen", devices: "Geräte", none: "Keine Änderung in den letzten {h} h", loading: "Lädt…",
        err: "Logbuch nicht lesbar", device: "das Gerät selbst", user: "jemand", ago: "vor {age}", via: "über",
        welcome: "Wählen Sie, was nachverfolgt werden soll: Fügen Sie im Karteneditor die Entitäten (ein Schloss, eine Tür, ein Licht …) hinzu, deren Änderungen Sie erklären möchten.", missing: "Entität nicht gefunden: {id}",
        ed_title: "Titel", ed_entities: "Zu verfolgende Entitäten", ed_hours: "Stunden zurück", ed_limit: "Angezeigte Zeilen", ed_theme: "Design", ed_auto: "Automatisch", ed_dark: "Dunkel", ed_light: "Hell" },
  es: { title: "¿Quién lo hizo?", all: "Todo", people: "Personas", automations: "Automatizaciones", devices: "Dispositivos", none: "Sin cambios en las últimas {h} h", loading: "Cargando…",
        err: "No se puede leer el registro", device: "el propio dispositivo", user: "alguien", ago: "hace {age}", via: "vía",
        welcome: "Elija qué rastrear: en el editor de la tarjeta, añada las entidades (una cerradura, una puerta, una luz…) cuyos cambios quiere explicar.", missing: "Entidad no encontrada: {id}",
        ed_title: "Título", ed_entities: "Entidades a rastrear", ed_hours: "Horas hacia atrás", ed_limit: "Filas mostradas", ed_theme: "Tema", ed_auto: "Automático", ed_dark: "Oscuro", ed_light: "Claro" },
  nl: { title: "Wie deed dat?", all: "Alles", people: "Personen", automations: "Automatiseringen", devices: "Apparaten", none: "Geen wijziging in de afgelopen {h} u", loading: "Laden…",
        err: "Logboek niet leesbaar", device: "het apparaat zelf", user: "iemand", ago: "{age} geleden", via: "via",
        welcome: "Kies wat je wilt volgen: voeg in de kaarteditor de entiteiten toe (een slot, een deur, een lamp…) waarvan je de wijzigingen wilt verklaren.", missing: "Entiteit niet gevonden: {id}",
        ed_title: "Titel", ed_entities: "Te volgen entiteiten", ed_hours: "Uren terug", ed_limit: "Getoonde rijen", ed_theme: "Thema", ed_auto: "Automatisch", ed_dark: "Donker", ed_light: "Licht" },
  it: { title: "Chi l'ha fatto?", all: "Tutto", people: "Persone", automations: "Automazioni", devices: "Dispositivi", none: "Nessuna modifica nelle ultime {h} h", loading: "Caricamento…",
        err: "Registro illeggibile", device: "il dispositivo stesso", user: "qualcuno", ago: "{age} fa", via: "tramite",
        welcome: "Scegli cosa tracciare: nell'editor della scheda, aggiungi le entità (una serratura, una porta, una luce…) di cui vuoi spiegare i cambiamenti.", missing: "Entità non trovata: {id}",
        ed_title: "Titolo", ed_entities: "Entità da tracciare", ed_hours: "Ore indietro", ed_limit: "Righe mostrate", ed_theme: "Tema", ed_auto: "Automatico", ed_dark: "Scuro", ed_light: "Chiaro" },
  pt: { title: "Quem fez isto?", all: "Tudo", people: "Pessoas", automations: "Automações", devices: "Dispositivos", none: "Sem alterações nas últimas {h} h", loading: "A carregar…",
        err: "Registo ilegível", device: "o próprio dispositivo", user: "alguém", ago: "há {age}", via: "via",
        welcome: "Escolha o que rastrear: no editor do cartão, adicione as entidades (uma fechadura, uma porta, uma luz…) cujas alterações quer explicar.", missing: "Entidade não encontrada: {id}",
        ed_title: "Título", ed_entities: "Entidades a rastrear", ed_hours: "Horas a recuar", ed_limit: "Linhas apresentadas", ed_theme: "Tema", ed_auto: "Automático", ed_dark: "Escuro", ed_light: "Claro" },
  pl: { title: "Kto to zrobił?", all: "Wszystko", people: "Osoby", automations: "Automatyzacje", devices: "Urządzenia", none: "Brak zmian w ostatnich {h} h", loading: "Ładowanie…",
        err: "Nie można odczytać dziennika", device: "samo urządzenie", user: "ktoś", ago: "{age} temu", via: "przez",
        welcome: "Wybierz, co śledzić: w edytorze karty dodaj encje (zamek, drzwi, światło…), których zmiany chcesz wyjaśnić.", missing: "Nie znaleziono encji: {id}",
        ed_title: "Tytuł", ed_entities: "Śledzone encje", ed_hours: "Godzin wstecz", ed_limit: "Wyświetlane wiersze", ed_theme: "Motyw", ed_auto: "Automatycznie", ed_dark: "Ciemny", ed_light: "Jasny" },
  ru: { title: "Кто это сделал?", all: "Все", people: "Люди", automations: "Автоматизации", devices: "Устройства", none: "Нет изменений за последние {h} ч", loading: "Загрузка…",
        err: "Не удалось прочитать журнал", device: "само устройство", user: "кто-то", ago: "{age} назад", via: "через",
        welcome: "Выберите, что отслеживать: в редакторе карточки добавьте сущности (замок, дверь, свет…), изменения которых нужно объяснить.", missing: "Сущность не найдена: {id}",
        ed_title: "Заголовок", ed_entities: "Отслеживаемые сущности", ed_hours: "Часов назад", ed_limit: "Строк на экране", ed_theme: "Тема", ed_auto: "Авто", ed_dark: "Тёмная", ed_light: "Светлая" },
  zh: { title: "是谁做的？", all: "全部", people: "人员", automations: "自动化", devices: "设备", none: "过去 {h} 小时内没有变化", loading: "加载中…",
        err: "无法读取日志", device: "设备自身", user: "某人", ago: "{age}前", via: "通过",
        welcome: "选择要追踪的内容：在卡片编辑器中添加实体（门锁、门、灯……），以说明它们的变化来源。", missing: "未找到实体：{id}",
        ed_title: "标题", ed_entities: "要追踪的实体", ed_hours: "回溯小时数", ed_limit: "显示行数", ed_theme: "主题", ed_auto: "自动", ed_dark: "深色", ed_light: "浅色" },
  ar: { title: "من فعل ذلك؟", all: "الكل", people: "الأشخاص", automations: "الأتمتة", devices: "الأجهزة", none: "لا تغييرات خلال آخر {h} ساعة", loading: "جارٍ التحميل…",
        err: "تعذّرت قراءة السجل", device: "الجهاز نفسه", user: "شخص ما", ago: "منذ {age}", via: "عبر",
        welcome: "اختر ما تريد تتبعه: أضف في محرر البطاقة الكيانات (قفل، باب، ضوء…) التي تريد معرفة سبب تغيّرها.", missing: "الكيان غير موجود: {id}",
        ed_title: "العنوان", ed_entities: "الكيانات المراد تتبعها", ed_hours: "ساعات للرجوع", ed_limit: "عدد الصفوف", ed_theme: "السمة", ed_auto: "تلقائي", ed_dark: "داكن", ed_light: "فاتح" },
};
const TR_SETTLE = 6000;          // Home Assistant writes a change to its logbook up to 5 s later: reading at once would miss it
const TR_RETRY = 60000;          // after a failed reading
const TR_MIN_INTERVAL = 15000;   // never query the logbook more often than this, however many state changes arrive

class SFTraceCard extends SFCard {
  // Pre-filled with real entities of the user's instance (a lock, a door/window sensor, a person) so a freshly added card is not empty.
  static getStubConfig(hass) {
    const st = (hass && hass.states) || {}, ids = Object.keys(st).filter((id) => st[id] && st[id].state !== "unavailable");
    const opening = (id) => id.startsWith("binary_sensor.") && ["door", "window", "opening", "garage_door"].includes(st[id].attributes && st[id].attributes.device_class);
    const list = [ids.find((id) => id.startsWith("lock.")), ids.find(opening), ids.find((id) => id.startsWith("person."))].filter(Boolean);
    return { entities: list, hours: 24 };
  }
  static async getConfigElement() { await sfLoadHaForm(); return document.createElement("sf-trace-card-editor"); }
  normalize(c) {
    const list = [].concat(c.entities || [], c.entity || []).filter((x) => typeof x === "string");
    this._group = "all"; this._events = []; this._error = false; this._inflight = false; this._dirty = true; this._trSig = null; this._changeAt = 0; this._dirtyAt = 0; this._last = 0; this._extraUsers = null; this._adminTried = false; this._wait = TR_MIN_INTERVAL; clearTimeout(this._later); this._later = null;
    return { ...c, entities: list, hours: Math.min(168, Math.max(1, sfNum(c.hours, 24))), limit: Math.max(1, Math.min(50, Math.round(sfNum(c.limit, 12)))) };
  }
  get tick() { return 15000; }
  signature() {
    const st = this._hass ? this._hass.states : {};
    const s = this._cfg.entities.map((id) => id + ":" + (st[id] ? st[id].last_changed : "-")).join("|");
    if (s !== this._trSig) { const now = Date.now(), first = !this._trSig; this._trSig = s; this._changeAt = first && now - this._newest() > TR_SETTLE ? 0 : now; if (!this._dirty || !this._dirtyAt) this._dirtyAt = this._changeAt; this._dirty = true; }   // a watched entity changed -> logbook is worth re-reading (throttled)
    return s;
  }
  title() { return this._cfg.title || sfT(TR_I18N, this._lang(), "title"); }
  _draw() { this._maybeFetch(); super._draw(); }
  disconnectedCallback() { super.disconnectedCallback(); clearTimeout(this._later); this._later = null; }
  // The newest change of the watched entities (ms), 0 when there is none.
  _newest() { const st = this._hass.states || {}; return Math.max(0, ...this._cfg.entities.map((id) => (st[id] && Date.parse(st[id].last_changed)) || 0)); }
  _maybeFetch() {
    if (!this._cfg || !this._hass || this._inflight || !this._dirty || !this._cfg.entities.length) return;
    const now = Date.now();
    // The first reading is immediate; the others wait for the logbook to be written (counted from the first change not read yet, on this browser's clock: later
    // changes never put it off), and are never closer than TR_MIN_INTERVAL.
    const due = this._last ? Math.max(this._last + this._wait, (this._dirtyAt || 0) + TR_SETTLE) : now;
    if (due > now) { if (!this._later && this.isConnected) this._later = setTimeout(() => { this._later = null; this._maybeFetch(); }, due - now + 20); return; }
    this._inflight = true; this._dirty = (this._changeAt || 0) + TR_SETTLE > now; this._dirtyAt = this._dirty ? this._changeAt : 0; this._last = now; this._wait = TR_MIN_INTERVAL;   // a change that is too recent to be in the logbook: read again
    const end = new Date(), start = new Date(end.getTime() - this._cfg.hours * 3600e3);
    const h = this._hass;
    const users = !this._adminTried && h.callWS ? (this._adminTried = true, Promise.resolve().then(() => h.callWS({ type: "config/auth/list" })).then((l) => { const m = {}; for (const u of l || []) m[u.id] = u.name; this._extraUsers = m; }).catch(() => {})) : Promise.resolve();
    users.then(() => h.callWS({ type: "logbook/get_events", start_time: start.toISOString(), end_time: end.toISOString(), entity_ids: this._cfg.entities }))
      .then((ev) => { this._events = Array.isArray(ev) ? ev : []; this._error = false; })
      .catch(() => { this._error = true; this._dirty = true; this._wait = TR_RETRY; })
      .finally(() => { this._inflight = false; super._draw(); this._maybeFetch(); });
  }
  get css() { return `
    .flt { display:flex; flex-wrap:wrap; gap:6px; margin:-4px 0 10px; } .flt button { font-size:12px; min-height:44px; padding:3px 14px; border-radius:22px; }
    .flt button.on { background:rgb(var(--sf-cyan-rgb) / .28); border-color:var(--sf-cyan); color:var(--sf-strong); }
    .row { display:flex; flex-wrap:wrap; gap:4px 10px; align-items:center; padding:8px 4px; min-height:44px; border-top:1px solid rgb(var(--sf-cyan-rgb) / .12); }
    .row:first-of-type { border-top:0; } .row:hover { background:rgb(var(--sf-cyan-rgb) / .06); }
    .t { min-width:76px; color:var(--sf-dim); font-size:12px; line-height:1.3; white-space:nowrap; } .t b { display:block; color:var(--sf-text); font-weight:400; font-size:13px; }
    .nm { flex:1 1 9em; min-width:0; overflow-wrap:anywhere; color:var(--sf-strong); }   /* wraps with a large font: the state is never cut */ .nm small { color:var(--sf-dim); font-size:12px; margin-inline-start:6px; }
    /* The chip text stays on the main text colour (readable on both themes); the origin kind is carried by the border and a light tint. */
    .who { --k:var(--sf-cyan-rgb); font-size:12px; padding:3px 10px; border-radius:20px; color:var(--sf-text); border:1px solid rgb(var(--k)); background:rgb(var(--k) / .14); white-space:nowrap; max-width:100%; overflow:hidden; text-overflow:ellipsis; }
    .who.automation, .who.entity { --k:var(--sf-amber-rgb); } .who.service { --k:var(--sf-violet-rgb); } .who.device { --k:var(--sf-fg-rgb); background:transparent; border-style:dashed; }
    .det { flex:1 1 100%; padding-inline-start:86px; color:var(--sf-dim); font-size:12px; line-height:1.5; margin-top:-2px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .err { margin:0 0 8px; }
    .empty { font-size:13px; line-height:1.5; }`; }
  body() {
    const L = this._lang(), t = (k, v) => sfT(TR_I18N, L, k, v), c = this._cfg, hass = this._hass;
    if (!c.entities.length) return `<div class="empty" role="note">${sfEsc(t("welcome"))}</div>`;
    const states = hass ? hass.states || {} : {};
    const nameOf = (s, id) => sfName(s, id, hass);
    const users = trUsers(states, this._extraUsers, nameOf);
    const names = {}; for (const id of c.entities) { const s = states[id]; if (s) names[id] = nameOf(s, id); }
    const missing = hass ? c.entities.filter((id) => !states[id]) : [];
    const rows = trRows(this._events, { users, group: this._group, limit: c.limit, entities: new Set(c.entities), names, since: Date.now() - c.hours * 3600e3 });
    const now = Date.now();
    let h = `<div class="flt" role="group" aria-label="${sfEsc(this.title())}">${["all", "people", "automations", "devices"].map((g) => `<button data-act="grp" data-g="${g}" class="${this._group === g ? "on" : ""}" aria-pressed="${this._group === g ? "true" : "false"}">${sfEsc(t(g))}</button>`).join("")}</div>`;
    if (this._error) h += `<div class="err" role="alert">${sfEsc(t("err"))}</div>`;
    for (const id of missing.slice(0, 5)) h += `<div class="err" role="alert">${sfEsc(t("missing", { id }))}</div>`;
    if (missing.length > 5) h += `<div class="err">+${sfEsc(String(missing.length - 5))}</div>`;
    if (!rows.length) return h + (missing.length === c.entities.length || (this._error && !this._events.length) ? "" : `<div class="empty">${sfEsc(this._inflight && !this._events.length ? t("loading") : t("none", { h: c.hours }))}</div>`);
    for (const r of rows) {
      const o = r.origin, d = new Date(r.t);
      const label = o.kind === "device" ? t("device") : o.kind === "user" && o.unknown ? t("user") : o.label;
      const hh = sfHm(d.getHours(), d.getMinutes(), hass);
      const ago = t("ago", { age: sfAge((now - r.t) / 1000, L) });
      h += `<div class="row" data-act="info" data-id="${sfEsc(r.id)}" role="button" tabindex="0" aria-label="${sfEsc(`${r.name} ${r.what}, ${label}${o.detail ? " (" + o.detail + ")" : ""}, ${hh}, ${ago}`)}">
        <span class="t"><b>${sfEsc(hh)}</b>${sfEsc(ago)}</span>
        <span class="nm">${sfEsc(r.name)}<small>${sfEsc(r.what)}</small></span><span class="who ${sfEsc(o.kind)}" title="${sfEsc(o.detail)}">${sfEsc(label)}</span>
        ${o.detail ? `<span class="det">${o.kind === "user" ? sfEsc(t("via")) + " " : ""}${sfEsc(o.detail)}</span>` : ""}</div>`;
    }
    return h;
  }
  onAct(el) {
    if (el.dataset.act === "info") sfMoreInfo(this, el.dataset.id);
    else if (el.dataset.act === "grp") { this._group = el.dataset.g; super._draw(); }
  }
}
sfRegister("sf-trace-card", SFTraceCard, "SF Trace", { en: "Who or what changed an entity: a person, an automation, or the device itself.", fr: "Qui ou quoi a changé une entité : une personne, une automatisation ou l'appareil lui-même.", de: "Wer oder was eine Entität geändert hat: eine Person, eine Automation oder das Gerät selbst.", es: "Quién o qué cambió una entidad: una persona, una automatización o el propio dispositivo.", nl: "Wie of wat een entiteit heeft gewijzigd: een persoon, een automatisering of het apparaat zelf.", it: "Chi o cosa ha cambiato un'entità: una persona, un'automazione o il dispositivo stesso.", pt: "Quem ou o que alterou uma entidade: uma pessoa, uma automação ou o próprio dispositivo.", pl: "Kto lub co zmieniło encję: osoba, automatyzacja lub samo urządzenie.", ru: "Кто или что изменило сущность: человек, автоматизация или само устройство.", zh: "是谁或什么改变了实体：人员、自动化或设备自身。", ar: "من أو ما الذي غيّر الكيان: شخص أو أتمتة أو الجهاز نفسه." });
window.__sfTrace = { i18n: TR_I18N, origin: trOrigin, rows: trRows, users: trUsers, when: trWhen, name: sfName, age: sfAge };   // exposed for the test page only
