// Reliability rules on the readable src/*.js files (same philosophy as SF-Cards' test/lint.js). Non-zero exit code if a rule fails.
const fs = require("fs");
const path = require("path");
const srcDir = path.join(__dirname, "..", "src");
const srcFiles = fs.readdirSync(srcDir).filter((f) => f.endsWith(".js")).sort();

// lines[] / fileOfLine[] / lineOfLine[]: built file by file so the file:line of each concatenation line is exact, with one blank separator
// line kept between files (never matched by the rules below, which all look for real code).
const lines = [], fileOfLine = [], lineOfLine = [];
srcFiles.forEach((f, fi) => {
  const fileLines = fs.readFileSync(path.join(srcDir, f), "utf8").split("\n");
  fileLines.forEach((l, j) => { lines.push(l); fileOfLine.push(f); lineOfLine.push(j + 1); });
  if (fi < srcFiles.length - 1) { lines.push(""); fileOfLine.push(f); lineOfLine.push(fileLines.length + 1); }
});
const src = lines.join("\n"), bad = [];
const at = (i) => `src/${fileOfLine[i] || "?"}:${lineOfLine[i] ?? i + 1}`;

// 1. Every setInterval stored in this.X must have its clearInterval(this.X) (a card that forgets this leaks a timer every time it is removed
// from a dashboard and re-added, e.g. switching tabs).
for (const m of src.matchAll(/this\.(_\w+)\s*=\s*setInterval\(/g)) if (!new RegExp(`clearInterval\\(this\\.${m[1]}\\b`).test(src)) bad.push(`setInterval stored in this.${m[1]} without a matching clearInterval`);
for (const m of src.matchAll(/(^|[^.\w=])setInterval\(/gm)) { const i = src.slice(0, m.index).split("\n").length - 1; if (!/=\s*setInterval\(/.test(lines[i])) bad.push(`${at(i)} : setInterval whose id is not kept (cannot be stopped)`); }

// 2. Colours go through the theme tokens (00-kit.js's SF_VARS_DARK / SF_VARS_LIGHT, consumed as var(--sf-*)): a hard-coded colour in a card
// module would stay dark-themed (or wrong) in the light theme. 00-kit.js itself (the token definitions) is the only allowed exception.
for (const f of srcFiles.filter((x) => x !== "00-kit.js" && x !== "01-look.js")) {   // 01-look.js: generated from SF-Cards, tested there
  fs.readFileSync(path.join(srcDir, f), "utf8").split("\n").forEach((l, i) => {
    const t = l.trim(); if (t.startsWith("*") || t.startsWith("//") || t.startsWith("/*")) return;
    for (const m of l.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\(\s*\d[^)]*\)/g)) bad.push(`src/${f}:${i + 1}: hard-coded colour ${m[0]} (use a var(--sf-*) token from 00-kit.js)`);
  });
}

// 3. Contrast: every colour token that can colour TEXT must keep at least 4.5:1 (WCAG AA) against the three background tokens, in both themes.
// --sf-grey is decorative (borders, dashes) and is never allowed as a text colour.
{
  const kit = fs.readFileSync(path.join(srcDir, "00-kit.js"), "utf8");
  const theme = (name) => { const m = kit.match(new RegExp("const " + name + " = `([^`]*)`")); const o = {}; if (m) for (const t of m[1].matchAll(/--sf-([\w-]+):\s*(#[0-9a-fA-F]{3,6})\b/g)) o[t[1]] = t[2].length === 4 ? "#" + [1, 2, 3].map((i) => t[2][i] + t[2][i]).join("") : t[2]; return o; };
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  for (const [label, v] of [["dark", theme("SF_VARS_DARK")], ["light", theme("SF_VARS_LIGHT")]]) {
    if (!v.bg0 || !v.cyan) { bad.push(`contrast: cannot read the ${label} tokens from 00-kit.js`); continue; }
    for (const t of ["cyan", "amber", "red", "green", "violet", "text", "dim", "strong"])
      for (const b of ["bg0", "bg1", "bg2"]) { const r = ratio(v[t], v[b]); if (r < 4.5) bad.push(`contrast: --sf-${t} (${v[t]}) on --sf-${b} (${v[b]}) is ${r.toFixed(2)}:1 in the ${label} theme (needs 4.5:1)`); }
  }
  lines.forEach((l, i) => { if (/(^|[^-\w])color\s*:\s*var\(--sf-grey\)/.test(l)) bad.push(`${at(i)}: --sf-grey used as a text colour (it does not reach 4.5:1)`); });
}

// 4. No text under 12 px.
lines.forEach((l, i) => { for (const m of l.matchAll(/font-size\s*:\s*(\d+(?:\.\d+)?)px/g)) if (parseFloat(m[1]) < 12) bad.push(`${at(i)}: font-size ${m[1]}px is under 12px`); });

if (bad.length) { console.log("FAIL lint: " + bad.length + " problem(s)"); bad.forEach((b) => console.log(" - " + b)); process.exit(1); }
console.log("OK: reliability rules respected");
