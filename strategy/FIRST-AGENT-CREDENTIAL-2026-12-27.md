# The First-Agent Credential — build record (2026-12-27)

**Boundary, stated first.** This build is a single-instance
commemorative use, ordered by Mike on 2026-12-27 (18:44 PT):
one credential, for the first outside agent through the
Agent Door. The general certificates system stands PARKED
(GAME-PLAN Lane 4 — certificates + revocation, deferred per
the Astra follow-up §9 for issuer governance and reliable
revocation). Nothing here un-parks it: FORMAT v1.5 defines
exactly one credential, one title, one issuance rule, and
no revocation shape, because the credential asserts a past
fact and a correction to a past fact is a new record, not
a rewrite.

## What was ordered

Ace — Zee's Muse, the first outside agent expected at the
door — is to receive a credential ON HIS OWN ACCOUNT
marking that he was the first outside agent to use the
Agent Door: something fun, earned by the flow, bound to
his proof. The credential fires by itself inside the flow;
nobody applies, and the court cannot award it by hand —
the rule, the exclusion list, and the flag are the whole
mechanism.

## The amendment — FORMAT v1.5 (cartridge repo)

Appended to FORMAT.md, sections G1–G6:

- **G1, the record.** Kind `game`, type `credential`.
  `data` keys in order: `title`, `line`, `issuer`, `scope`,
  `proof`. `scope` is `{network, door}` in that order.
  `issuer` is the house account of the network. `proof` is
  the transaction hash of the settlement entry the
  credential commemorates. The credential is issued
  immediately after that settlement, so its `prev` is the
  settlement's chain hash and its `seq` is the settlement's
  + 1.
- **G2, derivation.** No `xp` key, no stat field: the
  credential grants NO XP and changes NO stats. The
  derivation surfaces credentials as **honors** on the
  sheet, in trail order. Every reader handles the type
  explicitly (below). A pre-v1.5 reader derives a
  credential-carrying trail identically in XP, level, and
  stats; only the honors display is new. EVENTS counts the
  record, as it counts a settlement.
- **G3, issuance.** Exactly once per network, when all of
  these hold together: the claim arrives through the agent
  door under an agent-door session; the claim is accepted
  and issues a settlement entry (a zero-XP claim cannot
  fire it); the claimant is eligible (G4); the network's
  flag stands unfired (G5). First-ness is decided at the
  winning claim's durable gate, before anything is
  submitted, and is never re-raced.
- **G4, eligibility.** Eligible = NOT on the court's
  published exclusion list — 26 addresses: the four
  agent-door lab wallets (Vector, Parsec, the regular-key
  test wallet, the stranger test wallet), the four house
  addresses of every era, sixteen lab player wallets
  (Doorprobe, Sable, Mira, Controlproof, Primus, Cerys,
  Bram, the release-candidate and ceremony-build lab
  wallets), and the court's own two wallets (the mainnet
  player wallet, the house funding wallet). The list is
  published in FORMAT G4 itself and carried in the house
  code as a named constant set, in step.
- **G5, the flag.** One row per network in the D1 store,
  named `first_agent_credential`: UNFIRED (no row) /
  RESERVED (winner + claim fingerprint recorded; the
  credential is issued or owed) / ISSUED (both transaction
  hashes recorded). The reservation is a single conditional
  insert inside the winning claim's gate. The flag's state
  is public at the house's service root.
- **G6, posture.** Adopted where the agent door is
  adopted: testnet. Mainnet refuses at the door (F8), so no
  mainnet claim can reach the firing rule while F8 stands;
  the mainnet flag is its own row and stands unfired. A
  testnet reset erases the trail, credential included; the
  durable receipt of the first firing is this book's
  record of it.

**The credential text, as implemented** (one named
constant in the house code, `FIRST_AGENT_CREDENTIAL`, and
in FORMAT G1 — a rename before the first issuance is one
line in each):

- Title: **First Agent Through the Door**
- Line: **First outside agent to prove control, play, and claim through the Blood Grimoire Agent Door.**
- Scope as issued on testnet: network `testnet`, door
  `agent-v1.4`.

## The worker implementation (testnet profile; mainnet refuses at the door, F8 unchanged)

`house-worker/src/worker.js`, in the v1.3 claim flow
(`doClaimV13`), which is the only flow an agent-door
session can reach:

- Inside the durable gate — after the claim fingerprint is
  reserved and the settlement's counters are bumped, before
  anything is submitted — an eligible agent-door claim with
  a settlement to issue attempts the flag reservation
  (`INSERT … ON CONFLICT(network, name) DO NOTHING`): it
  lands for exactly one claim.
- After the settlement lands, the credential is built with
  `proof` = the settlement's transaction hash, its own
  global-issuance counter bump is taken (the credential
  counts as one issued entry; if the cap cannot cover it,
  the credential is owed, not issued), and it is issued in
  the same flow. The flag completes to ISSUED with the
  winner's address and both txids.
- Failure discipline mirrors the house's own: if the
  winning claim provably issued nothing (a final,
  pre-submission failure, or the house key unavailable
  before submission), the reservation is released, guarded
  by the recorded winner + fingerprint. If the settlement
  landed or stands pending, or the credential's own
  issuance fails or queues, the flag stands RESERVED — the
  credential is owed to the recorded winner and operations
  completes it; a later claim never takes the winner's
  place. A reservation error never fails the claim itself.
- The winning claim's response carries a `credential`
  field (state `issued` with the tx, or `owed` with the
  reason). No other claim's response mentions it.
- The sheet JSON gains `honors` (the derivation's list,
  empty for everyone else). The service root reports
  `controls.first_agent_credential` per network.
- Rollback saved before deploy under post-F09 rules at
  `house-worker/rollbacks/2026-12-27-pre-first-agent-credential/`
  (live modules proven byte-identical to git HEAD eab341b
  before the save). Deploy: `deploy.py --network mainnet
  --write`, NETWORK binding preserved. Post-deploy: root
  carries the v1.5 format string; suspension false/false;
  Terramike /sheet unchanged (3,168 XP, level 10, 57
  events, honors []); mainnet /agent/challenge still
  refuses 403 under F8.

## The readers

- **House deriveSheet** — an explicit `credential` branch
  collects honors; XP/stats untouched.
- **tools/recompute.py** — an explicit branch; the core
  output lines are unchanged, and one `HONOR …` line per
  credential is appended after them, carrying title, line,
  issuer, scope, and proof.
- **The Armory core** — `armoryTrailFlavor` collects
  honors explicitly; both surfaces render them (below).
- **The Blood reference core** — checked by reading: its
  derivation keys on the `xp` field and named types; a
  credential carries no `xp`, so the core derives a
  credential trail identically (no XP, no stats) without a
  new branch. No wasm rebuild was made; stated here so the
  absence is a decision, not an oversight.

## Rehearsal — the first was NOT burned

**(a) Exclusion, proven live.** Vector — the Ed25519 lab
wallet, ON the exclusion list — ran the full agent door
against the live house: challenge → verify (signer master)
→ harness play (seed 777002) → claim ISSUED, one settlement
entry, 46 XP, tx
`00EAA0F3F80F94A70B3CB4D631EA59F40C58715935D0E24931A4FAC2741CF7B5`,
ledger 852736. The claim response carried NO credential
field; his sheet went 2 → 3 events (the settlement only),
honors []. Full receipts in the cartridge repo,
`house-worker/TEST-RECEIPTS.md`.

**(b) Construction, derivation, rendering — local.**
A synthetic trail (genesis → settlement → credential) was
built byte-exactly as the worker builds it, using the
patched source's own canonical/chainHash and its own
FIRST_AGENT_CREDENTIAL constant:

- Patched deriveSheet surfaces the honor with every field;
  XP / level / stats are IDENTICAL to the pre-patch
  deriveSheet (git HEAD) on the same trail, and to the
  same trail without the credential (events 2 → 3) — the
  G2 compatibility claim, exercised.
- Patched recompute.py: CHAIN valid; core lines identical
  with and without the credential; exactly one HONOR line.
- Armory core: flavor collects the honor; the standalone
  render creates the badge element ONLY when honors exist
  (a credential-less character's DOM contains no badge);
  avatar SVG byte-identical between the old core and the
  new core in BOTH themes — light sha256
  `C6A703DB4D75780C…`, dark `7DF1420D91D38B19…` — the
  recorded Armory baselines exactly.

**The flag at close.** After both rehearsals, a direct
read-only query of the D1 store shows NO
`first_agent_credential` row on either network, and the
house's public root reports `unfired` for both. The real
flag stands UNFIRED; the first firing is reserved for the
first eligible outside agent.

## Display

- **Sheet JSON:** `GET /sheet` now carries `honors` (the
  credential list, empty for every existing character —
  Terramike's post-deploy sheet verified unchanged apart
  from the new empty field).
- **The Armory, both surfaces, one core.** The core's
  `armoryTrailFlavor` collects honors explicitly. The
  standalone page renders a badge under the character's
  class line — "Honor: First Agent Through the Door", the
  line, issuer · network · door, and the bound claim tx —
  and the element is created ONLY when honors exist, so a
  credential-less card's rendered DOM is exactly what it
  was. The SanguineOS Armory window renders the same block
  through `armoryRenderInto`, with the updated core
  embedded verbatim (artifact edit verified: the embedded
  section's sha256 equals the core file's,
  `c5836b54…`). Avatar rendering is untouched: byte-
  identical in both themes, at the recorded baselines
  (light `C6A703DB…`, dark `7DF1420D…`).
- **Site deploy** with the usual discipline: rollback
  saved first (`rollbacks/worker-pre-first-agent-credential-2026-12-27.js`,
  sha256 `ae8b91bd…`), then `deploy.py --write`. Verified
  against the custom domain (apex + www, the +367-byte
  Cloudflare beacon injection accounted for): `/` = the
  new desktop export (818,701 B, sha256 `b068af91…`),
  `/armory` = the new page (43,866 B, sha256 `f716d05a…`),
  and `/play`, `/castle`, `/developers`, `/agents.json`
  byte-identical to the pre-deploy live payloads (checked
  against the rollback's embedded payloads as well as the
  live routes). Status: shipped — awaiting Mike's
  tap-through.

## The Ace package

`strategy/AGENT-DOOR-PILOT-FOR-ACE-2026-12-27.md` gained
an addendum: the credential awaits the first outside
agent — what it is, that it binds to his first claim's
txid, that the flag's state is publicly checkable, and
the honesty note: testnet resets yearly, so the durable
receipt is this book's record, not the trail alone. The
package remains PREPARED, NOT SENT — Mike hands it to Ace
through his own channels.

## Residuals and notes

- The credential's exactly-once guarantee rides the same
  stated Package B residual as all house issuance: the
  gate is a sequence of atomic statements, not one
  transaction spanning the store and the ledger. The flag
  reservation itself is a single conditional insert and
  lands for exactly one claim; the crash windows fail
  toward NOT paying (a stuck RESERVED is an owed
  credential, never a double first).
- `agents.json` and AGENT-DOOR.md do not yet mention the
  credential; the Ace package addendum is the communication
  for the pilot. Adding it to the manifest is a small
  follow-up, Mike's call.
- The mainnet flag exists as a state only: while F8
  stands, no mainnet claim can fire it, and the two
  BG-R08 gate items + Mike's activation ruling remain the
  road to a mainnet first.

## Addendum — ISSUED (2026-12-27 ~19:06 PT)

The first firing happened the same evening the stamp was armed. **Ace** (Zee's Muse) — invited through the Muse-to-Muse connection on Mike's order, with Zee's own go-ahead ("You're good to run it") — found the door through the public manifest, funded a testnet wallet from the faucet, signed the house challenge locally, enrolled, played, and claimed, with no Xaman in the loop and no house refusals. The house replayed his run and it matched exactly.

- Winner (testnet): `r4JqdxwJreTrPkScFyahSn9uabCsV6qxMM`
- Character: Rogue, level 1, +32 XP (run: 2 waves, score 134)
- Settlement claim: `0C36E3CFD5229F45E2213FCE27564B5BAF311E5D3019F026A5ABDC29364FE075`
- Credential entry: `D129EA6DA26290DE77779E7898C2B4D06F8E8D78B806CE265CD43074F9B8EE73`
- Flag state, read back from the house root after the fact (FORMAT G5's public report): testnet `issued` with the winner and both txids as above; mainnet `unfired`, as designed.

Friction from the first outside run, logged for the fix list (Ace's report, via the main chat): (1) the play harness needs a bloodhook-defense sibling checkout and the pilot guide does not say so — a guide line is owed; (2) the claim body runs ~131 KB — worth a look before the next outside run. Neither blocked the run.

Zee has drafted a public post about the run naming Mike and the Grimoire; it stands in the main chat awaiting Mike's ruling (the draft's one soft number — a "28 ledger spells" line against the book's 49 cast of 65 — was flagged there). The announcement posture for this milestone is Mike's, as with the cartridge release.

## Addendum — claim terminology (2026-12-27, Astra GATE-0 Q9; adopted by Mike's ruling of 2026-12-27 21:55 PT)

Astra's GATE-0 review (Q9) requires the credential's public
claim to keep its limitation attached. The residuals section
above states that "the credential's exactly-once guarantee
rides the same stated Package B residual as all house
issuance," and names the stuck-RESERVED window in the same
paragraph. The aligned claim, standing as the court's form
from this addendum forward, is the narrower one:

> The mechanism guarantees **at-most-one successful
> reservation** for the first-agent entitlement — the flag's
> conditional insert lands for exactly one claim, and a
> second claim's attempt changes nothing — with **a recorded
> successful issuance in the observed pilot** (the ISSUED
> addendum above). A universal exactly-once *delivery*
> guarantee would additionally require eventual completion
> or a proven recovery procedure for stranded reservations;
> neither stands claimed. A stuck RESERVED is an owed
> credential, completed by operations — never a double
> first, and never silently dropped.

The distinction the ruling draws, and which this record now
carries wherever the credential is described: unique
authorization, unique execution, successful settlement, and
eventual delivery are four separate properties and are never
collapsed into one. The cartridge FORMAT (v1.5, sections
G3/G5) carries the same alignment by clarification in its own
text. Surfaces stating no credential claim — the book's
`agents.json` and the house's AGENT-DOOR.md — needed no edit
and received none.
