#!/usr/bin/env node
// node run.mjs <studio|tool> [--offline] [--preview] [--out folder]
// Reads the public facts, keeps what's new, and draws the page. Without --preview it stops if Sam hasn't approved something.
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path"; import { fileURLToPath } from "node:url";
import { collect } from "./src/collect.mjs"; import { check, model, wanted } from "./src/model.mjs";
const here = dirname(fileURLToPath(import.meta.url)), args = process.argv.slice(2), which = args[0], has = (f) => args.includes(f), after = (f) => (has(f) ? args[args.indexOf(f) + 1] : null);
if (!["studio", "tool"].includes(which)) { console.error("Say which one: studio or tool"); process.exit(2); }
const { pages } = await import(`./src/${which}-page.mjs`);
// In the public repo the data sits next to this file. Here both pages share one folder.
const data = existsSync(join(here, "highlights.json")) ? here : join(here, which), out = after("--out") ?? (data === here ? join(here, "..") : join(data, "page"));
const h = JSON.parse(readFileSync(join(data, "highlights.json"), "utf8")), bad = check(h).filter((b) => !(has("--preview") && b.includes("approved")));
if (bad.length) { console.error(`Stopped:\n  ${bad.join("\n  ")}`); process.exit(1); }
const file = join(data, "facts.json"), old = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { facts: {} };
let snap = old;
if (!has("--offline")) {
  const r = await collect(wanted(h), old); snap = r.snapshot; for (const p of r.problems) console.log(`${process.env.GITHUB_ACTIONS ? "::warning::" : "note: "}${p}`);
  if (Object.keys(snap.facts).length === 0) { console.error("Read nothing at all, so nothing was changed."); process.exit(1); }
  if (r.wrote) writeFileSync(file, JSON.stringify(snap, null, 1) + "\n");
  if (r.changed) { const was = old.facts ?? {}; appendFileSync(join(data, "history.jsonl"), JSON.stringify({ on: snap.checked_on, changed: Object.fromEntries(Object.entries(snap.facts).filter(([k, v]) => JSON.stringify(was[k]?.value) !== JSON.stringify(v.value)).map(([k, v]) => [k, v.value])) }) + "\n"); }
  console.log(r.changed ? "Something changed." : "Nothing changed.");
}
const files = pages(model(h, snap), h), boards = join(out, "boards"); mkdirSync(boards, { recursive: true });
let wrote = 0; for (const [name, text] of Object.entries(files)) { const p = join(out, name); mkdirSync(dirname(p), { recursive: true }); if (!existsSync(p) || readFileSync(p, "utf8") !== text) { writeFileSync(p, text); wrote++; } }
for (const f of readdirSync(boards)) if (f.endsWith(".svg") && !files[`boards/${f}`]) { rmSync(join(boards, f)); wrote++; }
console.log(`${Object.keys(files).length} files, ${wrote} different from before, in ${out}`);
