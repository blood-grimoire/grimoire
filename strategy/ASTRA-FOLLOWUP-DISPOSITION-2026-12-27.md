# Astra follow-up — disposition, 2026-12-27

Mike's ruling, 2026-12-27 15:14 PT: **"lets adopt and revise and
green light the next logical step."** The spec is Astra's follow-up
review, filed verbatim at `strategy/ASTRA-FOLLOWUP-REVIEW-2026-12-27.md`
(book commit `fd70e1a`; Astra reviewed the book at `674420b`). Verdict
adopted: **ACCEPT THE DIRECTION — REVISE THE SEQUENCE.**

Method of this pass, as Astra directed: the original adoption record
(`strategy/ASTRA-ADOPTION-2026-12-27.md`) is **preserved unchanged**;
this record is the follow-up disposition. Nothing is marked done here
that this pass did not actually do. Where Astra supplied exact
wording, the wording was adopted verbatim. No spell code changed. No
house behavior changed. No deploy to bloodgrimoire.com was made. The
Castle bait hold and the announcement hold are untouched.

This pass is **Milestone 1, package A** — the quick, well-defined
items. The House engineering controls themselves (durable accounting,
dedupe, atomic caps, suspension, the rotation rehearsal) are
Milestone 1 package B, a separate build, and are recorded below as
ACTIVE — not done.

## The adoption audit — dispositions

### BG-R01 residual — ACCEPTED, DONE

The SECURITY.md sentence *"The laboratory categories hold no keys, no
payments, no production, and no real secrets"* is replaced with
Astra's supplied wording, verbatim: *"Local tools operate without
signing authority unless explicitly documented. Ledger experiments use
disposable test accounts and testnet funds. The Cartridge House
operates separately under its published mainnet controls."*
(book commit `a4b124a`).

Checked, not assumed: the same sentences do **not** live in the org
profile. The org README carries no effects-system clause (its sentence
is "Each spell declares its reach in its effects. The compiler
enforces the declaration."), and the org SECURITY.md states the
laboratory restrictions in a different, already-scoped form (the
restrictions "bind the laboratory categories", named). No org edit
was made.

### BG-R02 — REOPENED by Astra — ACCEPTED, DONE

The clause Astra named — the README's programs having reach *"proven
at compile time by the language's effects system"* — is removed. The
adopted replacement sentence from the first adoption stands untouched
(book commit `a4b124a`). BG-R02 is closed again on this correction.

### BG-R03, BG-R06, BG-R07, BG-R09 — Astra's rulings noted

Accept / accept deferral / accept / accept minimum standard. No action
arises; the positions stand as the first adoption left them.

### BG-R04 — PARTIAL (F01–F04) — ACCEPTED, SCHEDULED, Milestone 2

F01 (duplicate registry names rejected explicitly), F02 (maturity and
authorization as separate structured fields, not fixed generated
text), F03 (observation dates; last recorded vs last independently
observed vs currently unknown), F04 (a required CI regeneration-diff
check plus negative tests). Recorded in GAME-PLAN Lane 5. BG-R04
closes when those checks exist — not before.

### BG-R05 — PARTIAL (F05–F08) — ACCEPTED, SCHEDULED, Milestones 2 and 4

F05 (VERIFY.md states its current condition first; the standalone
packaging completed), F06 (one-claim-one-bounty enforced explicitly,
with a permanent synthetic regression case — Astra's own examination
of the artifact found 16 authorized bounties, 16 distinct bounty
hashes, 16 distinct claim hashes, 16 eligible, 16 settled: **no
duplicate payout**; the gap is in the checker), F07 (a property-to-
checker coverage table with intentionally failing fixtures), F08
(minimum-evidence rules: missing mandatory evidence renders UNKNOWN;
a confirmed breach stays visible). The original verdict is preserved;
Astra's clarification is adopted for the record and the Castle lane:
*"The recorded interval reconciles under the original verifier.
Independent reproduction and additional verifier completeness checks
remain outstanding."* No Castle page or verifier change was made in
this pass — F05–F08 are Milestone 2/4 work. Public bait stays closed.

### BG-R08 — ESCALATED — ACCEPTED (see §5 below)

### BG-R10 — "apply to critical repos now" — ACCEPTED, ADOPTED AS PLAN

The release-governance controls move from a future-release standard
to current work on the critical repositories. Recorded in GAME-PLAN
Lane 5 as standing work; the application itself is not claimed done.

### BG-R11 — "accept policy, add enforcement" — ACCEPTED, ADOPTED AS PLAN

The evidence-integrity policy stands; enforcement mechanisms are the
plan's to build (the F09 tooling rule below is the first instance: a
backup write that *cannot* overwrite, rather than a rule that says it
must not).

## F09 — rollback artifact integrity (P0) — RESOLVED, original UNAVAILABLE

**What stood on disk (verified, not assumed).** The file at
`bloodgrimoire-site/rollbacks/worker-pre-castle-2026-12-26.js` hashed
to `ba4a7175…` — byte-identical to `worker-pre-castle-b2tail-2026-12-26.js`.
The substitute is the Castle build-2 tail's own rollback content,
exactly as the build-2 record and hookcraft log 0020 describe: the
tail's fetch script wrote to a fixed path and overwrote build 1's
snapshot, and the name was later re-populated with the b2tail copy.
The recorded original (Castle build record): 1,166,284 bytes, sha256
`260761519b0e724dad0310eeada1babb25b2574be3434bc9242d2cc954cac95e`.

**Recovery attempt.** The Worker's version history on Cloudflare
holds 32 versions with full deployment history back to 2026-12-25,
but the API path available to the court's credentials returns version
*metadata* only (etag, handlers, bindings) — no per-version content
download; the etags do not correspond to the sha256 of the script
content and cannot verify a reconstruction. A second, decisive fact:
the fetch that produced every worker rollback saved the plain-GET
response, which is a **multipart envelope whose boundary is a random
per-request token** (proven: two consecutive GETs of the unchanged
live script return different hashes of identical inner content). The
recorded digest therefore covers one envelope instance whose boundary
is lost. **The original artifact's bytes cannot be recovered from any
source. The original is recorded UNAVAILABLE**, per Astra's step 4 —
and the substitute does not inherit its identity (below).

**What is preserved instead.** The pre-Castle Worker's *module
content* is reconstructed and verified component-wise: the wrapper
template from the backed-up pre-Castle deploy script
(`rollbacks/deploy-pre-castle-2026-12-26.py`), the settlement desktop
payload (779,579 bytes, sha256 `2dae47b8…` — the file saved as
`desktop-pre-armory-2026-12-26.html`), and the game payload (94,537
bytes, sha256 `11793089…`). The reconstruction is 1,166,100 bytes,
sha256 `42ac7d31a7fb0429782c5be68f6ef87f366da6c01187a7e6067af44644d8f2b6`;
the recorded artifact size equals it plus the 184-byte envelope the
fetch adds (measured on the live script: 1,311,645 fetched vs
1,311,461 module). It is stored as
`worker-pre-castle-2026-12-26.RECONSTRUCTED.js` — a reconstruction
with its own identity, not the original artifact.

**File dispositions in `bloodgrimoire-site/rollbacks/`:**

- The substitute is renamed
  `worker-pre-castle-2026-12-26.SUBSTITUTE-UNVERIFIED.js`, with a
  `.sha256` sidecar. It is genuine b2tail content under its own
  correct name elsewhere in the same directory; under the pre-Castle
  name it was a false artifact, and it is **removed from the list of
  approved recovery artifacts** for the pre-Castle state. Kept as
  evidence; not deleted.
- The reconstruction carries its own `.sha256` sidecar; both F09
  files are read-only.
- `README-F09.md` in the rollbacks directory states the incident and
  the three files' standing.
- The name `worker-pre-castle-2026-12-26.js` is retired. No file
  carries it.

**Prevention (Astra step 6).** `fetch-current-worker.py` is rewritten:
the caller supplies a **new** rollback name (the fixed path is gone);
a backup write **refuses to overwrite** an existing artifact or
sidecar; every new rollback is written with a `.sha256` sidecar and
made read-only. The refusal was exercised against an existing rollback
before this record was written — it refuses, exit 1. (The script is
Python; it compiles clean under `py_compile`.)

## §5 — the BG-R08 reclassification — ACCEPTED, plan revised

Astra's table is adopted as written. In GAME-PLAN Lane 3:

| Control | Disposition |
|---|---|
| Persistent duplicate prevention | **Fix now** — ACTIVE, Milestone 1 package B |
| Durable issuance accounting | **Fix now** — ACTIVE, package B |
| Atomic cap enforcement | **Fix now** — ACTIVE, package B |
| Emergency issuance suspension | **Fix now** — ACTIVE, package B |
| Signing-key recovery and rotation | **Document and rehearse now** — ACTIVE, package B |
| Policy-version binding | Gate — before the next format expansion |
| Replay regression fixture | Preserve now (ACTIVE); resolve before expansion |

The five are current-service repairs, not expansion gates; the
package B build is a separate dispatch and has **not** been done in
this pass. Until they land, public adoption is not increased; rewards
stay nonfinancial. Astra's read-only-issuance fallback is noted as
available to Mike if package B cannot start promptly; it is not
invoked by this record.

**Thresholds re-based — DONE.** The growth record carries a dated
addendum (book commit `a00847a`) deriving the ladder from a live read
(validated ledger 109283179): balance 1,994,152 drops; reserve
1,000,000; spendable 994,152; observed cost 101 drops/entry; maximum
permitted burn 200 × 101 = 20,200 drops/day. New ladder — WATCH
1,606,000 / TOP-UP 1,282,800 / EMERGENCY 1,060,600 drops (30 / 14 / 3
days of maximum permitted burn; the EMERGENCY margin is 600 entries
of headroom above the reserve). Current state NORMAL (49.2 days at
cap). The ledger reconciles to the drop in the addendum
(3,000,020 in − 1,000,058 amounts − 5,810 fees = 1,994,152; 58
one-drop entries issued all-time). The 12 / 6 / 2.5 XRP ladder stands
**superseded** in the growth record, by addendum — the record itself
is not rewritten.

## AG-01 — the Agent Door is mainnet expansion — ACCEPTED, plan revised

GAME-PLAN Lane 3 now carries the dependency explicitly: Agent Door
**mainnet activation is gated on the BG-R08 controls**. Design
review, format discussion, offline conformance fixtures, local mocks,
and disposable testnet experiments may proceed (the testnet prototype
runs in Milestone 5's parallel track). Astra's eight design questions
are recorded in the plan as acceptance requirements to resolve before
production implementation, including the autonomous-identity vs
delegated-authority distinction in the public specification.

## §7 — toolchain terms — ACCEPTED, checks named

The sequence stands (0.0.23 baseline, then the folded 0.0.25 round;
no 0.0.24 round). The three outstanding checks are **named in
GAME-PLAN Lane 2** with Astra's six fields: **blood-bench**,
**blood-wasm**, and **blood-cages** (build-on-blood) — component,
original evidence, reason, expected result, owner (Alfred's side,
Mike's ruling of 2026-12-25), and closure condition. Grounding note,
stated plainly: these components and the assignment live in the
lane's records of Mike's rulings and the build-on-blood cycle
reports; the book held no record of them, and per-repo
original-evidence specifics stand UNVERIFIED in the plan until read
from each repo when the work opens. The §7 comparison terms —
per-component comparisons, results keeping their original compiler
and artifact, a compatibility matrix, and the compiler artifact
pinned by digest, not version string alone — are adopted into
Lane 2 for the 0.0.25 round (Milestone 3).

## §8 — the missing pieces — ACCEPTED, added to the plan

- **§8.1 Reproducibility promoted** — Milestone 2, the cycle
  objective (see §11 below). The starter package is Mark of Blood,
  Blood Sigil, and the Castle verifier; the unaided external
  reproduction is its exit test.
- **§8.2 Evidence retention policy** — new plan item, Milestone 2,
  including the two verification modes with separate results.
- **§8.3 Deployment inventory** — new plan item, Milestone 1; every
  deployed component gets owner, authority, version/digest, data,
  dependencies, approved rollback, and a retirement condition set at
  creation. Its first exercise is done: **Returnlab verified and
  retired in this pass** — the Worker `bloodcart-returnlab` (sole
  binding: the `returnlab-captures` KV; no custom domains; one
  captured key, a timestamp from the failed 2026-12-26 experiment)
  and the KV namespace `c80983230cc34130b1ce5f61a60f5494` were
  deleted on 2026-12-27 and verified absent from the account's
  script and namespace lists. The teardown owed since the ceremony
  record is closed.
- **§8.4 Change-impact policy** — new plan item.
- **§8.5 Settlement-compatible Console reader** — moved ahead of new
  applications, scheduled in Milestone 3 with Astra's six minimums
  (compatibility table; historical reader preserved; current-format
  reader; per-version fixtures; explicit unknown-entry handling;
  demonstration against the live character history). The console
  re-freeze as a package act remains Mike's call.
- **§8.6 Succession and emergency access** — new plan item,
  Milestone 1: Mike's release authority preserved; a designated
  human may suspend, disable, preserve, receive reports, and
  communicate.
- **§8.7 Contributor governance** — new plan item (CONTRIBUTING.md
  and its listed contents).

## §9 — deferrals — ACCEPTED

Polls/forms, certificates, the quest docker, gear and creation
colors, additional SanguineOS waves, additional Castle seasons, Hook
stacking, advanced Bloodlock tiers, and additional spells stay
parked, for Astra's stated reasons. Two sharpenings are attached in
the plan: the **polls/forms privacy caution** (a permanent public
ledger is a poor default for form responses; the six questions in
follow-up §9 must be answered before the lane is revisited) rides on
the polls/forms item itself, and the **quest docker's deferral
condition** is explicit — implementation waits until the House
demonstrates durable issuance, duplicate prevention, and
policy-version compatibility.

## §10 — the developer entrance — ACCEPTED, moved forward

`/developers` moves from fifth to the first half: it is a Milestone 2
item in the plan, built simple and static on Astra's contents list,
published without waiting for full reproducibility, incomplete
components labeled accurately.

## §11 — the sequence — ADOPTED, plan revised

Astra's five milestones **replace** Alfred's proposed next five as
the plan's sequence (GAME-PLAN, book commit `a00847a`). The
superseded list is kept in the plan, marked superseded, per the
plan's own maintenance rules. Milestone 1's items in this pass:
F09 resolved; Returnlab retired; thresholds re-based; wording
corrected; the three compiler checks recorded. Carried open within
Milestone 1: the Xaman configuration verification (Mike's hands),
the emergency suspension procedure, the deployment inventory, and
package B (the fix-now five).

## §13 — review roles — ACCEPTED, plan wording corrected

The three-role structure (implementer / independent reviewer /
accountable human) now stands in GAME-PLAN's standing law, and the
plan's review-authority wording is corrected where it assigned
qualification: checklist item 14 and the H4 entry now read as
independent review under that structure, with an AI review as one
evidence source — SOL's and Astra's reviews included — and external
human review sought for security-sensitive releases. This record
makes no change to any standing SOL lane; it corrects what this
court's plan claims a review *is*.

## §14 — the assurance dashboard — ACCEPTED, ADOPTED AS PLAN

The metrics table (with Astra's 2026-12-27 positions: verified 0,
qualified 0, COM 7/12, standalone reproduction incomplete, external
reproductions not established, outstanding refund 1,500,000 drops,
durable accounting and persistent dedupe not implemented) is
recorded in GAME-PLAN Lane 5 as the dashboard the STATUS practice
will carry — every metric dated and evidence-linked. The census
stays; it stops being the headline measure.

## Status

Milestone 1, package A: **complete as scoped above.** Package B (the
fix-now five) is the next logical step and awaits its dispatch. The
registry checker prints "No drift" at the close of this pass.
