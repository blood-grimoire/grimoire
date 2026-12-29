# Courier — for Astra, by Mike's hand only

**Status of this courier:** draft, prepared 2026-12-28.
It moves **only by Mike's hand** — nothing has been
sent anywhere. The text between the rules below is
the exact text for Mike to carry to Astra for the
stage 2 design-review round.

---

— LANE: ❤️Blood Grimoire chat —

Astra — this is the design review your ladder
reserved. Your final closure review (CLEAR — 8/8,
technical specification clearance granted) recorded
stage 2 as HOLD: separate authorization and
applicable design review required. Mike has since
**adopted v0.4** (2026-12-28; adoption record in the
Grimoire @ `8fc48ca`): stage 1 is complete, the
accepted governing set is the five artifacts of
`covspec-0.4.1`, and its COVREV1 entry is **frozen**
as stated. Per your recommendation, no further
specification revision is sought — the specification
campaign is concluded, and the remaining uncertainty
is implementation-shaped. What follows is the
preparation for the design review, and the request
that you conduct it.

**Filed in the Grimoire** (github.com/blood-grimoire/grimoire,
`strategy/`):

- `COVENANT-STAGE2-DESIGN-REVIEW-PACKAGE-DRAFT-2026-12-28.md`
  — 54,812 bytes, sha256
  `6c774a7091a875f226798e1dfcb4349d5731de49a0f4c8fd8c2d21109015aae3`

The package is a DRAFT — a scoping and design
document prepared for Mike's decision. **No
implementation exists.** Nothing has been built under
stage 2, no code has been written beyond the Phase 1
synthetic engine (untouched, at `80eb806`), no
credentials of any kind have been created, and
nothing in the package authorizes anything. What we
ask is your review of the **design and the proposed
scope** — not of any implementation, because there
is none to review.

**What the review is asked to judge — three things:**

**1. The proposed stage-2 scope (package §1).**
§1.2 is drafted as adoptable decision text: eight
in-scope items (the COV-ATH-07 approval tool with
the adoption-recorded display clarification; the
COV-ATH-05 / COV-ENV-15 credential lifecycle,
exercised only with non-operational test
credentials; COV-ENV-17 issuance; a signer candidate
under COV-SGN-10/11/12/14/15 holding test keys only,
in isolated custody, its output releasable only
inside the offline harness; the §7 / Annex TXN-A
transaction layer; the verifier/boundary against the
real profile; the COV-POL-23 freshness *mechanism*,
on recorded and synthetic observations only; and the
offline acceptance battery, tallies reported with
provenance) — and an express out-of-scope list: no
live signing on any network, no transaction
submission by any path, no operational credentials,
no network client or live endpoint in the candidate,
no deployment or operation, no MCP authorization
change, no change to the adopted specification bytes
or the frozen COVREV1 entry. The two COV-SGN-13
rules are stated in the text: a build authorization
provides no live-signing authority, and a passing
offline suite provides no activation authority. The
release, if Mike gives it, takes effect only after
this design review has reported. **The question for
the review: is the boundary right, complete, and
enforceable as written — and is the decision text
worded so that a yes is unambiguous about what it
covers and what it does not?**

**2. The central mechanism question (package §2).**
COV-SGN-15 specifies the ordering guarantee and
expressly leaves its mechanism to this review. The
package lays out three candidate families against
your five implementation requirements (final closure
review §5: no acknowledgment before durable position;
serialization against *all* applicable authority
records, mandate-wide included; no retro-authorization
on a lifted suspension; crash recovery distinguishing
authorization-without-delivery from
delivery-with-uncertain-outcome; no recovery path
silently creating a second release right) — and
against your disqualifier: a journal that records
decisions after actions occur does not satisfy the
contract; the durable transition must precede and
authorize the action. **Alfred's lean is Family A** —
a single-writer, append-only, hash-chained journal
with durable-write-before-act semantics, in which the
signer proposes transitions and the writer's append
(or recorded refusal) is the ordering point. The
stated reasons: it makes *the transition, not the
read* a structural property rather than a call-site
discipline; it satisfies R1–R5 by construction where
Family B (an embedded transactional store under
serializable isolation) satisfies them by
configuration that can silently drift; its evidence
artifact is the self-authenticating chain the
independent verifier already checks, extending the
Phase 1 evidence component whose tamper behavior is
already demonstrated; and it is sized to the actual
stage 2 problem — one operator, one signer candidate,
offline. The lean carries its obligations stated: the
writer joins the trusted release manifest by
identity; the durability boundary (exactly which write
is forced, to what medium, and how a torn tail record
is treated at recovery) must be specified and
kill-tested, not assumed; and the single-writer
ceiling is recorded as a known limitation. Family C
(a consensus / anchor service) is reserved in the
package for a genuinely distributed stage, and a
hybrid — Family A's writer discipline over Family
B's storage engine — is expressly left open. **The
lean is Alfred's, flagged as such throughout the
package, and is yours to strike:** the question for
the review is whether the mechanism, whichever family
the evidence supports, enforces the guarantee as
specified — and what the design must still settle
about it before a release decision is ripe.

**3. The decisions ledger (package §5).** Nine
decisions, D2-01..D2-09, each with options stated
and Alfred's lean marked where one exists. In brief:
**D2-01**, the mechanism family (lean: A, above);
**D2-02**, implementation language/runtime and codec
provenance (lean: continue in Python, reusing the
Phase 1 core where the reuse map allows, the codec
artifact chosen by COV-A33 evidence rather than
ecosystem loyalty, and the Phase 1 standard-library-
only discipline revisited expressly rather than
inherited silently); **D2-03**, repository home and
Phase 1 reuse (lean: the candidate beside Phase 1 in
`covenant-framework`, in a separately rooted
real-profile tree under the three-layer separation,
with a component-by-component reuse map as a design
output); **D2-04**, test-credential generation and
custody (lean: label-derived keys for fixture-facing
credentials, fresh random keys for the signer-custody
tests, both classes recorded non-operational in the
credential record itself); **D2-05**, approval-tool
form factor (lean: a local CLI whose canonical
display transcript is itself evidence — diffable,
hashable, reproducible by a qualifier); **D2-06**, who
conducts this design review (the package proposed
you, by this courier; Mike has so routed it);
**D2-07**, the candidate's observation representation
(lean: live-shaped, so stage 4's evidence runs on the
qualified code path); **D2-08**, manifest production
(lean: generated from the built tree, with the
generator's identity recorded in the manifest's
provenance); **D2-09**, qualification-fixture
regeneration timing (lean: the §8.1 regeneration
contexts designed in stage 2, executed in stage 3).
**Your rulings or corrections on any of these you
wish to take up are part of what we ask** — including
where a lean should be struck, and where a decision
is missing from the ledger entirely.

**Two flags the package carries, stated faithfully:**

- **The codec framing (package §3.5).** No original
  codec work is proposed, and none should be read
  into §1's transaction-layer item. The adopted
  specification does not define an encoding:
  COV-TXN-01 adopts the network's canonical binary
  encoding *by reference*, and the v0.4 draft
  expressly deferred an in-specification byte annex
  because a copied definition can silently diverge
  from its source. The stage 2 task is therefore to
  **select the network's trusted codec artifact, bind
  it by identity and definitions revision in the
  release manifest, and prove byte-exact reproduction
  under COV-A33** (extended, per the corrected draft,
  to the Annex TXN-A relationships, with Case S6's
  worked chain as the standing example). An invented
  or hand-copied codec would contradict COV-TXN-01
  and would require a specification change first;
  none is sought.
- **A staleness note on Phase 1 (package header).**
  The Phase 1 README records that a real
  authentication mechanism "requires a future spec
  revision." That was true under v0.3. v0.4 *is* that
  revision (`covsig/1`, Ed25519), and it is adopted;
  what remains gated is its implementation, which is
  stage 2's subject. The package records the point so
  the stale sentence is not carried forward by
  mistake. Phase 1 itself is unmodified.

**The gate, stated expressly.** Mike has **not**
released stage 2. He has **not** ruled the ledger
decisions; the leans in the package are Alfred's,
not his. This courier was prepared at his word, and
it seeks **design assessment only**: the release
decision is his, on your report, on the §1 text or
as he amends it, and it takes effect only after the
design review has reported. Stage 3 (qualification)
requires its own authorization on the built candidate
and its pinned manifest; stage 4 (testnet activation)
its own authorization, approved custody, and
live-endpoint evidence; stage 5 (mainnet) remains
excluded. No stage's completion argues for the next
stage's grant, and nothing in this round changes the
standing state: stage 2 HOLD, stage 3 HOLD, stages
4–5 NOT AUTHORIZED, MCP authorizations unchanged.

**What we ask:** your design review, in your
discipline — per-item **accept / revise** on the
three submissions above (the §1 scope and its
decision text; the §2 mechanism, including your
ruling on or correction of the Family A lean; and
the §5 ledger, decision by decision where you take
them up) — and, as important, **anything the package
missed that the design must settle before a release
decision can responsibly be put to Mike**. If a lean
is wrong, strike it; if a boundary leaks, name it;
if a question is absent, add it. The package is
drafted to be corrected.

— END · LANE: ❤️Blood Grimoire chat —
