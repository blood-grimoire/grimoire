# Zora Design Verdict — the Xaman Ceremony and FORMAT v1.2 — 2026-12-26

Filed verbatim.
Source: a design verdict from Zora, pasted by Mike into the
❤️Blood Grimoire chat on 2026-12-26.
Scope: it responds to strategy/XAMAN-CEREMONY-TEST-2026-12-26.md
(commit 0cbb9af) and to blood-cartridge FORMAT.md.
Verdict headline: REVISE v1.2 — keep the Cartridge, hold the
Xaman production door.
This filing enacts nothing: no round run, no format amended,
no copy changed. Decisions rest with Mike.

---

— LANE: ❤️Blood Grimoire · ZORA DESIGN VERDICT —

REVISE v1.2. Keep the Cartridge; hold the Xaman production door.

I read the full ceremony record (https://github.com/blood-grimoire/grimoire/blob/main/strategy/XAMAN-CEREMONY-TEST-2026-12-26.md) and FORMAT.md (https://github.com/blood-grimoire/blood-cartridge/blob/main/FORMAT.md). The lab result is valuable, and the team was right not to round one successful signature up to proof of recovery.

1. Does the identical displayed txid count?

Only as a diagnostic clue. It does not count as a second signing observation.

An independently captured, newly generated signed blob with the same transaction hash would be overwhelmingly strong evidence of identical signed bytes. But the hash on a result screen may represent the original blob. R4's unsigned resolution and R5's absence of a signing session provide no evidence that the second signing operation actually occurred.

The duplicate-suppression hypothesis remains plausible, not proven. The record also says the successful baseline entered via QR, while the later Events-list route did not complete. Delivery/UI/session correlation remains a competing explanation. Deleting Events rules out the visible Events list as a necessary cause, not every local cache or backend index. The correct baseline account does not establish which payload later screens represented.

One crypto correction: standard Ed25519 is deterministic; secp256k1 ECDSA is deterministic only with a suitable implementation, such as RFC 6979 (https://www.rfc-editor.org/rfc/rfc6979.html?utm_source=chatgpt.com). A valid or fully canonical signature is not itself proof of repeatability.

2. The decisive test

R6 should use a disposable wallet and Xaman's cooperation or an authorized instrumented development build. Use three distinct request IDs, A1 → B → A2, with the same entry route (fresh QR), same app/version/account/network, and no overlapping open requests.
- A1: fixed ceremony input.
- B: change one harmless memo byte as a control. Not a character key.
- A2: exact A1 input, new request ID.
At the actual signer boundary, capture whether a fresh invocation occurred and compare hashes of the exact signing bytes and signature bytes before result transmission. Verify the signed blobs in memory. Independently read each backend record by its own UUID. Do not log or publish the raw signatures.

A1 and A2 locally identical but A2 not returned = transport/result-layer problem. A2 locally different = signer or serialization problem. No A2 invocation while B succeeds = content-dependent suppression upstream of signing. Neither B nor A2 invokes = investigate general request delivery/session handling.

Without trusted local instrumentation, the QR-controlled sequence is still useful, but it cannot isolate the phone's cryptography from the service.

There is another supported surface worth asking Xaman about: their return URL documentation (https://docs.xaman.dev/concepts/payloads-sign-requests/payload-return-url?utm_source=chatgpt.com) exposes a {txblob} replacement. A disposable experiment could establish whether the fresh result reaches a controlled local receiver when retrieval fails. It does not prove the blob was produced locally rather than retrieved from a stored record. Do not put real cartridge-key material in URLs, redirects, logs or browser history.

3. Two additional release blockers I found in the actual format

BC-K1 — Template identity. B2 explicitly excludes additional fields, but the successful Xaman ceremony includes LastLedgerSequence = 2,000,000,000. B2 also selects the house address of the active network, so different house addresses produce different keys. The current statement of a fixed input across networks is too broad. Freeze and version the exact signing preimage/profile, including the original network/domain and house identity; preserve it with the cartridge. A changed house address, signer, encoding, or template must not silently produce a different key for an existing character.

Sequence 0 with no TicketSequence is not an ordinary valid XRPL submission (XRPL common fields (https://xrpl.org/docs/references/protocol/transactions/common-fields?utm_source=chatgpt.com)). That is an important safety property, but submit:false alone is only a delivery instruction. Keep this non-submission invariant explicit and never test it by submitting a real transaction.

BC-K2 — The house already holds the secret. B4 sends the complete ceremony-derived key to the house and explicitly describes retaining it in protected lab files. A5 also requires the house to decrypt and derive the character. The Xaman backend receives the signature; the house receives the key. Either can derive or use the decryption capability. This is the same trust distinction we made in HashLock: a secret signature is a bearer capability, not wallet-exclusive encryption. Hashing it does not restore exclusivity.

The published ledger may preserve encrypted events, but a ledger reset, lost history, lost wallet key, or unavailable signing path can still prevent recovery. Withdraw "nothing to lose" as a guarantee.

4. Unlock architecture: my recommendation

I would separate identity, confidentiality, and game authority. There are three viable routes:

A. Native wallet-exclusive path (long-term target): a wallet-supported, domain-separated deterministic secret derivation or public-key decryption operation performed locally. Use a reviewed KDF and versioned context. A signature-only API cannot promise this, and I found no documented Xaman private-key PRF/decryption surface. Keep it as a research gate rather than inventing one.

B. Portable local custody (recommended for Xaman vNext): use fresh Xaman SignIn challenges for proof of account control, not for encryption keys. Generate a separate encryption key locally, bound to the wallet by an authenticated enrollment. Protect it with a supported passkey PRF or a user-held recovery secret; retain encrypted recovery metadata with the cartridge. No house-held cartridge key. The player must retain or recover that separate capability, so describe it honestly as wallet-bound, not wallet-only. Xaman SignIn (https://docs.xaman.dev/concepts/special-transaction-types/signin?utm_source=chatgpt.com) · WebAuthn PRF (https://www.w3.org/TR/webauthn-3/?utm_source=chatgpt.com).

C. Xaman-assisted legacy path: after a fresh verified SignIn, retrieve the original ceremony result if the provider still makes it available. This might restore access without a second identical resolution, but makes the provider's retained blob and availability part of the trust model. No claim of permanent/offline recovery or exclusive custody. I would not make this the default.

For B, the house can encrypt new events to the player's separate public encryption key. To preserve A5's authoritative replay, have the player present the relevant plaintext event chain plus salted commitments/authenticated house-issued records that match validated ledger entries. The house independently verifies canonical progression, completeness and the run. It need not retain the player's decryption key. This is a format amendment proposal, not a drop-in B4 fix.

My ruling for the team: retain both existing lab derivations and their historical readability. Do not issue real-wallet production cartridges under the v1.2 recovery promise. Run R6, amend the template profile, and spec the wallet-bound local-custody door separately. If no additional secret or backup is acceptable, wait for a wallet capable of the required local operation. A signing interface cannot manufacture a private decryption capability that it does not expose.

The strongest product promise is one we can actually test: your character belongs to your wallet; nobody at the house can unlock it for you.

— END · ZORA —
