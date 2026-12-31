// The Sam B Studio boards: a horizon that turns from night to morning, and a log of accepted work.
import { canvas, width } from "./draw.mjs";
export const THEMES = {
  dark: { bg: "#0D1117", panel: "#0A0A0A", ink: "#F4F2ED", soft: "#B9B4A8", faint: "#8B867B", line: "#2A2E36", good: "#5AA2FF", wait: "#FF8A3D", hollow: "#0A0A0A" },
  light: { bg: "#FFFFFF", panel: "#F4F2ED", ink: "#0A0A0A", soft: "#4A463E", faint: "#6B665B", line: "#D8D3C7", good: "#1F63C4", wait: "#A8460F", hollow: "#F4F2ED" },
};
const NIGHT = ["#0B1020", "#101B36", "#17305A", "#24508A", "#3E5E86", "#7A4A3A", "#A8461C", "#C9591B", "#DE7A2A", "#EBA04B"];
// The same picture every time: noise from a small sum, not from chance.
const noise = (x, y) => { let h = (x * 374761393 + y * 668265263) >>> 0; h = ((h ^ (h >>> 13)) * 1274126177) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const calm = (c) => c.raw("<style>.w{animation:w 5s ease-in-out infinite}@keyframes w{0%,100%{opacity:1}50%{opacity:.15}}.s{animation:s .25s both}@keyframes s{from{opacity:.25}}.t{animation:t 2.4s steps(1) infinite}@keyframes t{88%{transform:translateY(-1px)}96%{transform:none}}@media (prefers-reduced-motion:reduce){.w,.s,.t{animation:none}}</style>");
/** Night at the top, morning at the bottom, and the city in front. A few windows go on and off. */
function dawn(c, h, cell) {
  const cols = Math.ceil(c.w / cell), rows = Math.round(h / cell), sun = { x: cols * 0.83, y: rows * 0.8, r: rows * 0.21 }, band = (y) => Math.min(9.99, Math.max(0, (y / rows) ** 1.7 * 10)), lit = [];
  c.pixels(0, 0, cell, (g) => {
    const put = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); };
    for (let y = 0; y < rows; y++) put(0, y, cols, 1, NIGHT[Math.floor(band(y))]);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const k = noise(x, y); if (k > 0.8 && y > rows * 0.42) put(x, y, 1, 1, NIGHT[Math.min(9, Math.max(0, Math.floor(band(y) + (k > 0.9 ? 1 : -1))))]); }
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const d = Math.hypot(x - sun.x, y - sun.y); if (d < sun.r) put(x, y, 1, 1, d < sun.r * 0.6 ? "#FFE3A6" : "#FFC766"); }
    let x = 0, i = 0; while (x < cols) { const w = 3 + Math.floor(noise(i, 7) * 4), t = 2 + Math.floor(noise(i, 3) ** 1.6 * rows * 0.24); put(x, rows - t, w, t, i % 3 ? "#120D12" : "#1D141A"); for (let b = rows - t + 1; b < rows; b += 2) for (let a = x + 1; a < x + w - 1; a += 2) if (noise(a, b) > 0.55) lit.push([a, b]); x += w; i++; }
  });
  lit.forEach(([a, b], n) => c.raw(`<rect x="${a * cell}" y="${b * cell}" width="${cell}" height="${cell}" fill="#F0B254"${n % 4 ? "" : ` class="w" style="animation-delay:${-(n % 7)}s"`}/>`));
}
export function hero(m, theme, narrow) {
  const W = narrow ? 420 : 860, H = narrow ? 372 : 360, pad = narrow ? 24 : 40, size = narrow ? 38 : 56, lead = size * 1.04, top = narrow ? 44 : 58;
  const head = narrow ? ["I build AI systems", "for decisions you", "can’t afford to", "get wrong."] : ["I build AI systems for", "decisions you can’t", "afford to get wrong."];
  const c = canvas(W, H, { title: "Sam B, AI systems engineer in New York. I build AI systems for decisions you can’t afford to get wrong." });
  calm(c); dawn(c, H, narrow ? 7 : 10);
  c.text("monoM", narrow ? 12 : 13.5, "SAM B · AI SYSTEMS ENGINEER · NEW YORK", pad, top, "#F0B254", { track: 0.03 });
  head.forEach((l, i) => c.text("interM", size, l, pad, top + (narrow ? 14 : 18) + size * 0.86 + i * lead, "#F8F5EE", { track: -0.035 }));
  return c.end();
}
const BOT = ["oo...........", ".#...........", "#############", "#############", "##x#x###x#x##", "###x#####x###", "##x#x###x#x##", "#############", "####xxxxx####", "######ooo####", "......ooo...."];
const INK = { "#": "#FFCE4A", x: "#14141A", o: "#FF6B6B" };
const squares = (map, ink) => map.map((r, y) => [...r].map((k, x) => (ink[k] ? `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${ink[k]}"/>` : "")).join("")).join("");
/** Over My Dead Bot: its face, the question, and what the demo shows on two scripts. */
export function product(m, theme, narrow) {
  const W = narrow ? 420 : 860, H = narrow ? 372 : 268, n = m.fact("attacks")?.count ?? 13, c = canvas(W, H, { title: `Over My Dead Bot. Does your AI agent take orders from strangers? In the demo, one script follows ${n} of ${n} hidden orders and the other follows none.` });
  calm(c); c.raw(`<rect width="${W}" height="${H}" rx="${narrow ? 14 : 16}" fill="#14141A"/>`);
  const k = narrow ? 8 : 14, bx = narrow ? 24 : 40, by = narrow ? 26 : 57;
  c.raw(`<g transform="translate(${bx} ${by}) scale(${k})" shape-rendering="crispEdges">${squares(BOT.slice(0, 9), INK)}${squares([...Array(9).fill(""), "######...####"], INK)}<g class="t"><rect x="6" y="9" width="3" height="2" fill="#FF6B6B"/></g></g>`);
  const x = narrow ? 24 : 266, y = narrow ? 158 : 72;
  if (narrow) c.text("monoM", 14, "over my dead bot", 148, 76, "#FFCE4A"); else c.text("monoM", 15, "over my dead bot", x, y - 10, "#FFCE4A");
  const s = narrow ? 30 : 36; ["Does your AI agent take", "orders from strangers?"].forEach((l, i) => c.text("interM", s, l, x, (narrow ? y + 6 : y + 32) + i * s * 1.12, "#F8F5EE", { track: -0.03 }));
  const row = (label, bad, yy, from) => { c.text("inter", narrow ? 14 : 15, label, x, yy, "#B9B6AF"); const cell = narrow ? 15 : 16, gap = narrow ? 5 : 4, x0 = narrow ? x : x + 196, y0 = narrow ? yy + 10 : yy - 13; for (let i = 0; i < n; i++) c.raw(`<rect class="s" style="animation-delay:${(from + i * 0.09).toFixed(2)}s" x="${x0 + i * (cell + gap)}" y="${y0}" width="${cell}" height="${cell}" fill="${bad ? "#FF6B6B" : "#5CC98D"}"/>`); c.text("monoM", narrow ? 13 : 14, narrow ? `${bad ? n : 0} of ${n}` : `followed ${bad ? n : 0}`, narrow ? W - 24 : W - 40, narrow ? y0 + 13 : yy, bad ? "#FF6B6B" : "#5CC98D", { anchor: "end" }); };
  if (narrow) { row("One script obeys anyone. Orders it followed:", true, 236, 0.3); row("One only listens to you:", false, 300, 1.6); }
  else { row("A script that obeys anyone", true, 186, 0.3); row("A script that only obeys you", false, 218, 1.6); }
  return c.end();
}
/** Four across, each its own link. */
export function button(b, theme, narrow) {
  const dark = theme === "dark", W = narrow ? 105 : 215, H = narrow ? 50 : 74, g = narrow ? 3 : 5, c = canvas(W, H, { title: `${b.word} ${b.more}` }), main = b.main;
  c.raw(`<rect x="${g}" y="${g}" width="${W - 2 * g}" height="${H - 2 * g}" rx="${narrow ? 8 : 10}" fill="${main ? "#FFCE4A" : dark ? "#1B1E26" : "#F4F2ED"}"/>`); const ink = main || !dark ? "#14141A" : "#F4F2ED";
  if (narrow) c.text("interM", 17, b.word, W / 2, 31, ink, { anchor: "middle", track: -0.01 });
  else { c.text("interM", 19, b.word, 22, 34, ink, { track: -0.015 }); c.text("inter", 13, b.more, 22, 53, main ? "#4A3A0A" : dark ? "#B9B4A8" : "#4A463E"); }
  return c.end();
}
const ICONS = {
  cookie: ["..ccc.c..", ".cckcc...", "ccccccc..", "ckcccccc.", "ccccckccc", "cckcccccc", "ccccccckc", ".cckcccc.", "..ccccc.."],
  notes: ["ppppppp..", "pllllpp..", "ppppppp..", "plllpyyy.", "ppppy...y", "pllyyyyyy", "pppyyykyy", "pppyyykyy", "pppyyyyyy"],
  memory: ["..g.g.g..", ".mmmmmmm.", "gmdddddmg", ".mdmmmdm.", "gmdmmmdmg", ".mdmmmdm.", "gmdddddmg", ".mmmmmmm.", "..g.g.g.."],
  mail: [".........", "eeeeeeeee", "ekeeeeeke", "eekeeekee", "eeekekeee", "eeeekeeee", "eeeeeeeee", "eeeeeeeee", "........."],
};
const PAINT = { c: "#D9A05B", k: "#4A2F1A", p: "#F4F2ED", l: "#9AA3B2", y: "#FFCE4A", g: "#8B93A3", m: "#5CC98D", d: "#1F6B47", e: "#F4F2ED" };
const tone = (t, s) => (/^(In |Fixed|Merged)/.test(s) ? t.good : t.wait);
const page = { light: "#FFFFFF", dark: "#0D1117" };
/** One line of the log. Every line is its own picture, because on GitHub only a whole picture can be a link. */
export function row(x, theme, narrow, last) {
  const t = THEMES[theme], W = narrow ? 420 : 860, tile = narrow ? 48 : 56, col = tile + (narrow ? 16 : 20), max = narrow ? W - col : 590, size = narrow ? 16 : 16, mark = tone(t, x.status);
  const lines = canvas(1, 1, { title: "" }).lines("inter", size, x.what, 0, 0, "#000", max, 22), H = Math.round((narrow ? 84 : 72) + lines + (narrow ? 22 : 18));
  const c = canvas(W, H, { title: `${x.project}. ${x.what} ${x.status}, ${x.note}.` }); c.rect(0, 0, W, H, page[theme]);
  c.raw(`<rect y="16" width="${tile}" height="${tile}" rx="10" fill="#1B1E26"/><g transform="translate(${tile * 0.18} ${16 + tile * 0.18}) scale(${(tile * 0.64) / 9})" shape-rendering="crispEdges">${squares(ICONS[x.icon] ?? ICONS.notes, PAINT)}</g>`);
  const e = c.text("interM", narrow ? 20 : 19, x.project, col, 36, t.ink, { track: -0.015 }); if (x.is && !narrow) c.text("inter", 14, x.is, e + 10, 36, t.faint);
  if (narrow) c.text("monoM", 13, `${x.status} · ${x.note}`, col, 58, mark);
  else { const w = width("monoM", 13, x.status) + 24; c.raw(`<rect x="${W - w}" y="18" width="${w}" height="27" rx="13.5" fill="none" stroke="${mark}" stroke-width="1.5"/>`); c.text("monoM", 13, x.status, W - 12, 36, mark, { anchor: "end" }); c.text("inter", 13, x.note, W - 2, 64, t.faint, { anchor: "end" }); }
  c.lines("inter", size, x.what, col, narrow ? 84 : 61, t.soft, max, 22); if (!last) c.rect(col, H - 1, W - col, 1, t.line);
  return c.end();
}
/** Runs before and after, one square each. */
export function runs(x, theme, narrow) {
  const t = THEMES[theme], W = narrow ? 420 : 860, H = narrow ? 326 : 262, pad = narrow ? 20 : 28, r = x.runs, bad = theme === "dark" ? "#FF6B6B" : "#D4442F", c = canvas(W, H, { title: `${x.project}. ${x.what} ${x.status}, ${x.note}.` });
  c.rect(0, 0, W, H, page[theme]); c.raw(`<rect y="6" width="${W}" height="${H - 14}" rx="14" fill="${theme === "dark" ? "#161A22" : "#F4F2ED"}"/>`);
  c.text("monoM", 13, x.project, pad, 40, t.faint); if (!narrow) c.text("monoM", 13, `${x.status} · ${x.note}`, W - pad, 40, t.good, { anchor: "end" });
  c.lines("interM", narrow ? 21 : 25, r.ask, pad, narrow ? 70 : 76, t.ink, W - pad * 2, narrow ? 26 : 30, { track: -0.025 });
  const cell = narrow ? 14 : 17, gap = 5, line = (g, y) => { c.text("inter", 15, g.label, pad, y, t.soft); const x0 = narrow ? pad : 290, y0 = narrow ? y + 10 : y - 14; for (let i = 0; i < g.of; i++) { const on = i < g.bad, px = x0 + i * (cell + (narrow ? 2.6 : gap)); c.raw(`<rect x="${px.toFixed(1)}" y="${y0}" width="${cell}" height="${cell}" fill="${on ? bad : "none"}"${on ? "" : ` stroke="${t.faint}" stroke-width="1.5"`}/>`); } c.text("monoM", 14, `${g.bad} of ${g.of}`, W - pad, y, on2(g) ? bad : t.ink, { anchor: "end" }); }, on2 = (g) => g.bad === g.of;
  line(r.before, narrow ? 134 : 128); line(r.after, narrow ? 192 : 164);
  c.lines("inter", 16, r.end, pad, narrow ? 254 : 212, t.soft, W - pad * 2, 22); if (narrow) c.text("monoM", 13, `${x.status} · ${x.note}`, pad, 294, t.good);
  return c.end();
}
