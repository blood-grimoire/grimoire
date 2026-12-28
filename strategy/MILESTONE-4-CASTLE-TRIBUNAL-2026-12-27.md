# Milestone 4 — Castle and Tribunal evidence

**Date:** 2026-12-27. **Authority:** Mike's conveyor ruling
(2026-12-27 17:33 PT — when a task completes, name and start the
next) and his green light of 2026-12-27 19:45 PT for whatever is
next on the list. **Scope discipline:** this milestone's
buildable scope only. Its gated endpoints — the refund, the
publication of the rules, the sending of the review request,
the opening decision — were **prepared, never executed**.

**Headline state, stated before the detail:** the Tribunal
transition-conformance comparison (Package A) is **complete**
and the sound Blood model's labeled transition relation matches
the TLC reference **exactly** under the shared canonical
encoding; the Castle page correction (Package D) is **shipped —
awaiting Mike's tap-through**; the refund decision package
(Package B), the rules-of-engagement draft (Package C), and the
checklist residuals assessment with the independent-review
request package (Package E) are **prepared and on the record**.
**No bait opened. No refund moved. Nothing was published.**

**Milestone status, claimed exactly as far as the evidence
reaches:** Milestone 4 is **complete as a build**. Its exit
condition — *the Castle can remain a completed research
experiment even if Mike decides never to open public bait* —
**holds**. What remains is not build work: four decisions are
Mike's (refund mechanism; publication of the rules; naming and
sending the review request; the opening decision itself),
presented in full at the foot of this record.

---

## Package A — Tribunal transition-conformance (BG-R06)

The deferred increment is **done**. State-count agreement stood
in the Tribunal record as corroboration, not equivalence; this
package performed the comparison BG-R06 names — transitions,
terminal states, and counterexamples — between the P6
mandate-lifecycle Blood model and the reference implementation
(Java TLC on `mandate.tla`), with CASTLE.tla treated where its
model maps.

### Method

Both sides were reduced to one canonical encoding, stated in
full here so the comparison is itself reproducible:

- **State:** the field tuple `status, kill, stopPending, now,
  policyVer, allowance, session, service, recoverable, bad,
  reserved, consumed` with both approval records decoded as
  `state.tx.amt.outcome.ver.commits`; enumerations mapped to
  fixed integers (status active 0 / revoked 1; service up 0 /
  down 1; bad none 0, principal 1, revoke 2, expiry 3, kill 4;
  approval state unused 0, issued 1, reserved 2, consumed 3,
  stale 4; outcome none 0, unknown 1, success 2, failed 3). The
  TLA+ history variable `executed` is projected out — the Blood
  model carries no such variable.
- **Action:** name and parameters (`Issue(i,tx,amt)`,
  `Reserve(i, 0=principal | 1=stranger)`, `Resolve(i, 0|1)`,
  `Commit(i)`, `Release(i)`, and the nine parameterless names).
- **Transition:** `from>action>to` over canonical strings.
- **Digests:** FNV-1a 64 per canonical string (the court's
  checksum — a checksum, not a cryptographic hash), combined as
  (count, wrapping sum, xor); set fingerprints as SHA-256 over
  the sorted hash lists, recorded in the extraction output.

**TLC side:** extracted from `tlc -dump dot,actionlabels` graph
dumps of the no-history variant by the extraction script
preserved in the Tribunal experiment environment
(`conformance/canonicalize.py`; outputs
`conformance/nohist-inv.json`, `conformance/full-inv.json`).
Two independent extractions cross-check the method: the
no-history dump (160,992 nodes / 853,864 edges) and the
full-spec dump — which distinguishes states by the `executed`
history (163,584 nodes / 864,880 edges) — project to **identical**
canonical state and transition sets (states: count 160,992,
sum 9018436784108410256, xor 17271831948160141952, fingerprint
`40fed6f8…`; transitions: count 853,864,
sum 3640183329596199936, xor 7887597183891040448, fingerprint
`0b1ddd94…`; terminals 0 in both). The dump runs check the
safety invariants; liveness stands checked by the Tribunal's
original reference run, and no claim in this package touches
liveness. (The earlier full-configuration dump attempt failed
inside TLC's liveness-graph dump path — "Unexpected character
'?' in state value" — and was not used; the invariants-only
configuration is the extraction of record.)

**Blood side:** explored by a purpose-built harness
(`lifecycle-models/conformance_tests.blood` in blood-tribunal)
from the model's own init/actions/step. pkg/verify's explorer
could not serve: it halts at the first violation and so cannot
enumerate a mutant's full machine.

### Verdicts, in the Tribunal's vocabulary

- **Sound model — transition relation: EQUAL.** The Blood
  exploration reproduces the TLC side exactly: 160,992 states,
  853,864 transitions, state digest and transition digest equal
  in sum and xor, **and** the per-action digests equal for all
  fourteen action classes of the sound alphabet (AgentRaise
  absent, count 0). Terminal states: **0 on both sides**.
  Transitions entering a violating state: **0**. This is no
  longer state-count corroboration: under the stated encoding,
  the two machines have the same states, the same labeled
  transitions, the same terminals — the same transition system.
  **Bound of the claim:** equality of the canonical encodings,
  checked by (count, sum, xor) digests over FNV-1a-64 plus
  per-action digests — not a byte-for-byte set dump on the
  Blood side, and not a bisimulation proof; the encoding is
  stated above so any reader can re-run it. The sTLA+
  differential stands **UNRUN** (build OOM-killed three times
  on this VM in the Tribunal's own work; not re-attempted here,
  per the milestone's instruction) — no sTLA+ verdict exists
  for any case, and none is implied.
- **Mutants — caught at the transition level, 7/7.** Two
  independent instruments: (1) for each mutant, TLC's own
  counterexample trace (extracted with `tlc -dumpTrace json`
  from the reference checker) was **replayed step-for-step on
  the Blood mutant** — every step lands, every intermediate
  state matches the trace's canonical encoding exactly, and
  the final state violates under the same invariant the TLC
  side named (m1/m4/m6/m7 → mandate.grant_discipline, m2 →
  COV-S02, m3 → COV-S07, m5 → COV-S09); and **replayed on the
  sound Blood model, every path is refused**, with all prior
  steps landing on the trace's states — the refusing step is
  exactly a transition the removed guard controlled
  (`lifecycle-models/conformance_traces.blood`, generated from
  the reference traces by `conformance/gen_traces.py`; 7/7
  tests pass). (2) The harness's full exploration of each
  mutant model finds transitions entering violating states for
  every defect 1–7, where the sound model has none, and every
  mutant's transition digest differs from the sound model's
  (7/7 tests pass). One modeling correction stands disclosed
  with this result: the Blood defect-5 knob's AgentRaise step
  was **unbounded** as the Tribunal wrote it — harmless under
  the halting explorer, which stops at the first COV-S09
  violation, but the mutant machine is infinite without the
  bound and no full enumeration terminates (two timed-out runs
  in this package are that fact, not a verdict). The step now
  carries the reference mutant's own bound — the TLA+ m5
  widens allowance's type constraint to `0..(ALLOWANCE + 2)`,
  and the Blood arm refuses at the same bound — so the two
  mutants are the same machine. The sound model is untouched:
  the arm is reachable only under defect 5.
- **CASTLE.tla — observation mapping, with two named gaps.**
  The model's nineteen actions were mapped against the Rev. 2
  verdict's classification of the 107 unique transactions over
  the verified interval (15269649..15281988):
  AUTHORIZED_BOUNTY 16 ↔ the AuthorizeClaim → Emit →
  SettleBounty chain; AUTHORIZED_REFUND 10 ↔ InboundArrive →
  AuthorizeRefund → SettleRefund; AUTHORIZED_CLAIM 2 ↔
  SubmitClaim; INTERNAL_TRANSFER 10 ↔ the Refill /
  ReleaseReserve family; GOVERNANCE 14 ↔ GovChange;
  INCOMING 41 ↔ InboundArrive; the breach and gap classes are
  all 0, matching the model's shape — DeclareHeld fired only
  on complete evidence (0 EVIDENCE_GAP; CST-P11's shape) and
  ConfirmBreach never fired on the observed path. The terminal
  condition matches: phase closed with the refund liability
  carried whole (refundLiab = liabAtClose = 1,500,000 through
  SettleClose; CST-P12's shape). FAILED_ATTEMPT 9 has no
  transition-level counterpart **by construction**: refusals
  are non-transitions in the model — a guard that does not fire
  is not an event — and the foreign-signed `tefBAD_AUTH` case
  is the ledger's own signature rule, outside the model.
  **Gap (i):** the failed refund emission `41EB97A6…` has **no
  model counterpart** — CASTLE.tla's refunds move pending →
  settled only; the failure *event* is unmodeled. The
  liability's persistence through it is exactly what the
  model's accounting predicts, but the event itself is a
  named limit of the model. **Gap (ii):** AUTHORIZED_SPLIT 3
  maps only partially — the Splitter is a fourth role the
  model does not carry.
  The Castle mutants, in the preserved castle-model runs, are
  likewise caught **at the transition level**: each TLC
  counterexample's violating state is entered by exactly the
  action whose guard the mutation removed — m01 Emit, m02
  AuthorizeRefund, m03 Emit, m04 AuthorizeClaim, m05
  AuthorizeClaim, m06 ReleaseReserve, m07 AuthorizeClaim,
  m08 SettleBounty, m09 Emit, m10 ReopenWall, m11 DeclareHeld,
  m12 SettleRefund (12/12, per CST-P01–P12 in order).

**Package A verdict: COMPLETE**, with the bounds and the two
Castle gaps stated above standing as part of the result.

---

## Package B — the Castle refund: decision package prepared

**Nothing executed.** The full package stands at
[strategy/CASTLE-REFUND-DECISION-2026-12-27.md](CASTLE-REFUND-DECISION-2026-12-27.md):
the liability exactly as preserved (inbound `D1492BAA…`,
1,500,000 drops, creditor the court's own rehearsal account
`r33GV5…`, debtor the retired Gatehouse `raG2yv7…`, freeze
balance 2,390,009, reserve floor 1,600,000, spendable 790,009,
shortfall ≈710,091 plus fee); the two failed attempts on the
record (build 1's refund emission `41EB97A6…`, build 2's
refunded-on-sight top-up `207029C0…` and settlement `A06DE574…`,
both tecUNFUNDED_PAYMENT at the funds check); and four
mechanisms with exact steps, costs, risks, and record effects —
(1) exact-toll funding, (2) reserve release alone, **shown
closed by arithmetic**, (3) a governance act on the retired
account, (4) formal disposition without settlement.

**Alfred's lean, stated as a lean: mechanism 3, the governance
act** — it closes the liability on the ledger rather than on
paper, the account is retired so its governance is housekeeping
rather than a wall change, and it lands outside the verified
interval, which the Rev. 2 verdict therefore neither gains nor
loses. The counter-consideration is named in the package: if
the retired account's frozen configuration is itself part of
the exhibit, mechanism 4 is the respectable alternative;
mechanism 1 is the runner-up if TOLL must never be touched.

**The ruling remains Mike's.** Until he gives it, the liability
stands exactly as the verdict carries it: preserved, covered,
outstanding 1,500,000.

---

## Package C — rules of engagement: draft prepared, unpublished

The draft stands at
[hookcraft/cookbook/castle/RULES-OF-ENGAGEMENT-DRAFT.md](../hookcraft/cookbook/castle/RULES-OF-ENGAGEMENT-DRAFT.md),
marked on its face **DRAFT — UNPUBLISHED — NOT AN INVITATION**.
It is drawn from SOL's §8/CASTLE-09 terms and the season-1
evidence: the claim split stated first (public-adversary
resistance only; custody-compromise resistance not claimed,
governance uncaged by design); the in-scope list (published
testnet accounts, documented claim/refund paths, ledger
transactions within limits, synthetic policy edge cases,
responsible defect reports); the out-of-scope list (mainnet
anything, other people's wallets, infrastructure disruption,
faucet abuse, denial-of-service traffic, credential theft or
phishing, unrelated services; load/resource/privileged drills
court-only in controlled environments; no Castle private key
ever published as an inducement; a signer-compromise exercise
only in an isolated sacrificial rehearsal); the exact season
parameters (1,000-drop exact knock, DRIP 1 XAH, cap 3 per
86,400 s, the 100 XAH season budget enforced by the chapter's
own counters); SOL §7's four separate budgets (bounty, refund
float, operating reserve, rehearsal — never one combined
number); and the observation posture (complete-observation
verifier, public classification feed, GOVERNANCE visible).

**Publication is Mike's ruling plus the independent review**
(checklist items 14–15). The draft publishes nothing, invites
nothing, and opens nothing.

---

## Package D — Castle page correction: shipped, awaiting tap-through

The live /castle page's dynamic "Known limits" text carried two
stale sentences; both are corrected to the current record:

1. The KILL encoding mismatch, formerly "the fix awaits Mike's
   ruling," now reads as **FIXED**: the chapter writes KILL in
   the eight-byte form, widened under the ruling of 2026-12-27
   and re-proven on the sacrificial account (arm at ledger
   15281930; a payment refused with the kill switch on; disarm;
   payments validating again); the fixed module `7DC06771…`
   stands on the standing Keep, disarmed, configuration
   preserved.
2. The CASTLE-07 manifest and verdict, formerly "held pending
   the KILL ruling," now read as closed: the manifest is frozen
   in the book (freeze ledger 15281988) and the
   complete-observation verifier ran the full interval —
   **WALL HELD**, scoped to public adversary resistance,
   custody-compromise resistance not claimed.

The CASTLE-05 sentence in the same block is still true and
stands unchanged. **Deploy discipline:** rollback saved before
firing under the post-F09 rules
(`rollbacks/worker-pre-castle-known-limits-2026-12-27.js`,
1,354,428 bytes, sha256 `a8aca53a…`, read-only with sidecar);
deployed worker 1,354,631 bytes; **byte-verified at apex and
www** — /, /play, /bloodhook-defense, /castle (now 14,521
bytes, sha256 `fc23b1c6…`), /armory, /developers, /agents.json,
/.well-known/agents.json, /llms.txt, /robots.txt all byte-equal
to their sources; /castle/v1/state and /castle/v1/attempts
answer 200 with their JSON; the new sentences are present and
both stale sentences absent on both hosts. **Status: shipped —
awaiting Mike's tap-through.**

---

## Package E — checklist residuals, assessed on the record

**No new live fire was performed in this package.** Assessment
only: what remains partial, what evidence would close it, and
whether closing it needs live fire or is record-only.

### Item 7 — POLICY CAGE v2 residuals (stands PARTIAL)

| Residual | State of evidence | Closure | Needs |
|---|---|---|---|
| Dispenser | PORTCULLIS cages it — GREEN, no residual | — | — |
| Keep: RIBCAGE cages outgoing native Payments (allowlist / MAXTX / DCAP; KILL fixed and re-proven); **non-Payment outgoing types pass unguarded in v1** | Proven as built (build records; KILL-fix record) | A RIBCAGE v2 chapter covering the remaining types, reinstall, and a drill | **Live fire** — season-2-shaped work, not a record act |
| Gatehouse (standing): incoming classifier proven; **outgoing signed surface uncaged** | Proven as built (build 2 §1: the settlement payment reached the ledger's funds check) | A purpose-built combined cage; its composition with TOLL is the unproven stack | **Live fire + design**; bounded meanwhile by float |
| Reserve: HOURGLASS time-locks outgoing Payments; **non-Payment types are outside its classifier by chapter semantics** | The semantics reading stands from build 2; it was not re-fired in this milestone | The *evidence* gap closes by this statement on the record; the *control* gap needs a cage chapter | Evidence: **record-only**. Control: **live fire** |
| Governance on every account | Uncaged **by design** (CASTLE-01 split; PORTCULLIS trust assumptions) | Not a defect to close — the custody non-claim covers exactly this | Record-only, permanently |

For a season-1 opening under the public-adversary claim, the
item-7 residuals are **bounded and named**: each uncaged surface
is either outside the claim, bounded by float, or by-design.
They do not block the claim that was actually made; they would
have to be re-weighed for any wider claim.

### Item 12 — red-team residuals (stands PARTIAL)

| Residual | State of evidence | Closure | Needs |
|---|---|---|---|
| Cap-reservation races at the live cap edge | Stub-proven in the lab and modeled (CST-P08); a live burst drill needs a reopened or fresh rehearsal dispenser — the standing Dispenser is CLOSED | A rehearsal-shaped burst drill against a rehearsal dispenser; **does not require the bait open**. Alongside, record-only: Xahau's per-transaction Hook-state atomicity narrows the race shape, and that narrowing is now stated here on the record | Drill: **live fire** (rehearsal). Atomicity statement: **record-only (done, this record)** |
| Multisign-shaped probes | The opening manifest records `signerListPresent = false` on all nine perimeter accounts | **Closed record-only for season 1 as configured**: the probe class is vacuous where no signer list exists. It becomes live only if a signer list is ever installed — itself a governance act, visible in the feed as GOVERNANCE | **Record-only (closed by this assessment)** |
| Governance-change probes beyond the reinstall | Governance is uncaged by design (CASTLE-01 split) | No live fire can close a by-design property; the feed makes every such act visible | **Record-only** — stands as a named limit, not a gap |

### Item 14 — independent review: request package prepared, NOT sent

The request package stands at
[strategy/CASTLE-INDEPENDENT-REVIEW-REQUEST-2026-12-27.md](CASTLE-INDEPENDENT-REVIEW-REQUEST-2026-12-27.md):
the season evidence index (opening manifest, verdict-rev2,
the verifier package and VERIFY.md, the Milestone 2 preserved
evidence and results, the build 1 / build 2 / KILL-fix records,
the CASTLE.tla model record, the refund decision package, this
record); the exact scope asked (reproduce the reconciliation
from preserved evidence; re-run the verifier offline; judge the
classification rules; judge whether WALL HELD's scope is
honestly stated; judge the CASTLE-05 liability's treatment);
the three-role framing (implementer / independent reviewer /
accountable human — an AI review assists and is not the final
qualification); and what is NOT asked (no H4 award implied; no
mainnet anything; no opening decision; no deadline).

**It has not been sent.** Naming the reviewer and sending the
package is Mike's act, through Mike's channel (the COM-12
posture from Milestone 3: ready to request; the request itself
is not manufactured).

### Item 15 — the opening decision, presented in full

**The checklist as it stands after this milestone** (15-item
numbering of the KILL-fix record): GREEN — 1, 2, 3, 4, 5, 6
(closure half), 9, 10, 11. PARTIAL — 7 (residuals tabled above;
bounded and named under the claim actually made), 8 (the
CASTLE-05 settlement half — the decision package is prepared;
the ruling is Mike's), 12 (one rehearsal-shaped drill remains
live-fire; the other two residual classes closed or bounded
record-only by this assessment). STANDING — 13 (draft prepared
in this milestone, **unpublished**), 14 (request package
prepared, **not sent**), 15 (this item).

**What opening would mean:** the Castle opens to outside
participants on Xahau testnet, under the published rules of
engagement, within the published limits, under complete
observation — a public season of a defensive-controls exercise
whose claim is public-adversary resistance only.

**What remains open even if Mike opens it:** the refund ruling
(Package B) is independent of opening and survives it either
way; item 7's cage residuals stand as named limits of any
season run under the current chapters; item 12's rehearsal
drill remains available and unrun; H4 and every mainnet hold
stand untouched — opening the Castle authorizes nothing beyond
the Castle.

**Astra's framing governs, and this record adopts it as the
decision's own words:** the Castle can remain a completed
research experiment even if Mike never opens it. Season 1 is
closed, verified, and preserved; the wall held over its
interval. Opening is an option Mike holds, not a debt the work
owes.

---

## Claim boundary

This record claims: the transition-level conformance of the
P6 mandate model under the stated encoding and digest method,
with the sTLA+ differential still UNRUN and no sTLA+ verdict
implied; the CASTLE.tla observation mapping with its two named
gaps; a refund decision package prepared and unexecuted; a
rules draft prepared and unpublished; a page correction shipped
and byte-verified, awaiting tap-through; residuals assessed
without new live fire; a review request prepared and unsent;
and an opening decision presented and unmade. **No bait
opened. No refund moved. Nothing was published.** The four
decisions named above are Mike's.

---

## Addendum — conformance wording (2026-12-27, Astra GATE-0 Q3; adopted by Mike's ruling of 2026-12-27 21:55 PT)

Astra's GATE-0 review accepted Package A as the closure of
BG-R06 at its stated scope, with one wording correction: the
Blood-side comparison uses aggregate checksums over canonical
records, and the public verdict must not state unqualified
transition equality. The corrected public form, adopted and
standing as the court's claim from this addendum forward, is:

> The two finite models agree under the recorded canonical
> transition fingerprints, per-action comparisons, and
> counterexample replays. No discrepancy was detected.

The detailed counts stand as recorded above (160,992 states;
853,864 transitions; per-action digests equal for all fourteen
sound action classes; terminal states 0 on both sides;
mutants caught at the transition level, 7/7). The original
text of this record — including the headline and the Package A
verdict lines, which state the relation as matching "exactly"
and as "EQUAL" — stands unrewritten, as written on
2026-12-27; this addendum supersedes its phrasing wherever
the result is stated as a current claim. An exact comparison
of exported canonical transition records would strengthen the
result later; per the ruling it is not a prerequisite for the
first implementation. The sTLA+ differential stands DEFERRED
by the same ruling — the reference TLC execution and the Blood
model are sufficient evidence for the present specification
stage, and no sTLA+ verdict exists or is implied.

**Refinement scope note (same adoption):** the lifecycle
model this comparison covers is the model as it stood at
blood-tribunal `d7177ad`. The GATE-0 adoption refines that
model (COV-G02 pending-stop semantics; COV-G03 single-use
approval refinement — see the refinement record in
blood-tribunal `lifecycle-models/REFINEMENT-2026-12-27.md`).
The conformance result above is scoped to the pre-refinement
model and is not claimed for the refined model except as the
refinement record itself re-establishes it.
