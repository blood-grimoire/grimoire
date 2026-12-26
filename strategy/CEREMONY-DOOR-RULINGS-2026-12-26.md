# Ceremony Door Rulings — 2026-12-26

Mike's rulings on the Xaman ceremony door, given in the
❤️Blood Grimoire chat on 2026-12-26 at 11:50 PT.
They answer Zora's design verdict, filed at
strategy/ZORA-XAMAN-CEREMONY-VERDICT-2026-12-26.md
(commit b6bd71f), which answered the ceremony test record
at strategy/XAMAN-CEREMONY-TEST-2026-12-26.md
(commit 0cbb9af).

## Ruling 1 — Route B is the direction for the production door

Mike chose Route B from Zora's verdict §4: the
"prove it's your wallet" front door.
Xaman SignIn proves account control — identity only.
A separate encryption key is generated locally, bound to
the wallet by an authenticated enrollment, and protected
by a passkey PRF or a user-held recovery secret.
The house never holds the player's decryption key.
Honest label, per the verdict: wallet-bound, not
wallet-only.
Mike's words: "i like the easier 'prove its your wallet'
front door — lets go that way."

Route B is a chosen direction. It is not yet a spec
and not yet a build.

## Ruling 2 — sequence: the return-URL experiment runs first

Before any Route B build, run the return-URL experiment
Zora's verdict §2 proposed: a disposable payload whose
return URL carries the {txblob} replacement, received at
a controlled local receiver, to test whether a fresh
signed result reaches the receiver when backend
retrieval fails.
Mike's evidence for trying it first: in XRPixelJets
last year, adding a return URL fixed event-hanging
issues similar to the ceremony payloads' hanging.
If the experiment fails, go to Route B.
The experiment's build was dispatched in the same turn
as this record.

## Still open — not ruled in this exchange

- BC-K1: the template-profile freeze (the exact signing
  preimage/profile, versioned, preserved with the
  cartridge).
- The "nothing to lose" wording, in the format and on
  the live site — implicated by BC-K2 (the house-held
  key). No copy was changed by these rulings.
- Zora's R6: the A1 → B → A2 instrumented test design.

These park behind the experiment, per Mike's sequence.

## Scope of this record

This record enacts the experiment dispatch only.
No format amended, no copy changed, no Route B spec
or build started.

## Door test — SignIn (2026-12-26, ~12:04 PM PT)

Following the Route B ruling, the door's identity leg was tested with a SignIn payload copied line-for-line from eLudu5's proven wallet-link shape (worker/src/index.js handleWalletLink in the canonical clone): txjson {TransactionType: "SignIn"} only, options submit:false + expire:5, custom instruction. Payload 4e43a1f1-f22c-490d-b883-1a8deaa413a7. Before it, the last open ceremony payload (round 5, 4dd36f11…) was closed via DELETE (it recorded resolved-unsigned).

RESULT: PASS. The SignIn resolved SIGNED on the first attempt — resolved_at 2026-12-26T20:04:50Z, ~78 seconds after creation, inside its 5-minute window; nothing dispatched (submit:false held); a signed proof was returned (txid 5FFEDC825BDC6BBDA58F53C2621804CF9B4EB0A3C8C8B263DD02EB3ACF18E393; blob on file in the payload record, not reproduced here). First clean first-attempt completion of the test day. "Prove it's your wallet" is a live motion in the xrpl.blood app.

ACCOUNT NOTE, recorded without a label: the SignIn returned account rfYZ17wwhA4Be23fw8zthVmQQnrcdDRi52 with signer rp3J4hKXxzw8pYu8AiJmecJkPvzRkcyuiT (account ≠ signer — a regular-key pattern). SignIn pins no account; Xaman signed in with the account active in the app, which was not the ceremony test account (rJz7ooSyXQKEiS5dSucEyjxz5t6Ewded6n). Which of Mike's wallets rfYZ17… is awaits his word; the mechanism result does not depend on it — a production loader binds to whichever account proves itself and records that address at creation.

Status line: Route B leg 1 (identity via SignIn) PROVEN live. Remaining Route B work is spec, not test: local key generation + passkey-PRF/recovery-secret wrapping, enrollment binding, house encrypt-to-player-public-key events, replay-by-presentation. No spec or build authorized by this test.

Label (Mike's word, 2026-12-26 12:08 PM PT): the SignIn door test's returned account rfYZ17wwhA4Be23fw8zthVmQQnrcdDRi52 is Mike's Grid Wizard wallet. The signer rp3J4hKXxzw8pYu8AiJmecJkPvzRkcyuiT is its regular key — consistent with the standing registry fact that Grid Wizard's master key is disabled and it signs via its regular key. The account note in the door-test section above is now labeled accordingly.
