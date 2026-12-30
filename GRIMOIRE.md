# GRIMOIRE — the spell book of the Blood Grimoire

Every spell the house has named, what it does in code, and its state.
A spell is **CAST** when it is built and its Level 1 and Level 2 checks pass, **WRITTEN** when its design is settled but it is not built, and **PROPOSED** when it is named and mapped but not yet designed. The word Verified names a lifecycle state of its own. No cast spell holds that state today. Each cast spell gets its own repo under [blood-grimoire](https://github.com/blood-grimoire).

**The law, for every spell in this book:** Blood is early pre-alpha — no backward compatibility before 1.0, an ownership checker with known gaps, unaudited cryptography/TLS. Laboratory only: no keys, no payments, no production, no real secrets. Claims are only what the receipts show.

**The one real power** (verified hands-on, 2026-12-25): Blood's effects system makes a program's reach *provable at compile time* — a tool touches Fs, Env, Net, or Stdio only if its `needs {}` declares it, and the test runner enforces the same at the root. Combined with native speed, tiny binaries, and working Python interop (stdio pipe + ctypes cdylib), Blood's niche is small, fast, capability-jailed tools that agents can safely be handed.

## Cast, qualified, authorized

Three states govern execution. Each state names a different fact. No state implies the next. The SOL audit (BG-03) forced the distinction, and the adoption record rules it.

- **Cast** — the implementation exists, and test evidence stands in its chapter. Cast says nothing about permission to run.
- **Qualified** — the spell passes its qualification gates for a named environment and a named use. For the Communion writing, the gates are the COM battery.
- **Authorized** — the operator permits one specific executable to run. The permission names a binary by its SHA-256 digest. A rebuilt or swapped binary is a new artifact. The new artifact holds no authorization until the operator pins its digest by hand.

The MCP spellbook server enforces the third state. The server runs only authorized binaries. The server checks the digest before every run. The server runs the child with a scrubbed environment. The server never builds a spell. The list stands in `mcp/authorized.json`. The re-pin steps stand in `mcp/README.md`.

The current position stands plain. 49 spells stand at Cast. Qualification stands at 7 of 12 for the Communion writing, with five gates failed and recorded. Qualification stands unbegun for every other writing. Two spells stand authorized: Mark of Blood and Blood Tap. Authorization lives in the MCP list and in the operator's hand, and nowhere else.

---

## CAST

### Mark of Blood
- **Repo:** [blood-grimoire/mark-of-blood](https://github.com/blood-grimoire/mark-of-blood)
- **Capabilities:** `std.sys.Stdio` only — the compiler guarantees it cannot read files, read the environment, or phone home.
- **What it does:** a provenance stamper. Pipe a document in with a handler name; it returns wearing the mark `<!-- mark-of-blood v1 handler=<h> fnv1a64=<digest> -->`. Check mode reports `MARKED / digest_ok`, or `UNMARKED`. Any later edit to the body breaks the digest and shows.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3/3, tamper test caught by both the Blood binary and an independent Python cross-check.
- **Honest limit:** the v1 mark is an FNV-1a 64 checksum — a provenance checksum, **not** a cryptographic signature. The `v1` tag exists so a v2 can plug in an external audited signer.

### Scent of Blood
- **Repo:** [blood-grimoire/scent-of-blood](https://github.com/blood-grimoire/scent-of-blood)
- **Capabilities:** `std.sys.Stdio` only — what it smells, it cannot exfiltrate; the compiler proves it.
- **What it does:** a detection sniffer. Fed content on stdin, it reports lines that smell like secrets — **line, kind, and column only, never the matched text**. Seven v1 detectors: `github_token`, `aws_access_key`, `private_key`, `slack_token`, `api_key_sk`, `jwt`, `credential_assignment`. Findings are heuristics, not verdicts.
- **Receipts:** `blood check` ok, lint 0 findings, tests 5/5, planted-secret demo caught 5/5, independent Python cross-check agrees on clean and dirty files.

### Bloodworms
- **Repo:** [blood-grimoire/bloodworms](https://github.com/blood-grimoire/bloodworms)
- **Capabilities:** every worm is `std.sys.Stdio` only — a worm can only chew what it is fed and report back; the compiler proves it.
- **What it does:** many tiny jailed checkers under one host. The worm binary validates registry rows (`name,url,status`) with named failure reasons; the Python host shards rows across a swarm of worm processes, aggregates verdicts, and adds duplicate-name detection no single worm can see.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3/3, demo registry caught 3 bad rows + 1 dupe, 2,000 rows across 8 worms in 0.07s, host cross-check agrees on all 2,000 rows.

### Blood Strike
- **Repo:** [blood-grimoire/blood-strike](https://github.com/blood-grimoire/blood-strike)
- **Capabilities:** none — the kernel declares no services at all.
- **What it does:** the core kernel. Two pure functions — fold (the same heartbeat as Mark of Blood's checksum) and mix (SplitMix64 finalizer) — shipped as Blood functions, as a C ABI shared library for any language, and as a Stdio CLI striking integer streams in one pass.
- **Receipts:** check ok, lint 0 findings, tests 3/3, 1,000,000 integers struck in 0.061s with output matching an independent implementation exactly, 1,000 random ctypes fold+mix pairs in agreement.

### Heart Strike
- **Repo:** [blood-grimoire/heart-strike](https://github.com/blood-grimoire/heart-strike)
- **Capabilities:** none — the cleaving kernel declares no services.
- **What it does:** Blood Strike's twin: strikes two paired streams at once — both checksums, agreement/parting counts, total divergence, and a cleave checksum where identical pairs fold zero, so agreement cancels and parting rings loud. Ships as Blood functions, a C ABI library, and a Stdio CLI.
- **Receipts:** check ok, lint 0 findings, tests 3/3, 1,000,000 pairs cleaved in 0.149s with every field matching an independent implementation, 1,000 random ctypes pairs in agreement.

### Blood Tap
- **Repo:** [blood-grimoire/blood-tap](https://github.com/blood-grimoire/blood-tap)
- **Capabilities:** `std.sys.Stdio` only.
- **What it does:** conversion — a tap between the forms agents fumble: hex, base64 (RFC 4648), decimal/hex, byte counts human and back, durations both ways. Unknown conversions refused by name.
- **Receipts:** check ok, lint 0 findings, tests 4/4, 200 random strings cross-checked against Python's stdlib in both directions.

### Vampiric Blood
- **Repo:** [blood-grimoire/vampiric-blood](https://github.com/blood-grimoire/vampiric-blood)
- **Capabilities:** `std.sys.Stdio` only.
- **What it does:** the surge governor — a token-bucket limiter that can feed: during a time-boxed surge window it grants beyond the bucket and records blood debt, repaid first from future refill. The window ends on schedule whether the load does or not.
- **Receipts:** check ok, lint 0 findings, tests 4/4, 30 randomized surge scenarios matching an independent implementation line for line.

### Blood Boil
- **Repo:** [blood-grimoire/blood-boil](https://github.com/blood-grimoire/blood-boil)
- **Capabilities:** `std.sys.Stdio` only.
- **What it does:** the batch purge — a whole set of lines boiled under one declaration: trim, squeeze, lower, upper, purge, dedupe, sort, applied in the order named (order is proven to matter). Unknown ops refuse the whole boil.
- **Receipts:** check ok, lint 0 findings, tests 4/4, 60 randomized boils matching an independent implementation exactly.

### Blood Presence
- **Repo:** [blood-grimoire/blood-presence](https://github.com/blood-grimoire/blood-presence)
- **Capabilities:** `std.sys.Stdio` only — it practices what it reads.
- **What it does:** the stance, read aloud. Scans a Blood program's source and renders its presence card: the services it may touch, its class (pure/stdio/io/open), law flags for the exfiltration shapes (net_with_fs, net_with_env), and a digest fingerprint of the stance. Run over the whole court, all nine cast spells stand in one presence — Host,Stdio, one shared digest, all clean. The scan ran on 2026-12-25, while the first writing still stood at nine cast spells. The scan stands in this entry as a historical reading. The book holds 37 cast spells today, and no fresh court scan stands in this entry.
- **Receipts:** check ok, lint 0 findings, tests 4/4, court scan 9/9 on the day the scan ran, with the cross-check in agreement on every card.

### Dancing Rune Weapon
- **Repo:** [blood-grimoire/dancing-rune-weapon](https://github.com/blood-grimoire/dancing-rune-weapon)
- **Capabilities:** the twin is `std.sys.Stdio` only.
- **What it does:** the shadow twin — an independent implementation of Blood Strike's stream specification plus a host that runs both weapons on the same stream and compares them: concord, or discord with the first divergent line named. The sim-vs-verifier pattern, worn as a spell.
- **Receipts:** check ok, lint 0 findings, tests 2/2, concord on 1,000,000 values across every shared field, a planted off-by-one discord caught at line 1.

### Rune Tap
- **Repo:** [blood-grimoire/rune-tap](https://github.com/blood-grimoire/rune-tap)
- **Capabilities:** `std.sys.Stdio` only.
- **What it does:** the light self-heal — restores bruised text to a known-good state (BOM, CRLF, trailing whitespace, blank-line runs, final newline), with every mend named and counted, never silent.
- **Receipts:** check ok, lint 0 findings, tests 4/4, 80 randomized bruised texts matching an independent implementation exactly.

### Death Strike
- **Repo:** [blood-grimoire/death-strike](https://github.com/blood-grimoire/death-strike)
- **Capabilities:** `std.sys.Stdio` only.
- **What it does:** the heavy self-heal — damage-scaled triage for text: every line scored (control bytes, carriage returns, trailing whitespace, duplicates, blanks), mended under the threshold, quarantined and named above it. The heal scales with the damage.
- **Receipts:** check ok, lint 0 findings, tests 3/3, 60 randomized triages matching an independent implementation exactly.

### Hysteria
- **Repo:** [blood-grimoire/hysteria](https://github.com/blood-grimoire/hysteria)
- **Capabilities:** `std.sys.Stdio` only.
- **What it does:** overclock with a cost — frenzy levels multiply speed while bleeding a hard, pre-declared health budget; when the next job's price exceeds what remains, the frenzy breaks and the rest run at base speed. No silent overruns.
- **Receipts:** check ok, lint 0 findings, tests 3/3, 50 randomized frenzies matching an independent implementation exactly.

### Will of the Necropolis
- **Repo:** [blood-grimoire/will-of-the-necropolis](https://github.com/blood-grimoire/will-of-the-necropolis)
- **Capabilities:** `std.sys.Stdio` only.
- **What it does:** the failsafe at the threshold — a degraded-mode guard. Health above the floor: fallback orders for the fallen only. At or below the floor: last stand, fallbacks and hold orders for everything. A fallen probe with no declared fallback is a named breach. The fourteenth spell; the first writing is complete.
- **Receipts:** check ok, lint 0 findings, tests 4/4, 50 randomized stands matching an independent implementation exactly, exit codes included.

## The book is complete

All fourteen spells of the first writing are cast, with Level 1 and Level 2 checks passed. This line closes the first writing only. The chapters below this line are closed. The writings after the first stand open below, and the book as a whole stands open.


---

## CAST — the Communion writing

The communication writing, adopted 2026-12-25 (see `strategy/COMMUNION-ADOPTED-2026-12-25.md`). Two paths — Native (first-party `pkg/http`, laboratory and local only) and Bridged (an independent host adapter with established TLS). Native HTTPS stays prohibited until TLS qualification. Every network spell answers to the COM battery, COM-01…12. **The battery stands at 7 of 12 after its first run (strategy/COM-BATTERY-2026-12-25.md): seven gates pass, five fail, and the failures stand recorded. The chapters below still carry their cast-day 0/12 lines; each updates at its spell's next touch.** The first batch needs no WAN: four foundation spells, cast 2026-12-25.

### Blood Vessel
- **Repo:** [blood-grimoire/blood-vessel](https://github.com/blood-grimoire/blood-vessel)
- **Stance:** Jailed — **Capabilities:** `std.sys.Stdio` only.
- **What it does:** a URL validator. One URL per line in; one verdict per line out — the parsed scheme, host, port, path, query, and fragment, or the named failure reason (`bad_scheme`, `empty_host`, `bad_port`, `credentials_in_url`, `bad_percent`, and the rest of the court's list). Vessel validates text and fetches nothing. It speaks to COM-03 as support.
- **Receipts:** `blood check` ok, lint 0 findings, tests 10/10, binary 173,824 bytes, independent Python cross-check AGREEs byte for byte over a 50-entry corpus including the hostile cases (userinfo, unicode host, 0x7F in path, port 0, port 65536, port 99999).

### Blood Gate
- **Repo:** [blood-grimoire/blood-gate](https://github.com/blood-grimoire/blood-gate)
- **Stance:** Jailed — **Capabilities:** `std.sys.Stdio`, `std.sys.Fs`, `std.sys.Env` (arguments). The spell reads exactly the policy file named on its command line; that confinement is a discipline of its code, not a sandbox, and the chapter says so.
- **What it does:** a destination-policy gate. A policy file (allowed schemes, host patterns, allowed ports, cleartext and private-address stance) plus candidate URLs on stdin; every URL earns ALLOW, or DENY with the rule that decided it. The defaults fail closed and mirror `pkg/http`'s defaults. It speaks to COM-03.
- **Receipts:** `blood check` ok, lint 0 findings, tests 6/6, binary 195,536 bytes, independent Python cross-check AGREEs under both fixture policies over a 20-URL corpus hitting every rule.

### Blood Measure
- **Repo:** [blood-grimoire/blood-measure](https://github.com/blood-grimoire/blood-measure)
- **Stance:** Jailed — **Capabilities:** `std.sys.Stdio` only.
- **What it does:** a resource-limit measurer. A `LIMIT <max-bytes>` line, then a payload counted as raw bytes: byte count, line count, and the FNV-1a 64 digest (a checksum, not a cryptographic hash). Past the limit the verdict is EXCEEDED and names `at_byte`, the first byte over. It teaches the client side of COM-06.
- **Receipts:** `blood check` ok, lint 0 findings, tests 8/8, binary 147,968 bytes, independent Python cross-check AGREEs on 20 cases including binary payloads and the exact-limit boundary.
- **Honest limit:** the spell holds its input in memory. It measures records, not endless streams.

### Blood Mock
- **Repo:** [blood-grimoire/blood-mock](https://github.com/blood-grimoire/blood-mock)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; the listener binds 127.0.0.1 only, by construction of `pkg/http`'s `listen()`.
- **What it does:** the deterministic test server every later Communion spell tests against. Canned responses from a fixture file (path → status, headers, body), served by `pkg/http`'s own server side — the whole spell is Blood, no companion runner. An unlisted path earns a deterministic 404. It speaks to COM-11 as evidence practice.
- **Receipts:** `blood check` ok, lint 0 findings, tests 4/4, binary 685,104 bytes, live run served all three fixtures byte-exact plus the deterministic 404, and an independent Python predictor AGREEs with the live server on every response.

The second batch followed on Mike's advance green light, cast 2026-12-25: the chain itself — Vessel's parse, Gate's judgement, the policy as the transport configuration, a limit at the wire — carrying real requests.

### Blood Reach
- **Repo:** [blood-grimoire/blood-reach](https://github.com/blood-grimoire/blood-reach)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus this spell's own Fs read of the policy file and Stdio. Enforced: the Gate judgement runs before any request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit is enforced by `pkg/http` at the wire.
- **What it does:** a bounded HTTP GET, and the first Communion spell that fetches. One policy document speaks for both the judge and the client, so the two cannot drift apart. A DENY prints the Gate verdict verbatim with no wire contact; a body past the limit earns EXCEEDED and no body; a status is reported, never judged. It speaks to COM-03, COM-06, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 4/4, binary 1,766,400 bytes, live run against Blood Mock (allow, deny-before-wire, the deterministic 404, exceeded at the wire), and an independent Python cross-check AGREEs byte for byte on all four cases.
- **Repair BG-05 (2026-12-25, chapter commit `b401ab2`):** the SOL audit found that the caller set the response limit and the parser accepted enormous values. A compiled-in operator ceiling of 1 MiB now binds every request. A request past the ceiling earns `REACH_ERROR max_bytes=<arg> ceiling=1048576`, exit 2, before the wire. The spell refuses; it never clamps in silence. Receipts for the repair: check ok, lint 0 findings, tests 5/5, binary 1,766,784 bytes, and the cross-check AGREEs on all seven cases.

### Blood Petition
- **Repo:** [blood-grimoire/blood-petition](https://github.com/blood-grimoire/blood-petition)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set, reported as declared; plus Fs reads of the policy and template files and Stdio. Enforced as Reach enforces, with the body built only after the judgement.
- **What it does:** a restricted HTTP POST for read operations that ride POST. XRPL JSON-RPC reads are POSTs, and the court classifies an operation by its semantics, not by its method — the adoption record rules it, and the chapter repeats it in its own text. The caller names an operation from a registered table of twelve reads. The spell builds the JSON-RPC envelope itself. The template holds the operation's params object with `{{key}}` places filled by key=value arguments, every value JSON-escaped so a value stays data, the filled params are parsed as exactly one JSON object, and the parsed tree faces the schema check against the operation's registered schema; the envelope is built from the tree. The spell never signs and submits nothing: a mutation stands outside the registered table. It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 7/7, binary 1,754,944 bytes, live runs against Blood Mock and against the public XRPL testnet node (`server_info` build 3.5.0; a real `account_info`), and an independent Python cross-check AGREEs on all six cases, the live answers against a curl control.
- **Repairs BG-01 and BG-05 (2026-12-25, chapter commit `19e3cc2`):** the SOL audit found that the spell enforced the destination and not the operation (BG-01). A template could carry any JSON-RPC method, mutations included, to a Gate-allowed host. On the audit's adoption this entry stood reclassified: Petition was a general-purpose laboratory POST client, not an enforced read-only client. The repair installs the registered operations table (twelve reads), the per-operation params schemas with the shape check, and the operator ceiling of 1 MiB on the response limit (BG-05: the caller once set the limit, and the parser accepted enormous values). The classification now stands restored with the enforcement named: Petition is an enforced read-only client, and the enforcement is the table, the shape check, and the Gate. Receipts for the repairs: check ok, lint 0 findings, tests 12/12, binary 1,772,928 bytes. The cross-check AGREEs on all twenty cases. Its negative battery drove eleven prohibited petitions at Blood Mock through a tallying proxy, and the proxy counted zero of them reaching the server. The live testnet proof re-ran under the registered shape, against the curl control.
- **Repair BG-01-A (2026-12-25, chapter commit `b0b6247`):** the SOL review of Batch C reopened BG-01. The shape check scanned the params text for keys instead of parsing it. An escaped spelling of a forbidden key was not the key it spelled. Content after the root object stood outside the check. The envelope spliced the caller's raw params text. While the item stood open, the Batch C.1 closure record held Petition under the restricted label: a restricted laboratory POST client with a registered operation table. The repair replaces the scanner with a restricted structural parser inside the spell. The filled params parse as exactly one JSON object. Escapes decode before a key is judged. A duplicate key refuses at every depth. The schema check judges the parsed tree. The envelope is built from the tree and serialized once, with the method from the registered spec. Receipts: check ok, lint 0 findings, tests 17/17, binary 1,804,672 bytes. The cross-check AGREEs on all forty cases. Its BG-01-A battery drove six structural cases at Blood Mock through the tallying proxy, and the proxy counted zero of them reaching the server. All twelve registered operations passed through the same proxy, and the request bodies it recorded name each operation's own method. The classification stands: Petition is an enforced read-only client, and the enforcement is the structural parse, the registered table, the schema check, and the Gate.

### Blood Mind
- **Repo:** [blood-grimoire/blood-mind](https://github.com/blood-grimoire/blood-mind)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set, reported as declared; plus Fs reads of the policy and prompt files and Stdio. Enforced as Reach enforces, with a 4096-byte prompt fence before the wire.
- **What it does:** a bounded local inference caller, the writing's local-AI first fruit. One prompt goes to one named local model endpoint as an OpenAI-shaped chat completion; the reply returns bounded at the wire, as data, never as an instruction. Locality is an exception, never an ambience: the Terratran1 policy names one host and one port and carries the private-address exception in the open. It speaks to COM-03, COM-06, COM-08, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 5/5, binary 1,826,560 bytes, cross-check AGREE on the tier (a) mechanics against a Mock chat-completion fixture. **Tier (b) stands open:** the live attempt against Terratran1 (`100.70.136.87:1234`) on 2026-12-25 earned POST_ERROR in about 3 ms — the failure sits at the network layer, an environment finding with no theory attached. The chapter records both tiers apart.

### Blood Census
- Cast in the Ledger writing below, on this same chain — the second batch's Ledger fruit. Its entry and receipts stand there.

---

## Order of work

1. **Mark of Blood** — ✅ cast 2026-12-25.
2. **Scent of Blood** — ✅ cast 2026-12-25.
3. **Bloodworms** — ✅ cast 2026-12-25, the first multi-process spell.
4. The rest, as the work calls for them.

## Not in this book

Anything touching signing keys, wallets, payments, real user data, or production paths. That is not modesty; it is the law above.

## Infrastructure — the blood-xrpl package

Not a spell. A package, at `blood-grimoire/blood-xrpl`.

- **What it is:** XRPL crypto for Blood. RIPEMD-160, key derivation and account IDs, Payment serialization, and signing glue for Ed25519 and secp256k1.
- **Why it stands apart from the law above:** the court ruled this lane on its own terms on 2026-12-25. The package signs only on XRPL TESTNET, only with fresh throwaway keys, only in the lab. No spell in this book signs or submits. The package is not a spell, and it grants no spell a signer.
- **Receipts:** 22 Blood tests pass, and lint reports 0 findings. Five independent Python cross-checks agree on 112 fields in total. Two capstone runs closed the pipeline end to end on testnet, with Blood at every byte step: the Ed25519 tx `EBEB9BD7…E7594763` in ledger 793004, and the secp256k1 tx `718C5F13…A1641D291` in ledger 793010. Both read tesSUCCESS, and both balances reconcile to the drop.
- **Batch A (2026-12-25):** the codec completion core stands built. The codec reads blobs back into fields (161 of 161 rendered lines agree across 14 fixture blobs, re-encodes byte-identical). The IOU amount form writes and reads (293 of 293 fields agree). Memos write through the array and object machinery. The remaining core types stand at parity (81 of 81 fields agree), with PathSet scoped to the wire shape only. The transaction ID hash agrees 4 of 4, capstones against their ledger hashes included. The X-address codec agrees 103 of 103 fields. Blood tests stand at 37 of 37, lint at 0 findings. The lane boundary stands: no spell gains a signer from this batch.
- **Standing:** lab-grade, unaudited, no constant-time claim. The COM battery stands at 7 of 12 for the Communion spells that ride this package (strategy/COM-BATTERY-2026-12-25.md). This package's own qualification stands unbegun. Finished is not qualified.

## PROPOSED — the second writing

Named and mapped on Christmas night 2026, as the court looked outward — toward the ledger, toward other agents, toward scale. Each has its chapter repo and its emblem. None is cast; casting waits for the word.

### Blood Plague
- **Repo:** [blood-grimoire/blood-plague](https://github.com/blood-grimoire/blood-plague)
- **What it would do:** Taint tracking: a flagged record marks its neighbors — one hop, two hops, decaying with distance.

### Pestilence
- **Repo:** [blood-grimoire/pestilence](https://github.com/blood-grimoire/pestilence)
- **What it would do:** Verdict propagation: one confirmed pattern, carried to every record that shares its shape.

### Vendetta
- **Repo:** [blood-grimoire/vendetta](https://github.com/blood-grimoire/vendetta)
- **What it would do:** A persistent watch on a single named bad actor. It waits, and it does not blink.

### Death Grip
- **Repo:** [blood-grimoire/death-grip](https://github.com/blood-grimoire/death-grip)
- **What it would do:** The pull: a read-only snapshot fetcher that drags a declared target's public state to the agent. Would declare Net, openly.

### Rune Strike
- **Repo:** [blood-grimoire/rune-strike](https://github.com/blood-grimoire/rune-strike)
- **What it would do:** The reactive strike: a checker that fires only when its trigger condition is hit.

### Anti-Magic Shell
- **Repo:** [blood-grimoire/anti-magic-shell](https://github.com/blood-grimoire/anti-magic-shell)
- **What it would do:** A shield that soaks hostile payloads aimed at agents before they reach an inbox.

### Empower Rune Weapon
- **Repo:** [blood-grimoire/empower-rune-weapon](https://github.com/blood-grimoire/empower-rune-weapon)
- **What it would do:** The supervised surge: a wider declared stance for a single human-armed run.

### Subversion
- **Repo:** [blood-grimoire/subversion](https://github.com/blood-grimoire/subversion)
- **What it would do:** Shadow policy: a new rule runs silently beside the old; divergences reported, nothing enforced.

### Dark Command
- **Repo:** [blood-grimoire/dark-command](https://github.com/blood-grimoire/dark-command)
- **What it would do:** Aggro routing: findings above a threshold seize the human's attention first.

### Blood Gorged
- **Repo:** [blood-grimoire/blood-gorged](https://github.com/blood-grimoire/blood-gorged)
- **What it would do:** Extra work taken only while system health is high; idles when it dips.

### Sudden Doom
- **Repo:** [blood-grimoire/sudden-doom](https://github.com/blood-grimoire/sudden-doom)
- **What it would do:** The free proc: a pre-declared action that fires the instant its pattern flashes.

### Horn of Winter
- **Repo:** [blood-grimoire/horn-of-winter](https://github.com/blood-grimoire/horn-of-winter)
- **What it would do:** The rally: a heartbeat beacon announcing the court's state on schedule.

### Army of the Dead
- **Repo:** [blood-grimoire/army-of-the-dead](https://github.com/blood-grimoire/army-of-the-dead)
- **What it would do:** The greater swarm: Bloodworms raised in full for one big, time-boxed job.

### Death and Decay
- **Repo:** [blood-grimoire/death-and-decay](https://github.com/blood-grimoire/death-and-decay)
- **What it would do:** The zone: everything inside a declared boundary gets the treatment.

### Strangulate
- **Repo:** [blood-grimoire/strangulate](https://github.com/blood-grimoire/strangulate)
- **What it would do:** Silence: a noisy or abusive source choked down to nothing.

### Death Pact
- **Repo:** [blood-grimoire/death-pact](https://github.com/blood-grimoire/death-pact)
- **What it would do:** Sacrifice one component to save the whole: a supervisor that spends a worker to restore the host.

## PROPOSED — the third writing (the Ledger writing)

Named on 2026-12-25 from SOL's strategic review, as the court looked at the ledger itself. Twelve spells for XRPL work: inspection, validation, exact arithmetic. First versions work on synthetic fixtures or public ledger data. Network access stays in an existing trusted adapter. The spell computes and validates. The spell never signs.

Blood Census cast on 2026-12-25, the first of this writing, on the Communion chain. Blood Sigil and Blood Scale cast the same day, on Batch A of the exsanguination map. At inscription the other nine stood proposed. Five more of the first twelve cast in Batch B on 2026-12-25. The last four of the first twelve cast in Batch C on 2026-12-25: Blood Covenant, Blood Oath, Blood Seal, and Blood Ward. Zero of the first twelve stand proposed today.

### Blood Sigil — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-sigil](https://github.com/blood-grimoire/blood-sigil)
- **Stance:** Jailed — **Capabilities:** `std.sys.Stdio` only. Enforced: the compiler's capability jail — no Fs, Env, or Net service is declared or provided, so the binary cannot read files, read the environment, or open a socket. The spell holds no keys and contains no signing code path.
- **What it does:** the full XRPL address check — classic and X-address forms with the base58check checksum verified and the X flag rules enforced, one named failure reason per refusal. This is the check Blood Census confessed it does not run: Census checks shape only, and Sigil closes that hole. The decode path is blood-xrpl's `keys.blood`, embedded so the chapter stands alone, and pinned to xrpl-py by the cross-check over a 266-line corpus — 196 generated single-character mutations of valid addresses, every one refused, and the verdict kind in agreement with the oracle on all 265 judged lines. A seed string earns `bad_shape` here, on purpose. **The spell never signs. The spell never submits.** It speaks to COM-03 as support.
- **Repair BG-04 (2026-12-25, chapter commit `41883b7`):** the SOL audit found that a rejection line echoed the rejected input. A seed supplied by accident would have printed in full. The verdict line now reads `INVALID record=<n> reason=<reason>`. The record number and the reason stand. The rejected content never prints. The rule is Scent of Blood's principle, applied to the address spell. Receipts for the repair: check ok, lint 0 findings, tests 9/9, binary 197,376 bytes. The cross-check AGREEs over the 266-line corpus. The mutations still refuse 196 of 196. The oracle layer still AGREEs on 265 judged lines.

### Blood Scale — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-scale](https://github.com/blood-grimoire/blood-scale)
- **Stance:** Jailed — **Capabilities:** `std.sys.Stdio` only. Enforced: the compiler's capability jail — no Fs, Env, or Net service is declared or provided, so the binary cannot read files, read the environment, or open a socket.
- **What it does:** XRP and drops conversion with integer arithmetic only — exact at the boundaries (0, 1 drop, the supply-scale figures, the u64 maximum), over-precision refused as `too_precise` and never rounded, negatives and overflow refused with the guards running before each multiply. Cross-check AGREE over a 259-line corpus: 229 conversions, 29 refusals, and a generated sweep converted in both directions. Native unit only; issued-currency amounts stand outside it. **The spell never signs. The spell never submits.** It speaks to no COM gate directly.

### Blood Census — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-census](https://github.com/blood-grimoire/blood-census)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** a read-only XRPL account observer — the first spell of this writing to cast, standing on the Communion chain. One method only, `account_info`, rendered in a normalized shape with provenance: integer drops arithmetic (no float ever touches the number), `lsf` flag names, and a witness line naming the node, the ledger index, and the retrieval time. The account meets a shape check before the wire — shape only; the spell does not verify the address checksum, and its chapter says so. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 6/6, binary 1,847,296 bytes. The headline proof is a **live read**: the live testnet census matched an independent curl control on account, balance, sequence, and flags, and a checksum-valid unknown account earned the node's own `actNotFound`. The recorded fixture (ledger 792431) stands in the chapter as the labeled lab case, not as the headline proof. Cross-check AGREEs on all five cases.
- **Patch 0.1.1 (2026-12-25, chapter commit `d0cf17a`):** the witness ledger name fallback. Census read `ledger_index` alone; Batch B's cross-checks found that some node builds name the ledger reference `ledger_current_index`, and against such a node the witness would print 0. The decode now carries both names and resolves in the Batch B shape (Mirror, Oracle): current first, then the plain index, then zero. Receipts for the patch: check ok, lint 0, tests 8/8, binary 1,849,152 bytes; the cross-check gains the Mock variant fixture and a live witness check against a `server_info` control — AGREE on all seven cases; the live witness read 795468, non-zero. Census stays CAST; the patch and its reason stand in the chapter's README and SPELL.md.

### Blood Ties — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-ties](https://github.com/blood-grimoire/blood-ties)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads one account's trust lines (account_lines) from a public node and returns them in a normalized shape with provenance. A peer argument narrows the read to the one line between the account and that peer. The peer narrowing rides the node's `peer` parameter; the control proved this node build silently ignores `peer_account`, and the chapter carries the finding. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3 of 3, binary 1,854,720 bytes. The headline proof: the spell read the fixture holder's lines from the live node and matched the control row for row; the peer-narrowed read returned the single FOO line; the witness ledger matched the control's ledger reference. Cross-check `ties.py` AGREEs on all 5 cases.

### Blood Relic — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-relic](https://github.com/blood-grimoire/blood-relic)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads the NFTs one account holds (account_nfts) from a public node and returns them in a normalized shape with provenance. The spell decodes NFT URIs itself: text when printable, hex when not, none when absent. This node build names the result set `account_nfts`, and the spell models the key the node sends. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3 of 3, binary 1,851,584 bytes. The headline proof: the spell read the fixture holder's three NFTs from the live node and matched the control row for row; the witness ledger matched the control's ledger reference. Cross-check `relic.py` AGREEs on all 3 cases.

### Blood Echo — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-echo](https://github.com/blood-grimoire/blood-echo)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads one transaction (tx) from a public node twice — once in the node's JSON form, once in its binary form — renders both, and proves the two forms are the same transaction by recomputing the transaction ID from the binary blob with the blood-xrpl codec and matching it against the hash the node reports. The codec files stand in the repo as byte-for-byte copies of blood-xrpl's, and the cross-check proves the pinning with diffs on every run. A staged mismatched pair earns `txid_mismatch` and exit 1. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 6 of 6, binary 1,931,840 bytes. The headline proof: the spell read the faucet XRP payment and the fixture IOU payment from the live node in both forms; the recomputed IDs matched the node's hashes and the Python hashlib recomputation on both. Cross-check `echo.py` AGREEs on all 7 cases.

### Blood Mirror — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-mirror](https://github.com/blood-grimoire/blood-mirror)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads one account (account_info) from two independent public nodes, pinned to the same validated ledger, and reports whether the two nodes agree. Node B is the public testnet Clio server, a different software stack reading the same ledger. A disagreement is a successful observation: agree=false, the fields named, exit 0. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3 of 3, binary 1,819,072 bytes. The headline proof: the spell read the quiet fixture account from the live rippled node and the live Clio server, pinned to ledger 794979, and all four fields agreed; the cross-check's pinned controls from both nodes matched the spell's field lines. Cross-check `mirror.py` AGREEs on all 4 cases.

### Blood Covenant — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-covenant](https://github.com/blood-grimoire/blood-covenant)
- **Stance:** Jailed — **Capabilities:** `std.sys.Stdio` and `std.sys.Fs` (one read: the policy file named on the command line). Enforced: the compiler's capability jail — no Net service is declared or provided. The codec, the address derivation, and the amount reader come from the shared blood-xrpl package by path dependency. No copy stands embedded.
- **What it does:** the policy judge for one unsigned transaction. The policy file names allowed and denied types, fee and amount ceilings in drops, a destination allowlist compared on account ID bytes, an unsigned-state requirement, and an expiry ceiling. The verdict stands between preparation and any request to sign. An unknown policy line is a policy error, never ignored. **This spell is not the Blood Covenant framework.** The framework is an agent mandate system, inscribed in this book and sequenced; it now stands built as a confined, offline candidate under independent qualification — not qualified, and not deployed. This spell holds no mandate store and runs no agent. This spell is the bounded verification substrate that shares the name, and its chapter names the distinction so no reader confuses the two. **The spell never signs. The spell never submits.**
- **Receipts:** `blood check` ok, lint 0 findings, tests 13/13, binary 219,024 bytes. The headline proof: the cross-check's Python mirror, written from the chapter spec, agrees with the Blood verdict on 162 of 162 policy-and-blob pairs at Level 1, and the Level 2 adversarial battery stands 21 of 21 — unknown policy lines, malformed values, truncated and empty and non-hex blobs, an IOU under a drops ceiling, an unlisted destination, an absent expiry, signed and keyed blobs under require_unsigned, and the ceiling edges. Chapter commit `8de373d`.
- **Addendum (2026-12-30):** a fourth carrier of the stale "not built" claim — this spell repo's own README ([blood-grimoire/blood-covenant](https://github.com/blood-grimoire/blood-covenant), README.md line 13) — was found during the F16 sweep and fixed on Mike's separate word at that repo's commit `8241133` (2026-12-30); the sentence now reads: "The framework stands inscribed in the book and sequenced; it now stands built as a confined, offline candidate under independent qualification — not qualified, and not deployed." With that fix, every known carrier of the stale claim stands corrected.

### Blood Oath — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-oath](https://github.com/blood-grimoire/blood-oath)
- **Stance:** Jailed — **Capabilities:** `std.sys.Stdio` only, plus the command-line argument read. Enforced: the compiler's capability jail — no Fs, Env, or Net service is declared or provided. The digest comes from the shared blood-xrpl package's `tx_id`. No copy stands embedded.
- **What it does:** binds an approval to exact bytes. `bind` prints the transaction digest and an oath: the SHA-512Half of the word OATH, the digest bytes, and the approver's name. `verify` re-derives the oath and answers bound or broken. The oath binds the bytes and does not authenticate the approver, and the chapter says so in the open: the oath proves which bytes were approved, never who approved them. Authentication belongs to the independent signing boundary. **The spell never signs. The spell never submits.**
- **Receipts:** `blood check` ok, lint 0 findings, tests 6/6, binary 199,720 bytes. The headline proof: Level 1 agreement 16 of 16 over the corpus, and at Level 2 every one of 176 single-byte flips of a signed Payment blob broke the oath — 176 of 176 — beside the wrong-approver, changed-digit, truncation, and shape cases at 14 of 14. Chapter commit `e69fb79`.

### Blood Seal — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-seal](https://github.com/blood-grimoire/blood-seal)
- **Stance:** Jailed — **Capabilities:** `std.sys.Stdio`, plus `std.sys.Env` for the argument read only; no environment variable is read. Enforced: the compiler's capability jail — no Fs or Net service is declared or provided. The spell carries no dependency at all, and its chapter prints that independence from the shared package as a deliberate fact: a hash chain needs no ledger code.
- **What it does:** seals a list of labelled hashes into one chain value a third party can check. The chain starts at the SHA-512Half of the word SEAL. Each entry folds its label and hash bytes into the chain. `seal` prints the chain; `verify` re-derives it and answers intact or broken. Reorder, drop, duplicate, and single-digit change all break the chain. **The spell never signs. The spell never submits.**
- **Receipts:** `blood check` ok, lint 0 findings, tests 7/7, binary 205,776 bytes. The headline proof: Level 1 agreement 5 of 5 corpora, from one entry to the 64-entry ceiling, byte for byte against a Python implementation written from the spec text alone; Level 2 stands 8 of 8, every tamper form broken and every limit refused. Chapter commit `b2e487d`.

### Blood Ward — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-ward](https://github.com/blood-grimoire/blood-ward)
- **Stance:** Jailed — **Capabilities:** `std.sys.Stdio` only. The shared blood-xrpl package dependency declares caps `[]`. Enforced: the compiler's capability jail — no Fs, Env, or Net service is declared or provided. The decoder comes from the shared package by path dependency. No copy stands embedded.
- **What it does:** the field-policy gate in front of a transaction. The default ward always stands: a blob carrying a TxnSignature blocks as signed, an unknown field blocks by its type and code, and a blob with no TransactionType blocks outright. Caller rules add field denials by name and ceilings on fee and amount in drops. An IOU amount under a drops ceiling blocks as not native: the ward never passes what it cannot measure. The ward judges top-level fields only in 0.1.0, and its chapter states that limit in the open. **The spell never signs. The spell never submits.**
- **Receipts:** `blood check` ok, lint 0 findings, tests 10/10, binary 187,432 bytes. The headline proof: Level 1 agreement 84 of 84 verdicts (seven oracle blobs against twelve rule sets) and Level 2 at 20 of 20 systematic adversarial cases — truncation, empty and non-hex input, a duplicate field, a hand-assembled unknown field, the ceiling edges, and the bad rule forms. Chapter commit `709a43d`.

### Blood Oracle — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-oracle](https://github.com/blood-grimoire/blood-oracle)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell carries one read-only XRPL method call to a public node and returns the node's answer whole: an envelope line the spell renders, then the payload exactly as the node sent it. Every other spell in the family speaks one method; Oracle is the frame they share, standing on its own. The frame's method set is a sixteen-name read-only allowlist enforced before any wire contact; a submit call earned `method_not_allowed` while the cross-check stub's request count stayed at zero. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 4 of 4, binary 1,830,080 bytes. The headline proof: the spell carried ledger, tx, and account_info reads at pinned references to the live node; each payload parsed to the same JSON as the control's response; server_info matched on its stable fields, with its envelope honestly showing no ledger reference. Cross-check `oracle.py` AGREEs on all 7 cases.

On 2026-12-25 the court adopted SOL's Communion proposal and inscribed sixteen more spells in this writing: eight for XRPL, eight for Xahau. Same law: read-only by design. The spell computes and validates. The spell never signs, never submits.

**XRPL — the Communion expansion**

### Blood Holdings — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-holdings](https://github.com/blood-grimoire/blood-holdings)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads every ledger object one account owns (account_objects) from a public node, page by page, following the node's markers to the end of the set, and returns the set in a normalized shape with provenance. The walk follows the read frame's marker laws, embedded and pinned to blood-xrpl by identical test vectors. A stuck walk renders its error and no partial set. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 4 of 4, binary 1,839,872 bytes. The headline proof: the spell walked the fixture holder's 44 objects from the live node at page size 2 and at the default page size, matching the independent walker's ordered set, total, and page count exactly. Cross-check `holdings.py` AGREEs on all 5 cases.

### Blood Chronicle — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-chronicle](https://github.com/blood-grimoire/blood-chronicle)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads one page of an account's transaction history (account_tx) from a public node and returns it in a normalized shape with provenance. account_tx returns the transactions that affected an account, not only the ones it signed; the chapter names the semantics. This method's marker is an object, and the spell models it as one. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3 of 3, binary 1,857,600 bytes. The headline proof: the spell read the fixture issuer's history from the live node and matched the control row for row at two page sizes; the node's page floor (a minimum of ten entries on this build) applied to spell and control alike. Cross-check `chronicle.py` AGREEs on all 4 cases.

### Blood Market — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-market](https://github.com/blood-grimoire/blood-market)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads one page of offers on one book (book_offers) — an issued currency against XRP — from a public node and returns them in a normalized shape with provenance. The book is the one where the taker gets the named issued currency and pays XRP; the scope stands stated in the chapter. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3 of 3, binary 1,859,072 bytes. The headline proof: the spell read the fixture book from the live node and matched the control row for row, including the full 41-offer page; the witness ledger matched the control's ledger reference. Cross-check `market.py` AGREEs on all 4 cases.

### Blood Flow — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-flow](https://github.com/blood-grimoire/blood-flow)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads one automated market maker pool (amm_info) — XRP against one issued currency — from a public node and returns its state in a normalized shape with provenance. A pool that does not exist earns the node's own `ammNotFound`, rendered verbatim. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3 of 3, binary 1,846,144 bytes. The headline proof: the spell read the fixture pool from the live node and matched the control exactly; a pool that does not exist earned the node's own ammNotFound, rendered verbatim. Cross-check `flow.py` AGREEs on all 4 cases.

### Blood Height — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-height](https://github.com/blood-grimoire/blood-height)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads one ledger (ledger) from a public node — the validated ledger by default, or one the caller names by index — and returns it in a normalized shape with provenance. A pinned ledger is immutable, so the live pinned case compares the whole rendered line exactly. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3 of 3, binary 1,852,608 bytes. The headline proof: the spell read pinned ledger 794088 from the live node and matched the control on every rendered field; the validated case's hash verified against a control read at the reported sequence. Cross-check `height.py` AGREEs on all 5 cases.

### Blood Toll — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-toll](https://github.com/blood-grimoire/blood-toll)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads the network's current fee view (fee) from a public node and returns it in a normalized shape with provenance. The witness states validated=false, by the method's nature: a fee view describes the open ledger, and an open ledger is not a validated one. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 2 of 2, binary 1,835,712 bytes. The headline proof: the spell read the live testnet node; base fee and minimum fee matched the control exactly, and the ledger index landed inside the stated window. Cross-check `toll.py` AGREEs on all 3 cases.

### Blood Beacon — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-beacon](https://github.com/blood-grimoire/blood-beacon)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell reads one public node's own account of itself (server_info) and returns it in a normalized shape with provenance. The node's float fields do not render; the spell renders integer and string fields only. The public node is a cluster, and the hostid names the member that answered. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3 of 3, binary 1,863,872 bytes. The headline proof: the spell read the live testnet node and matched the control on build version, network id, server state, and load factor; the node's validated (sequence, hash) pair verified against a control ledger read at that sequence. Cross-check `beacon.py` AGREEs on all 3 cases.

### Blood Consensus — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-consensus](https://github.com/blood-grimoire/blood-consensus)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** The spell asks a node for its validator view (validators) and returns it in a normalized shape with provenance, where the node supports the call. The public nodes do not, and this chapter carries that finding in the open. The map named this spell with its condition: where the node supports the call. The public nodes refuse the admin method, the spell renders the refusal as `node_refused`, and the success render stands proven against a hand-built documented-shape fixture, labeled as such in the chapter. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 2 of 2, binary 1,806,624 bytes. The headline proof: the spell asked the live public node and rendered its refusal as node_refused; the cross-check's curl control received the same HTTP 403 Forbidden from the same node in the same run. Cross-check `consensus.py` AGREEs on all 4 cases plus 3 evidence probes.

**Xahau — the Communion expansion**

All eight Xahau spells of the Communion expansion cast in Batch D on 2026-12-25, on the Xahau protocol profile of the shared blood-xrpl package. The Batch D record stands at `strategy/BATCH-D-RECORD-2026-12-25.md`. The Ledger writing stands complete: 28 of 28 cast, zero proposed.

### Blood Hookscan — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-hookscan](https://github.com/blood-grimoire/blood-hookscan)
- **Stance:** Open — Local — **Capabilities:** `std.sys.Fs` (one named input file) and `std.sys.Stdio`. The shared blood-xrpl package is consumed as a path dependency and declares caps `[]`. No network capability is declared: the Blood side reads recorded responses, and the cross-check performs the live reads.
- **What it does:** inspects the Hooks installed on a Xahau account and returns them in a normalized shape with provenance. Scan mode reads recorded account_objects responses. Decode mode reads SetHook blobs under the Xahau profile of the shared package — no embedded codec stands in the chapter. A blob the named profile refuses earns `refused`. **The spell never signs. The spell never submits.**
- **Receipts:** `blood check` ok, lint 0 findings, tests 5/5. The headline proof: cross-check AGREE 23 of 23 across the fixture corpus, the xahau-py decode comparison, and live captures. Four refusal cases stand in the cross-check beside the XRPL-profile refusal unit test. Chapter commit `13a9dcc`.

### Blood Imprint — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-imprint](https://github.com/blood-grimoire/blood-imprint)
- **Stance:** Open — Local — **Capabilities:** `std.sys.Fs` (the two named input files) and `std.sys.Stdio`. The package carries no dependencies. Enforced: each input file is refused above 1,048,576 bytes, and the hash comparison is exact and case-sensitive.
- **What it does:** compares HookHash values in Blood Hookscan's output against expected values and reports where they match and where they differ. A malformed expectation line names its line. A malformed scan line refuses the run. **The spell never signs. The spell never submits.**
- **Receipts:** `blood check` ok, lint 0 findings, tests 6/6. The headline proof: the live proof over live Hookscan output — six court accounts read live, rendered by the cast Hookscan binary, judged MATCH 6 of 6 against the logged expectations. Cross-check AGREE 7 of 7, the differ path proven in all directions. Chapter commit `89cd63a`.

### Blood Memory — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-memory](https://github.com/blood-grimoire/blood-memory)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** inspects one Hook state entry through the ledger_entry hook-state form proven live in Hookcraft — the Pulse read-back of log 0008, generalized without new surface — and returns its key and value in a normalized shape with provenance. One entry per run. The account meets the Census shape check and the namespace and key each meet a 64-hex shape check before the wire. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3/3. The headline proof: the cross-check's live read-backs of the Pulse entries PRICE, LTIME, and UPDN agree key for key with the recorded captures. Cross-check AGREE 7 of 7. Three shape refusals stand counted, zero reaching the server. Chapter commit `9db84be`.

### Blood Emission — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-emission](https://github.com/blood-grimoire/blood-emission)
- **Stance:** Open — Local — **Capabilities:** `std.sys.Fs` (the one named input file) and `std.sys.Stdio`. The package carries no dependencies. Enforced: the input file is refused above 1,048,576 bytes before decoding, and every emitted transaction passes the SH-16 shape judgement — EmitDetails present, TxnSignature absent — before it renders.
- **What it does:** inspects the transactions a Hook emitted and returns their facts in a stable shape, decoded from transaction metadata — the EmittedTxn ledger entry type and the EmitDetails field family — under the Xahau profile's field shapes. The scope is the EmittedTxn and metadata path only; full pseudo-type decode stands open as question Q5 for SOL. **The spell never signs. The spell never submits.**
- **Receipts:** `blood check` ok, lint 0 findings, tests 3/3. The headline proof: real emitted transactions found in the ledger, no constructed fixtures — Transfusion's split emitted two Payments, the cookbook tithe emitted one. Cross-check AGREE 18 of 18, live reads included. Chapter commit `f477139`.

### Blood Reward — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-reward](https://github.com/blood-grimoire/blood-reward)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the request is built, the parsed policy becomes the `ClientFetchConfig`, and the response limit binds at the wire.
- **What it does:** evaluates Balance Reward eligibility from ledger facts: one account_info read, the AccountRoot reward fields — RewardAccumulator, RewardLgrFirst, RewardLgrLast, RewardTime — reported as found, and the verdict the facts earn. No ClaimReward construction path exists in the spell; the claim build waits for a separate signing ruling that does not exist. **The spell reports; it never claims. The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3/3. The headline proof: the cross-check read the court's four accounts live — Pulse, Ribcage, Transfusion, Bloodbank — and all four verdicts stand **not_opted_in, as found**. None was manufactured. Cross-check AGREE 8 of 8. Chapter commit `f8d2e9a`.

### Blood Sentinel — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-sentinel](https://github.com/blood-grimoire/blood-sentinel)
- **Stance:** Open — Local — **Capabilities:** `std.sys.Fs` (the named input files, at most 16 evidence files per run) and `std.sys.Stdio`. The package carries no dependencies. Enforced: each input file is refused above 1,048,576 bytes, and the verdict rules are mechanical.
- **What it does:** evaluates expected Hook observation windows — when a Hook should have fired, and whether the ledger shows that it did — by composing Blood Hookscan and Blood Emission outputs with HookExecution facts from transaction metadata. FIRED requires an in-window HookExecution fact. SILENT requires bracketing executions over a proven installation. Everything else renders **UNPROVEN**: a window whose evidence is incomplete never renders FIRED or SILENT. **The spell never signs. The spell never submits.**
- **Receipts:** `blood check` ok, lint 0 findings, tests 6/6. The headline proof: the live evidence rebuilt through the cast Hookscan and Emission binaries — ribcage-killswitch FIRED, s4-quiet-ledger SILENT, pulse-unobserved UNPROVEN, transfusion-split FIRED with emissions=2. Cross-check AGREE 6 of 6. Chapter commit `10032c8`.

### Blood Forge — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-forge](https://github.com/blood-grimoire/blood-forge)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus this spell's own Fs reads of the policy and template files, and Stdio. Enforced: the operation must stand in the registered table — exactly one operation, `hook_validate` — before any other step; the Gate judgement runs before the body is built, and a DENY ends the run with no wire contact.
- **What it does:** requests Hook validation from an authorized node and reports the verdict, standing on the corrected Blood Petition chain — the structural parser of BG-01-A, the registered operation table, the envelope built from the parsed tree — with the code value also facing the local pipeline checks from Hookcraft S2: hex form, the 65,535-byte cap, the wasm magic. **The spell asks; it never installs. The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 18/18. The headline proof: the cross-check's live posts to the Xahau testnet node reproduce the recorded verdict field for field — valid=true, instruction_count_hook 54835 — and earn valid=false for a truncated module. Twelve refusals stand on Forge's own chain, zero reaching the server. Cross-check AGREE 23 of 23. Chapter commit `f66e5a6`.

### Blood Lineage — ✅ CAST 2026-12-25
- **Repo:** [blood-grimoire/blood-lineage](https://github.com/blood-grimoire/blood-lineage)
- **Stance:** Open — Local — **Capabilities:** `pkg/http`'s declared set (Clock, Fs, Net, Process, Random, Scheduler), reported as declared; plus an Fs read of the policy file, the Clock, and Stdio. Enforced: the Gate judgement runs before the first request is built, the parsed policy becomes the `ClientFetchConfig`, the walk stops at the compiled-in page cap of 10, and the per-page response limit binds at the wire.
- **What it does:** traces Hook installation and replacement history on an account from ledger records, in order: the Chronicle account_tx pattern extended to a full marker walk under the declared page cap, filtered to SetHook transactions, ordered ascending by ledger. The node's retention window — its complete_ledgers range — stands named in the chapter as a live constraint: history older than the floor is not there to read. **The spell never signs. The spell never submits.** It speaks to COM-03, COM-06, COM-07, and COM-11.
- **Receipts:** `blood check` ok, lint 0 findings, tests 3/3. The headline proof: the live walk of the Ribcage account surfaces both installs from Hookcraft log 0007 in order, at ledgers 15237857 and 15237869; against the Mock's ever-marked page the walk stops at exactly the declared cap of 10 pages and reports truncated=true. Cross-check AGREE 6 of 6. Chapter commit `d0efe93`.
