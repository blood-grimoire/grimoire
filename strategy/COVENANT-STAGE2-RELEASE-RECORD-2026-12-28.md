# Covenant Framework — Stage 2 Release Record (Offline Implementation)

**Date:** 2026-12-28
**Released by:** Mike Mingucci, in the Blood Grimoire chat, 2026-12-28 20:56 PT — by tapping the option "Release Stage 2 — file the release decision on DR-01's text" and confirming in text, against Alfred's message stating the exact terms recorded below.
**Governing revision:** `covspec-0.4.1`

As with the v0.4 adoption, this release is recorded outside the specification and design bytes; every bound file stands unchanged.

## The decision

Mike **releases Stage 2 — the confined offline implementation** — under the accepted **DR-01 authorization text**: the final authorization text at DR-01 of the Stage 2 design addendum, incorporating the scope additions D2-S01..S04. DR-01 was **ACCEPTED and CLOSED** by Astra's confined design closure review and was not reopened by any later review; this record does not modify DR-01 or any bound artifact.

The release rests on Astra's final confined closure review (received 2026-12-28; filed verbatim in the book as `strategy/ASTRA-COVENANT-STAGE2-DESIGN-CLOSURE-FINAL-2026-12-28.md`): **CLEAR — DESIGN CLOSURE** — DR2-F04, DR3-F02, and DR3-F03 all **CLOSED**, cumulative design residuals **13/13 CLOSED**, zero new blockers, no further design correction round required, and Stage 2 recorded as **eligible for Mike's separate release decision**. This record is that decision. Astra's review granted no implementation authority itself; the authority granted here is Mike's, on the terms below.

## What the release is bound to

### The governing specification set (`covspec-0.4.1`, adopted @ `8fc48ca`)

The five artifacts enumerated by the COVREV1 entry (entry: 746 bytes; entry digest `a1acec7a2195bc83eb5c748527e5dd2830c7cecbec061f694f541c97e5d40f2e`, **FROZEN** at adoption; the entry's canonical bytes and digest were re-verified against the filed fixtures before this record was written):

| # | Artifact | Bytes | sha256 |
|---|---|---|---|
| (a) | `strategy/COVENANT-FRAMEWORK-SPEC-v0.3.md` (accepted specification v0.3, book `4e0019a`) | 107,947 | `67f96b3c12ec6e5a4dd80f79ca4083d9ba8a9c44f1988600414f0b7c46e0083f` |
| (b) | `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-DRAFT.md` (v0.4 draft, book `1f9ae3e`) | 53,252 | `60ca19b371746b53995ad852d4a6400214d2e957434b0236cacf2af9356a818f` |
| (c) | `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-CORRECTED-DRAFT.md` (v0.4 corrected draft, book `f353e9b`) | 59,884 | `6e14fdb4663e2e6e70f51505ad9ce3b10d4792dd9a565305c7c9af128bce5766` |
| (d) | `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-INTEGRATION-DRAFT.md` (v0.4 integration draft, book `f64dede`) | 37,438 | `9532727d0ddb102f9152201932b8650046e92f5de2f38a81f8d330ae9ec52c2a` |
| (e) | `strategy/COVENANT-FRAMEWORK-SPEC-v0.4-CLOSURE-DRAFT.md` (v0.4 closure draft, book `edb18af`) | 38,842 | `86b0fd1f25f8d9c22eec1f12ee967fb051670f6cd7a56f1a42a385fa8c91bec2` |

Companion fixtures, part of the adopted set: `strategy/COVENANT-APPROVAL-FIXTURES-v0.4-CLOSURE-DRAFT.md` — 40,114 bytes, sha256 `2071bfb7013129b4c9a091d83890cd1bb81fea8a50233858dab64c426c45b99e`.

### The accepted Stage 2 design records

| Artifact | Bytes | sha256 | Book |
|---|---|---|---|
| `strategy/COVENANT-STAGE2-DESIGN-REVIEW-PACKAGE-DRAFT-2026-12-28.md` (design-review package; §1 scope text) | 54,812 | `6c774a7091a875f226798e1dfcb4349d5731de49a0f4c8fd8c2d21109015aae3` | `d7598cd` |
| `strategy/COVENANT-STAGE2-DESIGN-ADDENDUM-DRAFT-2026-12-28.md` (design addendum, DR-01..DR-05) | 75,927 | `fb042eb7ec52fd5faed51a3336f66b393b2a114b82b16fde79ec87d267a72651` | `c2bba05` |
| `strategy/COVENANT-STAGE2-DESIGN-CORRECTION-RECORD-DRAFT-2026-12-28.md` (confined correction record) | 63,788 | `b4a0bf73aae0c45ac82bb8519bde58fc3891bedbc9cc4a5af86cbf495ac5277e` | `18ed162` |
| `strategy/COVENANT-STAGE2-CLOSURE-PACKAGE-DRAFT-2026-12-28.md` (three-correction closure package) | 30,872 | `46419faf702ddca5a34c0d9dd9bfc2693498c01464b41d2df513c11335266b35` | `76ddcd4` |

Every byte count and digest in both tables was re-verified against the filed files before this record was written; all matched.

### Astra's Stage 2 design review series

| Review | Filed as | Book |
|---|---|---|
| Stage 2 design review — REVISE — BOUNDED | `strategy/ASTRA-COVENANT-STAGE2-DESIGN-REVIEW-2026-12-28.md` (34,889 bytes, sha256 `9aa230755ced906f68b633bbb96c2e578275c02ad347e2ad834fed17c05516b9`) | `cd35021` |
| Confined design closure review — REVISE — TARGETED (DR-01 ACCEPTED and CLOSED) | `strategy/ASTRA-COVENANT-STAGE2-DESIGN-CLOSURE-2026-12-28.md` (31,382 bytes, sha256 `a27b311957d5c529291136d3e04ace1b0367b2ded00e5453ea9440df3e75f6f8`) | `ca0c852` |
| Confined correction review — REVISE — CONFINED (10/13 closed) | `strategy/ASTRA-COVENANT-STAGE2-CORRECTION-REVIEW-2026-12-28.md` (27,509 bytes, sha256 `fdca82a7fa1d5effb96aa197b0407d53358f1d2065d0c3c5fcb101f1e064291a`) | `29e7e33` |
| Final confined closure review — **CLEAR — DESIGN CLOSURE (13/13)** | `strategy/ASTRA-COVENANT-STAGE2-DESIGN-CLOSURE-FINAL-2026-12-28.md` (16,291 bytes, sha256 `86363320d5b17371ec0fe20a1ba320f11427edfbe64e4c2c914afd311ad34f23`) | `690db41` |

## Implementation obligations carried from the design review series

The implementation released by this record is bound by the implementation obligations recorded across the full design review series, as they stand in the four filed reviews. The final closure review's clarifications are recorded here expressly, so they are not lost:

- The floor recovery basis must establish continuity through the **latest protected authority position**; agreement among consumer continuity notes is not by itself an independently authenticated recovery basis.
- The interruption interval **after floor synchronization but before acknowledgment** is inside the tested failure model: the protected position must survive it without being discarded, advanced twice, or yielding a second action permission.
- An **incomplete or invalid final floor record suspends authority** until continuity is established under the floor recovery rule; it is not assumed never to have been authoritative.
- The **current floor position is authenticated** through the manifest-bound floor keeper identity and its acknowledgment mechanism; a cached or caller-supplied floor record alone establishes nothing.
- The launcher identifies the **exact process instance** — a process ID alone is insufficient, because the operating system can reuse it — and establishes that no surviving process or inherited channel can act on a previous claimant's permission.
- Operator documentation must state that **an emergency stop is not a recall mechanism** for an operation that already crossed the release boundary.
- **Stage 3 examines the real enforcement mechanisms**; mocked process termination and simulated storage failures alone do not establish the guarantees, and the failure model actually tested is reported as such.
- The codec-only construction (DR4-F01, option 1) must be **reproduced by the builder and the independent qualifier** with the complete applicable codec battery; the six-vector feasibility differential is builder-reported evidence, not qualification, and the reported local xrpl-py version discrepancy (5.2.0 installed vs 5.2.2 pinned) remains visible until the candidate environment is pinned and verified.

## Scope granted

Only the confined offline implementation profile of DR-01: the eight in-scope areas of the design-review package §1, as corrected by the design addendum, the confined correction record, and the closure package:

1. The approval tool (COV-ATH-07 as restated), including the display contract and the display clarification recorded with the v0.4 adoption.
2. The credential lifecycle (COV-ATH-05, COV-ENV-15), exercised only with non-operational test credentials under the accepted custody shape.
3. The issuance lifecycle (COV-ENV-17), with the adopted ordinary-revocation / T3-closure distinction as corrected.
4. The offline signer candidate (COV-SGN-10/11/12/14/15), holding test keys only, in isolated custody, its output releasable only inside the offline harness.
5. The transaction layer (§7 and Annex TXN-A): the codec-only artifact constructed from the pinned upstream package (DR4-F01 option 1), the R1–R5 chain, and byte-exact reproduction evidence under COV-A33.
6. The verifier/boundary exercised against the real profile, including both directions of profile isolation.
7. The observation/freshness mechanism (COV-POL-23), exercised against recorded and synthetic observations only.
8. The offline acceptance battery, with tallies reported with their provenance and NOT RUN items recorded as such.

Execution is **enforced offline** (D2-S01). Credentials are **laboratory credentials only** (D2-S02). The build follows the accepted internal sequence **2A–2F**; milestone **2B is exercised first on inert action tokens**, and the first exercise runs at **one active operation**, concurrency rising only when the basic interruption behavior works at one.

## Express exclusions — unchanged

This release does **NOT** authorize:

- Live signing on any network, or any ledger submission.
- Operational credentials of any class; imported private keys; any association with funded operational accounts.
- Network clients or live endpoints inside the candidate.
- Deployment of anything, anywhere.
- Any change to MCP authorizations.
- Any change to the adopted specification bytes or to the bound design records.
- Any modification of the Phase 1 baseline: `blood-grimoire/covenant-framework` @ `80eb806` is preserved **IMMUTABLE** (D2-S03); reuse is by reviewed copying into the separately rooted candidate only, and the synthetic provider is never a selectable component inside the real-profile candidate.

## Endpoint of this release (D2-S04)

- This release is **revocable by Mike at any time**.
- It **ends when the candidate and its evidence package are filed for Stage 3 consideration**.
- **Material departures** from the bound design require a **separate decision**; they are not covered by this release.
- **No operational maintenance or activation tail** follows this release. A post-filing correction is a new candidate with a new manifest identity, never a quiet edit.

## Gate state after this record

- Stage 1 — specification adoption: **COMPLETE** (`covspec-0.4.1` governing).
- Stage 2 — design: **CLEAR** (13/13 design residuals closed).
- Stage 2 — offline implementation: **RELEASED** (this record; confined offline profile only).
- Stage 3 — independent qualification: **HOLD** (requires its own separate authorization).
- Stage 4 — testnet signing activation: **NOT AUTHORIZED.**
- Stage 5 — mainnet operation: **NOT AUTHORIZED** (excluded under the current profile).
- Additional MCP authorizations: **NONE.**

## What this release does NOT mean

Design closure is not proof of security, and this release is not qualification: nothing here certifies that the implementation enforces the accepted design — that is Stage 3's question, under its own authorization, against the real mechanisms. A successful implementation under this release grants no testnet or mainnet authority, no signing-service operation, and no agent-door activation. The release decision belongs to Mike; the design campaign that made it eligible — package, addendum, correction record, closure package, and Astra's four reviews — is concluded with this record.
