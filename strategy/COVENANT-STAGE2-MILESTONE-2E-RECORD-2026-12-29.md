# Covenant Stage 2 — Milestone 2E Completion Record

**Date:** 2026-12-29
**Milestone:** 2E — isolated offline signer
**Authorization:** Mike Mingucci, Blood Grimoire chat, 2026-12-29 10:40 PT —
"Start milestone 2E — isolated offline signer", under the Stage 2 release
recorded at book `5bb7e9c` (confined offline profile; laboratory credentials
only; no live signing, no ledger submission, no operational credentials, no
network clients or live endpoints, no deployment, no MCP changes, no
specification-byte changes).
**Code:** blood-grimoire/covenant-framework @ `afe590e` (on `7870adf`;
changes confined to `realprofile/`; Phase 1 tree at `80eb806` untouched,
verified from the commit). Pushed over SSH; verified by ls-remote
(`afe590eb09f0864b0b64bb1b0f6b4b47c51dce2e`).

**Result: Milestone 2E COMPLETE.** The isolated offline signer exists and
signs laboratory test material inside the boundary: it trusts no caller,
independently verifies the anchored order, the keeper evidence, the
mandate→policy→commitment chain, the credential of record, and the
envelope through the strict layer, and only then produces signed bytes
through the 2C custody channel. The signed bytes are retained on the
signer's own surface before the G3 release and cross to the harness only
at the delivery attempt. DR3-F03 is exercised at both gates, COV-SGN-12
is implemented, launcher-attested claimant exclusion runs in its real
form, and the Phase 1 synthetic provider is unloadable inside the signer
boundary. Nothing in 2E is submitted to any ledger; there is no network,
no live endpoint, and no operational credential anywhere in the milestone.

## 1. What was built

**The signer component** (`realprofile/signer/`). A new component under
the 2A launcher on its own OS identity (`covenant-signer`; uid 993 on
this session's provisioning — the lab identities did not persist between
sessions again and were re-provisioned idempotently by the repo's own
tool; the map binds by name). Pipes only; no network. Its configuration
is the filed COVCFG1 block parsed strictly (digest = SHA-256 of the
canonical bytes) plus the COVMAN2 mandate block; its claimant actor
(name, seed, instance) is written by the harness onto its state surface
at mode 0600. At startup the signer checks the custody agreement: the
key custody holds for its label must be the configuration's authorized
key, else it refuses to serve with CONFIG_MISMATCH (battery E3.8). The
signer is wired into the boundary like every other role (component
registry, identity map, seccomp custody-role treatment incl. the 2C
post-exec dumpable clear).

**Independent verification** (`signer/verify.py`). The signer does not
trust the caller. For every request it replays the writer's framed
export itself: the COVEVT1 chain is verified link by link (the genesis
event at sequence 0 included), every anchor record is verified against
the anchor keeper's public key BY THE SIGNER, per-event anchor coverage
is checked, and currency is established against the keeper's CURRENT
head fetched over the signer's own keeper channel — a stale or forked
export refuses EVIDENCE_UNAVAILABLE. From granted events only, it
extracts the mandate state (recomputed digest), policies by lineage,
credential intervals under the 2C half-open currency rule, granted
evaluations, completed issuances, and commitments — each commitment
carrying the mandate state digest AT ITS OWN POSITION. Authentication
of a signing request then recomputes: the commitment digest from the
live mandate state (COV-SGN-07(b) family), the policy of record at the
commitment and at the head, the configuration digest against the
policy's signing authority, the completed issuance, the credential of
record at the commitment position AND at the head, the issuance
payload-hash binding, and the COVSIG1-SIGN signature under the
credential of record through the strict layer — before any gate is
driven. The presented envelope and transaction are checked first
(strict parse; envelope digest; configuration, mandate, policy,
source, amount, fee-cap and expiry agreement; R2 recomputation;
SigningPubKey equals the authorized key).

**Gate driving.** The signer drives the authority order over COVREQ1
on its own peer channel to the writer: gate.claim → gate.production →
production.claim → production (custody) → RETENTION → gate.release →
delivery.attempt. The writer's gate.production now accepts the full
COVCFG1 form of D2-T11: the configuration is established when it is
the inert digest OR the policy-of-record's `signing_authority_digest`
(parsed from the recorded policy); anything else refuses
CONFIG_MISMATCH (2B/2C/2D behavior for the inert form unchanged).
Signed bytes are written to the signer's retention file (mode 0600,
fsynced) BEFORE the release gate is driven; the only crossing of
signed bytes to the harness is the delivery response. The signing
receipt binds commitment digest + anchored position, configuration
digest, credential of record, policy digest, generation, and the
output identity (R5).

**Custody interaction.** Transaction signing exists only as custody's
`sign_tx`, and ONLY on the signer component's peer channel: the same
request on custody's main (harness) channel refuses SIGN_TX_CHANNEL
(E0.4). Custody gained the two filed derivation forms the closure
fixtures require (a plain SHA-256-of-string seed form, and the XRPL
signing-key form: entropy = SHA-256(label)[:16], seed = SHA-512Half),
with the filed derivation string recorded as its own index field
(`derivation_label`) because the filed strings contain spaces and
cannot be custody labels. Both filed keys reproduce exactly inside the
boundary (E0.3). Custody exposes sign counters (count + last label) so
continuation can prove whether a new signing happened (E5.1/E5.2).
Key material never leaves the custody surface; the signer's status
and logs carry digests only.

**COV-SGN-12 (same-generation re-production).** Continuation splits
in two, and the split is a consequence of the writer's own rules:
recovery.claim refuses CONSUMPTION_EXISTS once production is
consumed, so post-consumption continuation is RESUME — the same
claimant instance in a new process, fenced by the launcher-attested
process record — while TAKEOVER (a recorded successor via
recovery.claim) applies pre-consumption. A retained output is
released and delivered with NO new signing (custody's sign count
proves it, E5.1). A lost output is re-produced exactly once, only
with containment established from the order (production consumed, no
release, no attempt) and the destruction recorded; Ed25519 production
is deterministic, so the re-produced bytes are byte-identical (E5.2).
A recorded delivery attempt fences continuation absolutely:
ATTEMPT_EXISTS at both the writer and the signer, the amount stays
committed and unsettled — §12 assertion 6's accounting form (E5.3).

**Launcher-attested claimant exclusion (the real form).** The 2B
harness-actor stand-in is replaced. The writer's recovery.claim now
validates process facts when the attestation carries them (pid,
start ticks, boot id, instance, pipes closed, exit/signal outcome —
malformed facts refuse FENCING_NOT_ESTABLISHED; attestations without
process facts keep the 2B behavior). The continuing signer verifies
the fencing ITSELF: the operator's COVEXCL1 signature, agreement
between the attestation and the launcher's exit record on every
process fact, the record's role, the prior-instance binding, and the
boot identity — taken from the launcher's own statement over the
configuration channel (see §2). A live claimant blocks recovery; an
attested-dead claimant admits the successor, which then continues the
operation to delivery of the filed output at generation 2 (E4.1). A
PID-reuse pair (same pid, different start ticks) refuses, and the
launcher's append-only attestation log is cross-checked host-side as
the operator-side authority (E4.2).

**Physical separation (D2-T14, signer-side).** The Phase 1 synthetic
provider is unloadable inside the signer boundary: the component
shim's import blocker refuses the `covenant`, `synthetic_providers`
and `wire` roots, exercised adversarially by probe (E7.2). A signing
request naming `covauth/1` — by mechanism field or by a COVART1
artifact line — refuses PROVIDER_REFUSED and is recorded in the
signer's refusal log. The signer's import graph is audited on the
built tree (E0.1); its status reports `loaded_forbidden: []`.

**Offline §12 demo form.** The E2 flow IS the §12 sequence in offline
form: mandate → policy registration → COVDISPLAY1 approval ceremony →
issuance → commitment → floor-gated anchor → claim → production →
release → delivery → confirmation → settlement, under the adopted
§12 values (testnet form, native Payment, adopted caps) as offline
bytes, reproducing filed Closure Fixture 1 byte-for-byte (R4, R5,
TxnSignature). The output is verified three independent ways: the
strict layer on the host, the codec component's decode, and the JS
oracle (ripple-binary-codec 3.0.0) decode + byte-identical re-encode
(E2.2, E2.3). §12 assertions in signer form are checked at E8.1.

## 2. Environment finding: the boot identity inside the boundary

One correction to the build's own first assumption, found by the
battery and recorded here in the same family as the 2C dumpable-flag
correction. The signer's first fencing form compared the launcher
record's boot id against the boot id the signer reads from its own
`/proc`. On this machine those NEVER agree: a component inside the
boundary reads a different boot_id (`1e7b9c5b…` on this boot) than
the launcher records host-side (`51fb8e87…`). The boot identity of a
launcher record is the LAUNCHER's statement, so the signer now binds
the record to the boot identity the launcher delivers over its
configuration channel (`COV_CFG_LAUNCHER_BOOT_ID`); the
attestation↔record agreement on the boot id is still verified. The
launcher's append-only attestation log remains the operator-side
authority for what the launcher actually attested.

## 3. Tallies, with provenance

**2E battery: 29 PASS / 0 FAIL / 2 NOT RUN** (`run_battery_2e.py`,
full run on the final tree, 2026-12-29). Sections: E0 static audits,
filed digests, custody derivations, channel discipline (4); E1
bring-up (1); E2 happy path + three-way independent verification +
receipt + settlement (5); E3 refusals (10) — NO_COMMITMENT,
COMMITMENT_MISMATCH, POLICY_SUPERSEDED, CREDENTIAL_NOT_OF_RECORD,
stop-before-gate, DR3-F03 at G2 (stop after production authorization:
consumption proceeds, release refuses, bytes withheld), DR3-F03 at
G3 (stop after release: NOT recalled, bytes delivered), wrong-key
startup, strict-layer malformed envelope, Fixture 24 three-surface;
E4 claimant exclusion (2); E5 COV-SGN-12 (3); E6 ceiling (1); E7
separation (2); E8 §12 assertions (1); E9 NOT RUN (2).

**Regressions, re-run on the final tree after the last code change:**
2A 75 PASS / 0 FAIL / 0 NOT RUN; 2B 71 / 0 / 7; 2C 82 / 0 / 4;
2D 119 / 0 / 5 — every prior tally reproduced exactly, including the
2A baseline's two explained new-identity checks from 2D.

**Battery development, disclosed.** The first section runs were not
clean, and the failures divide honestly. Component-side defects
found and fixed: the replay required the export chain to start at
sequence 1 (it starts at the genesis event, 0); the genesis anchor
record does not chain-match the genesis event (chain-matching is
enforced for event_seq ≥ 1, mirroring the 2B export check) and
currency must compare the export's LAST anchor record against the
keeper head; the issuance payload arrives hex-encoded in the event
and must be decoded before the payload-hash binding and strict
verification; the strict layer's verdict field is `accepted`.
Battery-side defects found and fixed: codec component responses
carry no `ok` key; the granted-event helper needed the parsed
payload attached; a `waitpid` unpack; the class-registry name; and
E6's variant operation had to be sized to 700,000 drops because the
writer's cumulative-cap evaluation counts the operation's own
reserve alongside committed amounts (1,500,000 committed + 2 ×
700,000 ≤ the policy's 3,000,000 cumulative cap). The two
substantive findings — the boot-identity correction (§2) and the
Fixture 24 surface (§5) — came out of the same runs.

## 4. D2-T mapping for 2E

- **D2-T11 (full COVCFG1) — CLOSED.** The filed configuration runs
  the full sequence (E2), and Fixture 24's substituted configuration
  refuses at every surface (E3.10, §5). The writer's gate.production
  binds the policy-of-record's `signing_authority_digest`.
- **D2-T12 / D2-T13 (signer forms) — CLOSED.** Production,
  retention, release, delivery, continuation, and the ceiling are
  exercised in signer form (E2, E5, E6); the retained output is not
  readable by the verifier or writer identities and the signer's
  status carries digests only (E7.1).
- **D2-T14 (physical separation), signer-side — CLOSED** (E7.2).
- **D2-T16 — NOT RUN here; milestone 2F** by the adopted build order.

## 5. NOT RUN, limitations, divergences

- **NOT RUN:** D2-T16 candidate-evidence assembly (2F). The §16.4
  live testnet demonstration (outside the confined offline profile;
  nothing in this milestone submits to any ledger).
- **Fixture 24's form.** The closure text presents the substituted
  configuration at the production gate. In this build the
  substituted configuration cannot reach a request-time gate at
  all: started under the of-record digest it refuses CONFIG_MISMATCH
  (asserted digest ≠ block digest), and started under its own
  digest it still refuses to serve because custody holds the key of
  record and the startup agreement fails. The production-gate form
  is additionally exercised directly at the writer. Three surfaces,
  three CONFIG_MISMATCH refusals — recorded as the stronger
  behavior, not as the fixture's literal staging.
- **COV-SGN-07(b)'s executable form.** An honest writer cannot
  record a commitment whose digest does not recompute, so the
  digest-mismatch case has no writer-side staging. The signer's
  recomputation is exercised in its binding form (E3.2): a mandate
  block that does not recompute to the envelope's mandate digest
  refuses COMMITMENT_MISMATCH before any gate is driven.
- **PID-reuse epistemic limit.** In-boundary, the signer verifies
  attestation↔record consistency, the operator's signature, and
  the launcher-stated boot identity. A fully self-consistent
  fabricated attestation+record pair is indistinguishable inside
  the boundary; the launcher's append-only attestation log is the
  operator-side authority, and E4.2 cross-checks it host-side (the
  true record present, the forged start-ticks absent).
- **Failure model.** Process-kill class, as in 2A–2D. Component
  serve loops do not catch per-request exceptions (the 2B/2C
  shape); the dangerous interruptions are covered by the
  retention-before-release ordering and the attempt fence, and the
  kill points are exercised at six stages of the drive.
- **One-operation ceiling unchanged at one.** No raise was taken;
  the ceiling is enforced in-process (SIGNER_BUSY) and at the
  writer (PIPELINE_LIMIT) (E6.1).
- **Custody derivation labels.** The filed derivation strings are
  sentences with spaces; custody labels are identifiers. The
  derivation string is recorded as a separate index field. No
  behavior depends on the distinction.
- **A stale sentence answered.** `txlayer/representations.py`
  (2D) says producing an R4 "is milestone 2E's signer, which does
  not exist in 2D". Left untouched (minimal regression surface);
  this record is the answer.
- **Bootstrap still parked at step 4.** Everything ran in scratch
  stacks; no genesis on real surfaces; the candidate-manifest
  approval remains Mike's outstanding act (2F territory).

## 6. Gate state after 2E

Stage 1 COMPLETE (specification covspec-0.4.1 adopted). Stage 2
design CLEAR 13/13. Stage 2 implementation RELEASED (confined
offline profile) — milestones 2A, 2B, 2C, 2D, 2E COMPLETE; 2F
(integrated candidate evidence + pinned manifest; D2-T16) remains.
Stage 3 HOLD (separate authorization). Stage 4 NOT AUTHORIZED.
Stage 5 NOT AUTHORIZED (excluded). MCP authorizations NONE. The
§16.4 live testnet demonstration remains NOT RUN and outside the
profile.
