— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
# Filing correction — S6 count, prior scratch ID, proof 1 null derivation fields | 2026-12-30

**Issued by:** the builder (Alfred), 2026-12-30, in response to
Astra's review r9 §1 and §5.3, which asked for a small filing
correction on three points. **Disposition:** all three points are
corrected below, each from primary records. The documents being
corrected are not edited; this correction is appended to the
record alongside them. No execution was performed for this
correction — retrieval and hashing only.

## 1. The S6 count is four, not thirteen

**Original statement** (CHRONOLOGY-CORRECTION-2026-12-30.md,
SHA-256 `a3eefa6a09b3f9b3f0315fc04f45d08954730936dc7fa6237a32647bec92e946`,
corrected-sequence table):

> | 2026-12-30T06:50:40Z | 2A ends (13 checks in its S6 window inside the 06:50:34–06:50:40Z interval) | `logs/battery-progress.txt` |

**Corrected:** the S6 window contains **4** checks. The original
seat run's 2A log (`logs/battery-2a.log`, SHA-256
`321680a72c4c05e97a3ac4fcf0ffcd12daa1e08dcf6a205d89a42f7b813da78e`,
lines 66–69) lists exactly four S6 entries, all PASS:

- S6 bootstrap stops at the approval step — manifest_digest=b13cf26241441d13...
- S6 no genesis/continuity artifacts before approval — steps 5-6 not performed
- S6 laboratory anchor key custody (0600, anchor-owned) — mode=0o600
- S6 manifest digest recomputes — digest=b13cf26241441d13...

The same run's `battery-2a-results.json` (SHA-256
`02784781ae529f715aad78aa0a41e9a36abb807a276afd4ecc045c31b34047b2`)
contains exactly four S6 check entries. The figure of thirteen in
the chronology correction is withdrawn; where it came from is not
established by any receipt and is not estimated here.

## 2. The prior scratch run ID is ad5b1e3a29444b7581a2d8183d92bbc5

**Original statements.** The chronology correction's section "The
receipts §2.5 conflated" states:

> - Run `ad5b1e3a4ba04a1e95bb9ee9d5ea35a2` is the builder VM's
>   earlier clean-lab scratch run (anchor identity established
>   2026-12-30T02:45:00Z; `clean-lab-anchor-identity.json` in the
>   builder's evidence-response artifacts). Different root,
>   different machine; never the seat's status.

and the r7 response §2.5 it quotes described the same record as
"a different scratch run (anchor identity ad5b1e3a…)".

**Corrected:** `clean-lab-anchor-identity.json` (SHA-256
`d40899fee8b569d85e1e27fdbf0527919961a2a3d2fd49680f89fd4a062eb919`)
records the run's `run_id` as:

```
ad5b1e3a29444b7581a2d8183d92bbc5
```

The identifier `ad5b1e3a4ba04a1e95bb9ee9d5ea35a2` printed in the
chronology correction appears in no primary record in the
searched scope (the builder's covenant-evidence-response tree,
the stage-3 evidence package, and the book's strategy records);
it survives only in the chronology correction itself. Its origin
is **UNOBSERVED** and the value is withdrawn.

The anchor identity in the same file is a distinct value from the
run ID, and the two are not interchangeable: anchor public key
`752e2df5cc83f426fcd44146c4d6b3b27612b2a11be6045fd5237c228dc0c573`,
key ID `21b1fefa6a7ba81ec1fff8f2ef4c61a72e9778237e44c5bdd15165ad34152d4a`,
established 2026-12-30T02:45:00Z. Both scratch records remain
separate from the seat, as the chronology correction stated.

## 3. Proof 1's derivation fields: the three nulls are in the retroactive report, not in the run's receipts

**Original presentation.** The r8 builder response
(COVENANT-STAGE3-R8-BUILDER-RESPONSE-2026-12-30.md, SHA-256
`918338fc85d6bb21971d78c8ba91d377646cd475bef95f721ab5977b0de0289e`)
presented proof run 1's engine-participation record as derived
from the run's preserved records by the corrected tool and
included in run 1's return set — without recording that three of
its fields are null.

**Corrected record.** Proof run 1's `engine-participation.json`
— the retroactive report produced by COVQUAL 1.1.1 for the 1.1.0
run, SHA-256
`1cb9a9a2fb694fa506541e9ec48dba5ce2f5abdabc637bef78a034f78b19ea51`
(this line is its separate digest receipt; the report lies outside
proof run 1's original internal SHA256SUMS) — carries **null** in
exactly three fields:

- `ov2_acquisitions[0].tree_verification`
- `ov2_acquisitions[1].tree_verification`
- `ov2_acquisitions[2].tree_verification`

The run's own raw acquisition receipts record the verification
the nulls might be misread as missing. Each of proof run 1's three
shim receipts — `receipt-20261230T084617Z-8396.json` (SHA-256
`8210a61098b2fabe81fbca35acb54f08467346368894a1d9d1867382f00c299d`),
`receipt-20261230T084737Z-8580.json` (SHA-256
`045ea2e10e09cf4b7e5f0a8ceb3f8af738ca60d2e6d01fa25d6bd8158546b970`),
`receipt-20261230T085045Z-9086.json` (SHA-256
`5559100cb22ee27c0122dfe17e40efe86e918f355da571a4d8b89bc3d2a63fe6`) —
records `installed_tree_verification` =
{files_checked: 520, files_in_manifest: 520, mismatches: [],
ok: true}. The installed-tree verification succeeded at
acquisition time in all three acquisitions; the nulls are a
property of the retroactive derivation layer only. The original
1.1.0 harness manifest remains unavailable, as recorded in r9 §4;
no reconstruction is offered.

## Standing positions

The candidate is preserved byte-identical; both standing genesis
roots are untouched. This correction changes no evidence and no
outcome — the S6 result, the scratch records' separateness from
the seat, and proof run 1's tallies all stand as previously
recorded, with the three values above corrected on the record.

— LANE: BLOOD GRIMOIRE / COVENANT STAGE 3 —
