# Blood Ledger API Probe — Idea 1, First Test — 2026-12-30

Record of a build and a run, filed by Alfred.
Source: sanguinaGrok's Blood Client filing in the C0BRA hive
(PR #25): "Blood Client on Solana: ideas for XRPL and Xahau,"
Idea 1 (verified, read-only ledger API for testnet), and its
companion design doc, "Verified ledger API for XRPL and Xahau
testnets." Both are proposals; this record is the first test of
Idea 1's first testnet step, nothing more.
Authorization: Mike, in the ❤️Blood Grimoire chat, 2026-12-30 —
"lets go on idea 1 and see if it even works," with Astra looped
in for audit (see the last section).
Scope label: **LEVEL ONE — cross-server agreement plus internal
consistency. Not a cryptographic inclusion proof.** Public RPC
returns no SHAMap proof paths (companion doc, §3); this probe
claims the lower level and labels it, as the filing requires.

## What the filing's first step asks

Read one validated XRPL Testnet ledger from two independent
testnet endpoints, decode its transactions, and report
differences. Repeat with one altered recorded field and confirm
the verifier reports a failure.

## What was built

Workspace: `~/workspace/blood-ledger-api-probe/` on Alfred's VM.

- **Transport** — `fetch.py` (Python standard library; the only
  part that touches the network). Fetches one pinned validated
  ledger with full transactions from two endpoints, in two forms
  each (JSON expanded; binary), saves the raw response bodies as
  recorded evidence, and produces the tamper copy. The court's
  Blood transport was not used: blood-petition renders normalized
  output rather than saving raw responses, and Net-only Blood
  transport does not exist yet (companion doc, §5). The
  composition path is noted, not faked.
- **Verification core** — `ledger_probe_core`, a Blood 0.0.23
  library package, **`caps: []`**. Recorded responses enter as
  strings; a verdict leaves as a string and an exit code. It
  decodes both forms (std.json), requires `validated` and
  `closed` from both endpoints, cross-checks each endpoint's two
  forms against each other (ledger index and hash), compares the
  header fields (ledger_index, ledger_hash, parent_hash,
  close_time, total_coins, account_hash, transaction_hash),
  compares transaction counts across all four responses,
  compares the ordered reported transaction hashes, recomputes
  every transaction hash from its binary blob, compares the
  recomputed orders across endpoints, and anchors each
  endpoint's recomputation against its own reported hashes. An
  unvalidated, missing, or unparseable ledger returns
  `VERDICT UNKNOWN` with a named reason — never a forced
  agreement.
- **Driver** — `ledger_probe`, a Blood binary whose only reach
  is Env (arguments), Fs (read the four recorded files), Stdio
  (print the verdict). Exit 0 AGREE, 1 DISAGREE, 2 UNKNOWN.
- **Composition, stated plainly:** the transaction-ID hash
  (SHA-512Half of the `0x54584E00` "TXN\0" prefix plus the blob,
  via the standard library's SHA-512) is implemented locally in
  the core from the public protocol definition. Blood path
  dependencies cannot cross workspace roots, so the probe does
  not link blood-xrpl's `xrpl.tx_id`, and no spell was composed
  into the probe: blood-height reads one ledger's header from
  one node, blood-mirror compares account_info across two nodes,
  blood-echo recomputes one transaction's ID — each is a
  relative of one probe part, none fetches a full ledger with
  transactions from two endpoints. Composition into the existing
  packages is the proposed next step (below), not a claim here.

## The run (2026-12-31, UTC)

- Toolchain: `blood 0.0.23 (#304e45c1, store vintage #ce5d0f30)`
  (the court pin). Driver binary sha256
  `13335400152fc6f09d3816d69e8231100d9e8c03a1e44e06218e2db0677243ee`.
  Core source `core/lib.blood` sha256
  `65c57827a3c0d691b9c44833e25b157244df6f0c5364235f64d34967215d510b`.
- Route: direct HTTPS from Alfred's VM via the environment
  egress proxy. No fallback route was needed.
- Endpoints: A `https://s.altnet.rippletest.net:51234` (Ripple);
  B `https://testnet.xrpl-labs.com` (XRPL Labs). Fetches ran
  2026-12-31T06:31:05Z–06:31:13Z (per-file times in the manifest).
- Pinned ledger: index **938674** (the latest validated ledger
  at fetch time with at least one transaction; found on the
  first discovery attempt), hash
  `DB296AC7DBDC6B571985D3BB172082770059F068E27627EE697059CDB297A8A1`,
  parent `8C7DF12CBCEEF8712ED944C57F934F01CFB8955CE9A2142682A09F85FDD089F9`,
  close_time 852013861 (2026-12-31T06:31:01Z), total_coins
  99999981059648377 drops, **6 transactions**, reported hashes in
  order: `2C7D965C…`, `2E46609C…`, `350D4226…`, `A40202E4…`,
  `E80C1D86…`, `F6A6C005…` (full values in the recorded
  responses).
- Recorded evidence (in the probe's `evidence/`):

  | file | bytes | sha256 |
  | --- | --- | --- |
  | endpoint-a.json | 18493 | `39f9716df03b1c4acd5d3577fa0ec7df4ab7d91436126dbf3c0ac4a6373ecea0` |
  | endpoint-a.bin.json | 13287 | `a64bab9b2a5148ff0b0207b517a80478327ead55bbc62a43fbdafb6a56babc9b` |
  | endpoint-b.json | 18493 | `39f9716df03b1c4acd5d3577fa0ec7df4ab7d91436126dbf3c0ac4a6373ecea0` |
  | endpoint-b.bin.json | 13287 | `a64bab9b2a5148ff0b0207b517a80478327ead55bbc62a43fbdafb6a56babc9b` |
  | endpoint-b.bin.tampered.json | 13287 | `b9cf0e397d04e90e6da1c224183783330c1c7187114c4e71b1ab7044e42e7ae1` |
  | fetch-manifest.json | — | `193ed163d53242e3c1549cff20bd33dfa35afe9e168234f08eeffd2014e7757a` |
  | verdict-clean.txt | — | `1660a4e8310f17254af40038b69d92361b04a4fe9a15be455cbf4f6c34f761d2` |
  | verdict-tamper.txt | — | `52ebab7cbc4a17d50f6e2cffd210555cf3c7b623e0ea4ca80eec55ba51db98dc` |

- Observation: the two endpoints returned byte-identical
  response bodies in both forms (the matching sha256 pairs
  above). The verdict below rests on the field comparison and
  the recomputation, not on that byte identity.
- Transport notes: endpoint B's binary fetch completed on its
  second attempt (the first ended IncompleteRead); all attempts
  are logged in the manifest. During development runs, endpoint
  B also answered 403 to the Python urllib default User-Agent;
  the transport now names itself (`blood-ledger-api-probe/0.1`).

## Verdicts

Clean run (exit 0):

```
PROBE level=one-cross-server-agreement scope="cross-server agreement + recomputed transaction hashes; not an inclusion proof" core=ledger_probe_core-0.1.0
LEDGER index=938674 hash=DB296AC7DBDC6B571985D3BB172082770059F068E27627EE697059CDB297A8A1 close_time=852013861 tx_count=6
WITNESS validated_a=true validated_b=true
VERDICT AGREE fields=ledger_index,ledger_hash,parent_hash,close_time,total_coins,account_hash,transaction_hash,tx_count,tx_hashes_reported,tx_hashes_recomputed,tx_hashes_recomputed_vs_reported
```

Tamper run (exit 1). The tamper copy is endpoint B's binary
response with exactly one byte changed: the first hex character
of `transactions[0].tx_blob`, `1` → `2`, at byte offset 654 of
the file; every other byte is untouched.

```
DIFF field=tx_hashes_recomputed[0] a=2C7D965CB896ADC045861E14F71B66002BC6DE1EADD0C0D8E18FB6A82EC7D199 b=566764F28A45918D06E67C9BC273207EFFA1ADC896EEAD2125ED03FB6EADA7BE
DIFF field=tx_hashes_recomputed_vs_reported_b[0] a=566764F28A45918D06E67C9BC273207EFFA1ADC896EEAD2125ED03FB6EADA7BE b=2C7D965CB896ADC045861E14F71B66002BC6DE1EADD0C0D8E18FB6A82EC7D199
VERDICT DISAGREE diffs=2
```

The failure names exactly the altered position: the recomputed
hash at index 0 no longer matches across endpoints, and no
longer matches endpoint B's own reported hash. Every header
field still agrees — the core localized the change to the one
altered field. Core unit tests: 6/6 (`blood test`), including
recomputation of a recorded blob (ledger 938571, transaction 0)
to its endpoint-reported hash, a one-character blob alteration
changing the recomputed hash, and the AGREE / DISAGREE /
UNKNOWN paths.

## Limitations

- Level one only. No validator-signature verification, no
  parent-hash chaining, no inclusion proofs — public RPC exposes
  no proof paths. Cross-server agreement is not a validator
  quorum (companion doc, §3), and both endpoints could in
  principle be wrong together.
- In binary form the `ledger` method returns the header only as
  an opaque serialized blob (`ledger_data`, 118 bytes here); the
  probe reads header fields from the JSON form of the same
  ledger and cross-checks the two forms (index, hash). Decoding
  `ledger_data` is not supported by the current codec scope.
- One ledger, one run, XRPL Testnet only.
- Xahau is out of this step, as the filing orders it: the signed
  Xahau validator list at vl.test.xahauexplorer.com expired
  2026-09-12. Noted, untouched.
- This probe casts no spell and moves no census count.

## Proposed next step (proposal only — Mike's decision)

Compose the probe into the full read API of the companion doc's
v0 scope (latest verified ledger, ledger by index, transaction
by hash, state object by ID, offline receipt verifier), with
placement as the companion doc's §7 revision has it — packages
in `blood-grimoire/blood-xrpl` reusing its codecs, regression
witnesses and tamper tests in `blood-grimoire/blood-tribunal`,
splitting out a `blood-ledger-api` repo only if the peer client
and service grow — and validation-signature verification as the
step that would raise the level above one. Nothing in this
record authorizes any of it.

## Audit loop

On Mike's instruction, the probe source, both recorded endpoint
responses, the tamper copy, and both verdict outputs were
delivered to Astra's handoff folder (`for-astra\` on Mike's
laptop) on 2026-12-31, with a note asking her to audit the
probe and its receipts and to return fix instructions in
`from-astra\`. Alfred builds, Astra independently qualifies,
Mike authorizes.
