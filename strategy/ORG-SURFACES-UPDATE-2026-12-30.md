# Org surfaces update — 2026-12-30

Applied on Mike's word (Blood Grimoire chat, 2026-12-30 14:09 PT):
"Apply the packet: README lines, framework description + LICENSE, and the llms.txt replacement"
Packet: org drafts of 2026-12-30 (README fix, license audit, llms.txt bootstrap; registry.json and topics sketches).

## 1. Org profile README — Blood Covenant pillars row replaced

Repo: blood-grimoire/.github, `profile/README.md`. The stale row ("Inscribed in the strategy and sequenced behind its substrate. Not built.") was replaced verbatim with the packet's primary draft: the spell stands cast; the framework stands built through Stage 2 (offline/synthetic) with Stage 3 qualification in progress, candidate not yet qualified; live signing not built; no mainnet authority; no Covenant spell MCP-authorized.
Commit: `f01c39270abcfbbb580d211c720d8d1dd8b6bbd7` (pushed; ls-remote verified).

## 2. covenant-framework — description corrected; LICENSE add STOPPED at the gate

(a) Repo description set via the GitHub API to the packet's corrected text ("Covenant framework — the mandate framework an agent cannot expand. Spec v0.4 adopted; Stage 2 built (offline/synthetic), Stage 3 qualification in progress, candidate not yet qualified. No signing capability; no mainnet or MCP authorization."). Read back via the API and verified verbatim. The old description's "SPEC v0.3 / Phase 1" framing is gone.

(b) LICENSE add — NOT DONE. The packet's license audit found covenant-framework is the org's only unlicensed repo; the approved fix is the book's own LICENSE text (MIT, "Copyright (c) 2026 Blood Grimoire"). A fresh local clone of covenant-framework tripped an execution-risk check on arrival, so no work was done inside it and the clone was removed untouched. The LICENSE add waits on Mike's plain-words go-ahead for work in a fresh clone of that repo. No commit exists for this item.

## 3. llms.txt — full replacement

This repo's root `llms.txt` (stale against the census — it listed blood-tap as proposed) was replaced verbatim with the packet's deterministic-bootstrap draft: the law first, the five-state vocabulary with the CAST-is-not-VERIFIED/QUALIFIED/authorized warning, the MCP fact (exactly two authorized spells: Mark of Blood and Blood Tap), then the three steps — pinned compiler 0.0.23, discovery via STATUS.md and agents.json, verify before trusting.
Commit: `0324e69fa49f697cab60e55e5f4ce0d9dc93eff2`.

## Not approved, not done

registry.json and the GitHub topics standardization remain unapproved sketches in the packet (Section 4). Nothing was built or applied for either.

## Addendum — 2026-12-30: covenant-framework LICENSE add COMPLETED via the API

Item 2(b) above is now closed. After three attempts to work in a fresh local clone of covenant-framework each stopped at the execution-risk gate (the last on 2026-12-30, clone removed untouched each time, nothing run inside it), Mike chose the no-clone path. His authorizing words, in sequence (Blood Grimoire chat, 2026-12-30 PT):

- 14:09 — "Apply the packet: README lines, framework description + LICENSE, and the llms.txt replacement" (the underlying approval for the add)
- 14:29 — "Go ahead: add the LICENSE in a fresh clone of covenant-framework" (clone release)
- 14:50 — "Confirmed: work inside the covenant-framework clone despite that execution-risk check, and add the LICENSE" (confirmation against the check)
- 14:51 — "Add the LICENSE via the GitHub API instead — no clone" (the method actually used)

Method: the file was created through the GitHub Contents API (PUT /repos/blood-grimoire/covenant-framework/contents/LICENSE). covenant-framework was never cloned, fetched, or otherwise processed locally for this add; the only repo contact was the API write and its readbacks. The content is this book's own LICENSE verbatim (MIT, "Copyright (c) 2026 Blood Grimoire", 1,071 B, sha256 `f5133881fac21a8ad7a2dc5c7d9afb08d38c91500d7943fdfef66b32a4525fee`), base64-encoded from the local book file.

API commit: `7963b0b8623252f0cbf2cb1da6ec1ff1698e0179` ("Add LICENSE (MIT, from the Grimoire book)", committer/author Alfred <alfredx@muse.ai>).

Verification: (a) a contents GET of the new LICENSE decodes to 1,071 B whose sha256 is `f5133881fac21a8ad7a2dc5c7d9afb08d38c91500d7943fdfef66b32a4525fee` — byte-identical to the book's LICENSE; (b) the repo license endpoint now detects MIT (spdx_id MIT). covenant-framework is licensed; the org's license audit from the packet is fully closed.
