# Vigil install binding — CASTLE-08 determination

Determined 2026-12-26 (America/Los_Angeles) by the receipt checker
fix lane. Xahau TESTNET evidence only; the ledger was read, never
written.

## The mismatch

`live-evidence.json` records the original Vigil install:

- Install tx: `52F4C68AF0C3A76A75FB136884BFA409126679D719055EDF5F807FD5079E8D73`
  (SetHook, `tesSUCCESS`, validated)
- HookHash installed on the node, read from the transaction's own
  `Hooks[0].CreateCode` (SHA-512, first 32 bytes) and confirmed in
  the metadata `CreatedNode` of LedgerEntryType `HookDefinition`:
  `2537FF603A7F7C3734D14802F3E9DA56B301218CB83A3879FEEF594A59475172`
- `module.wasm` now beside the evidence file hashes to
  `24F909DBC18D081E2D4976E4B8313DA8D1B92DF2D69EED216CB212B935A5C1B6`

The old checker compared the install against the current working
module and reported FAIL. The install is not wrong; the comparison
source was.

## Determination

Searching the grimoire git history of
`hookcraft/cookbook/vigil/module.wasm` (`git log --follow`, hashing
every historical version with SHA-512, first 32 bytes, upper hex):

| Commit | Module bytes | HookHash |
|---|---|---|
| `7fddea91f0a2cce6b3a3d248c3484ae49d4bc5af` ("Hookcraft backlog build 10: Vigil, the Heartbeat Vault — live-fired") | 5423 | `2537FF603A7F7C3734D14802F3E9DA56B301218CB83A3879FEEF594A59475172` |
| `067f9a7854a802c887db11923eb85b606a45ae63` ("Vigil H1: HC-08 claim lifecycle") | 5610 | `24F909DBC18D081E2D4976E4B8313DA8D1B92DF2D69EED216CB212B935A5C1B6` |

- The install tx `52F4C68A…` deployed the module at source commit
  **`7fddea91f0a2cce6b3a3d248c3484ae49d4bc5af`**. Node HookHash and
  the historical module hash agree exactly.
- The current working-tree module is the later **H1 replacement**
  (commit `067f9a7…`), installed separately on a fresh vault by the
  H1 install tx
  `F8457372819C10863894F973D0281B8A27B9BA41DECDBAEECF346098CDABBE42`
  (see `live-evidence-h1.json`, which records hookHash
  `24F909DB…`).
- **The original receipt is valid against its recorded commit.**
  It was never a bad install; it is a historical receipt that must
  be bound to its source commit, not to the latest module.

## Binding

`install-binding.json` in this directory binds both install
transactions to their source commits and module hashes. The fixed
checker (`tools/check_receipts.py`, CASTLE-08) compares the node
hash to the bound hash and verifies the bound module from git
history; the working-tree module is informational only for bound
claims.
