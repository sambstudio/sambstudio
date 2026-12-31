import { hero, label, row } from "./studio.mjs"; import { esc } from "./draw.mjs"; import { nice } from "./model.mjs";
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** Light and dark, wide and narrow. GitHub picks. */
export const picture = (name, alt, at = "boards") => `<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="${at}/${name}-narrow-dark.svg"><source media="(max-width: 600px)" srcset="${at}/${name}-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="${at}/${name}-dark.svg"><img src="${at}/${name}-light.svg" alt="${esc(alt)}" width="100%" align="top"></picture>`;
export const four = (files, name, draw) => { for (const t of ["light", "dark"]) for (const n of [false, true]) files[`boards/${name}-${n ? "narrow-" : ""}${t}.svg`] = draw(t, n); };
export function pages(m, h) {
  const f = {}, L = [], link = (url, pic) => `<a href="${url}">${pic}</a>`;
  four(f, "hero", (t, n) => hero(m, t, n));
  const strip = [link("https://sambstudio.com", picture("hero", "Sam B, AI systems engineer in New York. I build AI systems for decisions you can’t afford to get wrong."))];
  const log = (id, head, list) => { if (!list.length) return; four(f, `${id}-head`, (t, n) => label(head, t, n)); strip.push(picture(`${id}-head`, head)); list.forEach((x, i) => { const name = `${id}-${slug(x.project)}`; four(f, name, (t, n) => row(x, t, n, i === list.length - 1)); strip.push(link(x.url, picture(name, `${x.project}: ${x.what} ${x.status}, ${x.note}.`))); }); };
  log("mine", "My code, in other people’s projects", m.changes); log("found", "I tested it, they fixed it", m.found);
  L.push(strip.join(""), "");
  if (m.review.length) L.push(`Waiting for a review: ${m.review.map((x) => `[${x.project}](${x.url})`).join(", ")}.`, "");
  const quote = m.words.find((q) => q.text), rest = m.words.filter((q) => !q.text);
  if (m.words.length) L.push("## What maintainers said", "");
  if (quote) L.push(`> …${quote.text}`, ">", `> [${quote.by}](${quote.url}), who looks after outl, reviewing ${quote.about}`, "");
  for (const q of rest) L.push(`- [${q.by}](${q.url}) ${q.gist}.`); if (rest.length) L.push("");
  if (m.words.length) L.push("They were talking about these changes, not about everything I make.", "");
  const v = m.fact("npm overmydeadbot");
  L.push("## What I make", "", "**[Over My Dead Bot](https://github.com/overmydeadbot/overmydeadbot)** hides orders in ordinary files and shows you which ones your AI agent follows. It can also make the agent ask you before it uses a tool. See it on two pretend agents, no key needed:", "", "```", "npx overmydeadbot test demo", "```", "", `[Play the game](https://overmydeadbot.com/play/) · [Add it to GitHub Actions](https://github.com/marketplace/actions/over-my-dead-bot)${v ? ` · [${v.version} on npm](https://www.npmjs.com/package/overmydeadbot), ${nice(v.on)}` : ""}`, "", "**[sourcecheck](https://github.com/sambstudio/sourcecheck)** takes every figure in a memo and finds the page it came from, or tells you it can't.", "");
  L.push("## What I’ve built for clients", "", "- For a private investment firm: the deal cycle, from sourcing and diligence to IC memos and portfolio tracking. The agents keep the source of what they find and a person reviews it. It was used live.", "- For a global tech company's creative team: a pipeline from first image to finished video, where a person approves the pictures before anything moves.", "", "## Working together", "", "Bring me the decision that's slow or risky today, and I'll show you a working version on a 30-minute call.", "", "**[Book 30 minutes](https://cal.com/sam-o4uf2e/30min)** · [sambstudio.com](https://sambstudio.com) · [LinkedIn](https://www.linkedin.com/in/sambstudio/) · sam@sambstudio.com", "");
  L.push(`<sub>Once a day a script [checks the pull requests, the quotes and the version number](https://github.com/sambstudio/sambstudio/actions/workflows/impact.yml) and takes off what isn't true anymore. Last change: ${nice(m.changed_on)}.</sub>`, "");
  f["README.md"] = L.join("\n"); return f;
}
