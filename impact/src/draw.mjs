// Small SVG drawing kit. Letters are drawn as shapes, so a picture looks the same on every computer
// and needs no font from anywhere. No packages.
import { readFileSync } from "node:fs";
const FONTS = JSON.parse(readFileSync(new URL("./glyphs.json", import.meta.url), "utf8"));
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const n = (v) => +(+v).toFixed(2);
const pick = (font, ch) => FONTS[font].glyphs[ch] ?? FONTS[font].glyphs[ch === "’" ? "'" : "?"];
export const width = (font, size, s, track = 0) => [...s].reduce((w, ch) => w + pick(font, ch)[0] * size / FONTS[font].upem + track * size, 0);
export function wrap(font, size, s, max, track = 0) {
  const lines = []; let line = "";
  for (const word of String(s).split(" ")) { const next = line ? `${line} ${word}` : word; if (line && width(font, size, next, track) > max) { lines.push(line); line = word; } else line = next; }
  if (line) lines.push(line); return lines;
}
export function canvas(w, h, { title, desc }) {
  const defs = new Map(), body = [];
  const api = {
    w, h,
    raw: (s) => body.push(s),
    rect: (x, y, w, h, fill, extra = "") => body.push(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}"${extra}/>`),
    /** One line. Returns where it ended. */
    text(font, size, s, x, y, fill, { track = 0, anchor = "start", stroke, strokeWidth = 0 } = {}) {
      const total = width(font, size, s, track), k = size / FONTS[font].upem; if (anchor === "end") x -= total; if (anchor === "middle") x -= total / 2;
      let at = 0, uses = "";
      for (const ch of s) {
        const [adv, d] = pick(font, ch);
        if (d) { const id = `${font}${ch.codePointAt(0).toString(36)}`; if (!defs.has(id)) defs.set(id, d); uses += `<use href="#${id}" x="${Math.round(at)}"/>`; }
        at += adv + track * FONTS[font].upem;
      }
      const line = stroke ? ` stroke="${stroke}" stroke-width="${n(strokeWidth / k)}" stroke-linejoin="round" paint-order="stroke"` : "";
      body.push(`<g fill="${fill}"${line} transform="translate(${n(x)} ${n(y)}) scale(${+k.toFixed(5)} ${-(+k.toFixed(5))})">${uses}</g>`);
      return x + total;
    },
    lines(font, size, s, x, y, fill, max, lead, o = {}) { const ls = wrap(font, size, s, max, o.track); ls.forEach((l, i) => api.text(font, size, l, x, y + i * lead, fill, o)); return y + (ls.length - 1) * lead; },
    /** Something for the game's own drawings to paint on. Same colors side by side become one shape. */
    pixels(x, y, scale, paint) {
      const g = { fillStyle: "#000", globalAlpha: 1, out: [], fillRect(a, b, c, d) { if (c > 0 && d > 0) this.out.push([this.fillStyle, this.globalAlpha, a, b, c, d]); } };
      paint(g); let s = "", last = "", d = ""; const end = () => { if (d) s += `<path fill="${last.split("|")[0]}"${last.endsWith("|1") ? "" : ` opacity="${last.split("|")[1]}"`} d="${d}"/>`; d = ""; };
      for (const [c, o, a, b, e, f] of g.out) { const key = `${c}|${o}`; if (key !== last) { end(); last = key; } d += `M${n(a)} ${n(b)}h${n(e)}v${n(f)}h${n(-e)}z`; } end();
      body.push(`<g transform="translate(${n(x)} ${n(y)}) scale(${scale})" shape-rendering="crispEdges">${s}</g>`);
    },
    end: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d"><title id="t">${esc(title)}</title><desc id="d">${esc(desc ?? title)}</desc><defs>${[...defs].map(([id, d]) => `<path id="${id}" d="${d}"/>`).join("")}</defs>${body.join("")}</svg>\n`,
  };
  return api;
}
