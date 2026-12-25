# Research notes — oh-my-blood (omb): an agent harness in Blood, signal not tool

Filed 2026-12-25 from a first-hand read in the main chat. Mike asked what the repo is. The answer went to him there. The court downloaded nothing and installed nothing.

## The facts

- Repo: G-man3207/oh-my-blood. The author also wrote Hemoglobin. License: MIT. Created 2026-12-23. Commits: 181. Releases: 12. Stars at read time: 3. The tool builds on Blood 0.0.20.
- The tool is a minimal AI coding agent for the terminal, written in Blood. One binary, 6.6 MB. A user talks to the agent in a folder. The agent sends prompts to a model the user brings: Claude, ChatGPT and Codex, Grok, OpenAI, GLM, or a custom or local server.
- The model works through tools: file read, write, and edit; shell commands; Python and JS cells; web search and fetch; subagents; messaging between omb instances. Sessions resume per folder. The tool loads AGENTS.md and CLAUDE.md files, SKILL.md skills, and text-only plugins. No plugin code runs.
- The tool is a from-scratch Blood rewrite of oh-my-pi. oh-my-pi stands on Pi.

## Worth keeping

- The benchmark method. Both agents run in a real terminal against a fake model server. No network time and no model time counts. Six real jobs face tests the agents never saw. The raw data stands in the repo. omb matched the big harness 120 of 120 against 60 of 60 at equal cost with 30 percent fewer tokens. The author discounts his own headline: the rival extra tokens are mostly cheap cached repeats. The method joins the honest-bench shelf with the btorrent parity manifest.
- The size receipts. The binary is 6.6 MB against a 388 MB rival. Start time is 52 ms. RAM at rest is 5.8 MB. Blood produced a genuinely small agent binary. The fact is ecosystem signal.

## Not a tool for the court, in the author own warning

The README carries a warning at the top. The substance stands here: Blood is pre-alpha. Blood TLS and crypto stand unaudited. omb sends user API keys and code over that transport. omb runs model commands and edits without asking first.

Three strikes stand against court law: no approval gates, real provider keys, unaudited transport. The repo is signal, not a tool. No install stands. No trial is proposed.
