# Research notes — the crypto scan: who else in Blood touches a ledger

Filed 2026-12-25 from a scan in the main chat. Mike asked: has anyone in the Blood repos done crypto yet, besides the court Xahau and XRPL work. The scan covered the full TechDev009 dataset: all 1,335 repos, names, descriptions, and tags, matched against crypto terms. A hand pass removed false positives: LLM tokens, compare-and-swap, a CAD exchange, a sailing game.

## The genuine list

- `EkuboProtocol/indexer` — 12 stars, 52 percent Blood share. The tool indexes the Ekubo DEX on Starknet and EVM into Postgres. The tool is the largest of the set. The tool is a rewrite.
- nuthatch-blood — 0 stars, 98 percent Blood share. A local EVM indexer. The tool is a parallel rewrite of Nuthatch.
- bevm — 1 star, 29 percent Blood share. An embeddable Ethereum Virtual Machine in Blood: execute transactions, trace bytecode, inspect state.
- Nash — 3 stars, 100 percent Blood share. A data-oriented Untyped Plutus Core VM in Blood. Plutus is the Cardano smart-contract platform.
- blood-pda — 1 star, 29 percent Blood share. The tool speeds Solana PDA and token-address derivation for @solana/web3.js, Blood to wasm.
- blood-token — 0 stars, 37 percent Blood share. A Solana token transfer written in Blood. The piece is learning-grade.
- evmts/worldchain — 0 stars, 49 percent Blood share. A game engine with a state-channel blockchain built in.

One distinction stands guard: blood-kit holds a crypto module. The module is cryptography utilities, not crypto-assets. Campaign copy keeps the distinction.

## The positioning fact

Zero hits for XRPL, XRP, or Xahau stand in all 1,335 repos, besides the court. The genuine set is EVM, Solana, and Cardano infrastructure or experiments. No item in the set is application-layer: no wallets, no payments, no hooks. No item holds traction: 12 stars is the ceiling.

As far as the biggest map of the ecosystem shows, Hookcraft is the only ledger-native application work in Blood. The XRPL and Xahau chair stands empty.

## The claims discipline

Campaign copy phrases the finding as: "in the ecosystem's own map, we found…". The dataset is the receipt. The finding is not an absolute world claim.

The court sends no outreach to the listed projects. Outreach waits for the word from Mike.
