#!/usr/bin/env python3
"""Offline regression tests for tools/check_receipts.py (CASTLE-08).

Runs entirely against recorded node responses in tools/fixtures/ —
no network. The fixtures are real Xahau TESTNET `tx` results,
fetched 2026-12-26 and stored verbatim (the `result` object only).

Cases:
  1. Vigil original install (52F4C68A…): extraction returns the
     hash of the module at its bound source commit, not the hash
     of the later H1 working-tree module.
  2. Replacement installs (B2B563D0…, B96B1029…, 3CA6A512…): the
     metadata carries BOTH the old definition's HookHash (in
     DeletedNode / PreviousFields) and the installed one. The old
     unscoped DFS returned the OLD hash for two of the three. The
     deterministic extraction must return the installed hash.
  3. Castle failed SetHook (06AA55B3…, tecINSUFFICIENT_RESERVE):
     the install-hash sub-check is not applicable; with claim and
     node results in agreement the claim PASSes, never PENDING.
  4. Castle Keep parameter repoint (57293C55…): extraction returns
     the ribcage hash the repoint carried.
  5. Vigil install through check_claim with the chapter binding:
     PASS against the bound commit's module, with the working-tree
     module treated as informational only.

Usage: python3 tools/test_check_receipts.py
Exit 0 = all pass. Python standard library only.
"""

import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import check_receipts as cr  # noqa: E402

FIXTURES = HERE / "fixtures"

EXPECTED = {
    # tx hash: (installed hashes, node result)
    "52F4C68AF0C3A76A75FB136884BFA409126679D719055EDF5F807FD5079E8D73":
        (["2537FF603A7F7C3734D14802F3E9DA56B301218CB83A3879FEEF594A59475172"],
         "tesSUCCESS"),
    "B2B563D064F99EE807FBFA611F4940A8DFA3C9E5FA8B421ED8596CB893D24438":
        (["2368EDEC288A149FA5F39050E1894181453EA54EDDF88DED1419FF9C1A35AD4F"],
         "tesSUCCESS"),
    "B96B102979DEEB8D07D2A4573ADD2D8D821B98215555C6E20E40A93A06C44F3E":
        (["7B7B77C3E6179DDE53C645DFB3517C041CCCCB7022E1741E8D9CA362DDD2D24B"],
         "tesSUCCESS"),
    "3CA6A512BE4A7F20C6D044994042190921173ED0C4BB5AAEC711F2DA35063978":
        (["888FF031FADD764826ACDADCE490FB3BF26F0B32E9861A01F2104C46BF8B7D24"],
         "tesSUCCESS"),
    "57293C55F5887EB620EE8406FA968B933BD7617098076598B96177418B364DCE":
        (["AE6321FD0FA9E514468B1659657C2849066AA7A24B2C6E35C3E02D98B91B4248"],
         "tesSUCCESS"),
}
FAILED_TX = "06AA55B3010DEB162C121D66689A9A730FAF7FDAFEE75AEA62C6E59356DB55EC"
# Hashes the old DFS wrongly selected on the replacement fixtures:
OLD_DFS_WRONG = {
    "B2B563D064F99EE807FBFA611F4940A8DFA3C9E5FA8B421ED8596CB893D24438":
        "56B19F5999B6ADD350C0D1F7F315BA60F86E3EB545929CD149968FEA2E9804FD",
    "B96B102979DEEB8D07D2A4573ADD2D8D821B98215555C6E20E40A93A06C44F3E":
        "888FF031FADD764826ACDADCE490FB3BF26F0B32E9861A01F2104C46BF8B7D24",
}

failures = []


def check(label, cond, detail=""):
    print(f"{'PASS' if cond else 'FAIL'}  {label}  {detail}")
    if not cond:
        failures.append(label)


def load(tx_hash):
    return json.loads((FIXTURES / f"{tx_hash}.json").read_text())


def stub_rpc(fixtures_by_hash):
    def fake(tx_hash, _map=fixtures_by_hash):
        result = _map.get(tx_hash.upper())
        if result is None:
            return None, "fixture missing (offline test)"
        return result, None
    return fake


def main():
    # -- Cases 1, 2, 4: deterministic extraction on real fixtures --
    for tx_hash, (expected, result_code) in EXPECTED.items():
        result = load(tx_hash)
        got = cr.installed_hook_hashes(result)
        check(f"extract {tx_hash[:12]}", got == expected,
              f"got {got}")
        meta_result = (result.get("meta") or {}).get("TransactionResult")
        check(f"result code {tx_hash[:12]}", meta_result == result_code,
              f"got {meta_result}")
        if tx_hash in OLD_DFS_WRONG:
            check(f"not the old hash {tx_hash[:12]}",
                  OLD_DFS_WRONG[tx_hash] not in got,
                  f"old DFS picked {OLD_DFS_WRONG[tx_hash][:12]}")

    all_fixtures = {h: load(h) for h in list(EXPECTED) + [FAILED_TX]}
    cr.rpc_tx = stub_rpc(all_fixtures)

    # -- Case 3: failed SetHook is not PENDING ----------------------
    evidence = cr.ROOT / "hookcraft" / "cookbook" / "castle" / "evidence-wall.json"
    entry = {"path": "/setHookGatehouse",
             "claim": {"hash": FAILED_TX,
                       "result": "tecINSUFFICIENT_RESERVE",
                       "ledger": 15269651},
             "parent_hash": None}
    # ledger in fixture must match the claim; read it from fixture
    entry["claim"]["ledger"] = all_fixtures[FAILED_TX].get("ledger_index")
    verdict, notes = cr.check_claim(entry, evidence, None, {})
    check("failed SetHook verdict", verdict == "PASS",
          f"got {verdict}: {notes}")
    check("failed SetHook note",
          any("not applicable" in n for n in notes), f"{notes}")

    # -- Case 5: vigil install bound to its source commit -----------
    vigil_evidence = (cr.ROOT / "hookcraft" / "cookbook" / "vigil"
                      / "live-evidence.json")
    bindings = cr.load_bindings(vigil_evidence)
    check("vigil binding loaded",
          "52F4C68AF0C3A76A75FB136884BFA409126679D719055EDF5F807FD5079E8D73"
          in bindings, f"keys {list(bindings)}")
    entry = {"path": "/install",
             "claim": {"hash":
                       "52F4C68AF0C3A76A75FB136884BFA409126679D719055EDF5F807FD5079E8D73",
                       "result": "tesSUCCESS", "executions": []},
             "parent_hash": None}
    working_hash = cr.deployed_hash(vigil_evidence)
    verdict, notes = cr.check_claim(entry, vigil_evidence, working_hash,
                                    bindings)
    check("vigil bound install verdict", verdict == "PASS",
          f"got {verdict}: {notes}")
    check("vigil bound note names the commit",
          any("7fddea91f0a2cce6b3a3d248c3484ae49d4bc5af" in n
              for n in notes), f"{notes}")
    # And without the binding it must FAIL against the H1 module —
    # the original defect, preserved as a regression assertion.
    verdict2, _ = cr.check_claim(entry, vigil_evidence, working_hash, {})
    check("vigil unbound install FAILs vs H1 module",
          verdict2 == "FAIL", f"got {verdict2}")

    print()
    if failures:
        print(f"{len(failures)} test(s) FAILED")
        return 1
    print("All offline fixture tests PASS (no network used).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
