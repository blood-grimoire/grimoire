# The Cartridge Release — Mainnet, 2026-12-26

Status: shipped — awaiting Mike's tap-through.
The cartridge layer lives on mainnet.
The house endpoint is routed.
The house account is not yet funded.
The first mainnet issuance waits on the float.
That wait is the only open step in the release sequence.

## The rulings that govern this release

Mike ruled in the lane chat on 2026-12-26.
His words stand here verbatim.
They are the design law for this release.

At 09:32 PT:
"This has to work on mainnet too so we can't do that.
I want this on mainnet because testnet resets yearly"
and
"I won't give a player a character they will lose."

At 09:36 PT:
"We have tested on testnet and it works.
From here on, if it works on testnet, then we prep it for mainnet —
blood is too new to hold back releases like ours.
SOL is overridden here and I'm ok if he's mad at me about it.
We aren't releasing anything that can hurt anyone, we are teaching
cutting edge technology, sometimes people get cut and that's a risk
they must be willing to take in this frontier."

At 09:40 PT he gave the site wording:
the full frontier text as a window, "The Sanguinerian Way",
and the short loader label.
The record notes the wording came from his direction:
honest and informative, never scary;
safety through transparency;
pull requests as the way to help;
the Sanguinerian ethos.

At 09:43 PT:
"sOS grows up today and steps into the real arena of mainnet.
Green lights until they stop."
The release sequence ran end to end on that word.
His tap-through and the announcement remain his.

## The override, recorded exactly

SOL's production HOLD stands overridden by Mike's ruling.
The COM-12 independent review stands overridden by Mike's ruling.
Overridden is not satisfied.
No reader of this record may mistake the override for a clearance.
Both items remain open work.
They no longer block the release path.

Alfred's scope note stands here as his reading, flagged as Mike's
to correct:
the override covers Blood Grimoire releases that custody no player
value — the house risks only its own float, and players only ever
sign their own game transactions.
It does not touch Bloodlock's real-key gates.
It does not touch any system holding player funds.

## Deliverable A — cancelled by ruling

The one-click in-page wallet design is cancelled.
It was never built.
A page-made wallet whose backup is a save file can be lost.
A lost key under that design meant a lost character.
Mike's ruling killed it before any code existed.
Nothing of it ships.
Nothing of it is used.

## Deliverable A′ — the key ceremony, built and proven

The character binds to the player's real wallet.
The key is a procedure, not a possession.
The player signs a fixed template transaction in their wallet.
The transaction is sign-only.
It is never submitted.
Every field is fixed, including Sequence 0.
The signed blob is therefore deterministic.
Ed25519 signatures are deterministic by construction.
Re-running the ceremony reproduces the identical signature.
The derived key is SHA-256 of the TxnSignature bytes.
Lose every copy of the signature and you simply sign again.
There is nothing to save and nothing to lose.

FORMAT.md carries the design as appended Amendment v1.2,
sections B1 to B5, at cartridge commit 481f6d6.
The template: Payment; Account the player's own address;
Destination the house account of the active network;
Amount "1"; Fee "10"; Sequence 0; Flags 2147483648;
one memo, MemoType hex("BLOODCART-KEY"), MemoData hex("v1").
The amendment names both derivations:
bloodcart-key/message-v1, the legacy lab scheme
(Aldric, Sable, Mira stand under it), and
bloodcart-key/ceremony-v1, the production scheme.

The loader builds the template in-page.
The player pastes back the signed blob.
The page verifies every field against the template.
The page extracts the signature, derives the key, and discards
the blob and the signature.
Locking or closing the window clears the key.
The legacy paste-signature paths remain, labelled as the lab path.

Proofs ran on the rehearsal profile.
The mechanics are network-identical.
The shipped live configuration is mainnet.
Determinism: an Ed25519 lab account signed the template twice.
The signatures are byte-identical.
The derived keys are byte-identical.
A secp256k1 lab account proved the same way.
The page codec's unsigned blob is byte-identical to xrpl-py's
encoding of the same template.
Codec tests stand at 15 of 15.
Create plus re-ceremony ran end to end in the real page.
Wren, Rogue, player rnaH7ocbj9Ji35rg4XH55bsP16bmH1hnTG.
Genesis transaction
16DA79DB31C8A85882F4C6428544F203C90F62782AAC2EB0E99FFBCF64C6A0D3,
ledger 815007.
The roll is STR 13, DEX 13, VIT 11, INT 8, WIS 6, LUK 10.
Every value sits inside the published Rogue bands.
After a reload, a fresh re-ceremony signature matched the first
run's byte for byte, and the character opened with the
house-rolled sheet.
An independent recomputation from the ledger alone derives the
identical sheet.
Two earlier ceremony characters stand on testnet: Bram, Knight,
transaction 0D339B4877FFC6C6E2C38B45CA17F436DA15059BE1DE0F6D51DEBE5326A4C8EB,
ledger 814950; Cerys, Cleric, transaction
40CBFC9A48CDEFDAA4C72C76A3C19B2420451139AA7D2AC8DD5ED867C72791C6,
ledger 814938.
Refusals proved in-page: an altered Amount is refused;
a blob signed by a different key than the entered address is
refused; a flipped signature byte is refused.

Cerys's lab seed file was overwritten by a later player
generation.
Her character stands intact on testnet and verified.
Her player-side re-ceremony cannot be replayed from lab files.
The loss is lab-only.
The record states it plainly.

## Deliverable B — the house endpoint, live-shaped

The Worker is bloodcart-house.
It is routed at https://house.bloodgrimoire.com.
The test route is https://bloodcart-house.terramike.workers.dev.
Source and receipts stand in the cartridge repository under
house-worker/, commits 28efe63 and 7c91a90.

Mainnet is the primary configuration.
The mainnet house is r4M9sHutau1nnSVcHAPp46paPLhZ3Usknx.
Its seed stands only as the Worker secret HOUSE_SEED_MAINNET.
The seed was verified locally to derive exactly that address.
It is never printed and never committed.
Testnet is the rehearsal configuration.
The testnet house is rP9DsEu5A68q9NDNvazjpjiNVv7PYUJzqB.
All issuance tests ran on the rehearsal configuration.

Caps: one creation per address per day;
ten verified claims per address per day;
two hundred issued entries per day globally.
Cap state is in-memory per isolate.
That is beta shape, stated in code and receipts.

Signature handling: the player's signature — the fixed-message
signature, or the TxnSignature extracted from the signed
template blob after every template field verifies — is used
transiently in memory only.
It verifies against the account's master key.
It derives the cartridge key as SHA-256 of the signature bytes.
Neither the signature nor the derived key is logged, stored, or
retained beyond the single call.
Issuance logs record only the verification basis.

Rehearsal receipts, on the deployed endpoint, testnet profile:
Create — Wren, Knight, player
rN12piag66USLdARaGhMUDdromDHE27ecQ.
Genesis transaction
CDA309AC627A77AB9E13849F4FA8EB7E2F89EBC76D4908F9615F6BB03CD7436D,
ledger 815041.
The ledger-alone recomputation derives STR 12, DEX 6, VIT 12,
INT 3, WIS 9, LUK 4 — inside the Knight bands, matching the
Worker's roll.
Claim, genuine — the in-Worker re-simulation matched the
independently computed result.
Reward issued: xp_gain 20, transaction
0253EEC2FCBA1504A6E8F877D60CEB5DE03C459D53FC1E114B3387B75F1C2025,
ledger 815063.
Claim, altered — score raised by 1: refused, "replay mismatch".
Nothing was issued.
The ceremony credential shapes also proved on the endpoint:
a template-tx create (genesis 053D52C6…) and the FORMAT B4
ceremony_key create (genesis D52E5A1A…).

Mainnet configuration checks ran read-only on the routed
endpoint.
Server info answers: validated ledger 109255895 at check time,
network id 0.
The house account lookup returns actNotFound.
The account exists as configuration and does not exist on the
ledger yet.
Nothing was spent on mainnet in this prep.
Nothing was signed on mainnet in this prep.

Walls hit and fixed during the build, recorded in the receipts:
Cloudflare refuses Wasm compilation from bytes at runtime;
the game core now ships as a bundle module, and the in-Worker
replay runs for real.
A service restart wiped /tmp mid-build and destroyed the first
testnet house seed; its faucet funds are abandoned, and scratch
state moved out of /tmp.
xrplcluster.com rate-limits Cloudflare egress; the mainnet
profile reads through s1.ripple.com.

The Worker-secret house key is the beta shape.
The Bloodlock judge is the production shape for anything of
value.
This release custodies no player value.
The house risks only its own float.

## Deliverable C — the Xaman verdict

Verdict: NEEDS MIKE'S CONSOLE.
The full verdict stands at
blood-deep-dive/cartridge-lab/xaman-verdict.md, cited to
official Xaman documentation.
The prepared under-two-minute test stands at
blood-deep-dive/cartridge-lab/xaman-test-plan.md.

What the documents establish:
Sign-without-submit payloads exist.
The signed blob returns to the requesting app in response.hex,
whether or not the payload was submitted.
A provided Fee is respected.
All common fields may ride in the template.
What the documents do not establish:
that a provided Sequence survives to signing, and that
re-signing the same template yields the identical signature.
Xaman's documentation states no per-algorithm determinism
guarantee — not for Ed25519, not for secp256k1, no mention of
RFC 6979.
Those two properties are the ceremony's life.
They can only be settled by a live sign, re-sign, and compare.
Creating any payload needs console-issued API credentials.
Mike must create exactly one plain API/backend application at
the Xaman developer console — not an xApp, no webhook.
The secret stays in the test script's environment on his
machine only.
The original fixed-message pattern does not work in Xaman:
payloads carry XRPL transaction JSON or a transaction blob,
and nothing signs a raw message.
The ceremony design is the answer to that fact.

## Deliverable D — the words a player reads

The How-to-play help entry stands in Bloodhound's help.
Its five steps are ceremony-shaped:
make a character — sign once in your wallet to create it;
open Major Blood;
finish a run;
claim your reward;
come back any time — sign again in the same wallet and your
character opens.
It closes with the line, twice by design:
"Your wallet is the key. There is nothing to lose."
It carries the frontier label in plain words:
Blood is pre-alpha; this game is an experiment; characters
live on the real ledger (mainnet) and what the house writes
there is permanent; nothing here can take your XRP — you only
ever sign your own game transactions.

"The Sanguinerian Way" stands as its own desktop window.
Its text is Mike's, verbatim, verified line for line.
It has its own desktop icon in both skins.
Bloodhound indexes it as a window and as a help entry.
The How-to-play entry points to it.

The loader carries Mike's short label verbatim on both the
creation path and the unlock path:
"Frontier rules: this is an experiment built on pre-alpha
magic. Characters live on the main ledger and are permanent.
Your wallet is the only key — we never ask for it, and we
cannot recover a character for you. Play like it matters,
because here it does."
The loader's network badge reads MAINNET beside the label.
The badge follows the active profile.

The phone check ran at 390 by 844, touch, both skins, zero
page errors.
The loader opens on-screen.
The address field and Load button show without scrolling.
The creation form is reachable and usable after in-window
scroll, hit-tests clean.
Major Blood opens and its start control works by tap.
The ceremony panel passed the same phone check in both skins.
Two cosmetic observations stand unfixed and block nothing:
in the Mac skin the traffic-light buttons overlap the first
two characters of window titles at phone width, and one intro
line on the Major Blood title screen overlaps a paragraph line
at 390 pixels.
The loader's live socket cannot tunnel from this VM's browser.
The designed offline state is what the harness sees.
Mike's tap-through is the live proof, as with the castle clock.

One process note stands at full weight.
The depth-2 builders hold no artifact.edit tool.
The help entry and the ceremony registration were applied by
the coordinator through artifact.edit as byte-exact edits,
each verified in source by its builder.
The ceremony hunks were proven against a patched copy before
registration, and the registered export was diffed against
that proof copy before deploy.

## The go-live receipts

The desktop export stands at 746,302 bytes.
Its SHA-256 is
f2bde04e291558e3cd89dfce17708d2d26907346cfdffb68be94528f4bc7f64a.
The diff against the ceremony proof copy attributes every
difference to The Sanguinerian Way window.
The cartridge loader region is byte-identical to the proof
copy.
Both inline scripts pass node --check.

The rollback of the previous live desktop stands saved at
bloodgrimoire-site/rollbacks/desktop-pre-mainnet-release-2026-12-26.html.
It is 716,363 bytes and hashes to the First Build fixed point.
The game payload does not change in this deploy.
It stands at 92,193 bytes, SHA-256
9a1fd9fe04c296469526e7b017c4b657dc95872fe2177c48e0b5a2200c3d5edc.

The deploy fired once.
The Worker upload succeeded.
Both custom domains attached.
Live verification reads the real domains only.
The apex serves 746,302 bytes, hash identical to the export.
The www host serves 746,302 bytes, hash identical.
The /play path serves the unchanged game payload.
The house endpoint answers its mainnet check at
house.bloodgrimoire.com/checks/mainnet.
Status: shipped — awaiting Mike's tap-through.

## The float — the single open step

Awaiting float: one payment of 25 XRP to
r4M9sHutau1nnSVcHAPp46paPLhZ3Usknx, from Mike's own wallet,
by his hand.
No other account funds this house.
No existing funds were moved in this release.
The sizing is Mike's mandate: 1 XRP base reserve and a long
runway of roughly 12-drop entries.
The court's recommendation, for his sizing decision:
entries are nearly free — fees and drops run for years on a
few XRP.
The float's real consumer is player activation.
A fresh player account needs its 1 XRP base reserve before a
1-drop genesis can land.
If the house activates players from the float, 25 XRP covers
roughly twenty-three activations plus the entry runway.
Activation policy is the sizing lever, and it is Mike's call.

The first mainnet issuance, once the float lands:
the court's own test character first.
A court lab mainnet player, activated by the house from the
float, receives its genesis through the ceremony path.
The issuance is verified on the ledger and its hash recorded
here by amendment.
Only after that receipt does any public claim of live stand.

## The gate list, as it now stands

Done in this release:
A′ ceremony built and lab-proven.
B endpoint mainnet-configured, testnet-rehearsed, routed.
D wording shipped, including The Sanguinerian Way.
The loader reads mainnet and labels it.
The desktop deploy verified byte for byte on both hosts.

Overridden by Mike's ruling — not satisfied, not blocking:
SOL's production HOLD.
The COM-12 independent review.

Remaining, each with its owner:
The 25 XRP float — Mike, by his hand.
The Xaman console application and the two-minute ceremony
test — Mike creates the app; the court runs the test.
The first mainnet issuance — the court, after the float.
Mike's phone tap-through — Mike.
The announcement — Mike.

Post-release watch items:
Float runway against activations, not entries.
Cap state is in-memory and resets when a Worker isolate
restarts; a creation cap could reset inside a day.
The house seed's custody is a Worker secret — beta shape.
Anything of value waits for the Bloodlock judge shape.
The mainnet read path runs through one public node;
its rate limits are a known pressure.
