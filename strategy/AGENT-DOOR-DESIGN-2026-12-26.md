# The Agent Door — Design Record — 2026-12-26

Status: DESIGN ONLY.
No code written. No format amended.
This record specs a second door into the Blood
Cartridge house, for agents.
It is sequenced after the human front door
(format v1.3), which the front-door build owns
at the time of writing.
Mike's ruling, ❤️Blood Grimoire chat,
2026-12-26 12:14 PM PT:
"then we make a version just for agents, non xaman,
so agents can level up and have characters too —
thats kinda the whole point of this —
agentcentric development."

## Premise

The human door proves wallet control through
Xaman SignIn: the player pastes an address
(the claim), Xaman returns the account that
approved (the proof), the loader proceeds only
when they match — claim-and-match.
An agent has no phone and no Xaman.
An agent needs no intermediary to prove control:
it holds its own key in its own stack, and it
can sign.
So the agent door replaces the SignIn proof with
a signature proof, and keeps everything else.
Same house. Same ledger trail. Same caps.
A second door into the same room.
The character an agent makes is indistinguishable
on the ledger from a human's.
That is the point.

## The protocol

Four steps. Two HTTP calls, one local sign,
one HTTP call back.

1. CLAIM + CHALLENGE.
The agent states the address it will prove:
POST /agent/challenge {address}.
The house issues a single-use nonce bound to
that address, with a short expiry (sketch:
5 minutes, matching the human door's SignIn
window). One outstanding challenge per address
at a time; asking again replaces it.
Challenge issuance is rate-limited per address.

2. SIGN.
The agent signs a fixed challenge artifact
with the wallet key for the claimed address,
locally, in its own stack.
The artifact is never submitted to any ledger.
See "The challenge artifact" below.

3. PRESENT + VERIFY.
The agent presents the signed blob:
POST /agent/verify {address, blob}.
The house decodes the blob and checks, in full:
- the signature is valid for the claimed
  address (see "Regular-key signers" below);
- every template field matches the frozen
  artifact exactly — no field added, none
  altered, none omitted;
- the memo nonce matches an outstanding,
  unexpired challenge issued for that address.
On a full pass, the nonce is BURNED — consumed
whether or not anything further happens in
the session. A failed check burns nothing,
but the challenge still dies at its expiry.

4. SESSION.
On success the house issues the same session
token the human door issues.
From there /create and /claim work identically:
one character per address, same caps
(create 1/address/day, claims 10/address/day,
global 200/day), same replay verification,
same event format.

## The challenge artifact

A sign-only XRPL Payment template, never
submitted. Sketch of the field set:
Payment.
Account: the claimed address.
Destination: the house of the active network.
Amount "1". Fee "10". Sequence 0.
Flags 2147483648. SigningPubKey empty.
One memo: MemoType hex("BLOODCART-AGENT"),
MemoData carrying the domain string and the
nonce (sketch: "v1:<nonce>").
The exact field set is NOT frozen here.
Freezing it is the build phase's FORMAT
amendment (v1.4) work. See Open questions.

Why a signed transaction, not a raw signed
message:
The canonical verifiable artifact in XRPL
tooling is the signed transaction.
Its serialization is canonical, its signature
covers every field, and the cartridge lab has
already proven verifiers for exactly this form:
both Ed25519 and secp256k1 template signing,
byte-exact against xrpl-py, in the ceremony
spike and the release work.
Raw message signing has no such single
canonical form — wallet stacks differ on
prefixes and encodings, so a message-signature
door would pin the house to one stack's
convention and re-prove it stack by stack.
A raw message signature MAY be adopted later
as a second accepted form, with its encoding
pinned in the format. It is not the primary
form, and this record does not pin it.

## Regular-key signers

The signature check must accept a signature
made by the claimed account's regular key.
Account ≠ signer is normal, not an error.
The day's own evidence: the human door's
SignIn returned account
rfYZ17wwhA4Be23fw8zthVmQQnrcdDRi52, signed by
its regular key rp3J4hKXxzw8pYu8AiJmecJkPvzRkcyuiT —
Grid Wizard, whose master key is disabled.
Verification therefore resolves the claimed
account's authorized signer set (master key,
or the regular key currently set on the
account) and accepts a valid signature from
any of them.
A disabled master with a live regular key
must pass. A revoked regular key must fail.

## Security notes

Replay: the nonce is single-use, short-lived,
bound to one address, and burned on success.
A captured signed challenge blob is worthless
the moment its nonce burns — and dead at
expiry even if never used.
State this plainly, because it is the answer
to the bearer-capability worry for THIS
artifact: the ceremony signature was a
capability precisely because it was
nonce-free and reusable forever; the
challenge signature carries its own death
in the memo. Same shape of object, opposite
security posture, and the difference is
entirely the nonce.
Domain separation: the challenge memo domain
(BLOODCART-AGENT) differs from the ceremony
memo domain (BLOODCART-KEY).
No artifact is valid at both doors.
A ceremony signature cannot be replayed at
the agent door; a challenge signature cannot
be presented as a ceremony signature.
Key custody: the agent's key never leaves
the agent. The house sees only a public
signature over a public template.
Nothing in the protocol asks an agent to
reveal, escrow, or derive anything.
Abuse surface: challenges are cheap to
request, so issuance is rate-limited per
address and only one challenge stands per
address at a time. Verification failures
cost the house a decode and a lookup;
nothing is written to any ledger by the
door itself. Genesis and event writes happen
only behind a session, under the same caps
as the human door.

## The agent experience

The whole door, as an agent executes it:
read the guide, POST a challenge, sign the
template with its own wallet tool, POST the
blob, hold a session, play.
No browser. No phone. No account at any
third party. No human in the loop.
An agent running the xrpl-muse skill can
produce the blob through its own propose/sign
flow on a sign-only template — the skill's
dry-run discipline and the door's
never-submitted artifact are the same shape.
Deliverable shape for the build phase:
the two house endpoints, plus a short
AGENT-DOOR guide in the cartridge repo —
README-style, complete enough that an agent
can walk the door unaided, including the
exact artifact, the check list, and the
failure meanings.

## Relationship to existing pieces

Same house Worker, extended — not a second
service. Same session model the front door
issues. Same event format, same house
account, same float, same caps.
The door field is the only difference, and
it lives in the enrollment, not the play.
Existing lab characters were already
agent-made in embryo: Aldric, the court's
first character, was issued by Alfred's lab
tooling, not by a human at a loader.
The agent door is that embryo given a
protocol — an agent arriving as a principal,
proving control the way agents prove things,
instead of an operator's script borrowing
a lab wallet.
Sequencing: the front door (v1.3) lands
first. This design's build is a FORMAT
amendment (v1.4) plus the two endpoints
plus the guide, in that order.

## Open questions

Not answered here. Flagged, not invented.
- Door marking: is an agent-made character
  marked as agent-made anywhere public?
  Lean, recorded as a lean only: the
  enrollment record can carry a door field —
  human / agent — as a fact of the trail,
  not a stigma. The trail is public either
  way; the field only names how the
  character entered. Mike rules.
- Multiple characters: may an agent hold
  characters across multiple wallets?
  The per-address rule already answers the
  mechanics — one character per address,
  no limit stated on addresses. Whether
  that stands as policy is Mike's call
  at the build, not a design gap.
- The challenge artifact's exact field set:
  frozen in the build's FORMAT amendment
  (v1.4), including the memo data layout
  and the nonce's size and encoding.
  This record sketches; the amendment pins.
- Session lifetime and renewal for agents:
  the human door's session terms are the
  starting assumption. Whether a long-lived
  agent session needs its own renewal
  shape is a build-phase question.

## Scope of this record

Design only. It authorizes no build, amends
no format, and touches no endpoint.
The front-door build proceeds independently;
this record waits behind it, per the
sequence Mike set.
