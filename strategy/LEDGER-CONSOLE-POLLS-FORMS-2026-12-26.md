# Polls + Forms on the Ledger Console — Design Note — 2026-12-26

Status: DESIGN NOTE ONLY.
No code written. No format amended. Nothing built,
deployed, or issued.
This note develops a framing Mike heard and reacted to
in the main chat on 2026-12-26, and adds the piece he
asked for there: aggregate running totals as a
first-class derived view.
The note proposes. Mike rules after reading.

## Premise

A character sheet is a form the house keeps filling in.

The cartridge system already runs that shape end to
end: a definition of what the record is, entries
appended to a public ledger trail, a session that
proves who is acting, verification before anything is
written, and a sheet that any reader can rebuild from
the trail alone. Nothing about that machine is
specific to games.

Point the same machine sideways and it is a poll.
Remove the summing and it is a form.

Both belong on the Ledger Console — the frozen package
at https://github.com/blood-grimoire/ledger-console —
because both are applications of what the console
already is: definitions, entries, sessions,
verification, issuance, and readers that derive state
from a public trail instead of trusting a server.

## Polls

A poll is three parts, each in the console's idiom.

**The definition is published once.** One definition
entry names the poll: its ID, the question, the
choices, who may vote, when it opens and closes. The
definition carries its own ID, and every later entry
points back at it. Changing the question after the
fact means publishing a new definition — the old one
stays on the ledger, which is the point.

**A vote is a memo entry.** Two ways in:

- *House-written, after the door.* The voter proves
  control of a wallet through the console's SignIn
  front door — paste the address, Xaman proves it,
  claim-and-match — and the house writes the ballot
  entry under a session. This is what gives one ballot
  per proven wallet: the house refuses a second ballot
  from the same proven address the way it refuses a
  second genesis.
- *Direct-cast.* The voter writes the entry from their
  own wallet, naming the poll ID and the choice. No
  session, no house in the loop; the entry's sender is
  the ballot's attribution.

**The tally is a recompute.** The result is not a
number the house announces; it is a derivation any
reader can reproduce from the trail — count the ballot
entries under the definition, apply the definition's
rules, get the same totals. Nobody trusts the house's
count because nobody has to. This is the same audit
property the cartridge sheet already has, pointed at
an election instead of a character.

## Forms

A form is the same machine without the summing.

A definition entry publishes the form: its ID, the
fields, who may respond, when it closes. A response is
an entry naming the form ID and carrying the answers.
The reader renders the collected table — one row per
response, in trail order, rebuildable by anyone.

RSVPs, intakes, applications, sign-ups: all of them
are "a published definition, a pile of attributed
responses, a table a reader derives." The console
does not need a new engine for any of them; it needs
the response kind and the table reader (see the
mapping below).

The difference between a poll and a form is only what
the reader does with the entries: a poll's reader
sums by choice; a form's reader lays the responses
out. The trail underneath is the same trail.

## On the Ledger Console — what maps, what is new

The console's existing parts carry most of the weight:

| Console part | Polls + Forms use |
| --- | --- |
| Definition / format layer | Poll and form definitions ride the same publish-once, ID-carrying pattern as the cartridge format's own definitions |
| Entries (memo trail) | Ballots and responses are entries on the same public, hash-chained trail |
| Sessions (SignIn door) | House-written ballots and gated responses reuse the "prove it's you" door unchanged — claim-and-match, one session, one address |
| Verification | The house checks a ballot or response against its definition (open window, eligible address, no duplicate) before issuing, the way it replays a claim before paying |
| Issuance | House-written entries are issued exactly as cartridge entries are, at the same per-entry cost |
| Refusal logging | A refused ballot or response leaves the same kind of record a refused claim does — the refusal is evidence too |
| Readers (recompute) | The tally and the table are recompute-style readers over the trail, in the lineage of `tools/recompute.py` |

**Reused as-is:** the trail and its chaining, the
SignIn door and its sessions, house issuance,
verification-before-writing, refusal logging, and the
recompute-as-audit stance.

**New:** definition entries as a first-class kind
(a published poll/form definition, distinct from a
genesis); response kinds (ballot, form response); and
the two readers — the tally reader (sum by choice
under a definition's rules) and the table reader
(responses laid out as rows).

**Application-defined, deliberately:** the questions,
the choices, the fields, and the eligibility rule.
The console supplies the machine; what the poll asks
and who may answer is the application's business, and
the definition entry is where the application says it
out loud.

## Aggregate running totals

The addition Mike asked for, and the reason this note
exists: a global counter is the same recompute widened
from one trail to every trail the house has written.

A character sheet derives one player's state from one
trail. An aggregate view derives the house's state
from all of them: global counters (total XP granted,
total kills, total claims settled), per-player boards
(each wallet's totals, side by side), and breakdowns
(per-boss, per-game, per-entry-kind). None of it is
stored state that could drift or be edited; it is
derived state, recomputed from the public ledger, and
it re-tallies as new entries land. A display surface —
a window, a page — is just a reader that runs the
recompute again when the trail grows.

The settlement amendment is what keeps this cheap.
Under the old per-event shape, a kill counter meant
scanning every per-kill entry. A settlement entry
carries its totals in one record — `boss_kills: 35`
is one line to read, not thirty-five entries to walk —
so an aggregate reader sums entry totals instead of
counting entries, and the cost of the counter grows
with the number of claims, not the number of kills.

And the audit property survives the widening: the
totals are not the house's say-so. Anyone can pull the
same public history and recompute the same numbers.
A leaderboard nobody has to trust is the only kind
worth publishing.

### Worked example — the house's own trail, verified

These numbers were verified live from the ledger in
the main chat on 2026-12-26, and are scoped to exactly
what was read: the house account's full BLOODCART
history.

- **58 entries** in the house's BLOODCART history.
- **51 per-kill `boss_kill` entries** (the legacy
  shape), every one naming **The Whale**.
- **One settlement entry** carrying `boss_kills: 35`,
  boss: The Whale.
- **Total: 86 Whale kills across all players** —
  51 counted one by one, plus 35 carried as a total,
  summed by one reader into one counter. The mixed
  shapes aggregate cleanly; that is the settlement
  design working as intended.
- **Total XP granted: 3,168.**
- **Player wallets so far: exactly one** (Mike's).
  Every one of the 86 kills is his — the per-player
  board and the global counter currently name the
  same person, which will stop being true the moment
  a second wallet plays, and the aggregate reader
  will not notice the difference. That is the design
  working, not a special case.

## Honest edges

Stated plainly, because a poll people cannot audit the
costs and limits of is worse than no poll:

- **Ballots are not free.** Each house-written entry
  costs ~101 drops, so a house-written ballot costs
  the house ~101 drops and the cost scales with
  turnout. A popular poll is a real, if small, bill.
  Direct-cast votes shift that cost to the voter —
  the entry is theirs, so the fee is theirs — at the
  price of losing the door's one-ballot-per-proven-
  wallet guarantee unless the tally reader enforces
  eligibility and duplicates after the fact. Neither
  default is wrong; they are different trades, and a
  definition should say which one it runs.
- **Ballots are public.** Every entry on the trail is
  readable by anyone, forever. That is the source of
  the audit property and the end of ballot secrecy. A
  secret ballot needs a different construction —
  commit-and-reveal, or an attestation pattern — which
  the console does not have today. The Midnight
  research running in its own lane is adjacent to
  this problem; it is not a solution in hand, and this
  note does not pretend otherwise.
- **Eligibility is the real design question.** An open
  poll is one-person-many-wallets: nothing in a bare
  ledger entry knows a person from their fifth
  wallet. The console already affords a ladder of
  fences, and the definition entry is where a poll
  picks its rung:
  - *Open* — any wallet, any number. Fine for a
    temperature check; meaningless as a vote.
  - *Holder list* — the definition names the eligible
    addresses (or a list entry does); the tally counts
    only ballots from the list.
  - *Character-holders* — only addresses with a
    character on the trail may vote; the fence is the
    trail itself, and casting a ballot costs having
    played.
  - *SignIn-proven wallets* — house-written ballots
    only, one per proven address; the strongest fence
    the console has today, and still a fence against
    wallets, not against people. It should be
    described as exactly that.

## Open questions — Mike's to rule

1. **Definition format details.** The exact shape of a
   definition entry (fields, choice encoding, window
   encoding, eligibility encoding) — one format for
   polls and forms, or two sibling formats?
2. **Default ballot path.** House-written after the
   door, or direct-cast — which is the console's
   default, and may a definition override it?
3. **Where the totals live.** The aggregate display
   surface: a SanguineOS window beside the loader, a
   standalone page in the Ledger Console package's
   idiom, or both — and which first?
4. **Console v-next, or an application on top?** Do
   polls and forms become the Ledger Console's next
   dated freeze (new kinds inside the package), or a
   separate application that consumes the frozen
   console as-is? The freeze discipline argues one
   way; the reuse story argues the other. The note
   deliberately does not pick.

Draft only. Nothing here is built, and nothing here
authorizes building it.

## Rulings — leans locked (Mike, 2026-12-26)

Mike ruled on 2026-12-26 (16:31 PT), on this note:

> "Lock in your leans and lets park this for after castle."

Effect of the ruling: Alfred's leans on the four open
questions above are locked in as the working answers.
They stand as the program's answers unless and until
Mike flips one — each remains flippable by Mike at
any time. The polls/forms lane is PARKED until after
the Castle program: no further work, no build, until
Mike un-parks it.

The locked leans:

1. **Definition format: ONE format for polls and
   forms.** The note's own thesis: a poll and a form
   differ only in what the reader does (tally vs
   table). Two formats would fork the definition
   machinery for a reader-side difference. One
   definition kind; the reader decides.
2. **Default ballot: HOUSE-WRITTEN behind the "prove
   it's you" SignIn door.** The door is what gives one
   ballot per proven wallet; eligibility fencing only
   works when the house writes; and house issuance
   keeps trails uniform for tallies. Direct-cast
   remains the mode for open polls where Sybil
   participation is accepted and priced honestly. The
   ~101-drops-per-ballot house cost stands as recorded
   in the note.
3. **Totals display: a SanguineOS window FIRST.** The
   totals are game-world data, and the players are
   already in SanguineOS — a "tally" window beside the
   other ledger instruments. A standalone public page
   is a later reuse of the same reader, when there is
   an audience reason for one.
4. **Packaging: a SEPARATE APPLICATION on top of the
   frozen Ledger Console.** The console's freeze
   (today, with provenance) is not re-opened for an
   unproven application. Polls/forms consume the
   console as-is; a future console v-next may absorb
   patterns the application proves.

**Parked.** This lane resumes only on Mike's word,
after Castle.
