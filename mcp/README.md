# Grimoire MCP — the spellbook server

**Agents bound by Blood.**

This folder holds one file that matters: `grimoire_mcp.py`. The file is an
MCP server. MCP is the Model Context Protocol. An agent connects to the
server and gains three tools. The tools let the agent discover the spells
in this book and run the cast ones.

The server has no dependencies. The server runs on the Python standard
library alone. The server speaks MCP over stdio. Each protocol frame is
one line of JSON.

## Connect an agent

The operator starts the server as a subprocess of the agent host. The
host speaks first. The host sends `initialize`, then `tools/list`, then
`tools/call`.

A sample client config, in the shape most MCP hosts accept:

```json
{
  "mcpServers": {
    "grimoire": {
      "command": "python3",
      "args": ["/home/you/workspace/grimoire-public/grimoire/mcp/grimoire_mcp.py"]
    }
  }
}
```

Set the path to the real path on the operator's machine. The server
reads the registry from `../agents.json`, one folder up. The server
finds spell clones at `~/workspace/grimoire-chapters/<slug>`, and
`~/workspace/grimoire-public/mark-of-blood` for Mark of Blood.

## The tools

### list_spells

The tool returns all 42 spells from `agents.json`. Each line carries the
name, the status, a one-line summary, and the repo URL. The optional
argument `status` filters the list. The filter `cast` returns the 14
cast spells. The filter `proposed` returns the 28 proposed spells.

### get_spell

The tool takes one argument: `name`. The tool returns the spell's
`agents.json` entry, the repo URL, and the spell's `spell.yaml` contents
when the spell's repo carries one. Only Mark of Blood carries a
`spell.yaml` today. For other spells the tool says so in plain words.

### run_spell

The tool takes two arguments: `name` and `input`. The tool runs a cast
spell's binary. The input text goes to the spell's stdin exactly, byte
for byte, in the protocol the spell's SPELL.md or README defines. Most
spells read a command or a header on the first line.

The tool returns the spell's stdout and its exit code. A spell that
exits with a nonzero code still counts as a run. The exit code stands
in the result text.

The first run builds the binary when the binary is missing. The build
runs `blood build` in the spell's local clone. Later runs reuse the
binary. The build needs the Blood toolchain at `~/.blood/bin`.

Spells whose protocol needs a host-side file step still run at the
binary level here. The caller shapes the stdin text. The spell itself
never touches files. Mark of Blood is the model: the Python host owns
file access, and the binary works on stdin and stdout alone.

## The caps

- Input: at most 1,048,576 bytes. A larger input gets a refusal.
- Run time: at most 5 seconds. A longer run is killed. No output stands.
- Build time: at most 120 seconds, on the first run of a spell only.

## The law

- The server runs cast spells only. A proposed spell gets a refusal
  that names the spell and its status. A proposed spell is a name and
  a design. The design has no binary.
- The server runs on the operator's own machine. The server opens no
  port. The server serves one connected agent over stdio.
- The spells hold no keys. The spells sign nothing. The spells move no
  money. Each spell declares its reach in its own source, and the
  compiler enforces the declaration. The cast spells here hold Stdio
  or nothing.
- The registry is the book's own `agents.json`. The server invents no
  spells. A spell enters the book before the server can name it.

## Verify

`VERIFY.md` in this folder records a live session against the server:
the handshake, the tool list, a stamp and a check through Mark of
Blood, a run through Blood Tap, the oversize refusal, and the proposed
refusal. The record shows real output, not a promise.
