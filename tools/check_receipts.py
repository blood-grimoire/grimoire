#!/usr/bin/env python3
"""Check live-fire evidence receipts against the Xahau testnet ledger.

Usage:

    python3 tools/check_receipts.py hookcraft/cookbook/dual/live-evidence.json
    python3 tools/check_receipts.py --all
    python3 tools/check_receipts.py --all hookcraft/cookbook

`--all` checks every `live-evidence.json` under the cookbook tree (or
under the directory given after `--all`).

The endpoint is the Xahau testnet JSON-RPC endpoint,
https://xahau-test.net . The tool prints the endpoint on every run.
The tool states the network it checks. The tool checks no other
network.

Extraction rule
---------------

The evidence files differ in shape across chapters. Some files hold a
`steps` list. Some files hold `payments`, `cases`, `offers`, or custom
keys. The tool walks the whole JSON tree. The tool treats a JSON
object as a transaction claim when all of these hold:

1. The object holds a `hash` key.
2. The `hash` value is a string of exactly 64 hex characters.
3. The object carries transaction context. Context means at least one
   of these: a `result` key, a `ledger` or `ledger_index` key, an
   `executions` key, an `emitDetails` key, or a parent key whose name
   contains `emit` (for example `emitted`, `emittedClaim`,
   `emittedTx`).

A 64-hex string under any other key is not a claim. State entry
indexes under an `index` key are not claims. A `PreviousTxnID` value
is not a claim. A shape check alone never passes anything. Every claim
passes only through a live `tx` query to the node.

Checks per claim
----------------

- The transaction exists on the node.
- The node marks the transaction validated.
- The ledger index equals the claimed ledger, when the claim records
  a ledger.
- The result code in the metadata equals the claimed result, when the
  claim records a result.
- The transaction Account equals the claimed sender, when the claim
  records one under `account` or `from`.
- The transaction Destination equals the claimed destination, when
  the claim records one under `destination` or `to`.
- The transaction Amount equals the claimed amount, when the claim
  records a plain drops amount under `amount` and the transaction
  amount is a plain drops string.
- The Hook executions match, when the claim records a non-empty
  `executions` list. The tool compares the return code and the
  decoded return string of each execution, in order.
- A SetHook claim also faces the HookHash check. The installed hash
  is extracted deterministically, never by an unscoped search of the
  metadata (CASTLE-08): (i) from the transaction's own `Hooks`
  array — the SHA-512 hash (first 32 bytes, upper-case hex) of
  `CreateCode` when present, else the entry's `HookHash` field when
  the install references an existing definition; (ii) else the
  metadata `CreatedNode` of LedgerEntryType `HookDefinition`
  (`NewFields.HookHash`); (iii) else the post-change Hook fields of
  the account object in the metadata (`FinalFields`/`NewFields`,
  never `PreviousFields`). A replacement install's metadata can
  carry several HookHash values (old and new definitions); the
  rules above select the hash the transaction itself installed.
  For a claim under an `install` key of its own chapter, the tool
  compares the node hash against the expected module hash. The
  expected hash comes from a binding when one exists (see below);
  otherwise from the chapter `module.wasm` file beside the evidence
  file. The deployed hash is the first 32 bytes of the SHA-512
  digest of the module, in upper-case hex. A missing module file
  makes this sub-check PENDING, never PASS. A SetHook under another
  key installs a foreign chapter module, for example the Bridle
  chapter installs the Pulse oracle first. The local module is the
  wrong comparison source for such a claim. The tool records the
  node HookHash for such a claim and compares nothing.
- A SetHook claim whose recorded result and node result are the
  same failure code (any code other than `tesSUCCESS`) installed
  nothing: its metadata holds no HookHash and the install-hash
  sub-check is not applicable. The sub-check records an explicit
  PASS note instead of leaving the claim PENDING, provided the
  result codes agree (a disagreement already fails the claim above).
- Bindings (CASTLE-08): a historical install must be checked
  against the module that was current at its recorded source
  commit, never against a later working-tree module. A claim may
  carry `module_commit` and `module_hash` keys, and a chapter may
  carry an `install-binding.json` file beside the evidence file of
  the shape {"bindings": {"<TX HASH>": {"module_commit": "...",
  "module_hash": "...", "module_path": "<repo-relative path>"}}}.
  When a binding exists, the tool compares the node hash to the
  BOUND hash, and verifies the bound module by reading the module
  at that commit from git history (`git show
  <commit>:<module_path>`) and hashing it; the working-tree module
  is then informational only. A bound module whose git bytes do
  not hash to the bound hash fails the claim; a binding whose
  commit cannot be read from git history leaves it PENDING.
- An emitted claim also faces the emission check. A claim counts as
  an emitted claim when its key path contains `emit`, or when it
  records `emitDetails`. The transaction must carry `EmitDetails`.
  The `EmitParentTxnID` in the EmitDetails must equal the hash of the
  enclosing claim, when the evidence records an enclosing claim. The
  emitted Account must equal the enclosing claim transaction
  Destination or Account, when the tool can read both.

Verdicts
--------

Each claim ends PASS, FAIL, or PENDING. A claim FAILs when the ledger
contradicts the claim. A claim is PENDING when the tool cannot verify
the claim, for example on a node error or a missing module file. A
PENDING claim never passes. A file verdict is FAIL when any claim
FAILs. A file verdict is PENDING when no claim FAILs and at least one
claim is PENDING. A file verdict is PASS only when every claim
passes. The tool exits non-zero when any checked file FAILs. The
tool exits zero otherwise. The summary line of each file names the
PASS, FAIL, and PENDING counts.

Python standard library only, with one stated exception. The node
connection from this network truncates some large transaction
responses for the standard library client. After the standard
library attempts fail, the tool falls back to the system `curl`
binary with the same HTTPS POST to the same endpoint. The fallback
changes the transport only. The checks stay the same.
"""

import hashlib
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ENDPOINT = "https://xahau-test.net"
EXPECTED_NETWORK = "xahau-testnet"
HEX64 = re.compile(r"^[0-9A-Fa-f]{64}$")
ROOT = Path(__file__).resolve().parent.parent

_tx_cache = {}


def rpc_tx(tx_hash):
    """Return (result_dict, error_string). Cache by hash."""
    if tx_hash in _tx_cache:
        return _tx_cache[tx_hash]
    payload = json.dumps(
        {"method": "tx", "params": [{"transaction": tx_hash, "binary": False}]}
    ).encode()
    last_error = None
    for attempt in range(2):
        try:
            req = urllib.request.Request(
                ENDPOINT,
                data=payload,
                headers={
                    "content-type": "application/json",
                    "user-agent": "check_receipts/1.0",
                    "connection": "close",
                },
            )
            with urllib.request.urlopen(req, timeout=30) as res:
                body = json.loads(res.read())
            result = body.get("result", {})
            if result.get("status") == "success" and "hash" in result:
                _tx_cache[tx_hash] = (result, None)
                return _tx_cache[tx_hash]
            last_error = result.get("error", "unknown node error")
            break
        except Exception as exc:  # node/network errors retry, then PENDING
            last_error = str(exc)
            time.sleep(1 + 2 * attempt)
    # Fallback transport: the system curl binary, same endpoint and
    # same POST body. This network truncates some large responses for
    # the standard library client. Curl reads them whole.
    try:
        proc = subprocess.run(
            ["curl", "-s", "--fail", "-X", "POST", ENDPOINT,
             "-H", "content-type: application/json",
             "-d", payload.decode()],
            capture_output=True, timeout=60, check=False)
        if proc.returncode == 0:
            body = json.loads(proc.stdout)
            result = body.get("result", {})
            if result.get("status") == "success" and "hash" in result:
                _tx_cache[tx_hash] = (result, None)
                return _tx_cache[tx_hash]
            last_error = result.get("error", last_error)
    except Exception as exc:
        last_error = f"{last_error}; curl fallback failed: {exc}"
    _tx_cache[tx_hash] = (None, last_error)
    return _tx_cache[tx_hash]


def decode_return_string(value):
    """HookReturnString arrives from the node as hex. Decode to text."""
    if not isinstance(value, str):
        return value
    try:
        raw = bytes.fromhex(value)
        return raw.decode("utf-8", errors="replace")
    except ValueError:
        return value


def sha512h(data):
    """HookHash of raw module bytes: first 32 bytes of SHA-512, upper hex."""
    return hashlib.sha512(data).hexdigest().upper()[:64]


def installed_hook_hashes(tx_result):
    """Deterministically extract the HookHash(es) a SetHook installed.

    Returns a list of upper-case hashes in Hooks-array order, or an
    empty list when the transaction installed nothing readable.
    Never an unscoped depth-first first-match: a replacement
    install's metadata carries the old definition's hash as well as
    the new one, and a DFS can return the old one (CASTLE-08).

    Preference order:
      (i)   the transaction's own Hooks array — SHA512H(CreateCode)
            when CreateCode is present (the protocol defines
            HookHash exactly so), else the entry's HookHash field;
      (ii)  the metadata CreatedNode of LedgerEntryType
            HookDefinition (NewFields.HookHash);
      (iii) the post-change Hook fields of the account object in
            the metadata (FinalFields or NewFields, never
            PreviousFields, which describe the pre-change state).
    """
    hooks = tx_result.get("Hooks") or []
    hashes = []
    for entry in hooks:
        hook = entry.get("Hook", {}) if isinstance(entry, dict) else {}
        create_code = hook.get("CreateCode")
        if create_code:
            try:
                hashes.append(sha512h(bytes.fromhex(create_code)))
                continue
            except ValueError:
                pass
        if isinstance(hook.get("HookHash"), str):
            hashes.append(hook["HookHash"].upper())
    if hashes:
        return hashes

    meta = tx_result.get("meta") or tx_result.get("metadata") or {}
    created = []
    account_post = []
    for affected in meta.get("AffectedNodes", []):
        if not isinstance(affected, dict):
            continue
        for change_kind, node in affected.items():
            if not isinstance(node, dict):
                continue
            if (change_kind == "CreatedNode"
                    and node.get("LedgerEntryType") == "HookDefinition"):
                hook_hash = (node.get("NewFields") or {}).get("HookHash")
                if isinstance(hook_hash, str):
                    created.append(hook_hash.upper())
            if node.get("LedgerEntryType") in ("AccountRoot", "Hook"):
                fields = (node.get("FinalFields") or node.get("NewFields")
                          or {})
                for entry in fields.get("Hooks") or []:
                    hook_hash = (entry.get("Hook") or {}).get("HookHash")
                    if isinstance(hook_hash, str):
                        account_post.append(hook_hash.upper())
    if created:
        return created
    return account_post


def find_hook_hash(tx_result):
    """The first installed HookHash of a SetHook, or None.

    Kept for callers that need a single value; the deterministic
    extraction lives in installed_hook_hashes().
    """
    hashes = installed_hook_hashes(tx_result)
    return hashes[0] if hashes else None


def deployed_hash(evidence_path):
    """Compute the deployed hash from the chapter module.wasm file."""
    module = evidence_path.parent / "module.wasm"
    if not module.exists():
        return None
    return sha512h(module.read_bytes())


def git_module_hash(commit, relpath):
    """Hash module.wasm at a git commit. Return (hash, error)."""
    try:
        proc = subprocess.run(
            ["git", "-C", str(ROOT), "show", f"{commit}:{relpath}"],
            capture_output=True, timeout=30, check=False)
    except Exception as exc:
        return None, f"git show failed: {exc}"
    if proc.returncode != 0:
        return None, (f"git show {commit}:{relpath} failed: "
                      f"{proc.stderr.decode(errors='replace').strip()[:200]}")
    return sha512h(proc.stdout), None


def load_bindings(evidence_path):
    """Load a chapter install-binding.json beside the evidence file.

    Returns {TX_HASH_UPPER: {"module_commit":..., "module_hash":...,
    "module_path":...}} or {} when no binding file exists.
    """
    binding_file = evidence_path.parent / "install-binding.json"
    if not binding_file.exists():
        return {}
    try:
        data = json.loads(binding_file.read_text())
    except (OSError, ValueError):
        return {}
    out = {}
    for tx_hash, binding in (data.get("bindings") or {}).items():
        if isinstance(binding, dict):
            out[tx_hash.upper()] = binding
    return out


def claim_binding(claim, tx_hash, bindings, evidence_path):
    """Resolve the binding for a claim: per-claim keys win, then the
    chapter binding file. Returns a binding dict or None."""
    if claim.get("module_commit") or claim.get("module_hash"):
        binding = {
            "module_commit": claim.get("module_commit"),
            "module_hash": claim.get("module_hash"),
            "module_path": claim.get("module_path"),
        }
    else:
        binding = bindings.get(tx_hash)
    if not binding:
        return None
    binding = dict(binding)
    if not binding.get("module_path"):
        try:
            rel = evidence_path.parent.relative_to(ROOT)
            binding["module_path"] = f"{rel}/module.wasm"
        except ValueError:
            binding["module_path"] = "module.wasm"
    if binding.get("module_hash"):
        binding["module_hash"] = binding["module_hash"].upper()
    return binding


def extract_claims(data):
    """Walk the JSON tree and collect transaction claims.

    Returns a list of dicts with keys: path, claim (the object),
    parent_hash (hash of the nearest enclosing claim, or None).
    """
    claims = []

    def has_context(obj, parent_key):
        if any(k in obj for k in ("result", "ledger", "ledger_index",
                                  "executions", "emitDetails")):
            return True
        if parent_key and "emit" in parent_key.lower():
            return True
        return False

    def walk(node, path, parent_key, parent_hash):
        if isinstance(node, dict):
            current_hash = parent_hash
            hash_value = node.get("hash")
            if (isinstance(hash_value, str) and HEX64.match(hash_value)
                    and has_context(node, parent_key)):
                claims.append({
                    "path": path or "/",
                    "claim": node,
                    "parent_hash": parent_hash,
                })
                current_hash = hash_value.upper()
            for key, value in node.items():
                walk(value, f"{path}/{key}", key, current_hash)
        elif isinstance(node, list):
            for index, value in enumerate(node):
                walk(value, f"{path}[{index}]", parent_key, parent_hash)

    walk(data, "", None, None)
    return claims


def check_claim(claim_entry, evidence_path, module_hash, bindings=None):
    """Verify one claim against the node. Return (verdict, notes)."""
    bindings = bindings or {}
    claim = claim_entry["claim"]
    path = claim_entry["path"]
    tx_hash = claim["hash"].upper()
    notes = []
    failures = []
    pendings = []

    result, error = rpc_tx(tx_hash)
    if result is None:
        return "PENDING", [f"node query failed: {error}"]

    if result.get("validated") is not True:
        failures.append("node does not mark the transaction validated")

    claimed_ledger = claim.get("ledger", claim.get("ledger_index"))
    actual_ledger = result.get("ledger_index", result.get("inLedger"))
    if claimed_ledger is not None:
        if int(claimed_ledger) != int(actual_ledger):
            failures.append(
                f"ledger mismatch: claim {claimed_ledger}, node {actual_ledger}")
        else:
            notes.append(f"ledger {actual_ledger} matches")
    else:
        notes.append(f"ledger {actual_ledger} (claim records no ledger)")

    meta = result.get("meta") or result.get("metadata") or {}
    claimed_result = claim.get("result")
    if claimed_result is not None:
        actual_result = meta.get("TransactionResult")
        if actual_result != claimed_result:
            failures.append(
                f"result mismatch: claim {claimed_result}, node {actual_result}")
        else:
            notes.append(f"result {actual_result} matches")

    claimed_account = claim.get("account") or claim.get("from")
    if claimed_account is not None:
        if result.get("Account") != claimed_account:
            failures.append(
                f"account mismatch: claim {claimed_account}, "
                f"node {result.get('Account')}")
    claimed_dest = claim.get("destination") or claim.get("to")
    if claimed_dest is not None:
        if result.get("Destination") != claimed_dest:
            failures.append(
                f"destination mismatch: claim {claimed_dest}, "
                f"node {result.get('Destination')}")
    claimed_amount = claim.get("amount")
    if isinstance(claimed_amount, str) and claimed_amount.isdigit():
        actual_amount = result.get("Amount")
        if isinstance(actual_amount, str) and actual_amount != claimed_amount:
            failures.append(
                f"amount mismatch: claim {claimed_amount}, node {actual_amount}")

    claimed_execs = claim.get("executions")
    if claimed_execs:
        node_execs = []
        for entry in meta.get("HookExecutions", []):
            execution = entry.get("HookExecution", {})
            node_execs.append({
                "HookReturnCode": str(execution.get("HookReturnCode")),
                "HookReturnString": decode_return_string(
                    execution.get("HookReturnString", "")),
                "HookStateChangeCount": execution.get("HookStateChangeCount"),
                "HookEmitCount": execution.get("HookEmitCount"),
            })
        if len(node_execs) != len(claimed_execs):
            failures.append(
                f"execution count mismatch: claim {len(claimed_execs)}, "
                f"node {len(node_execs)}")
        else:
            for i, (c_exec, n_exec) in enumerate(zip(claimed_execs, node_execs)):
                if str(c_exec.get("HookReturnCode")) != n_exec["HookReturnCode"]:
                    failures.append(
                        f"execution {i} return code mismatch: claim "
                        f"{c_exec.get('HookReturnCode')}, node "
                        f"{n_exec['HookReturnCode']}")
                claimed_str = c_exec.get("HookReturnString")
                if claimed_str is not None and claimed_str != n_exec["HookReturnString"]:
                    failures.append(
                        f"execution {i} return string mismatch: claim "
                        f"{claimed_str!r}, node {n_exec['HookReturnString']!r}")
                for count_key in ("HookStateChangeCount", "HookEmitCount"):
                    if count_key in c_exec and c_exec[count_key] != n_exec[count_key]:
                        failures.append(
                            f"execution {i} {count_key} mismatch: claim "
                            f"{c_exec[count_key]}, node {n_exec[count_key]}")
            if not failures:
                notes.append("hook executions match")

    last_key = path.rstrip("/").split("/")[-1].split("[")[0].lower()
    own_install = re.fullmatch(r"install\d*", last_key) is not None
    if result.get("TransactionType") == "SetHook":
        node_result = meta.get("TransactionResult")
        if (claimed_result is not None and node_result is not None
                and claimed_result == node_result
                and node_result != "tesSUCCESS"):
            # A failed SetHook installed nothing (CASTLE-08 case b):
            # its metadata holds no HookHash and the install-hash
            # sub-check is not applicable. It must not leave the
            # claim PENDING. The result-code agreement was verified
            # above; a disagreement already failed the claim.
            notes.append(
                f"install check not applicable: SetHook failed with "
                f"{node_result} (claim and node agree); nothing was "
                f"installed, no HookHash expected")
        else:
            node_hashes = installed_hook_hashes(result)
            node_hook_hash = node_hashes[0] if node_hashes else None
            if node_hook_hash is None:
                pendings.append(
                    "install check PENDING: no installed HookHash could "
                    "be extracted from the transaction or its metadata")
            elif not own_install:
                # A SetHook claim under another key installs a foreign
                # chapter module, for example the Bridle chapter installs
                # the Pulse oracle first. The local module is the wrong
                # comparison source. The tool records the node hash only.
                notes.append(
                    f"HookHash {node_hook_hash} read from the node "
                    f"(foreign install, no local module comparison)")
            else:
                binding = claim_binding(claim, tx_hash, bindings,
                                        evidence_path)
                if binding is not None:
                    bound_hash = binding.get("module_hash")
                    bound_commit = binding.get("module_commit")
                    if bound_commit:
                        git_hash, git_error = git_module_hash(
                            bound_commit, binding["module_path"])
                        if git_hash is None:
                            pendings.append(
                                f"install check PENDING: bound module "
                                f"unreadable: {git_error}")
                        elif bound_hash and git_hash != bound_hash:
                            failures.append(
                                f"binding broken: module at commit "
                                f"{bound_commit} hashes to {git_hash}, "
                                f"binding records {bound_hash}")
                        elif not bound_hash:
                            bound_hash = git_hash
                    if bound_hash:
                        if bound_hash in node_hashes:
                            notes.append(
                                f"HookHash {bound_hash} matches the "
                                f"bound module at commit {bound_commit} "
                                f"(working-tree module hash "
                                f"{module_hash} is informational only)")
                        else:
                            failures.append(
                                f"HookHash mismatch: node installed "
                                f"{node_hashes}, bound module "
                                f"{bound_hash} at commit {bound_commit}")
                elif module_hash is None:
                    pendings.append(
                        "install check PENDING: no module.wasm beside "
                        "the evidence file")
                elif module_hash in node_hashes:
                    notes.append(
                        f"HookHash {module_hash} matches module.wasm")
                else:
                    failures.append(
                        f"HookHash mismatch: node installed "
                        f"{node_hashes}, module {module_hash}")

    is_emitted = "emit" in path.lower() or "emitDetails" in claim
    if is_emitted:
        emit_details = result.get("EmitDetails")
        if not emit_details:
            # Some nodes place EmitDetails inside the transaction
            # fields only. Absence here means the tool cannot prove
            # emission from this field alone.
            pendings.append("emission check PENDING: transaction holds no EmitDetails field")
        else:
            parent_hash = claim_entry.get("parent_hash")
            emit_parent = emit_details.get("EmitParentTxnID")
            if parent_hash and emit_parent and emit_parent.upper() != parent_hash:
                failures.append(
                    f"emitted parent mismatch: EmitParentTxnID {emit_parent}, "
                    f"enclosing claim {parent_hash}")
            elif parent_hash and emit_parent:
                notes.append("EmitParentTxnID matches the enclosing claim")
            parent_result = None
            if parent_hash:
                parent_result, _ = rpc_tx(parent_hash)
            if parent_result is not None:
                allowed_accounts = {
                    parent_result.get("Account"),
                    parent_result.get("Destination"),
                }
                if result.get("Account") not in allowed_accounts:
                    failures.append(
                        f"emitted account mismatch: emitted from "
                        f"{result.get('Account')}, parent accounts "
                        f"{sorted(a for a in allowed_accounts if a)}")
                else:
                    notes.append("emitted account matches the parent transaction")

    if failures:
        return "FAIL", failures + notes
    if pendings:
        return "PENDING", pendings + notes
    return "PASS", notes


def check_file(evidence_path):
    """Check one evidence file. Return (verdict, counts, lines)."""
    lines = []
    evidence_path = Path(evidence_path)
    lines.append(f"== {evidence_path} ==")
    try:
        data = json.loads(evidence_path.read_text())
    except (OSError, ValueError) as exc:
        lines.append(f"VERDICT PENDING: cannot read evidence file: {exc}")
        return "PENDING", {"PASS": 0, "FAIL": 0, "PENDING": 1}, lines

    network = data.get("network")
    if network is not None and network != EXPECTED_NETWORK:
        lines.append(
            f"VERDICT PENDING: evidence names network {network!r}, "
            f"this tool checks {EXPECTED_NETWORK!r} only")
        return "PENDING", {"PASS": 0, "FAIL": 0, "PENDING": 1}, lines
    if network is None:
        lines.append("Note: the evidence file names no network. "
                     f"The tool checks {EXPECTED_NETWORK}.")

    module_hash = deployed_hash(evidence_path)
    bindings = load_bindings(evidence_path)
    claims = extract_claims(data)
    if not claims:
        lines.append("VERDICT PENDING: no transaction claims found in the file.")
        return "PENDING", {"PASS": 0, "FAIL": 0, "PENDING": 1}, lines

    counts = {"PASS": 0, "FAIL": 0, "PENDING": 0}
    for entry in claims:
        verdict, notes = check_claim(entry, evidence_path, module_hash,
                                     bindings)
        counts[verdict] += 1
        label = entry["claim"].get("label", "")
        label_text = f" ({label})" if label else ""
        lines.append(f"[{verdict}] {entry['path']}{label_text} "
                     f"{entry['claim']['hash'].upper()}")
        for note in notes:
            lines.append(f"    {note}")
        time.sleep(0.1)

    if counts["FAIL"]:
        verdict = "FAIL"
    elif counts["PENDING"]:
        verdict = "PENDING"
    else:
        verdict = "PASS"
    lines.append(
        f"VERDICT {verdict}: {counts['PASS']} PASS, {counts['FAIL']} FAIL, "
        f"{counts['PENDING']} PENDING, {len(claims)} claims")
    return verdict, counts, lines


def main(argv):
    print(f"Endpoint: {ENDPOINT} (network: {EXPECTED_NETWORK})")
    paths = []
    if "--all" in argv:
        args = [a for a in argv[1:] if a != "--all"]
        base = Path(args[0]) if args else ROOT / "hookcraft" / "cookbook"
        paths = sorted(base.rglob("live-evidence.json"))
        if not paths:
            print(f"No live-evidence.json files found under {base}")
            return 1
    else:
        args = [a for a in argv[1:] if not a.startswith("--")]
        if not args:
            print(__doc__)
            return 2
        paths = [Path(a) for a in args]

    any_fail = False
    for path in paths:
        verdict, _counts, lines = check_file(path)
        for line in lines:
            print(line)
        if verdict == "FAIL":
            any_fail = True
    return 1 if any_fail else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
