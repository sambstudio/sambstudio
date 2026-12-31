// Reads public facts. Keeps the last good answer when a site doesn't answer, and says when each fact last changed.
// Nothing here reads visits, downloads or anything else that belongs in private notes.
// Days are New York days, so the page agrees with the clock on the wall here.
const day = (d = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date(d));
export function reader({ fetch: f = globalThis.fetch, token = process.env.GITHUB_TOKEN } = {}) {
  const get = async (url, gh) => {
    const headers = { "user-agent": "impact-dashboard", accept: gh ? "application/vnd.github+json" : "*/*" }; if (gh && token) headers.authorization = `Bearer ${token}`;
    const r = await f(url, { headers, signal: AbortSignal.timeout(20000) });
    if (r.status === 404 || r.status === 410) return null; if (!r.ok) throw new Error(`${r.status} from ${new URL(url).host}`); return r;
  };
  return { gh: async (p) => { const r = await get(`https://api.github.com/${p}`, true); return r && r.json(); }, json: async (u) => { const r = await get(u); return r && r.json(); }, text: async (u) => { const r = await get(u); return r && r.text(); } };
}
/** What happened to one pull request, and the first release that has it. */
async function pull(r, repo, number) {
  const p = await r.gh(`repos/${repo}/pulls/${number}`); if (!p) return { state: "gone" }; // no link to show anymore
  const v = { state: p.merged_at ? "merged" : p.state, merged_on: p.merged_at ? day(p.merged_at) : null, release: null, url: p.html_url };
  if (!p.merged_at) return v;
  const after = ((await r.gh(`repos/${repo}/releases?per_page=40`)) ?? []).filter((x) => !x.draft && x.published_at > p.merged_at).sort((a, b) => a.prerelease - b.prerelease || (a.published_at < b.published_at ? -1 : 1));
  for (const x of after.slice(0, 5)) { const c = await r.gh(`repos/${repo}/compare/${p.merge_commit_sha}...${encodeURIComponent(x.tag_name)}`); if (c && ["ahead", "identical"].includes(c.status)) { v.release = { tag: x.tag_name, beta: x.prerelease, url: x.html_url }; break; } }
  return v;
}
const COMMENT = /github\.com\/([^/]+\/[^/]+)\/(?:pull|issues)\/(\d+)#(issuecomment-|pullrequestreview-)(\d+)/;
/** Is the comment still there, by the same person, still saying it? */
async function words(r, { url, by, text }) {
  const m = COMMENT.exec(url); if (!m) throw new Error(`not a comment link: ${url}`);
  const c = await r.gh(m[3] === "issuecomment-" ? `repos/${m[1]}/issues/comments/${m[4]}` : `repos/${m[1]}/pulls/${m[2]}/reviews/${m[4]}`);
  return { there: !!c && c.user?.login === by && (!text || (c.body ?? "").replace(/\s+/g, " ").includes(text)) };
}
async function setups(r, repo) {
  const t = await r.gh(`repos/${repo}/git/trees/main?recursive=1`); if (!t || t.truncated) throw new Error("no file list");
  const files = t.tree.map((x) => x.path).filter((p) => /^integrations\/[a-z0-9-]+\/integration\.json$/.test(p));
  const list = (await Promise.all(files.map((p) => r.json(`https://raw.githubusercontent.com/${repo}/main/${p}`)))).filter(Boolean).map((d) => ({ id: d.id, name: d.name, kind: d.kind, real: [d.guard?.status, d.test?.status].includes("verified-local"), on: d.verified }));
  return { list: list.sort((a, b) => a.name.localeCompare(b.name)), missions: t.tree.filter((x) => /^academy\/missions\/[^/]+\.json$/.test(x.path)).length };
}
export const jobs = {
  pull: (r, a) => pull(r, a.repo, a.number), words, setups: (r, a) => setups(r, a.repo),
  npm: async (r, a) => { const d = await r.json(`https://registry.npmjs.org/${a.name}`); if (!d) return null; const v = d["dist-tags"].latest; return { version: v, on: day(d.time[v]) }; },
  // The page has to name us, so a page that only says "not found" with a 200 doesn't count.
  page: async (r, a) => { const t = await r.text(a.url); return { up: !!t && t.includes(a.says) }; },
  attacks: async (r, a) => { const t = await r.text(`https://raw.githubusercontent.com/${a.repo}/main/src/test/attacks.ts`); return t && { count: (t.match(/^    id: "/gm) ?? []).length }; },
};
export async function collect(wanted, old = { facts: {} }, { now = new Date(), read = reader() } = {}) {
  const facts = {}, problems = [];
  await Promise.all(wanted.map(async ({ key, job, ...args }) => {
    const before = old.facts?.[key];
    try {
      const value = await jobs[job](read, args); if (value == null) throw new Error("not found");
      facts[key] = before && JSON.stringify(before.value) === JSON.stringify(value) ? before : { value, changed_on: day(now), source: args.url ?? (args.number ? `https://github.com/${args.repo}/pull/${args.number}` : args.repo ? `https://github.com/${args.repo}` : `https://www.npmjs.com/package/${args.name}`) };
    } catch (e) { problems.push(`${key}: ${e.message}${before ? `, kept what we knew from ${before.changed_on}` : ", and we have nothing older"}`); if (before) facts[key] = before; }
  }));
  const sorted = Object.fromEntries(Object.entries(facts).sort(([a], [b]) => a < b ? -1 : 1));
  const changed = JSON.stringify(sorted) !== JSON.stringify(old.facts ?? {});
  // GitHub stops a schedule after 60 quiet days, so a quiet month still leaves one mark. Any other day with no news changes nothing.
  const stale = !old.checked_on || now - Date.parse(old.checked_on) > 28 * 864e5;
  return { snapshot: changed || stale ? { checked_on: day(now), changed_on: changed ? day(now) : old.changed_on, facts: sorted } : old, changed, wrote: changed || stale, problems };
}
