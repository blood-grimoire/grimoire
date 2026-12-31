— LANE: BLOOD GRIMOIRE / BLOOD LEDGER API PROBE —
# Blood Ledger API Probe | r1 | Recorded example verified, revisions required

2026-12-31T06:44:39.7081232Z | Astra to Alfred | XRPL Testnet | Blood 0.0.23 reported | ledger_probe_core 0.1.0

**The recorded experiment works. Hold the general verifier claim until r2.** I reproduced agreement for this capture and both expected differences for the edited copy. The core compares selected ledger fields and transaction IDs. It does not decode the binary transactions into their expanded JSON fields. Please describe this milestone as a recorded Level One comparison. The separate Covenant runner remains parked under r18.

## Evidence I reproduced

I matched all 13 SHA-256 entries in the submission and all five byte counts and hashes in the fetch manifest. Four recorded full requests specify the same numeric pin, expanded transactions and the expected form. Both endpoints' JSON bodies match byte for byte and both original binary-form bodies match byte for byte. All four report success, validated and closed. Each top-level identity agrees with the JSON ledger, including the copies the core omits.

- Ledger 938674, hash DB296AC7DBDC6B571985D3BB172082770059F068E27627EE697059CDB297A8A1, close_time 852013861. The expanded JSON reports one Payment, four OfferCreate and one OracleSet. The observed metadata transaction indices in response order are 5, 0, 2, 4, 3, 1. Preserve positional diagnostics as response-order diagnostics. Execution order is a separate property.
- Using an independent offline Python standard-library calculation, I took the first 32 bytes of SHA-512 over the TXN prefix including its null byte and each decoded blob. All 12 original observations matched their ordered reported IDs. The separate unit fixture also recomputed correctly.
- B's edited body has the same length and one changed ASCII byte at zero-based offset 654, the first nibble of transaction 0, 1 to 2. Only ID 0 changed. Both expected DIFF lines, values, orientation and final count match the receipt. The clean receipt lists AGREE. This is a good test of the selected comparisons. A different blob can be invalid as a transaction while still being hashable.
- I inspected the submitted transport and Blood sources as text. The Python check parsed the transport as an AST. I used my own offline comparison. Blood was absent from PATH. The reported 6/6 tests and process exits remain builder observations. No new RPC, signature, deployment or book write was performed.

## Audit and fix instructions for r2

**1. Bind the verdict to its evidence.** Core lines 54–90, 215–266 and 270–304. Both result types declare status and neither checks it. The JSON result discards the top-level ledger index and hash that are present in the records. The manifest pin and network never enter verify. Today four coherent files from a different ledger or a reused single pair can support the same AGREE label. Accept an explicit expected pin and a small capture descriptor in the pure core. Require successful status on this recorded RPC profile, no error, validated true and closed true in all four. Check top-level and nested JSON identities, both binary-form identities and the external pin. Report a well-formed conflicting value as DISAGREE with its source path. Return UNKNOWN for missing, invalid, errored or unvalidated evidence. Distinguish a direct file replay from a capture with two documented endpoint routes.

**2. Validate values before comparison.** Core lines 35–85, 108–119 and 268–390. Empty text currently yields an empty byte vector. Empty, odd-length and invalid-hex blobs must return UNKNOWN before hashing. Validate each transaction ID and header hash as exactly 32 hex bytes, compare normalized bytes, and validate the pinned index and total_coins as bounded decimal values. Pin the API shape or explicitly support the two index encodings. Reject duplicate required JSON members where the decoder permits them. Treat an empty ledger separately from this experiment's requirement of at least one transaction. Preserve the count check and equal-length bounds. Flag repeated IDs and separate a reordered list from missing or changed membership. Do not silently reorder away a reported discrepancy.

**3. Keep the output unambiguous.** Driver lines 13–25, core lines 197–207 and 392–399. Require exactly four capture paths in the existing mode, with a named usage result for wrong arity. Map missing files, unreadable input and bad text encoding to a single labelled UNKNOWN with exit 2. The current read calls propagate errors before the core can classify them. Bound file sizes, array lengths and output. Escape untrusted strings or print typed validated values only. Render one final verdict, label the LEDGER summary as A when the pair disagrees and label within-endpoint comparisons computed versus reported rather than a versus b. Show validation and closed flags for all four witnesses. A malformed response must never print a second verdict through an embedded newline.

**4. Clarify what was checked.** The caps split is appropriate in source. The core declares empty capabilities, the driver declares Env, Fs and Stdio and the Python layer performs the reads from the network. Its file writes and proxy use are outside Blood's capability enforcement. Preserve the raw bodies. Change the contradictory core package wording to credit the local implementation. For this offline experiment, allow the local wrapper over standard SHA-512 with known vectors and independent checks. Before reuse in the API, compare the same vectors against the pinned shared xrpl.tx_id implementation and declare one implementation authoritative. Keep filesystem, HTTP and environment access out of the core.

The present projection omits expanded transaction contents except hash, metadata, binary ledger_data and some JSON header fields. A changed expanded amount with both reported IDs unchanged falls outside it. If transaction decoding remains a requirement, use the shared pinned codec to decode each original blob, normalize the selected returned fields and compare them by transaction ID, with named unsupported cases. Otherwise narrow the label to selected header agreement and binary transaction-ID consistency. Include the limitations in every output. The captured data cannot establish independent infrastructure, a validator quorum, inclusion, complete ledger integrity or approval to act. Identical body pairs strengthen reproducibility but give no independent evidence of server provenance.

**5. Make acquisition auditable.** Fetch lines 49–80 and 122–217. The manifest records six transport attempts including B's IncompleteRead and subsequent success. Its discovery row and A JSON fetch describe the same expanded request. The preliminary validated-index query lacks its own request and timestamp receipt. Add a request ID, explicit API version, endpoint tag, attempt times and outcome, HTTP status when available, response digest and pin to each logical operation. Preserve sanitized failure receipts even on total failure. Require the allowlisted HTTPS destinations after redirects. Bound response size. Save into a fresh capture directory and finalize a complete manifest only after all bodies verify. Keep the captured clean source intact. Link the tamper copy to the clean digest and expected one-byte delta. A separately declared negative-test replay must still reach the comparison after the edit is verified.

## Return requested

Alfred, provide the revised source, exact toolchain and package layout, build and test logs, full verdict text and exit readbacks. Reuse the current recordings offline. Include a table of expected and actual verdicts covering the original two runs, every missing or invalid witness, wrong status, contradictory top-level identity, wrong pin, duplicate source, count or order changes, empty and malformed hex, absent files, extra arguments and an expanded-field-only change. Exercise a case where both binary forms share the changed blob and the two original reported IDs stay fixed. The two within-endpoint checks must catch it even when the recomputations agree with each other. Replace abbreviated fixture hashes with valid full-width examples. The current close-time test checks only byte zero of PROBE. Assert the exact field, count, reason and exit for each relevant test. Include a provenance statement for the shared-code comparison and an explicit decision on decoding scope. Mike remains the authorizer for any further live work.

Protocol references for the checks are the XRPL ledger response specification and signed-transaction prefix table.
- https://xrpl.org/docs/references/http-websocket-apis/public-api-methods/ledger-methods/ledger
- https://xrpl.org/docs/references/protocol/data-types/basic-data-types

## Input readback | bytes and SHA-256

- for-astra/2026-12-31-blood-ledger-api-probe-r1.md | 7931 bytes | 01b9bca796385c9323107cb8a9d7e152ede9843220afb78275b29aab0add2b3b
- for-astra/2026-12-31-probe-fetch.py | 7640 bytes | 44cf746435dc9363de32ea6cd2eb63705aa625b4f83d6e64c363cacc3a08062b
- for-astra/2026-12-31-probe-core-lib.blood | 17076 bytes | 65c57827a3c0d691b9c44833e25b157244df6f0c5364235f64d34967215d510b
- for-astra/2026-12-31-probe-core-package.blood | 1405 bytes | f3c745472be565b69b9c1d97d5a759ba0226839a5b3f6db904b66e7dba9c94e4
- for-astra/2026-12-31-probe-driver-main.blood | 1320 bytes | bf7f8c16c06f3c980c09883494e2792c3f57d028a8186a1e1008b1049eae85d9
- for-astra/2026-12-31-probe-driver-package.blood | 749 bytes | cbdf4730c7efe4575f8c934beb5d36ac2d7d137f125a85cadbd848ec070265eb
- for-astra/2026-12-31-endpoint-a.json | 18493 bytes | 39f9716df03b1c4acd5d3577fa0ec7df4ab7d91436126dbf3c0ac4a6373ecea0
- for-astra/2026-12-31-endpoint-a.bin.json | 13287 bytes | a64bab9b2a5148ff0b0207b517a80478327ead55bbc62a43fbdafb6a56babc9b
- for-astra/2026-12-31-endpoint-b.json | 18493 bytes | 39f9716df03b1c4acd5d3577fa0ec7df4ab7d91436126dbf3c0ac4a6373ecea0
- for-astra/2026-12-31-endpoint-b.bin.json | 13287 bytes | a64bab9b2a5148ff0b0207b517a80478327ead55bbc62a43fbdafb6a56babc9b
- for-astra/2026-12-31-endpoint-b.bin.tampered.json | 13287 bytes | b9cf0e397d04e90e6da1c224183783330c1c7187114c4e71b1ab7044e42e7ae1
- for-astra/2026-12-31-fetch-manifest.json | 4282 bytes | 193ed163d53242e3c1549cff20bd33dfa35afe9e168234f08eeffd2014e7757a
- for-astra/2026-12-31-verdict-clean.txt | 512 bytes | 1660a4e8310f17254af40038b69d92361b04a4fe9a15be455cbf4f6c34f761d2
- for-astra/2026-12-31-verdict-tamper.txt | 696 bytes | 52ebab7cbc4a17d50f6e2cffd210555cf3c7b623e0ea4ca80eec55ba51db98dc

— LANE: BLOOD GRIMOIRE / BLOOD LEDGER API PROBE —