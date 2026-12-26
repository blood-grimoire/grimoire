# The Xaman Ceremony Test — 2026-12-26

Status: determinism through Xaman UNPROVEN.
One completed Xaman signature on the pinned template stands.
No second completed signature exists.
The ceremony's viability for Xaman players stands OPEN.
This record carries the full test, round by round, with its
failures at full weight.

## Purpose

The question: can Xaman serve as the Key Ceremony door for
Blood Cartridge format v1.2?
The ceremony's life is reproduction.
A player signs the fixed template transaction, sign-only,
never submitted.
The cartridge key is SHA-256 of the TxnSignature bytes.
Re-running the ceremony must reproduce the identical
signature, or the wallet is not an un-losable key.
The lab proved that reproduction for its own signers.
This test asked whether Xaman's signer and backend
reproduce it too.

The app is "xrpl.blood", created by Mike at the Xaman
developer console on 2026-12-26.
Its description: "the xrpl written in blood".
Backend payload creation only: on.
Credentials stand in a mode-600 lab file.
They were never printed, never committed, never carried
in chat.

The template, per FORMAT v1.2 amendment B2 plus the
round-2 pin:
Payment.
Account: the player's own address.
Destination: the mainnet house,
r4M9sHutau1nnSVcHAPp46paPLhZ3Usknx.
Amount "1". Fee "10". Sequence 0. Flags 2147483648.
SigningPubKey empty.
One memo: MemoType hex("BLOODCART-KEY"),
MemoData hex("v1").
LastLedgerSequence 2000000000 — the pin, added after
round 1 taught why it is needed.
Every payload in every round carried submit: false.
Nothing in this test was ever submitted.
Nothing was ever dispatched to a node.

The test account is rJz7ooSyXQKEiS5dSucEyjxz5t6Ewded6n.
Its signing key is secp256k1, master key.
Mike signed every round by hand, in his own Xaman,
on his own phone.
Alfred created payloads and read records only.

## Access, recorded plainly

This VM's egress is banned at xumm.app.
Cloudflare refused it by client signature
(error 1010), then by IP even with a declared
User-Agent.
All API work in this test ran from hermes-hq's egress,
carrying the declared User-Agent
"BloodGrimoire-House/0.1 (+https://bloodgrimoire.com)".
The credentials passed over ssh stdin only, into an
in-memory process, never written on that box.
The API credentials were never the problem.
On the working route the API accepted them first try.
Any production shape inherits this fact:
the house needs its own clean egress route to Xaman.
This VM is not one.

## What stands proven

These results hold regardless of the open question.

Xaman preserves a fully pinned template byte-exact
through signing.
The one completed signature's blob is 211 bytes.
It diffs clean against the template in every field:
account, destination, amount, fee, sequence, flags,
the pinned LastLedgerSequence, the memo.
The signature verifies cryptographically against the
blob's SigningPubKey.
That key derives to the named account.
The signer is the account's own master key.

The baseline signature, round 2, payload
dfdac3f6-a044-4774-bb79-e328a73f867f:
transaction ID
9AA628188E76FA324CF24ACD8CE6546926F72F4FD556F52715A27881C916CAEF.
TxnSignature head 3044022041C1BC1F,
tail A2D7B667FB9416A8.
Derived-key fingerprint — SHA-256 of the signature,
first 8 hex: 64664af9.
Origin QR. Sign method BIOMETRIC.
Resolved 48 seconds after creation.
submit: false held. dispatched_to_node: false.
This baseline was re-fetched and re-verified fresh at
every later round.
It never changed.

Lab-side determinism stands already proven in the
release work, for both Ed25519 and secp256k1:
the same template signed twice in the lab reproduces
byte-identical signatures and derived keys.
The open question is only Xaman's signer and backend.
It was never the cryptography.

## Round 1 — the unpinned pair

Payloads 457f28b2-9c06-4e3f-b8df-c4bb664a564f and
e12db1bf-3965-4a01-9697-89f53760b665.
The template as first sent carried no
LastLedgerSequence.
Both payloads signed and resolved:
18:42:43Z and 18:43:08Z.
Both signatures verify, under the correct account.

But Xaman inserted a fresh LastLedgerSequence into
each at signing: 109256586 into the first,
109256592 into the second.
The signed inputs therefore differed.
The signatures differ.
Determinism was untestable in this round.
The lesson is permanent: pin every field.
The format's template now carries the pin.

## Round 2 — the pinned pair

Payload dfdac3f6-a044-4774-bb79-e328a73f867f signed
clean.
It is the baseline above.
Its twin, 2e43e0be-729b-41c1-a2c5-0bb3442cdb09,
never signed, despite repeated attempts across the
round.
Its record at every check: app_opened true,
origintype null, signmethod null, resolved false,
signed false, no hex.
The API cancelled it during round 3 setup.

The operator's experience in this round misled twice.
Mike reported signing, and reported the same hash.
The hash on his screens was the baseline's transaction
ID.
The two requests are byte-identical, and their screens
in the app are indistinguishable.
A resolved twin's result page presents as a fresh
completion.
His reports were accurate descriptions of what the
app showed him.
They were not descriptions of payload 2's record.

## Round 3 — labeled

Payload d8878ad5-d2b2-4fbe-b428-b548fe8b98ad.
The request carried a visible label in the app:
"CEREMONY TEST - ROUND 3 - sign this one",
riding the request wrapper as custom_meta.
The transaction itself stayed byte-identical to the
pinned template; the label does not touch it.
The forensic shape repeated exactly:
opened, no origin, no sign method, no resolution,
at every check.
The API cancelled it during round 4 setup.

## Round 4 — the push attempt, and the furthest reach

One action first: the signed baseline's record carries
an issued user token for Mike's app install.
The token was read in-process only — never printed,
never written anywhere — and attached to round 4's
creation so Xaman would push the request to his phone.
Xumm accepted the payload and registered no push:
pushed: false, no error returned.
The push door, by this route, does not open.
The record states it without a reason; Xumm gave none.

Payload 8ef6649f-4225-4dd2-a8a9-e0d555e07216.
This round engaged one step further than any stuck
round before it: origintype EVENT_LIST registered.
Then it resolved UNSIGNED at 19:32:06Z,
signmethod still null.
In Xumm's semantics, resolved true with signed false,
no cancel and no expiry, is a request closed without
a signature.
The flow terminated before the biometric step.
Mike's own observation names the same gap from the
client side: a successful Xaman signing shows a green
NEXT confirmation screen.
He never saw it, in any stuck round.
The web sign page for this payload then read
"Already resolved — signed or rejected."
Both words were available to it.
The true one was the second.

## Round 5 — the clean slate

Before this round, Mike deleted every xrpl.blood
event from his Xaman app.
No completed twin, no stuck entry, nothing.
Payload 4dd36f11-4ae6-4f65-b721-5ce60025616a,
labeled round 5, template byte-identical.
Result: unchanged in every particular.
Still open at last check.
origintype null. signmethod null.
No session ever registered.

## Theories and their fates

"Operator error, or the wrong account."
Falsified by the round 1–2 forensics.
The baseline signature is by the named account's own
master key, and it verifies.
The operator's misleading screens were twin artifacts,
documented above.

"A stored twin in the app blocks re-signing."
Falsified by round 5.
The slate was clean.
Nothing changed.

"The backend or the app will not engage, or will not
record, a second resolution carrying an identical
transaction ID."
Standing. Mechanism unproven.
It is consistent with every round.
The only completions on file are the unpinned pair —
whose inserted LastLedgerSequences made their blobs,
and therefore their transaction IDs, differ — and the
first pinned signing.
Every subsequent identical-transaction-ID attempt died
before the biometric step, with no signing session on
record, while the app displayed the baseline's
transaction ID, 9AA62818…6CAEF.
Two sub-cases stand inside this theory, and the record
cannot distinguish them:
if the phone computed that ID fresh, local signing is
deterministic and only the backend's storage refuses
the duplicate;
if the backend served the stored record by content
match, nothing about local signing is shown either way.
Naming which sub-case holds is future work, below.

## What is not proven

No second completed Xaman signature on the pinned
template exists.
Determinism through Xaman: UNPROVEN.
Ceremony viability for Xaman players: OPEN.

One production edge stands even under the kind
sub-case.
Suppose the phone signs deterministically.
The loader's unlock leg still needs the signature
itself, and it gets signatures from Xaman's backend.
A backend that will not store a duplicate resolution
breaks that leg exactly as designed.
The first ceremony — character creation — resolves
and stores, as the baseline proves.
The second ceremony — coming back — is the one the
record cannot yet show working end to end.
That is the gap, stated at full weight.

## Operational notes

Push via issued_user_token did not register:
pushed: false, silently, no error.
This VM's egress is banned at xumm.app, by client
signature and then by IP; hermes-hq's egress with a
declared User-Agent works.
Payloads created from the API appear in the app's
Events.
Opening a request from the Events list has never yet
produced a registered signing session in rounds 2–5:
origintype null, or EVENT_LIST followed by an
unsigned resolution.
The single completion in this test entered by QR scan
and signed biometrically within 48 seconds.
Sign-only held throughout: five rounds, seven
payloads, nothing submitted, nothing dispatched.

## Questions carried to SOL

These questions ride in the courier that accompanies
this record.
They are Mike's to carry and SOL's to answer.

One: does the displayed-identical-transaction-ID
evidence count toward determinism — and what evidence
would?
Two: if Xaman's backend will not store duplicate
resolutions, what unlock-leg designs preserve
"your wallet is the key; there is nothing to lose"?
Three: is there a test design that isolates the app's
local signing from its backend in a single round?

The test stands where the evidence stops.
One signature short, four rounds running.
The record does not round that up.

## Addendum — return-URL experiment (2026-12-26, later)

Per Mike's sequencing ruling
(strategy/CEREMONY-DOOR-RULINGS-2026-12-26.md), the
{txblob} return-URL experiment ran.

Setup: a throwaway receiver Worker, bloodcart-returnlab,
on workers.dev, backed by a KV capture vault; its
self-test passed. Payload
b0fb8544-983d-4b20-afd7-f8b40b41391a carried the pinned
ceremony template plus options.return_url_web pointing
at the receiver, with {id} and {txblob} placeholders.
Creation accepted the placeholder (HTTP 200). The stored
payload record never echoed the return URL —
meta.return_url_web read null.

Result: FAILED on both channels. The payload resolved
UNSIGNED at 2026-12-26T19:56:27Z — origintype
EVENT_LIST, signmethod null: the round-4 death shape,
a session engaged from the Events list and terminated
before the biometric step. The receiver vault holds
exactly one entry, the deploy self-test. No redirect
hit, no blob. Either the return URL was silently
dropped at creation or the flow died before any return
step; observably, the {txblob} channel delivered
nothing.

Consequence, on the ruling's own terms: the experiment
having failed, the lane proceeds to Route B — the
"prove it's your wallet" front door. The Xaman ceremony
door stands where Zora's verdict left it: REVISE v1.2,
production door held.

Companion finding, researched the same day from the
canonical clone ~/workspace/repos/eludu5: eLudu5
contains no return_url and no {txblob} anywhere. The
return-URL fix Mike recalled is not in that codebase.
(XRPixelJets' own code is not in this workspace; its
archived notes document no payload construction.)
eLudu5's proven pattern is a different one: Fee and
Sequence are never set on signing payloads — Xaman
autofills both; expire is always set; submit:true for
payments and submit:false only for SignIn; resolution
is by REST polling, with the ledger as witness.

## Addendum 2 — the console evidence: mechanism found, determinism proven (2026-12-26, later)

Source: the Xaman Developer Console app logs for the
app "xrpl.blood", read by Mike ~12:00 PM PT
2026-12-26 and relayed through the main chat. This
addendum supersedes conclusions where it says so;
the body above stands as written (errata
discipline).

The console shows 62 log entries. 11 are errors,
ALL identical in kind: level "User initiated
(App)", method PATCH /v1/app/payload/<id>, HTTP
response 409, internal error code 813. The error
message (the console truncates the tail): "This
signed transaction resolved another sign request
before: one signed transaction resolves one si…" —
i.e., one signed transaction resolves one sign
request.

The 11 errors span 10:50 AM–11:56 AM PT on
2026-12-26, against five payloads: 2e43e0be…
(4, round 2 twin), d8878ad5… (1, round 3),
8ef6649f… (2, round 4), 4dd36f11… (2, round 5),
b0fb8544… (2, return-URL experiment). Call refs:
first 408f21ca… at 10:50:24 AM; latest 3aefdba6…
at 11:56:08 AM. Everything else in the log is
routine — payload-stored POSTs, the house's GET
polls, two DELETEs; no warnings.

THE READ — this record's new position: the backend
was never slow, and no session "died before
biometric." The app signed every time — the
operator's reports were correct — and submitted
the signed result by PATCH; Xaman refused each one
with 409/813 because the signed transaction had
already resolved payload 1. The API-side fields
(origintype/signmethod null, resolutions unsigned
or absent) are the shadows of that refusal, not of
any failure to sign.

CONSEQUENCE 1 — determinism: PROVEN. A PATCH is
refused under this rule only when the presented
signed transaction is the one that already resolved
another request; the transaction ID is a hash of
the signed bytes, signature included. Eleven
refusals across five payloads therefore attest
that the phone produced byte-identical signed
transactions on every twin attempt. Xaman signs the
pinned ceremony template deterministically (account
rJz7ooSyXQKEiS5dSucEyjxz5t6Ewded6n, secp256k1).
The earlier "determinism UNPROVEN" line in this
record is superseded by this addendum.

CONSEQUENCE 2 — the unlock leg as designed in
v1.2 still does not work through Xaman: a
re-ceremony cannot be FETCHED, because the second
payload can never resolve. The mechanism is a
platform rule, not a bug: one signed transaction
resolves one sign request.

CONSEQUENCE 3 — what does not change: Zora's
BC-K2 (as built, B4/A5 give the house the derived
key) stands untouched by this evidence; Mike's
Route B ruling stands. The question this evidence
opens — whether the ORIGINAL payload's stored
result stays retrievable (retention), and whether
an unlock built on re-fetching it can avoid handing
the house the capability, given payload GETs
require the app's server-side credentials — is
carried to Zora as a design question, not answered
here.

Also on the record: Mike's 12-drop instinct pointed
at this same mechanism from the other side — any
template change changes the signed bytes and the
hash, so no collision; at the cost of the
twin-identity the ceremony exists to test. And the
falsified intermediate theories (stored twin —
killed by round 5; session death pre-biometric —
killed by this evidence) remain in the body above
as the honest trail.
