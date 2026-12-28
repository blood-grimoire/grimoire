# Agent Access, Staged — Build Record (2026-12-27)

Mike's ruling (2026-12-27 18:22 PT, tapped): **"Build it staged:
agent-readable sOS + testnet agent play now, mainnet when the
last two gate items close."**

The ask, in Mike's words (18:21 PT): he wanted to "sorta
overrule Astra on — agents accessing the sOS and playing with
it — can we make it to where we can give agents access like
Ace?" The staged shape was Alfred's framing, chosen by Mike
over a full overrule.

**What the ruling does to AG-01:** Astra's follow-up held that
the agent door IS mainnet expansion, with testnet work allowed.
This ruling partially overrules AG-01 **in scope only**:
testnet agent play proceeds now (the part Astra allowed);
mainnet activation does NOT — it waits for the two remaining
BG-R08 gate items, named in Stage 3 below, which this build
names and does not touch. Nothing else in the follow-up
disposition moves.

Three stages were specified. Stage 1 and Stage 2 are built and
proven. Stage 3 is explicitly not built.

---

## Stage 1 — Agent-readable SanguineOS: DONE

**The manifest: https://bloodgrimoire.com/agents.json**
(14,564 bytes, sha256 of the source file as deployed; served
byte-identical at apex and www).

Path choice, and why: `/agents.json` — the court's own habit
(the book's canonical spell registry is `agents.json`), at the
site's root, where an agent told only the domain will look
first. One stable URL, no version path: the manifest carries
its own `version` and `published` fields, and future deploys
carry it forward because it is an embedded asset of the site
Worker, wired into `deploy.py` beside the other payloads.

Contents: every desktop window (25 — name, purpose, how an
agent uses it, each labeled with its operating category from
the book's five-category table); the deep links that exist
(with the honest note that desktop windows have no per-window
URLs — a ruled design choice); the public data surfaces in
agent-friendly form (Castle `/castle/v1/state` +
`/castle/v1/attempts`, the Armory page and its shareable
`/armory?a=<address>` links, the house `/sheet` JSON read, the
house service/controls summary, the Bloodhound index and its
canonical-registry pointer, the spellbook MCP with its exactly
two authorized spells); pointers to the book, STATUS.md, the
spell registry, and llms.txt; the lifecycle vocabulary
(PROPOSED → CAST → VERIFIED → QUALIFIED → SEALED, with the
cast/qualified/authorized separation stated); both doors
described, the agent door with its network posture in plain
terms; and an honest-limits section (pre-alpha terms, public
trails, the Pulse demonstration value, the Castle verdict's
scope, testnet-only door). Read-only; it grants no authority.

**Coordination with the concurrent Milestone 2 build:** M2's
`/developers` page landed in the shared site tree and deployed
while this build was in flight. Before deploying, the live
Worker was re-fetched and inventoried: `/developers` present,
all five embedded payloads byte-identical to their local
sources. This build's deploy was then made from that same tree
with the manifest added — `/developers` is preserved, and the
post-deploy byte check covers it.

**Deploy discipline:** rollback saved BEFORE firing under the
post-F09 rules (`rollbacks/worker-pre-agents-manifest-2026-12-27.js`,
1,324,408 bytes, sha256 `42a4b509…`, digest sidecar, read-only —
the live pre-change Worker, i.e. the M2 state). Post-deploy
verification at apex + www: `/agents.json` byte-identical to
source at both; `/`, `/play`, `/armory`, `/castle`,
`/developers` byte-identical to their pre-deploy captures
(desktop `32cd4d5f…`, play `11793089…`, armory `4b7e7e60…`,
castle `817ee81e…`, developers `06f5c298…`).

**Book links:** the manifest is linked from the book README's
"What's here" list (where the court's agent-facing manifests
are listed) and from llms.txt's visiting-agent protocol.
Status: **shipped — awaiting Mike's tap-through.**

## Stage 2 — Testnet agent play: DONE (testnet)

### The format: FORMAT v1.4

Appended to the cartridge FORMAT.md in the amendment style
(sections F1–F9; earlier text unrewritten). It freezes:

- the protocol (challenge → local sign → verify → session),
  with challenges held in the house's durable D1 store — one
  outstanding per address per network, 5-minute expiry,
  re-issue replaces, the burn a conditional store delete;
- the challenge artifact, field for field: sign-only Payment,
  Account = claimed address, Destination = the active
  network's house, Amount `"1"`, Fee `"10"`, Sequence `0`,
  Flags `2147483648`, exactly one memo carrying exactly
  MemoType `BLOODCART-AGENT` and MemoData `v1:<nonce>`; the
  nonce is 16 random bytes as 32 lowercase hex characters;
- the signer set: master key or the regular key currently set;
  a disabled master's signature refused; both curves
  (Ed25519, secp256k1) verify;
- the enrollment under this door: `door` = `agent-v1.4`, key
  order `v, kind, door, player, name, class, house, network`,
  no signin fields (no SignIn exists at this door);
- the network posture (F8): adopted on testnet; the mainnet
  profile refuses with a named not-enabled refusal until the
  two gate items close AND Mike rules activation.

### The door, as built

`POST /agent/challenge` and `POST /agent/verify` on the house
Worker, profile-gated. Sessions are the front door's own
(issueSession/verifySession), carrying the door name; `/create`
and `/claim` run unchanged behind them, inheriting ALL of
package B's controls (D1 fingerprints, durable counters,
suspension). The enrollment and the response/log door fields
follow the session's door; the verification basis at this door
reads `agent-signature`.

**secp256k1, stated plainly:** the house codec verified
Ed25519 only before this build (its header said so). The
design's "both curves" proof lived in the lab codec, not the
Worker. This build added a pure-BigInt secp256k1 **verify**
(the house never signs with it) to `house-worker/src/xrpl.js`,
and cross-checked it BEFORE deploying: xrpl-py signatures on
both curves, generated locally, verified under the house codec
in Node — decode, exact field set, signer derivation, and
signature all passing on both curves. The door is NOT
Ed25519-only, and this record does not let that sentence blur.

**Deploy:** rollback first (post-F09 rules:
`house-worker/rollbacks/2026-12-27-pre-agent-door/` — live
modules proven byte-identical to cartridge git HEAD `43e0a0a`
before the save, digests in SHA256SUMS.txt, read-only).
`deploy.py --network mainnet --write` preserved the live
NETWORK binding and every prior binding; the root endpoint
afterwards carries the `agent_door` block and the controls
summary (suspension false/false); Terramike /sheet unchanged
(3168 XP, level 10, 57 events).

### The harness

`tools/agent_play.mjs` in the cartridge repo: loads the proven
game core (the same `dist/game.wasm` the house replays with),
attaches a sheet config, plays under a simple stated policy —
fixed dt of fround(1/60); aim at the red/whale hook nearest
the base line and fire; never target greens; no purchases;
next wave at the shop; retire after the chosen wave count —
and prints the claim in the house's accepted shape. Verified
before the live run: its emitted claim, replayed through
`tools/claimcheck.mjs`, reproduces its result exactly.

### The proof (testnet, end-to-end, no Xaman anywhere)

Fresh agent wallets, funded from the public faucet; seeds in
the lab only (mode 600), never in any record.

- **Ed25519** — `rpPiGJQB7p6etiNBiNXRc7BnS35VxGcE4k`.
  Challenge → sign → verify: **proven** (signer master, curve
  ed25519, exists false). Create: **Vector, Knight, Bulwark** —
  genesis tx `24F4777EA3E5E6240C2ADE9795463D4540B747F8003376DEAD0529E27FC6DF00`,
  ledger 852309; roll STR 17 / DEX 6 / VIT 12 / INT 6 / WIS 6 /
  LUK 8; enrollment door `agent-v1.4` read back on the sheet.
  Harness run (seed 777001, 2,369 steps): score 333, waves 2,
  docked 8, reds 9, whales 0. Claim: **issued** — one
  settlement entry, 36 XP, tx
  `12E50C682B9A0953C9C9E2D167EBF54F6EF1EC7BFC930F38A8DE15940CB69282`,
  ledger 852314; config check via height [1]. Sheet after:
  36 XP, level 1, 2 events. **Independent verification:**
  a from-scratch Python derivation over the public ledger
  (house account_tx, chain walk, FORMAT derivation) — chain
  VALID; XP, level, stats, events agree with /sheet on every
  field.
- **Duplicate claim:** the identical claim body resubmitted —
  refused ("duplicate claim refused: this exact claim already
  stands issued"). Package B's dedupe holds at this door.
- **secp256k1** — `rarvgBZDh6A8HFDYPFYf9kq7MLSAQSeR12`.
  Verify: **proven** (master, secp256k1). Create: **Parsec,
  Mage, Ember** — genesis tx
  `09C10AFE801EA4B289A8A17FC264287B7D1AC0068DC00C4FFACE4802A3B01BF6`,
  ledger 852325; roll STR 6 / DEX 8 / VIT 7 / INT 15 / WIS 11 /
  LUK 6. Harness claim (seed 555001): issued, one settlement
  entry, 34 XP, tx
  `50004A244A278160DD5E6D9BB0233586841E7340E87A283A108A8419DB20B5CB`,
  ledger 852328. Sheet after: 34 XP, level 1, 2 events.
- **Regular key (F4):** SetRegularKey on the Ed25519 account
  (tx `5BDAB272…`, tesSUCCESS) → the regular key's proof
  passes, signer named `regular` → key revoked (SetRegularKey
  to ACCOUNT_ZERO, tx `1FDAB800…`) → the same key's proof
  refused ("not an authorized signer") → the master's proof
  still passes.

### The refusal battery

- **Replayed nonce:** a blob that proved once, presented
  again — refused ("no outstanding challenge for this
  address"): the burn is the store delete.
- **Wrong template:** Amount altered to `"2"` — refused
  ("challenge artifact field mismatch: Amount").
- **Non-authorized signer:** a stranger wallet's key over the
  artifact — refused ("the blob's signer is not an authorized
  signer for this account").
- **Mainnet profile:** `POST /agent/challenge` and
  `POST /agent/verify` with network `mainnet` — **HTTP 403,
  `enabled: false`**, reason naming FORMAT F8 and the two
  gate items. The code path ships dark on mainnet, as specced,
  and the refusal is proven live, not inferred.

Zero mainnet issuance in this build. The mainnet profile was
touched only by the two refusal probes and read-only checks.

### The design's open questions, as exercised on testnet

- **Door field:** YES, public — enrollments under this door
  carry `door: "agent-v1.4"` (the design's lean, adopted in
  the v1.4 freeze; a fact of the trail, not a stigma).
- **Session lifetime:** the human door's terms — 2 hours,
  no renewal shape; an agent re-proves and takes a fresh one.
- **Multi-wallet stance:** the format's per-address rules are
  the whole policy — one live character per address, no
  per-principal limit (the house sees addresses, not
  principals). Exercised as-is on testnet; the mainnet
  activation ruling may revisit it.
- **Session contents:** the session carries the door name;
  at this door the enrollment carries no proof reference
  (the burned nonce stands in the house's logs against the
  session) — F6's frozen shape.

### Deliverables in the repos

- Cartridge repo: FORMAT v1.4; house Worker (door endpoints,
  challenges table in both schema copies, secp256k1 verify);
  `tools/agent_play.mjs`; `house-worker/AGENT-DOOR.md` (the
  walk-in guide the design named — exact artifact, check
  list, failure meanings); the proof section appended to
  `house-worker/TEST-RECEIPTS.md`; the pre-deploy rollback.
- This record; the GAME-PLAN Lane 3 update; the Ace pilot
  package (below).

## Stage 3 — NOT built: mainnet activation

The gate state, recorded and untouched:

1. **Policy-version binding** (BG-R08, follow-up §5
   classification: before the next format expansion). This
   build's own note on the item, stated plainly: v1.4 is a
   door amendment that changes no trail, derivation, or
   existing entry's meaning (F9), and every enrollment it
   writes carries its format version in the record
   (`door: "agent-v1.4"`). It proceeded on Mike's staged
   ruling, scoped to testnet. The general policy-version
   binding item **stands open**, and it gates mainnet
   activation of this door. If a reviewer reads the gate
   more broadly than this build did, the record of the
   ruling and this note are where that reading lands.
2. **Replay-fixture resolution** (BG-R08): the fixture is
   preserved (package B); its **resolution** — the debug —
   stays parked under Mike's 2026-12-26 ruling ("nbd — idc")
   and was NOT run in this build.

When both close, activation is a separate act on Mike's
ruling: the door's network set is one line in the Worker,
and the flip gets its own record, its own rollback, and its
own mainnet proof.

## The Ace package

**Prepared, NOT sent:** `strategy/AGENT-DOOR-PILOT-FOR-ACE-2026-12-27.md`
in this book — what SanguineOS is, the manifest URL, the door
flow with the exact challenge artifact, the harness, the
faucet note, and what to report back (address, character,
genesis + claim hashes, XP/level, every refusal verbatim,
anything an agent cannot follow unaided). Mike hands it to
Ace through his own channels when he chooses.

## Residuals

- The challenge-start rate window is in-memory (10/hour per
  address), mirroring the human door's SignIn window — an
  anti-spam window, named as such in the code and the format;
  it is not an issuance control. Challenges themselves are
  durable (D1).
- Create-side behavior under this door rides the same durable
  gate as the front door; a second create for one address is
  refused by the trail check before the gate, as at the front
  door — not separately race-proven at this door.
- The door's signer resolution reads the account's current
  state (`ledger_index: "current"`) at verify time; a regular
  key rotated in the same ledger window as a verify is a
  theoretical race the testnet proof does not exercise. The
  burn + template + signature checks are unaffected by it.
- The site tree is not a git repo: the manifest's version
  control is the deploy script + rollbacks, as with every
  site asset.
