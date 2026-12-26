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
