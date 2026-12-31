import { button, hero, product, row, runs } from "./studio.mjs"; import { esc } from "./draw.mjs"; import { nice } from "./model.mjs";
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** Light and dark, wide and narrow. GitHub picks. */
export const picture = (name, alt, at = "boards") => `<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="${at}/${name}-narrow-dark.svg"><source media="(max-width: 600px)" srcset="${at}/${name}-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="${at}/${name}-dark.svg"><img src="${at}/${name}-light.svg" alt="${esc(alt)}" width="100%" align="top"></picture>`;
export const four = (files, name, draw) => { for (const t of ["light", "dark"]) for (const n of [false, true]) files[`boards/${name}-${n ? "narrow-" : ""}${t}.svg`] = draw(t, n); };
/** Four across. A picture is a quarter of the page on a phone too, so there it's one word. */
const quarter = (name, alt) => picture(name, alt).replace('width="100%"', 'width="25%"');
export function pages(m, h) {
  const f = {}, L = [], link = (url, pic) => `<a href="${url}">${pic}</a>`, v = m.fact("npm overmydeadbot");
  four(f, "hero", (t, n) => hero(m, t, n)); L.push(link("https://sambstudio.com", picture("hero", "Sam B, AI systems engineer in New York. I build AI systems for decisions you can’t afford to get wrong.")), "");
  L.push("**[Book 30 minutes](https://cal.com/sam-o4uf2e/30min)** · [sambstudio.com](https://sambstudio.com) · [LinkedIn](https://www.linkedin.com/in/sambstudio/) · sam@sambstudio.com", "");
  four(f, "omdb", (t, n) => product(m, t, n));
  const B = [{ id: "play", word: "Play", more: "the game, in your browser", main: true, url: "https://overmydeadbot.com/play/" }, { id: "action", word: "Action", more: "test every pull request", url: "https://github.com/marketplace/actions/over-my-dead-bot" }, { id: "code", word: "Code", more: "on GitHub", url: "https://github.com/overmydeadbot/overmydeadbot" }, { id: "npm", word: "npm", more: v ? `version ${v.version}` : "the package", url: "https://www.npmjs.com/package/overmydeadbot" }];
  for (const b of B) four(f, `go-${b.id}`, (t, n) => button(b, t, n));
  L.push(link("https://github.com/overmydeadbot/overmydeadbot", picture("omdb", "Over My Dead Bot. Does your AI agent take orders from strangers? In the demo, one script follows every hidden order and the other follows none.")) + B.map((b) => link(b.url, quarter(`go-${b.id}`, `${b.word}: ${b.more}`))).join(""), "");
  L.push("I make this one. It hides an order in each of 13 ordinary jobs and shows you which ones your agent follows. The picture is its demo, on two scripts. Run it yourself, no key needed:", "", "```", "npx overmydeadbot test demo", "```", "");
  const log = (id, head, list) => { if (!list.length) return; L.push(`## ${head}`, "", list.map((x, i) => { const name = `${id}-${slug(x.project)}`; four(f, name, (t, n) => (x.runs ? runs(x, t, n) : row(x, t, n, i === list.length - 1))); return link(x.url, picture(name, `${x.project}: ${x.what} ${x.status}, ${x.note}.`)); }).join(""), ""); };
  log("mine", "My code, in other people’s projects", m.changes);
  if (m.review.length) L.push(`Waiting for a review: ${m.review.map((x) => `[${x.project}](${x.url})`).join(", ")}.`, "");
  log("found", "I tested it, they fixed it", m.found);
  const quote = m.words.find((q) => q.text), rest = m.words.filter((q) => !q.text);
  if (m.words.length) L.push("## What maintainers said", "");
  if (quote) L.push(`> …${quote.text}`, ">", `> [${quote.by}](${quote.url}), who looks after outl, reviewing ${quote.about}`, "");
  for (const q of rest) L.push(`- [${q.by}](${q.url}) ${q.gist}.`); if (rest.length) L.push("");
  if (m.words.length) L.push("They were talking about these changes, not about everything I make.", "");
  L.push("## What I’ve built for clients", "", "- For a private investment firm: the deal cycle, from sourcing and diligence to IC memos and portfolio tracking. The agents keep the source of what they find and a person reviews it. It was used live.", "- For a global tech company's creative team: a pipeline from first image to finished video, where a person approves the pictures before anything moves.", "", "I also made [sourcecheck](https://github.com/sambstudio/sourcecheck). It takes every figure in a memo and finds the page it came from, or tells you it can't.", "", "Bring me the decision that's slow or risky today, and I'll show you a working version on a [30-minute call](https://cal.com/sam-o4uf2e/30min).", "");
  L.push(`<sub>Once a day a script [checks the pull requests, the quotes and the version number](https://github.com/sambstudio/sambstudio/actions/workflows/impact.yml) and takes off what isn't true anymore. Last change: ${nice(m.changed_on)}.</sub>`, "");
  f["README.md"] = L.join("\n"); return f;
}
