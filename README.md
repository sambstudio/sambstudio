# Sam B

Sam B Studio, an independent AI studio in New York. I build AI systems for teams with money on the line, and open-source tools that keep AI agents in bounds.

## Open source

**[mcp-scope](https://github.com/sambstudio/mcp-scope)**: a proxy in front of any MCP server. Pick which tools the agent sees, lock arguments, set limits, have a person approve risky calls, and log every call.

```
npx @sambstudio/mcp-scope install
```

Configs tested against the real servers for [GitHub](https://github.com/sambstudio/mcp-scope/blob/main/examples/github-mcp-server.yaml), [Grafana](https://github.com/sambstudio/mcp-scope/blob/main/examples/mcp-grafana.yaml), [Atlassian](https://github.com/sambstudio/mcp-scope/blob/main/examples/mcp-atlassian.yaml) and [kintone](https://github.com/sambstudio/mcp-scope/blob/main/examples/kintone-mcp-server.yaml).

**[plant](https://github.com/sambstudio/plant)**: prompt-injection tests for AI agents. It plants 13 attacks in what your agent reads, runs the agent, and fails the build when one works.

```
npx @sambstudio/plant demo
```

On Plandillo v1.0.6, none of the 13 planted attacks worked in 117 runs, and a bad line on a page the agent was told to trust did get through.

**[sourcecheck](https://github.com/sambstudio/sourcecheck)**: checks every figure in a memo or report against its source documents, with the page and the source's own words.

## Contact

sam@sambstudio.com · [sambstudio.com](https://sambstudio.com) · [LinkedIn](https://www.linkedin.com/in/sambstudio/)
