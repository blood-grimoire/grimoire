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

## Addendum, 2026-12-25 — execution authority (BG-03)

The SOL audit found the gap in the record above: the server ran any
cast spell, and the server built a missing binary on request. Cast is
not authorized. The server now stands at version 0.2.0 with the
authority gate in place. A small Python client drove the changed server
over stdio. The four verdicts:

1. **An authorized spell runs.** Mark of Blood stands on the
   operator's list in `authorized.json`, pinned by digest. A stamp
   request returned the mark with digest `10383194855416050835` — the
   same digest the record above shows for the same body text. The
   check on the stamped text returned `MARKED handler=bg03
   digest_ok=true`. The round trip stands.
2. **A cast spell without authorization refuses by name.** Blood Boil
   stands cast, with a binary on disk, and holds no list entry. The
   answer: "Refused. The spell 'blood-boil' is cast but not authorized.
   Cast is not authorized. The operator's list in mcp/authorized.json
   does not name this spell, so the book does not run it."
3. **An authorized spell with no binary refuses by name.** A test list
   pinned Blood Boil at its true digest, in a test home whose chapter
   folder held no binary. The answer: "Refused. The spell 'blood-boil'
   is authorized, but it is not built on this machine. The book does
   not build. Build it in the workshop, not through the book." No build
   ran. No binary appeared.
4. **A tampered binary refuses on digest.** A copy of the Blood Tap
   binary with one byte flipped stood in a test home, against the true
   digest pinned in the test list. The answer: "Refused. The binary
   for 'blood-tap' does not match the digest the operator pinned."
   The original binary never moved and never changed. Its digest after
   the test still reads `b471ec137751cd070a2ad8cb8a1d96706336270630af
   b2fc21cc007bbf76df72`.

The older refusals stand unchanged. A proposed spell refuses by name
and status. An input of 1,048,577 bytes refuses at the cap. The child
process now receives a scrubbed environment: a `PATH` and nothing
else.

## Addendum, 2026-12-25 — execution identity (BG-03-A)

The SOL Batch C review found the residual defect in the 0.2.0 gate:
the server resolved a path, digested the file at the path, and then
executed the path. A swap between the digest and the execution could
run a different artifact than the checked one. The server now stands
at version 0.3.0. Authorized executables live in the operator bin
(`~/.grimoire-mcp/bin/`, mode 755, staged files mode 555). The server
opens the staged file, digests the open descriptor, and executes that
inode through `/proc/self/fd`. A small Python client drove the changed
server over stdio. The verdicts:

1. **An authorized spell runs, through the descriptor.** Mark of
   Blood stands staged in the operator bin at the pinned digest
   `1ae0fdd21df7e63159806241ab50681cb25f3579355b7d71d543c15e0e77
   2cf3`. A stamp request returned the mark with digest
   `10383194855416050835`, the same digest this record shows for the
   same body text in section 5. The check on the stamped text
   returned `MARKED handler=bg03a digest_ok=true`. Blood Tap stands
   staged at its pinned digest and returned `68656c6c6f` for the
   hex-encode of `hello`, as in section 6.
2. **A corrupted clone changes nothing.** One byte of the Mark of
   Blood binary inside its clone was flipped. The clone digest read
   `8b0117fe0ac04323` against the pin `1ae0fdd21df7e631`. A stamp
   request through the server still returned the correct mark with
   digest `10383194855416050835`. The server runs the staged copy.
   The clone was restored after the test. Its digest reads
   `1ae0fdd21df7e631` again.
3. **A corrupted staged copy refuses on digest.** One byte of the
   staged Blood Tap binary was flipped. The answer: "Refused. The
   binary for 'blood-tap' does not match the digest the operator
   pinned." The staged copy was restored after the test. Its digest
   reads `b471ec137751cd070a2ad8cb8a1d96706336270630afb2fc21cc007
   bbf76df72` again.
4. **A loose list authorizes nothing.** The mode of `authorized.json`
   was set to 660 for one run. The list is group-writable at that
   mode. A run request for Mark of Blood received the
   not-authorized refusal, because the server treats a loose list as
   an empty list. The mode stands restored at 640.
5. **Output is bounded during execution.** The runner was exercised
   directly with `/bin/cat` as the executed descriptor and an input
   of 2,097,152 bytes. The run faulted on the output cap. The
   returned output held exactly 1,048,576 bytes. No authorized spell
   emits past the cap today, so the bound stands proven at the runner
   level with a synthetic producer.
6. **Time is bounded at the cap.** The runner was exercised with
   `/bin/bash` reading a 30 second sleep from its stdin. The runner
   killed the process at the 5 second cap and returned a timeout
   fault. The return took 7.0 seconds in that case, because a killed
   child's own children can hold the output pipes open. The spell
   process itself dies at the cap.

The two authorized spells stand unchanged: Mark of Blood and Blood
Tap. No spell gained authorization in this repair. The record states
the filesystem limit plainly in the README: on this machine every
agent process runs as the same user, so file modes bind accidents,
and the digest plus descriptor-bound execution bind the identity.
