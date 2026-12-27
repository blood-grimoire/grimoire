# Astra adoption — 2026-12-27

Mike's ruling, 2026-12-27 13:25 PT: **"adopt what's necessary"** — with his
stated aim: run the Grimoire as a proper research lab, with safe best
practices, and lead in the community. The spec is Astra's independent
review, filed verbatim at `strategy/ASTRA-REVIEW-2026-12-27.md` (book
commit `6171cc2`; Astra reviewed the book at `f9f4143`).

Method of this pass: where Astra supplied exact wording, the wording was
adopted verbatim. Historical records were not rewritten — entry and
navigation surfaces only, plus labeled addenda where a verdict is cited.
No spell code changed. No house behavior changed. No game changed. The
announcement hold and the Castle bait hold are untouched. No external
posts were made.

A note on the spell-creation pause: no new spells were created in this
pass. Mike's catch-up mode already holds that line; Astra concurs
(review §10). The pause stands until the record work is done.

## Dispositions

### BG-R01 — the laboratory boundary — ADOPTED & DONE

Astra's five operating categories now stand, verbatim, in the org profile
README (org `.github` repo, commit `4db6069`) and in this book's README
(commit `8aebd8a`). Org-wide statements that claimed testnet-only /
no-production for the whole org were scoped to the laboratory categories
in both READMEs (org `4db6069`; book `8aebd8a`, including the badge, which
now points at STATUS.md), and the registry's descriptive law line was
scoped the same way (`agents.json`, commit `e084f6c`; registry data
untouched, checker "No drift"). The lab law stands at full strength where
it is true.

The float fact: the Ledger Console package stated a 25 XRP house float.
The house was funded with **3 XRP** on 2026-12-26 — Mike's sizing call
against a standing recommendation of 25 XRP. The published text now
states both facts (ledger-console commits `eefbc64` — worker header
comment and the /checks issuance string, text only, no logic change —
and `fd92fdc` — README operating limits).

### BG-R02 — the compiler guarantee — ADOPTED & DONE

The README sentence "A tool in this book can only touch what it declares.
Nothing else flows." is replaced with Astra's recommended replacement,
verbatim (commit `8aebd8a`).

### BG-R03 — one status vocabulary — ADOPTED & DONE

The founding fourteen's README rows no longer say "verified"; they say
Cast (commit `8aebd8a`). Entry surfaces only; the historical records keep
their original wording, and the spec's reserved meaning of Verified
stands.

### BG-R04 — the stale navigation documents — ADOPTED & DONE

STRATEGY.md's living phase positions are refreshed to the record
(Ledger writing complete at 28 cast; Hookcraft and the Castle as built;
the MCP server exists; Zee is co-owner), with a dated positions note
under the untouched 2026-12-25 gap table; hookcraft/README.md's Castle
lines are corrected in its own style (commit `325f188`). STATUS.md is
now **generated** by `tools/gen_status.py` from the registry, the Castle
verdict and manifest artifacts, COVERAGE.md, and the release records —
and the generator fails loudly rather than inventing a value (commit
`01ea65a`). STATUS.md is linked from both READMEs.

### BG-R05 — WALL HELD and its scope — ADOPTED & DONE

Astra's scope statement stands verbatim immediately beside the verdict:
on the Castle page (live at bloodgrimoire.com/castle, 14,198 bytes,
sha256 `817ee81e…`, verified at apex and www) and as labeled addenda in
the two records that render the Rev. 2 verdict —
`strategy/CASTLE-KILL-FIX-2026-12-27.md` and hookcraft log 0021 (commit
`f6d6469`). Build 1's record was deliberately not touched: its verdict is
a different, interval-scoped claim that already carries its own scoping
sentence.

The verification package is published with the Castle evidence (commit
`f6d6469`): the verifier source (`verify-rev2.mjs`, byte-identical to
the lab original) with its local modules, and VERIFY.md. VERIFY.md
states the package's limits as plainly as its contents: the frozen
opening manifest is a single manifest carrying both the season opening
and the freeze-ledger closing balances — **no separate closing manifest
exists** — and the package does not yet run fully standalone (one module,
`live-common.mjs`, stays in the laboratory; VERIFY.md documents the
exact endpoint lines to change to verify against an independent ledger
source).

### BG-R06 — state counts are corroboration, not equivalence — DEFERRED WITH REASON

Not a correction: nothing in the current record claims semantic
equivalence from state counts, and the counts stand labeled as
corroboration. The conformance comparison Astra recommends (transitions,
rejected transitions, terminal states, counterexamples) is the
Tribunal's next increment, adopted as its direction.

### BG-R07 — the Console's description — ADOPTED & DONE

The Ledger Console now describes itself with Astra's phrase verbatim —
**a publicly replayable character history with house-controlled
issuance** — and its README separates the five claims (what the
recompute proves, and what it does not) (ledger-console commit
`8a7b7b3`).

### BG-R08 — mainnet issuance governance — ADOPTED AS GATE

Astra's seven engineering requirements — durable issuance accounting,
atomic enforcement of issuance limits, persistent duplicate prevention,
explicit policy-version binding, an independently controlled emergency
suspension, a documented signing-key recovery and rotation procedure,
and a permanent regression case for the known replay discrepancy — are
**gates on any mainnet expansion of the House**. None was built in this
pass. Rewards stay nonfinancial, as they stand.

The documentation floor is DONE (ledger-console commit `fd92fdc`): the
README's operating-limits section states, from the source, that the caps
are in-memory per Worker isolate and reset on restart; that **no
persistent dedupe store for claims exists** — a resubmitted identical
claim replays, matches, and pays again, bounded only by the in-memory
caps; that the unresolved replay discrepancy is a named open item with
no regression case yet; and that no rotation procedure for the mainnet
house is documented or has been performed (the package's only recovery
precedent is a testnet replacement-by-new-account). One clause of the
adoption brief — publishing a new house address in this book as a
rotation step — was omitted from the README because nothing in the
package grounds it; the README documents the procedure as it actually
stands instead.

The saved-claim debug stays parked under Mike's ruling of 2026-12-26.
The regression-case gate above does not un-park it; it binds expansion,
not investigation.

### BG-R09 — human ownership of security decisions — ADOPTED & DONE (floor)

Both SECURITY.md files (book, commit `c0873e8`; org, commit `4db6069`)
carry the accountable-human line: final authorization for custody,
signing, deployment, or mainnet use belongs to a named human — Mike
Mingucci; agents implement, test, document, and review. The
per-component ownership fields Astra lists are the standard for new
security-sensitive records from this date.

### BG-R10 — release governance — ADOPTED AS GATE (standing standard)

The responsible-disclosure process is published in both SECURITY.md
files (GitHub private vulnerability reporting on the relevant repo, and
terramike@gmail.com). The repository-standard controls — protected
branches, human review of security-sensitive changes, immutable release
references and artifact digests, locked dependencies, reproducible CI
with retained results, credentials separated by project and environment,
explicit deployment authorization and rollback, failed tests retained
with the affected version, evidence-linked status changes — stand as
the court's requirement for future releases. They were not retrofitted
across all repos in this pass, and this record does not claim they were.

### BG-R11 — evidence integrity — ADOPTED & DONE

`EVIDENCE.md` stands in the book, linked from the README (commit
`c0873e8`): an agent must be permitted to return an incomplete result;
PENDING, UNKNOWN, and NOT RUN are valid terminal states; a missing
receipt is acceptable, an invented receipt is an integrity failure. Its
origin is cited: the H1 disclosure and the receipt checker built in
response.

### §8A — network presentation — ADOPTED & DONE

The desktop's global chrome no longer asserts a single network: the
tray ledger-clock readout names the clock (BLOOD HEIGHT) instead of a
network, and each window keeps its own network indicator (the loader's
MAINNET badge, the Blood Height window's XRPL TESTNET status line).
Live desktop: 816,144 bytes, sha256 `32cd4d5f…`, byte-identical at apex
and www; /play (sha256 `11793089…`) and /armory (sha256 `4b7e7e60…`)
verified byte-unchanged by the deploy. Rollbacks saved before firing
(`desktop-pre-astra-2026-12-27.html`, `castle-pre-astra-2026-12-27.html`,
`worker-pre-astra-2026-12-27.js`).

### §8B — wallet assurances — ADOPTED & DONE

The Cartridge Loader's absolute assurance ("nothing here can take your
XRP") is replaced with Astra's wording, verbatim: "This sign-in request
proves account ownership. It does not request a payment. Check the
request in your wallet before you approve it." (Same deploy as §8A.)

### §8C — a conventional developer entrance — DEFERRED WITH REASON

The `/developers` page is the named next surface — after the public
record is trustworthy, which was this pass. Not built here.

### §10 priorities two and three — DEFERRED AS PROGRAMS, direction adopted

Making the evidence independently reproducible (priority two) and the
end-to-end restricted-authorization workflow (priority three) are
adopted as the court's direction, in Astra's order. The Castle
verification package (BG-R05) is the first installment of priority two.
The Covenant framework's existing hold stands: Astra's own condition —
the specification and acceptance evidence receive their required review
first — is the court's standing position.

The COM qualification failures stand named in COVERAGE.md and STATUS.md
(7 of 12 pass; COM-01, COM-04, COM-06, COM-10, COM-12 fail). This pass
published the state; the reconciliation work itself remains open and is
not closed by this record.

### §11 deferrals — ADOPTED

Additional Castle seasons wait for independent reproduction of season
one. Same-account Hook stacking, general-purpose autonomous signing,
and financially valuable game rewards remain on hold — as they already
stood in the court's own rulings.

## Residuals observed during the pass

1. The Castle page's dynamic "Known limits" text is stale in two
   sentences: it says the KILL fix awaits Mike's ruling and that the
   CASTLE-07 manifest and verdict stand held. Both closed on
   2026-12-27, before this pass. The BG-R05 scope statement now sits
   above that text in the Evidence drawer. Correcting the dynamic text
   belongs to the page lane; it is recorded here so it is not lost.
2. The console package's TEST-RECEIPTS.md still quotes the
   pre-correction /checks string. It is a verbatim historical record of
   a 2026-12-26 check and was deliberately left untouched.
3. While saving this pass's worker rollback, the fetch script
   overwrote `rollbacks/worker-pre-castle-2026-12-26.js`; a same-size
   sibling from the same deploy family was copied back under its name.
   The pre-Astra rollback (`worker-pre-astra-2026-12-27.js`, sha256
   `308745fd…`) is exact.

## Status

Shipped — awaiting Mike's tap-through. The book's registry checker
prints "No drift" and STATUS.md regenerates clean at the close of this
pass.
