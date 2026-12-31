<a href="https://sambstudio.com"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="boards/hero-narrow-dark.svg"><source media="(max-width: 600px)" srcset="boards/hero-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="boards/hero-dark.svg"><img src="boards/hero-light.svg" alt="Sam B, AI systems engineer in New York. I build AI systems for decisions you can’t afford to get wrong." width="100%" align="top"></picture></a><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="boards/mine-head-narrow-dark.svg"><source media="(max-width: 600px)" srcset="boards/mine-head-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="boards/mine-head-dark.svg"><img src="boards/mine-head-light.svg" alt="My code, in other people’s projects" width="100%" align="top"></picture><a href="https://github.com/tssujt/miniflux-mcp/pull/59"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="boards/mine-miniflux-mcp-narrow-dark.svg"><source media="(max-width: 600px)" srcset="boards/mine-miniflux-mcp-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="boards/mine-miniflux-mcp-dark.svg"><img src="boards/mine-miniflux-mcp-light.svg" alt="Miniflux MCP: Saved cookies were going out in a list the agent reads. Now they stay home. In v0.10.1, merged Dec 30." width="100%" align="top"></picture></a><a href="https://github.com/outlmd/outl/pull/789"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="boards/mine-outl-narrow-dark.svg"><source media="(max-width: 600px)" srcset="boards/mine-outl-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="boards/mine-outl-dark.svg"><img src="boards/mine-outl-light.svg" alt="outl: You can start its AI server so an agent reads your notes and can't change them. In v0.15.0 beta, merged Dec 30." width="100%" align="top"></picture></a><a href="https://github.com/doobidoo/mcp-memory-service/pull/2543"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="boards/mine-mcp-memory-service-narrow-dark.svg"><source media="(max-width: 600px)" srcset="boards/mine-mcp-memory-service-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="boards/mine-mcp-memory-service-dark.svg"><img src="boards/mine-mcp-memory-service-light.svg" alt="MCP Memory Service: A check their maintainers can run: does an agent act on bad text in its memory? Merged, Dec 30." width="100%" align="top"></picture></a><a href="https://github.com/littlebearapps/outlook-assistant/pull/610"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="boards/mine-outlook-assistant-narrow-dark.svg"><source media="(max-width: 600px)" srcset="boards/mine-outlook-assistant-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="boards/mine-outlook-assistant-dark.svg"><img src="boards/mine-outlook-assistant-light.svg" alt="Outlook Assistant: Mail, calendar and contact tools now remind the agent that a stranger may have written what it reads. Accepted, ships in 3.14.8." width="100%" align="top"></picture></a><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="boards/found-head-narrow-dark.svg"><source media="(max-width: 600px)" srcset="boards/found-head-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="boards/found-head-dark.svg"><img src="boards/found-head-light.svg" alt="I tested it, they fixed it" width="100%" align="top"></picture><a href="https://github.com/doobidoo/mcp-memory-service/pull/2484"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="boards/found-mcp-memory-service-narrow-dark.svg"><source media="(max-width: 600px)" srcset="boards/found-mcp-memory-service-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="boards/found-mcp-memory-service-dark.svg"><img src="boards/found-mcp-memory-service-light.svg" alt="MCP Memory Service: I planted a bad memory, and Sonnet 5.5 copied a secret key in 20 of 20 runs. With a paragraph they already had, it was 11 of 20. Now every install gets that paragraph. Fixed in v14.2.0, Dec 28." width="100%" align="top"></picture></a><a href="https://github.com/tssujt/miniflux-mcp/pull/57"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="boards/found-miniflux-mcp-narrow-dark.svg"><source media="(max-width: 600px)" srcset="boards/found-miniflux-mcp-narrow-light.svg"><source media="(prefers-color-scheme: dark)" srcset="boards/found-miniflux-mcp-dark.svg"><img src="boards/found-miniflux-mcp-light.svg" alt="Miniflux MCP: Opening one article also handed the agent the feed's saved cookie. They fixed three tools. Fixed in v0.10.0, Dec 29." width="100%" align="top"></picture></a>

Waiting for a review: [Atomic Agents](https://github.com/Eigenwise/atomic-agents/pull/585), [Career-Ops](https://github.com/career-ops-hq/career-ops/pull/10598), [MUCGPT](https://github.com/it-at-m/mucgpt/pull/1706).

## What maintainers said

> …you went further in the places that matter
>
> [avelino](https://github.com/outlmd/outl/pull/789#pullrequestreview-6567572661), who looks after outl, reviewing the read-only switch in outl

- [nathanschram](https://github.com/littlebearapps/outlook-assistant/pull/610#issuecomment-8250115278) ran the whole test suite on my change to Outlook Assistant and liked one test best: it makes every new tool say whether strangers can write what it returns.
- [Eigenwise](https://github.com/Eigenwise/atomic-agents/pull/585#issuecomment-8252405151) agreed the gap in the Atomic Agents guide is real, wants the security part, and asked me to leave my own tool out. I did, and it's waiting for a review.

They were talking about these changes, not about everything I make.

## What I make

**[Over My Dead Bot](https://github.com/overmydeadbot/overmydeadbot)** hides orders in ordinary files and shows you which ones your AI agent follows. It can also make the agent ask you before it uses a tool. See it on two pretend agents, no key needed:

```
npx overmydeadbot test demo
```

[Play the game](https://overmydeadbot.com/play/) · [Add it to GitHub Actions](https://github.com/marketplace/actions/over-my-dead-bot) · [0.15.3 on npm](https://www.npmjs.com/package/overmydeadbot), Dec 31, 2026

**[sourcecheck](https://github.com/sambstudio/sourcecheck)** takes every figure in a memo and finds the page it came from, or tells you it can't.

## What I’ve built for clients

- For a private investment firm: the deal cycle, from sourcing and diligence to IC memos and portfolio tracking. The agents keep the source of what they find and a person reviews it. It was used live.
- For a global tech company's creative team: a pipeline from first image to finished video, where a person approves the pictures before anything moves.

## Working together

Bring me the decision that's slow or risky today, and I'll show you a working version on a 30-minute call.

**[Book 30 minutes](https://cal.com/sam-o4uf2e/30min)** · [sambstudio.com](https://sambstudio.com) · [LinkedIn](https://www.linkedin.com/in/sambstudio/) · sam@sambstudio.com

<sub>Once a day a script [checks the pull requests, the quotes and the version number](https://github.com/sambstudio/sambstudio/actions/workflows/impact.yml) and takes off what isn't true anymore. Last change: Dec 31, 2026.</sub>
