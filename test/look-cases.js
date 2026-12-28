// The cards of this repository, tried by test/look.html.
const st = (id, state, a = {}) => ({ entity_id: id, state, attributes: { friendly_name: id.split(".")[1], ...a }, last_changed: new Date().toISOString(), last_updated: new Date().toISOString(), context: {} });
const of = (l) => Object.fromEntries(l.map((s) => [s.entity_id, s]));
const LOOK = { file: "sf-trace.js", states: of([st("light.a", "on")]), cards: [["sf-trace-card", { entities: ["light.a"] }]] };
