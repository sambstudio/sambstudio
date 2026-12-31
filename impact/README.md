The page is drawn from two files. `highlights.json` is written by hand and holds the words. `facts.json` is written by the script, from GitHub, npm and public pages. `history.jsonl` has one line for each day something changed.

Run it: `node impact/run.mjs studio`. If a site doesn't answer, it keeps the last answer it had and says so in the run. A pull request that's closed, or a comment that's deleted or edited, comes off the page.

The letters in the pictures are drawn from Inter Tight, IBM Plex Mono and Jersey 20, all under the SIL Open Font License 1.1.
