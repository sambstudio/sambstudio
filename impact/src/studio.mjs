// The Sam B Studio boards: a horizon that turns from night to morning, and a log of accepted work.
import { canvas, width } from "./draw.mjs";
export const THEMES = {
  dark: { bg: "#0D1117", panel: "#0A0A0A", ink: "#F4F2ED", soft: "#B9B4A8", faint: "#8B867B", line: "#2A2E36", good: "#5AA2FF", wait: "#FF8A3D", hollow: "#0A0A0A" },
  light: { bg: "#FFFFFF", panel: "#F4F2ED", ink: "#0A0A0A", soft: "#4A463E", faint: "#6B665B", line: "#D8D3C7", good: "#1F63C4", wait: "#A8460F", hollow: "#F4F2ED" },
};
const NIGHT = ["#0B1020", "#101B36", "#17305A", "#24508A", "#3E5E86", "#7A4A3A", "#A8461C", "#C9591B", "#DE7A2A", "#EBA04B"];
// The same picture every time: noise from a small sum, not from chance.
const noise = (x, y) => { let h = (x * 374761393 + y * 668265263) >>> 0; h = ((h ^ (h >>> 13)) * 1274126177) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
function dawn(c, y0, h, cell) {
  const cols = Math.ceil(c.w / cell), rows = Math.round(h / cell), sun = { x: cols * 0.78, y: rows * 0.98, r: rows * 0.4 };
  c.pixels(0, y0, cell, (g) => {
    const put = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); };
    for (let y = 0; y < rows; y++) put(0, y, cols, 1, NIGHT[Math.min(9, Math.floor((y / rows) * 10))]);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { // each band leaks into the next, one square at a time
      const p = (y / rows) * 10, k = noise(x, y); if (k > 0.72) put(x, y, 1, 1, NIGHT[Math.min(9, Math.max(0, Math.floor(p + (k > 0.86 ? 1 : -1))))]);
    }
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const d = Math.hypot(x - sun.x, y - sun.y); if (d < sun.r) put(x, y, 1, 1, d < sun.r * 0.6 ? "#FFE3A6" : "#FFC766"); }
    let x = 0, i = 0; while (x < cols) { const w = 2 + Math.floor(noise(i, 7) * 4), t = 1 + Math.floor(noise(i, 3) ** 2 * rows * 0.5); put(x, rows - t, w, t, i % 3 ? "#120D12" : "#1D141A"); for (let b = rows - t + 1; b < rows; b += 2) for (let a = x + 1; a < x + w; a += 2) if (noise(a, b) > 0.7) put(a, b, 1, 1, "#F0B254"); x += w; i++; }
  });
}
export function hero(m, theme, narrow) {
  const t = THEMES[theme], W = narrow ? 420 : 860, pad = narrow ? 22 : 36, size = narrow ? 34 : 50, lead = size * 1.06, sky = narrow ? 112 : 132;
  const head = narrow ? ["I build AI systems", "for decisions you", "can’t afford to", "get wrong."] : ["I build AI systems for decisions", "you can’t afford to get wrong."];
  const top = sky + (narrow ? 34 : 44), H = Math.round(top + 14 + head.length * lead + (narrow ? 34 : 30));
  const c = canvas(W, H, { title: "Sam B, AI systems engineer in New York. I build AI systems for decisions you can’t afford to get wrong." });
  c.rect(0, 0, W, H, t.panel); dawn(c, 0, sky, narrow ? 7 : 10);
  c.text("mono", narrow ? 11.5 : 13, "SAM B · AI SYSTEMS ENGINEER · NEW YORK", pad, top, t.faint, { track: 0.04 });
  head.forEach((l, i) => c.text("interM", size, l, pad, top + 14 + size * 0.86 + i * lead, t.ink, { track: -0.03 }));
  return c.end();
}
const tone = (t, s) => (/^(In |Fixed|Merged)/.test(s) ? t.good : t.wait);
/** One line of the log. Every line is its own picture, because on GitHub only a whole picture can be a link. */
export function row(x, theme, narrow, last) {
  const t = THEMES[theme], W = narrow ? 420 : 860, pad = narrow ? 22 : 36, col = narrow ? pad + 20 : 248, max = narrow ? W - col - pad : 420, done = !/^Accepted/.test(x.status), size = narrow ? 15.5 : 16;
  const lines = canvas(1, 1, { title: "" }).lines("inter", size, x.what, 0, 0, "#000", max, 22), H = narrow ? Math.round(86 + lines) + 24 : Math.max(86, Math.round(62 + lines));
  const c = canvas(W, H, { title: `${x.project}. ${x.what} ${x.status}, ${x.note}.` });
  c.rect(0, 0, W, H, t.panel); const mark = tone(t, x.status);
  // The line down the side: a filled square is in people's hands, a hollow one is on its way.
  c.rect(pad + 4.5, 0, 1, last ? 38 : H, t.line); c.rect(pad, 28, 10, 10, mark); if (!done) c.rect(pad + 2, 30, 6, 6, t.hollow);
  if (narrow) {
    c.text("interM", 19, x.project, col, 40, t.ink, { track: -0.01 }); c.text("mono", 12.5, `${x.status} · ${x.note}`, col, 61, mark);
    c.lines("inter", size, x.what, col, 86, t.soft, max, 22);
  } else {
    c.text("interM", 17, x.project, pad + 24, 39, t.ink, { track: -0.01 }); if (x.is) c.text("inter", 13, x.is, pad + 24, 59, t.faint);
    c.lines("inter", size, x.what, col, 39, t.soft, max, 22);
    c.text("monoM", 13, x.status, W - pad, 39, mark, { anchor: "end" }); c.text("mono", 12, x.note, W - pad, 59, t.faint, { anchor: "end" });
  }
  if (!last) c.rect(narrow ? col : pad + 24, H - 1, W - pad - (narrow ? col : pad + 24), 1, t.line);
  return c.end();
}
export function label(text, theme, narrow) {
  const t = THEMES[theme], W = narrow ? 420 : 860, pad = narrow ? 22 : 36, size = narrow ? 24 : 30, lines = canvas(1, 1, { title: "" }).lines("interM", size, text, 0, 0, "#000", W - pad * 2, size * 1.12, { track: -0.025 }), H = Math.round(size + 40 + lines);
  const c = canvas(W, H, { title: text }); c.rect(0, 0, W, H, t.panel); c.rect(pad, 0, W - pad * 2, 1, t.line);
  c.lines("interM", size, text, pad, 22 + size * 0.9, t.ink, W - pad * 2, size * 1.12, { track: -0.025 }); return c.end();
}
