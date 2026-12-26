# Research notes — XRPL canonical ordering and the launch snipers

Filed 2026-12-25. Source: an X post by @NeilMoonstrong dated 2026-12-23, with an explainer graphic. Mike sent the post link on 2026-12-25. The lane read the graphic firsthand in the chat and analyzed the claim on the same day. This note separates three layers: the protocol fact, the poster claims, and the lane analysis. The layers carry different weights, and the note marks each one.

## The protocol fact

- The XRP Ledger orders the transactions inside one ledger by a canonical ordering. The ordering is deterministic. The ordering does not depend on arrival time, and the ordering does not depend on the fee.
- The construction sorts accounts by a formula over the account ID. The graphic names the construction as an XOR formula over the account address.
- One consequence follows from the construction alone. Two accounts with account IDs that agree over a long prefix sort near each other in the order, in every ledger, by design.

## The poster claims

This section records the claims of @NeilMoonstrong as his claims. The court has not verified the tallies.

- The exhibit is one token launch on 2026-12-18. A creator wallet activated at 6:46:10 PM ET, in ledger 109,082,686. One second later, in ledger 109,082,687, a sniper wallet stood funded, and the sniper address shared the exact first 10 characters with the creator address. Nine seconds later, in ledger 109,082,688, the pool opened by an AMMCreate transaction. The sniper set buys at the floor price in the launch ledger and sells into retail buyers over the next 5 to 42 minutes.
- The pattern claim: 73 of 100 launches stand hit by prefix-matched snipers.
- The extraction claim: about 96,000 XRP stands extracted at the floor across 7 recurring funder wallets.
- The match depth claim: the matched wallets share 10 to 11 characters of the address. The graphic converts the match to 53 to 62 bits of the account ID.
- The documentation claim: the XRPL Foundation GitHub Discussions numbers 670 and 679, in the XRPLF/XRPL-Standards repo, document the ordering issue. The discussions sit under the Canonical Transaction Ordering amendment proposal.

## The poster inference, labeled as inference

- The poster argues that pre-generation cannot explain the matches. A trillion generated wallets reach about 40 bits of match. The observed matches run 53 to 62 bits. The gap is too wide for grinding.
- The poster argues that generation after the fact cannot explain the timing either. A matching wallet appeared one second after the creator wallet activated.
- The poster inference is foreknowledge: the snipers knew the creator address before the address stood public, or the sniper and the creator stand closer than strangers.
- The note records the inference as the poster inference. The on-chain pattern is his evidence. The conclusion about who knew what is his argument, not a ledger fact.

## The lane analysis

This section is ours. The sections above are the protocol fact and the poster record.

- The exploit is position, not latency. The prize is a place in a deterministic order, and the place comes from the wallet address itself. A faster machine does not move a transaction up the order, because the order ignores arrival time.
- Blood-class compute speed does not unlock this exploit. Grinding a matching address is the only speed-shaped step, and the poster math puts the observed match depth past the reach of grinding at any plausible scale. Submission speed is also not the gate: the reaction window runs in seconds, and ordinary tooling fits inside it.
- Speed has a real edge nearby, and the edge is a different game. After a ledger closes, arbitrage evaluation is compute work: read the new state, price the paths, and prepare the next transaction inside one ledger interval. A fast native tool evaluates more paths in that window. The bounds on that edge are network propagation and node quality, not language speed.
- The defensive shape fits the court registry work. The sniper pattern stands visible in public data: wallets that share long prefixes with creator wallets, funded seconds before a launch, recurring across launches under a small set of funder wallets. A detector over public launch data can flag the pattern at the launch, in the open. The shape matches the TrustLink registry pattern and the Scam Hunter pattern: public records, a named pattern, and a flag a reader can check.
- The court builds caged and approval-gated tools by doctrine. The court interest in this record is the detection side, not the exploitation side.

## The protocol response under discussion

- Contemporaneous reporting from June 2026 records a proposal by David Schwartz named ReservedTxns. The proposal answers front-running and sandwich concerns on the native DEX and the AMM.
- The design, as reported: a new ledger object, ReservedTxns, holds a target ledger sequence and up to 32 transaction IDs. A new transaction type, TxnReserve, claims a priority slot for a future transaction. The reservation fee stands at at least twice the standard fee. The target ledger must fall within 16 ledgers of the current one. The reserved transaction sets its LastLedgerSequence to the reserved ledger.
- The design holds the reserved transaction back and releases the transaction near the close of the prior ledger. The release timing compresses the window in which other actors can see the trade and react.
- The reporting records Schwartz as not concerned about the practical size of the risk, and as offering the scheme as a practical answer to the concern. The proposal stands under community discussion. No amendment stands formalized in the reporting.

## What this pass did not do

- The court has not opened XRPLF/XRPL-Standards Discussions 670 and 679 firsthand in this pass. The documentation claim above rests on the poster citation and on contemporaneous reporting about the ordering debate. A firsthand read of the two discussions is open work for a later pass.
- The court has not recomputed the poster tallies from ledger data. The counts of launches, wallets, and extracted XRP stand as the poster claims.
- The court ran no bot, ground no address, and traded nothing for this note. The note is a record and an analysis, nothing more.
- Relation to the poster and to the sniper wallets: none. The court made no contact.
