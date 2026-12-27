# Receipt-checker fixtures (CASTLE-08)

Recorded Xahau TESTNET `tx` results (the node's `result` object,
verbatim), fetched 2026-12-26. Consumed offline by
`tools/test_check_receipts.py`. No fixture was fabricated; the
synthetic DFS-trap shapes are unnecessary because the ledger
itself provided real replacement installs whose metadata carries
both the old and the new HookHash.

| File (tx hash) | Case | Installed hash (expected extraction) |
|---|---|---|
| `52F4C68A…E8D73` | Vigil original install (first install) | `2537FF60…75172` — the module at commit `7fddea91…`; the working-tree module is the later H1 replacement |
| `B2B563D0…4438` | Replacement install: dual over a prior hook. Metadata DeletedNode/PreviousFields carry the OLD hash `56B19F59…` FIRST — the old unscoped DFS returned it | `2368EDEC…AD4F` (dual) |
| `B96B1029…4F3E` | Replacement install over toll. Metadata's first HookHash is the OLD toll hash `888FF031…` | `7B7B77C3…2D24B` |
| `3CA6A512…3978` | Replacement install of toll; metadata also carries the deleted definition `DFBDDDAC…` in PreviousFields/DeletedNode | `888FF031…D7D24` (toll) |
| `06AA55B3…55EC` | Castle failed SetHook (`tecINSUFFICIENT_RESERVE`): installed nothing; metadata holds no HookHash; the install sub-check is not applicable | — (claim PASSes on result agreement, never PENDING) |
| `57293C55…4DCE` | Castle Keep allowlist repoint: parameter-changing SetHook on an account already carrying the ribcage hook | `AE6321FD…B4248` (ribcage) |
