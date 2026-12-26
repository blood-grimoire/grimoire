# Grimoire MCP — the spellbook server

**Agents bound by Blood.**

This folder holds one file that matters: `grimoire_mcp.py`. The file is an
MCP server. MCP is the Model Context Protocol. An agent connects to the
server and gains three tools. The tools let the agent discover the spells
in this book and run the authorized ones.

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

The tool returns all 65 spells from `agents.json`. Each line carries the
name, the status, a one-line summary, and the repo URL. The optional
argument `status` filters the list. The filter `cast` returns the 37
cast spells. The filter `proposed` returns the 28 proposed spells.

### get_spell

The tool takes one argument: `name`. The tool returns the spell's
`agents.json` entry, the repo URL, and the spell's `spell.yaml` contents
when the spell's repo carries one. Many cast spells carry a `spell.yaml`
today. For a spell without one the tool says so in plain words.

### run_spell

The tool takes two arguments: `name` and `input`. The tool runs an
authorized spell's binary. The input text goes to the spell's stdin
exactly, byte for byte, in the protocol the spell's SPELL.md or README
defines. Most spells read a command or a header on the first line.

The tool returns the spell's stdout and its exit code. A spell that
exits with a nonzero code still counts as a run. The exit code stands
in the result text.

The server never builds a spell. A cast spell with no built binary
gets a refusal: build it in the workshop, not through the book. A cast
spell that the operator has not authorized gets a refusal that names
the missing authorization. The Authorization section below states the
rule and the re-pin steps.

Spells whose protocol needs a host-side file step still run at the
binary level here. The caller shapes the stdin text. The spell itself
never touches files. Mark of Blood is the model: the Python host owns
file access, and the binary works on stdin and stdout alone.

## Authorization

Cast is not authorized. Three states govern execution, and the book
states them in `GRIMOIRE.md`: cast, qualified, authorized. This server
enforces the third state.

The file `authorized.json` in this folder holds the operator's list.
Each entry names one spell and the SHA-256 digest of the one binary
the operator permits. The server checks the digest before every run.
A match runs. A mismatch gets a refusal. A rebuilt or swapped binary
is a new artifact, and the new artifact holds no authorization.

The seed list holds two spells: Mark of Blood and Blood Tap. The
verification record in this folder shows both spells run through this
server. No other spell stands authorized today. A missing or malformed
list authorizes nothing. The server fails closed.

### Re-pin a binary by hand

The server never edits the list. The operator re-pins by hand:

1. Build the spell in its own repo, in the workshop: `blood build`.
2. Take the digest of the built binary: `sha256sum <binary>`.
3. Open `authorized.json`. Set the spell's `sha256` value to the new
   digest. Set the `pinned` date to today.
4. Run the spell through the server once. The run is the receipt.

To revoke a spell, delete its entry. The next request gets the
not-authorized refusal.

## The caps

- Input: at most 1,048,576 bytes. A larger input gets a refusal.
- Run time: at most 5 seconds. A longer run is killed. No output stands.
- Environment: the child process receives a minimal environment — a
  `PATH` and nothing else. The host environment does not pass through.

## The law

- The server runs authorized spells only. A proposed spell gets a
  refusal that names the spell and its status. A proposed spell is a
  name and a design. The design has no binary. A cast spell without an
  authorization entry gets a refusal that names the missing
  authorization. A cast spell without a built binary gets a refusal
  that names the missing build.
- The server never builds. No agent request compiles code on this
  machine through the book.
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
