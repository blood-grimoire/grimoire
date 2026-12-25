# Verification record — Grimoire MCP server

Run on 2026-12-25, on the build machine, against the server as shipped.
A small Python client drove the server over stdio. Frames marked `>>>`
go to the server. Frames marked `<<<` come back. Long lists are cut
with a note. The values are real.

## 1. Handshake

```
>>> {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "verify-client", "version": "0.0.1"}}}
<<< {"jsonrpc": "2.0", "id": 1, "result": {"protocolVersion": "2024-11-05", "capabilities": {"tools": {}}, "serverInfo": {"name": "grimoire-mcp", "version": "0.1.0"}}}
>>> {"jsonrpc": "2.0", "method": "notifications/initialized"}
```

## 2. Tool list

`tools/list` returned exactly three tools: `list_spells`, `get_spell`,
`run_spell`, each with a description and an input schema.

## 3. list_spells

```
>>> tools/call list_spells {}
<<< "Spells in the Grimoire: 42 shown
     mark-of-blood [cast] - Provenance stamper. FNV-1a 64 checksum mark, not a cryptographic signature. (https://github.com/blood-grimoire/mark-of-blood)
     scent-of-blood [cast] - Detection sniffer: 7 secret-shape detectors, reports line/kind/col only, never the matched text. (https://github.com/blood-grimoire/scent-of-blood)
     blood-tap [cast] - Conversion tap: hex, base64, bases, byte sizes, durations — Stdio only. (https://github.com/blood-grimoire/blood-tap)
     ... 39 more lines, one per spell ..."
```

The full call returned 42 spell lines. The filtered call
`list_spells {"status": "cast"}` returned 14 spell lines.

## 4. get_spell on mark-of-blood

```
>>> tools/call get_spell {"name": "mark-of-blood"}
<<< the agents.json entry as JSON, then:
    repo: https://github.com/blood-grimoire/mark-of-blood
    spell.yaml (from the local clone):
    name: mark-of-blood
    version: 0.1.0
    status: cast
    ... the full manifest, including the prohibited list
    (network, filesystem, environment, signing, transaction_submission)
    and the verification results ...
```

## 5. run_spell on mark-of-blood — stamp, then check

```
>>> tools/call run_spell {"name": "mark-of-blood", "input": "stamp: mcp-test\nthe grimoire opens for any agent\n"}
<<< "the grimoire opens for any agent
     <!-- mark-of-blood v1 handler=mcp-test fnv1a64=10383194855416050835 -->
     [exit code: 0]"

>>> tools/call run_spell {"name": "mark-of-blood", "input": "check\nthe grimoire opens for any agent\n<!-- mark-of-blood v1 handler=mcp-test fnv1a64=10383194855416050835 -->\n"}
<<< "MARKED handler=mcp-test digest_ok=true
     [exit code: 0]"
```

The stamp came back with a digest. The check on the stamped text
agreed with the digest. The mark round-trips through the server.

## 6. run_spell on a second cast spell — blood-tap

```
>>> tools/call run_spell {"name": "blood-tap", "input": "tap hex-encode\nhello\n"}
<<< "68656c6c6f
     [exit code: 0]"
```

`68656c6c6f` is the hex encoding of `hello`. The tap agrees.

## 7. The caps and the refusals

Oversize input, 1,048,577 bytes against a cap of 1,048,576:

```
>>> tools/call run_spell {"name": "mark-of-blood", "input": "<1,048,577 bytes>"}
<<< "Refused. The input holds 1048577 bytes. The cap is 1048576 bytes."  (isError: true)
```

A proposed spell:

```
>>> tools/call run_spell {"name": "blood-sigil", "input": "rSomeAddress\n"}
<<< "Refused. The spell 'blood-sigil' holds status 'proposed'. This server runs cast spells only. A proposed spell is a name and a design. It has no binary to run."  (isError: true)
```

An unknown spell:

```
>>> tools/call run_spell {"name": "no-such-spell", "input": "x"}
<<< "No spell named 'no-such-spell' stands in the book."  (isError: true)
```

## Result

All checks passed. The server lists the book, details a spell, runs
cast spells inside the caps, and refuses the rest in plain words.
