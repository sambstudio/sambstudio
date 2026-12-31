// Joins what we read (facts.json) with what Sam approved by hand (highlights.json). Anything that can't be backed up is left out.
const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
export const nice = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };
export const short = (iso) => nice(iso).replace(/, \d+$/, "");
export const wanted = (h) => {
  const w = [];
  for (const c of [...(h.changes ?? []), ...(h.found ?? [])]) w.push({ key: `pull ${c.repo} ${c.number}`, job: "pull", repo: c.repo, number: c.number });
  for (const c of h.changes ?? []) if (c.accepted) w.push({ key: `words ${c.accepted.url}`, job: "words", url: c.accepted.url, by: c.accepted.by });
  for (const q of h.words ?? []) w.push({ key: `words ${q.url}`, job: "words", url: q.url, by: q.by, text: q.text });
  return [...w, ...(h.reads ?? [])];
};
export function check(h) {
  const bad = [], seen = new Set(), once = (k) => { if (seen.has(k)) bad.push(`listed twice: ${k}`); seen.add(k); };
  for (const c of [...(h.changes ?? []), ...(h.found ?? [])]) { once(`${c.repo}#${c.number}`); if (!/^[\w.-]+\/[\w.-]+$/.test(c.repo) || !Number.isInteger(c.number)) bad.push(`bad pull request: ${c.repo} ${c.number}`); for (const k of ["project", "what"]) if (!c[k]) bad.push(`${c.repo}#${c.number} has no ${k}`); }
  for (const q of h.words ?? []) { once(q.url); if (!q.by || !q.about) bad.push(`${q.url} needs who said it and what it was about`); if (q.text && q.text.split(" ").length > 14) bad.push(`${q.url} is too long to quote`); if (!q.text && !q.gist) bad.push(`${q.url} says nothing`); }
  for (const x of [...(h.changes ?? []), ...(h.found ?? []), ...(h.words ?? [])]) if (!/^\d{4}-\d\d-\d\d$/.test(x.approved_on ?? "")) bad.push(`${x.repo ?? x.url} hasn't been approved by Sam (approved_on)`);
  if ("approved_on" in h && !/^\d{4}-\d\d-\d\d$/.test(h.approved_on)) bad.push("the page hasn't been approved by Sam (approved_on)");
  return bad;
}
export function model(h, s) {
  const f = (k) => s.facts[k]?.value, out = { changes: [], review: [], found: [], words: [] };
  for (const c of h.changes ?? []) {
    const p = f(`pull ${c.repo} ${c.number}`); if (!p) continue; const url = p.url ?? `https://github.com/${c.repo}/pull/${c.number}`;
    if (p.state === "merged") out.changes.push({ ...c, url, rank: p.release ? 0 : 1, on: p.merged_on, status: p.release ? `In ${p.release.tag.replace(/-beta\..*/, " beta")}` : "Merged", note: p.release ? `merged ${short(p.merged_on)}` : short(p.merged_on) });
    else if (p.state === "open" && c.accepted && f(`words ${c.accepted.url}`)?.there) out.changes.push({ ...c, url, rank: 2, on: c.accepted.on, status: "Accepted", note: `ships in ${c.accepted.ships_in}` });
    else if (p.state === "open") out.review.push({ ...c, url });
    // Closed without taking it: it comes off by itself.
  }
  out.changes.sort((a, b) => a.rank - b.rank || (a.on < b.on ? 1 : a.on > b.on ? -1 : a.project.localeCompare(b.project)));
  for (const c of h.found ?? []) { const p = f(`pull ${c.repo} ${c.number}`); if (p?.state === "merged") out.found.push({ ...c, url: p.url, on: p.merged_on, status: p.release ? `Fixed in ${p.release.tag}` : "Fixed", note: short(p.merged_on) }); }
  for (const q of h.words ?? []) if (f(`words ${q.url}`)?.there) out.words.push(q);
  return { ...out, changed_on: s.changed_on, checked_on: s.checked_on, fact: f };
}
