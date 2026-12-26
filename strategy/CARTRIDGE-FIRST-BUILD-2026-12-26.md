# The First Build — Playable Characters, 2026-12-26

Mike green-lit the build in the lane chat on 2026-12-26 at 01:38 PT.
His words: "since we don't need NFTs let's allow a player to start a
character in sOS that starts their game — Name, Choose Class, stats are
randomly rolled, starting ability per class — plan a major blood upgrade
to be synced to the player to apply their upgrades and stats to the game."
Alfred's leans carried the design.
No NFT exists in this build.
The soulbound token layer is skipped by ruling.
Both site payloads stand at Gate 0.
Nothing in this record is deployed.

## The format amendment

FORMAT.md in the blood-cartridge repository carries an appended
amendment, version 1.1, sections A1 to A6.
The original text stands unrewritten.
A version 1.1 genesis carries the rolled base stats and the starting
ability.
Four classes stand published with roll bands and per-level rows.
Knight takes Bulwark.
Rogue takes Shadowstep.
Mage takes Ember.
Cleric takes Mend.
The amendment publishes the STAT→GAME mapping for Major Blood.
The mapping table is the law for the game and for any verifier.
The amendment publishes the claim shape and the reward table.
The amendment states the limit at full weight.
The fairness of the house's random source is not verifiable in
version 1.1.
A commit-reveal roll is named as future hardening.
It is not built.

The backward-read proof holds.
Aldric's version 1 trail derives under the amendment exactly as before.
The Python recomputation produces his sheet byte for byte.
The Blood core produces the same sheet byte for byte.
The sheet is: 700 XP, Level 5, STR 20, DEX 10, VIT 18, INT 4, WIS 9,
LUK 8, 6 events.
The loader in the page deals the same sheet.
No ABILITY row appears for a version 1 genesis.
The session ability falls back to the class default, Bulwark.

## Creation

The Cartridge Loader grows a creation flow.
The player gives a name, a class, a wallet address, and the signature
over the fixed message.
The page builds the creation request.
The page cannot reach the house.
The request travels to the house out of band.
The record states this shape plainly.
A networked house endpoint is future work.
The house is a runner script in the cartridge lab.
The production house is the Bloodlock judge service.
The runner is its stand-in.
The house rolls the stats with a cryptographic random source.
The house builds the genesis.
The house encrypts the genesis under the key the signature derives.
The house issues the genesis as a 1-drop Payment to the player.
The character exists from that ledger moment.

Two characters stand created on XRPL testnet.

Sable, Rogue, player rgBvFYgqK4h5SPfSGgE49piW7JX7YZi6d.
The funding transaction is
14FD272252B13E4637D348063073EBCC8175408D15226057F20A86C52E30354A.
The genesis transaction is
CABB18090C84DDC2C6700D9EBF165051CC900714371A949BA6F1961E8ED5A2FA,
ledger 806004.
The roll is STR 12, DEX 14, VIT 7, INT 9, WIS 10, LUK 10.
Every value sits inside the published Rogue bands.

Mira, Mage, player rP9CjuEoAkUgiC3A7Fhy1KxJsjxEL81uSp.
The funding transaction is
CBB0BEBA7D3E189B57A6258F3AE212F20C1B9F1BA3010E5AED6BE2748A32E0D7.
Her creation request was produced by the loader page itself.
The house fulfilled that page-produced request.
The genesis transaction is
73A0D81D094E6F18499436803316B448EA61255136B40B087A5519C911E24865,
ledger 806183.
The roll is STR 5, DEX 7, VIT 8, INT 16, WIS 10, LUK 6.
Every value sits inside the published Mage bands.
The independent recomputation derives her sheet from the ledger alone.
The sheet matches the house receipt value for value.

## The session sheet

A successful unlock places the derived sheet in the desktop's session
memory.
The sheet holds the address, name, class, XP, level, the six stats, the
ability, and the event count.
Other windows read the sheet.
Major Blood reads the sheet.
Locking the loader clears the sheet.
Closing the loader clears the sheet.
The proof exercised both clearings.
Nothing is persisted unencrypted.
The signature is not retained after key derivation.

## Major Blood sync

The game core takes a character config.
The mapping applies only when a session sheet exists.
With no sheet, the game runs exactly as before this build.
The characterless determinism proof holds.
The old wasm and the new wasm ran the same scripted policy for 4,000
steps.
4,005 full state frames compared byte for byte.
No frame differed.
The game core tests stand at 18 of 18.
The embed checks pass.
The standalone host check passes.

With Sable's sheet the banner reads:
"Sable — Rogue · Level 1 · Shadowstep · SHIFT dashes".
The game state after run start reads hull 94.
80 + 2 × VIT 7 is 94.
Shot damage reads 1.08.
0.6 + 0.04 × STR 12 is 1.08.
Fire rate reads 3.6.
3.0 × (0.85 + 0.025 × DEX 14) is 3.6.
Sight speed factor reads 1.2.
Critical chance reads 12 percent.
2 + LUK 10 is 12.
Without a session the banner does not exist.
Without a session the applied config is null.
Without a session the run reads hull 100, damage 1.0, fire rate 3.0.

## The claim loop

The game window drove a full run for Sable in the real page.
The run ended at game over.
The page built the claim.
The claim carries seed 13466399 and 2,605 logged steps.
The log holds step entries, one shop buy, and one Shadowstep dash.
The claimed result is score 15, waves cleared 2, greens docked 3,
reds killed 7, whales killed 0.
The house derived Sable's config from her own trail.
The claim's config matched the derived config.
The house re-simulated the run with the deterministic core.
The replay reproduced the claimed result exactly.
The house issued one xp_gain entry of 26 XP.
10 × 2 waves + 2 × 3 docked is 26.
The reward transaction is
DAB055C648272A2D3BDEB423416F2F433C848DD14D6FAB21A19AC4BECA5407ED,
ledger 806286.
The loader then showed the grown trail.
Sable stands at 26 XP, Level 1, 2 events.
The XP in the loader equals the house receipt exactly.

Two altered claims stand refused.
A zero-progress claim with the score raised by 1 was refused.
The page claim with the score raised by 5 was refused.
Each refusal records "replay mismatch" with the claimed and replayed
results side by side.
No entry was issued for either refusal.
No whale died in the driven run.
The boss_kill reward path stands implemented in the house and counted
in the core tests.
No live boss_kill entry was issued in this proof.
The record states the gap plainly.

## First-attempt failures

The record keeps them.

The faucet answer carries the seed at the top level, not in the
account object.
The first player script failed on that shape.
One funded probe account was created during diagnosis and discarded
unsaved.
Its 100 test XRP are stranded on testnet.
The house's JSON-RPC client died on the bench VM's proxy configuration.
Httpx cannot parse the bracketed IPv6 entries in no_proxy.
The runner narrows no_proxy inside its own process.
The first replay driver refused dash steps.
The page's genuine claim was refused once on that ground.
The refusal receipt is preserved in the lab as
receipt-claim-page-refused-driverbug.json.
The driver now executes dash steps.
The same claim verified and issued on re-submission.
The proof harness failed four times on its own bugs.
A status-text pattern did not match the loader's real wording.
A stat scraper read the HUD grid in the wrong direction.
A window overlap intercepted icon and loader clicks.
A hull read was taken before run start, before the mapping applies.
Each failure is fixed.
Each fixed check then passed against the product as built.
No product code changed to satisfy the harness.

Two build deviations stand on the game side.
The embed check's fixed init wait became a five-second deadline.
The larger wasm made the fixed wait flaky.
No assertion in the check changed.
Four stat helpers in the game core are public, not private.
The core tests and bh_result read them.
The artifact builder edited the artifact source file directly.
Its toolset held no artifact edit function.
The export carries the same content.
The parent confirms the artifact's registered state at Gate 0.

## The transport limit

The VM browser cannot tunnel the ledger WebSocket.
The loader's live state in this browser is the designed offline
message.
The proof ran the full flow against real captured account_tx
responses from the live testnet node.
Mike's tap-through after deploy is the live proof.
This is the castle clock pattern.
The record claims nothing more.

## State of the payloads

The desktop export stands at 716,363 bytes.
The cartridge wasm inside it is byte-identical to the cartridge build.
The game wasm inside it is byte-identical to the game build.
The new game wasm is 46,269 bytes.
Its SHA-256 is
2a2842b38145bfc256aba5ab192e747dfa97d9c2e1858888c9dbd793ca7c3a09.
The standalone game payload stands at 92,193 bytes.
The rollback of the live desktop stands saved at
bloodgrimoire-site/rollbacks/desktop-pre-firstbuild-2026-12-26.html.
It is 687,357 bytes, fetched from the live domain before any deploy.
The cartridge repository head is 662ce36.
The game repository head is 823bad8.
Both payloads stand at Gate 0.
The deploy is Mike's word, not this record's.

## Honest limits

The house runner is a stand-in for the Bloodlock judge service.
The creation transport is out of band.
The house's RNG fairness is not verifiable in version 1.1.
The session sheet lives in page memory only.
All accounts are testnet throwaway accounts.
The seeds and signatures live in mode-600 lab files only.
No mainnet anything exists in this build.

## Deploy receipt

Mike gave the Gate 0 word in the lane chat on 2026-12-26 at 08:25 PT.
The word covers this exact deploy.
Two earlier attempts stopped at verification.
No deploy fired in either attempt.
The live site stayed untouched in both.

The first attempt stopped on the artifact of record.
The registered SanguineOS artifact stood at version 19.
Version 19 does not carry the First Build changes.
Its export is the pre-FirstBuild desktop, 687,357 bytes.
The deploy did not fire.

The second attempt stopped on a byte mismatch.
The First Build changes stood registered through edit hunks.
The export measured 716,690 bytes.
The proven payload measures 716,363 bytes.
The export stood 327 bytes over the proven payload.
The deploy did not fire.

The convergence ran on the hash alone.
The proven payload is the fixed point.
Its SHA-256 is
a806eef5872c53a2a08acedfce9f9f9cca81cb91fe17555f8645d3357fde1924.
The proven file stands reconstructed from the version 19 rollback
and the First Build changes.
The reconstruction hashes to the fixed point.
One scratch source named in a tool result failed an
execution-risk check.
That source was not used.
The reconstruction rests on the rollback, the export, the
committed embed-host source, and the hash.

Two divergences separated the export from the proven payload.
The tick function carried a duplicated claim-log block.
Six lines stood before the input call that belong only after the
step call.
One blank line was missing after the readResult function.
One corrective edit removed the duplicated block.
One corrective edit restored the blank line.
One convergence iteration was enough.
The export then measured 716,363 bytes.
The export hashes to the fixed point.
The export is byte-identical to the proven payload.

The rollbacks stand saved before the deploy.
The desktop rollback is
bloodgrimoire-site/rollbacks/desktop-pre-firstbuild-2026-12-26.html.
It is 687,357 bytes.
The game rollback is
bloodgrimoire-site/rollbacks/game-pre-firstbuild-2026-12-26.html.
It is 78,625 bytes.
It is the live game payload fetched before this deploy.

The deploy fired once.
The Worker upload succeeded.
Both custom domains attached.
The live verification reads the real domain only.
The apex serves 716,363 bytes.
Its SHA-256 is the fixed point.
The www host serves 716,363 bytes.
Its SHA-256 is the fixed point.
The /play path serves 92,193 bytes.
The /bloodhook-defense path serves 92,193 bytes.
The game payload SHA-256 is
9a1fd9fe04c296469526e7b017c4b657dc95872fe2177c48e0b5a2200c3d5edc.
Status: shipped — awaiting Mike's tap-through.
