# SOL Batch C review — the adoption record

On 2026-12-25 Mike ruled: go with the leans, and green light them all, each one when the previous lands. The leans came from the lane review of the SOL Foundation Closure and Batch C Review (strategy/SOL-BATCHC-REVIEW-2026-12-25.md) and its sTLA+ addendum (strategy/SOL-STLA-ADDENDUM-2026-12-25.md). This file records the rulings. The rulings stand as lane law until Mike rules again.

## Ruled adopted

1. **The C.1 correction gate stands adopted.** The gate stands between Batch C and Batch D implementation. The gate holds ten items: BG-01-A, BG-03-A, BG-07, BG-08, BG-09, BG-10, BG-11, BG-12, the documentation reconciliation, and the XRPL regression baseline freeze. Each item closes with evidence, not intention. An item that cannot close stays open on the record.
2. **The protocol-profile architecture stands adopted for Batch D.** Batch D uses distinct, immutable protocol profiles. One profile holds the XRPL definitions. One profile holds the Xahau definitions. Each profile names its upstream source revision and its definitions digest. No global definitions swap stands permitted. Profile selection stays explicit at every point where network-specific interpretation occurs.
3. **The documentation reconciliation stands adopted.** The list holds the DeliverMax correction to the map and the module header, the 57-test scope reconciliation, the Ward limitation carried into COVERAGE.md, the Oath and Prepare digest distinction, the STM wording correction to SMT, the compiler-versus-operating-system wording sweep, and the reservation of the word Verified for its lifecycle state.
4. **Blood Tribunal stands inscribed as a proposed workspace.** The workspace holds verification work that the production packages never depend on. The first properties stand named in the review: insertion order, duplicate refusal, policy strictness, signer-set equivalence, approval binding, and the mandate lifecycle. The inscription is the whole of the current act. No build stands ordered under this ruling.
5. **The TLA+ mandate-model research stands adopted as research.** A TLC-class instrument stands as a research candidate for Level 3 qualification of authority-bearing systems. The reference Java TLC stays as an independent qualification reference. No dependency adoption stands ordered.
6. **The staged green light stands.** Each phase starts when the previous phase lands. The C.1 gate runs first. Batch D reconnaissance runs in parallel, as the review permits. Batch D implementation follows the gate. The Tribunal build and the mandate model follow their staged order.

## One house rule stands adopted verbatim

SOL proposed the rule at BG-04. The court adopts the rule whole, in SOL's words: a refusal must describe the defect without disclosing the rejected content. The rule binds every spell, every chapter, and every report from this ruling forward.

## Three rulings from the same interview

1. **blood-xrpl carries an MIT LICENSE at its root.** Mike ruled on 2026-12-25, in his words: MIT — match Blood and the ecosystem. The copyright line reads Blood Grimoire. The license stands committed at eb2931c. The ruling covers the package only. No spell repo and no book file changes license under this ruling.
2. **The book carries checker-only CI.** A GitHub Actions workflow runs tools/check_registry.py on push and on pull request to main. The workflow uses Python only. No Blood toolchain enters CI under this ruling. The package test suites stay local, by the same ruling.
3. **The verification workspace carries the name Blood Tribunal.** Mike adopted SOL's proposed name on 2026-12-25. The ruling settles the name only. The build stays in its staged phase, after Batch D implementation. Every reference to the workspace uses the name from this ruling forward.

## Filed without action in this batch

The upstream pull requests stand ruled submit-now by Mike. That run stands dispatched separately. The requests form no part of this batch and no part of this gate.

## What this adoption does not authorize

The adoption does not authorize the Covenant framework build. The adoption does not authorize a signing integration. The adoption does not authorize Batch D implementation before the gate closes. The signing boundary does not move. Production use and mainnet execution stand on HOLD, as the review rules.
