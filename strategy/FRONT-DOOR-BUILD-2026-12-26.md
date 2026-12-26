# The Front Door Build — SignIn Enrollment, 2026-12-26

Status: shipped — awaiting Mike's tap-through.
The front door is live on mainnet.
Mike creates the first character through it himself.
No character was created by this build.

## The ruling that governs this build

Mike, 2026-12-26 12:12 PM PT:
"green light the new build to completion" —
and he will make his character on the site, through the
front door: Terramike, Mage class, on his terramike wallet
(rfYZ17wwhA4Be23fw8zthVmQQnrcdDRi52, the account the door
test proved).

The design is Mike's words, as filed in
strategy/CEREMONY-DOOR-RULINGS-2026-12-26.md:
the player pastes their wallet address — the claim;
Xaman SignIn proves control — the proof;
the house requires the returned account to equal the
claimed address — the match;
everything is saved to the public address, proven by the
owner; no keys to save or hold.

## Stage 1 — FORMAT amendment v1.3

Cartridge repo commit 063d7b1, pushed.
Amendment v1.3 (sections C1–C8) is appended to FORMAT.md.
The earlier text stands unrewritten.

The door: claim, proof, match (C2).
Entries under this door are plaintext (C3): the MemoData
is the canonical record bytes themselves.
No envelope, no key, no encryption leg.
The reason is stated in the amendment: the trail was
always public in existence, timing, and accounts; the
records hold game facts, not secrets; what the door
gates is control, not confidentiality.
Zora's BC-K2 does not arise: the house holds no player
key, because no player key exists.

The genesis record keeps the v1.1 shape exactly.
The enrollment rides as a second memo on the genesis
transaction, MemoType BLOODCART-ENROLL/1 (C4): player,
name, class, the SignIn payload UUID, the SignIn txid,
the house, the network.
Sessions are house-issued HMAC tokens, two hours,
bound to one address and one network (C5).
Creation and claims take the session (C6, C7).
Existing characters remain readable under their
versions (C8).

## Stage 2 — egress: DIRECT, no relay

The house Worker creates Xaman payloads itself.
xumm.app accepted the first creation from Cloudflare
egress with the declared User-Agent
"BloodGrimoire-House/0.1 (+https://bloodgrimoire.com)".
The hermes-hq relay was not needed and was not built.
A dormant relay branch stands in the Worker's xamanCall
(env XAMAN_RELAY_URL / XAMAN_RELAY_SECRET, unconfigured)
for the day the direct route is refused.
This is an architecture fact of the deployment: the
house's Xaman access rides Cloudflare egress, proven
once, watched by use.

Worker secrets set through the API, names and lengths
only ever printed: XAMAN_API_KEY, XAMAN_API_SECRET
(from the lab xaman-app.json), SESSION_SECRET.
set_secrets.py stands in the cartridge repo.

## Stage 3 — the house endpoint

Cartridge repo commit 1f76e93, pushed.
The pre-front-door deployed source stands saved in the
repo at house-worker/rollbacks/2026-12-26-pre-frontdoor/
before the deploy fired.

New on bloodcart-house (house.bloodgrimoire.com):
POST /signin/start — creates the SignIn payload in
eLudu5's proven shape (submit:false, expire:5).
GET /signin/status — issues a session only on resolved
+ signed + returned account == claimed address.
POST /create with a session — the address comes from
the session; one live character per address under any
format version; the genesis is plaintext plus the
enrollment memo.
POST /claim with a session — the claim's player must
equal the session's address; replay as before; rewards
issue as plaintext entries.
GET /sheet — the public rebuild, or the
legacy-encrypted / none verdicts.
Caps unchanged: create 1/address/day, claims
10/address/day, global 200/day, in-memory per isolate.

Rehearsal receipts stand in the repo at
house-worker/TEST-RECEIPTS.md. In brief:
- /signin/start from the Worker: payload
  d950992b-a973-4a79-905c-cb3164243977 (testnet);
  its status answered pending.
- The match, both directions, against the door test's
  real signed payload (mainnet): the signer's own
  address received a session and exists:false; a
  different claimed address was refused, the proven
  account named in the refusal. The SignIn txid in the
  session matches the door test record
  (5FFEDC825BDC…F18E393).
- Testnet creation through a lab-minted session:
  Doorprobe, Mage, player
  rH7ss8scJdkD5h27ghpjNyKV1pNCzsPpRV.
  Genesis transaction
  BB9F5A746D94F3539E432AF1E7A9A6CA2354A611A3020CB9345BB16995342143,
  ledger 817940.
  The sheet derives STR 5, DEX 9, VIT 6, INT 14,
  WIS 11, LUK 5 — inside the Mage bands — and the
  enrollment memo reads back exactly as C4 shapes it.
  Doorprobe is a rehearsal character on testnet.
  It is not a player's character and claims no first.
- Claims: a zero-reward claim verified under its
  session (verified-no-rewards); the same claim under
  another address was refused.
- Sheets: Primus reads legacy-encrypted (mainnet);
  Wren reads legacy-encrypted (testnet); a
  characterless address reads none.
- A wall found and fixed: the first match poll scanned
  the player's own history and timed out on a busy
  wallet. House-side scans (fetchHouseTrail) now answer
  existence and carry v1.3 trails — genesis is always a
  house-issued Payment.
- The mainnet float was checked after the rehearsal:
  1,999,909 drops. Untouched.
  No mainnet issuance of any kind ran in this build.

## Stage 4 — the loader

The Cartridge Loader window is rebuilt around the
front door, through the artifact tools only.
The rollback of the previous live desktop stands at
bloodgrimoire-site/rollbacks/desktop-pre-frontdoor-2026-12-26.html
(746,302 bytes, SHA-256 f2bde04e…f64a — the mainnet
release fixed point).

The window now opens with the front door:
paste a wallet address; "View sheet" reads the public
trail with no proof and starts no game session;
"Prove it's you" starts the house SignIn — QR code and
an Open-in-Xaman link in the window, polled every three
seconds — and on the match, loads the character and
starts the Major Blood session.
A wallet with no character is invited to create one:
name, class, Create — the house rolls and issues
through the session.
A claim box stands under a proven sheet: paste a Major
Blood run's claim, the house re-runs it and writes the
reward, and the sheet reloads.
"Lock — forget my proof" clears the session.
The legacy paths — message signature, key ceremony,
the runner request builder — stand unchanged under a
"Legacy lab paths" toggle, for Aldric, Sable, Mira,
and Primus.
The loader's copy is the new door's, plainly: prove it
is your wallet; no keys to save; the trail is public;
the sign-in is not a transaction and spends nothing.
The Bloodhound "How to play" entry speaks the same
door. The Sanguinerian Way window is untouched,
verbatim as approved.

The desktop export stands at 762,057 bytes.
Its SHA-256 is
3d48d2ed56cdfad51f941fe02ff7b5173494d9a329b9bf90774f86e7f80123af.
Both inline scripts pass node --check.
The deploy fired once.
Live verification reads the real domains only:
the apex serves bytes identical to the export;
www serves bytes identical to the export;
the /play path serves the unchanged game payload
(92,193 bytes, SHA-256 9a1fd9fe…5edc).
One verification note, recorded plainly: fetches made
with this VM's python urllib read 367 extra bytes on
every page, the game's included — an artifact of that
fetch path. curl from a clean egress reads the pages
byte for byte as exported. The deploy stands on the
curl reads.
Status: shipped — awaiting Mike's tap-through.

## What stands open after this build

- Mike's tap-through, and Terramike's creation —
  his hand, on the live site, through the front door.
- The announcement — Mike's.
- SOL's production HOLD and the COM-12 review remain
  overridden-not-satisfied, as the release record
  states. This build does not change their state.
- BC-K1 (the ceremony template-profile freeze) is
  moot for new enrollment under this door; the
  ceremony derivation stands frozen as Primus's
  version, neither extended nor removed.
- Watch items: the direct Xaman egress from the
  Worker (proven once; a refusal in production use
  wakes the dormant relay branch); cap state remains
  in-memory per isolate; the house seed's custody
  remains a Worker secret — beta shape, as before.
