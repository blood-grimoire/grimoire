# The Cartridge Spike — BLOODCART/1, 2026-12-26

Mike green-lit the spike in the lane chat on 2026-12-26 at 00:54 PT.
His words: "Let's spike your leans."
The leans were: a cartridge format first.
A hand-made testnet trail for a fictional character second.
A SanguineOS loader window third.
The derive-and-verify core runs in Blood wasm.
The spike is a proof of shape.
The spike is not a game build.
The spike is not a spell.
The census does not move.
The loader's deploy is held at Gate 0.

## The format

The format lives in the blood-cartridge repository.
The file is FORMAT.md.
A cartridge is a trail of transactions on an XRPL ledger.
Each entry carries one encrypted event record in a Memo.
The MemoType is `BLOODCART/1`.
Two entry kinds exist.
A game-issued entry is a Payment from the game's account.
A game-issued entry is the canon progression record.
A self-save entry is an AccountSet from the player's account.
A self-save entry is a checkpoint.
Each record chains to the record before it.
The chain is a SHA-256 hash of the previous record's plaintext.
Stats are derived, never stored.
The spec publishes the exact derivation.
Any loader that follows the spec recomputes the same character.

The key comes from a wallet signature.
The player signs the fixed message `BLOODCART-KEY v1`.
The key is SHA-256 of the 64 raw signature bytes.
The envelope is AES-256-GCM.
The envelope runs in the host in the spike.
The envelope does not use Blood crypto.
The signature is a capability.
The signature appears in no repo, no record, and no report.

## The sign-to-derive proof

A fresh throwaway Ed25519 key signed the fixed message twice.
The two signatures are byte-identical.
The keys derived from each signature are identical.
An event encrypted in one process decrypted in a fresh process.
The fresh process held only the signature.
The proof stands at 4 of 4 checks.
The proof covers a locally held Ed25519 key.
The proof does not cover Xaman.
The proof does not cover secp256k1.

## The trail

Two fresh throwaway accounts stand on XRPL testnet.
The game account is `rs7iab9KhD5FVVGF1unjgpT7f6xqyiSEnP`.
The player account is `rGK6ZQE1v6bRB1NbVQvuujA8st2octR5oc`.
The character is Aldric, a Knight.
Six entries stand in the trail.
Every entry reached tesSUCCESS.

| seq | kind | type | transaction hash | ledger |
|-----|------|------|------------------|--------|
| 0 | game | genesis | `F704A9D0F81D537BB81C1A5CF93945C687CD6761D27FDF59B703EFCF876B20BF` | 805024 |
| 1 | game | xp_gain | `A44E36F414333F07697CA73C762CDB2FEC2CCA6D769BB37C9E6FE42DC3791DB9` | 805027 |
| 2 | game | boss_kill | `A85A5C3313EE803455D4C82D7C339A878CBB07074435B42E633D26A712C85DF5` | 805030 |
| 3 | self | checkpoint | `B33119C5529E04D5A921D30326AED68EE11F834C19BE43DAA14EE987E651EB7C` | 805033 |
| 4 | game | item_found | `86C7FE9E19D80A05DC7F74BEEFDB0F8439123469501A14244F0B7A216F98F62E` | 805036 |
| 5 | game | level_grant | `7A0D8CDE09D9D13A05DFA14367195601A314BF317B2B3F7852612DB54B3AD77F` | 805039 |

## The core

The reference core is a Blood package.
The package is blood-cartridge at `9a1aebe`.
blood check is ok.
blood lint reports 0 findings.
blood test passes 3 of 3.
The core compiles to WebAssembly.
The module is 44,910 bytes.
The module holds zero host imports.
An independent Python recomputation reads the trail from the ledger alone.
The Python path decrypts, verifies, and derives by the same spec.
The core output and the Python output agree byte for byte.
The sheet is: Aldric, Knight, 700 XP, level 5.
The stats are STR 20, DEX 10, VIT 18, INT 4, WIS 9, LUK 8.
The event count is 6.
A tampered trail fails in both implementations.
One event's XP changed from 180 to 181.
Both implementations report: CHAIN invalid at seq 3.
The failing record is the record whose `prev` names the tampered record.

## The loader

SanguineOS holds a new window.
The window is Cartridge Loader.
The window is the 21st desktop icon.
The export is 687,357 bytes.
The prior export was 609,898 bytes.
The game wasm string is byte-identical to the prior export.
All six Hand Tool wasm strings are byte-identical to the prior export.
The embedded cartridge wasm matches the staged file's SHA-256 exactly.
The deploy is held at Gate 0.
Production still serves the prior desktop.

The artifact builder verified the page logic in Node at 10 of 10 checks.
The builder used the lab's real records and signature fixture.
A Playwright proof ran against the export in system Chromium.
The live run reached the desktop and opened the window.
The live run's socket did not complete in this VM's browser.
The loader showed its designed offline state.
The castle clock record names the same VM limit.
The transport stands proven live from this machine by other paths.
A replay run fed the browser the real account_tx response.
The response was captured live from the same machine.
The replay proof stands at 33 of 33 checks.
The proof holds zero page errors.
The HUD tiles equal the Python sheet exactly.
A wrong signature yields the plain cannot-open state.
The cannot-open state renders no character.
The HUD survives a skin flip to Mac and back.

## First-attempt failures

PyPI did not answer for a fresh environment.
The tooling used the court's existing xrpl-py environment instead.
The faucet helper broke on this VM's proxy variables.
The proxy variables carry a form httpx cannot parse.
The runs strip the proxy variables.
The work proceeded direct.
The first core cross-check trapped in wasm.
The harness called blood_alloc with one argument, not two.
The harness also skipped the module constructors.
The desktop's own host shell shows both requirements.
The harness was at fault.
The core was never at fault.
The first browser proof could not click the cartridge icon.
A first-boot window stood over the icon.
The harness learned to close first-boot windows and wait.
The page was never at fault.

## The ruled direction for the next layer

Mike ruled in the lane chat on 2026-12-26 at 01:07 PT.
His words: "Start with soul bound with soft resources - simple leveling."
The ruling sets the direction for the format's next layer.
The ruling does not change the spike.

First, the character token is soulbound.
The token, when the NFT layer is built, does not transfer.
The character stays bound to its wallet.
No transfer means no rekey ceremony on transfer.
The ruling dissolves the rekey-on-transfer problem for that layer.

Second, resources are soft.
Resources derive in-cartridge from events.
The published formulas derive them, as they derive XP.
The starting design issues no IOU resources.

Third, leveling is simple.
The spec's XP-to-level function is the leveling.
The design has no skill trees.
The design has no branches.

## Open items

- Xaman sign-to-derive is untested.
  The check is: two Xaman signatures, one derived key, one opened cartridge.
- secp256k1 sign-to-derive is unproven.
- A player can fork their own self-save history.
  The limit is inherent to self-saves.
  The spike's derivation counts every event's XP.
  A production loader counts XP from game-issued entries only.
  FORMAT.md section 2 states the difference.
- Trail metadata is public.
  The ledger shows the entries, the accounts, and the times.
- The envelope is host WebCrypto in the spike.
  A Blood-native envelope is future work.
- The spike is testnet only.
  No mainnet cartridge exists.
  No mainnet cartridge is authorized.

## Tap-through receipt — 2026-12-26

The Cartridge Loader deployed to bloodgrimoire.com on 2026-12-26.
The rollback was saved first.
The apex serves 687,357 bytes.
The www host serves 687,357 bytes.
Both copies are byte-identical to the export.
The /play route remains unchanged at 78,625 bytes.

Mike ran the full unlock on his own machine at 01:25 PT.
The loader found Aldric's six-entry trail over the live socket.
A file carried the signature to his PC machine-to-machine.
The capability never entered chat.
Mike pasted the signature from that file.
The character opened on the HUD.
His verdict was: "Hahaha thats great holy cow".
The full-unlock tap-through is GREEN.

This receipt closes the spike's live-socket proof gap.
The full chain now stands proven on the owner's real browser.
The chain runs from the ledger to the loader.
The chain then runs through the Blood core to the HUD.
The proof no longer rests on replay alone.

The signature file was removed from his PC Desktop after the unlock.
