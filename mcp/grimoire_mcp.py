#!/usr/bin/env python3
"""Grimoire MCP spellbook server.

Speaks the Model Context Protocol over stdio: newline-delimited JSON-RPC.
Implements the minimal honest subset an agent needs:
  initialize, notifications/initialized, ping, tools/list, tools/call.

Tools:
  list_spells  - every spell in agents.json, with status and summary.
  get_spell    - one spell's manifest detail, plus spell.yaml when present.
  run_spell    - run an AUTHORIZED spell's binary on text input, in caps.

Dependency-free: Python standard library only.

The law: cast is not authorized. This server runs only the binaries the
operator has authorized by name and by SHA-256 digest in authorized.json,
inside the caps below, on the operator's own machine. The server never
builds a spell. A missing binary is a refusal, not a build order. Spells
hold no keys and sign nothing.

Execution identity (BG-03-A): the server runs a staged copy from the
operator's bin directory, never a binary out of a spell clone. It opens
the staged file, computes the SHA-256 from that open file descriptor,
and executes the very inode it digested, through /proc/self/fd. A path
swap after the digest check therefore cannot change what runs. The
child environment is scrubbed, but a scrubbed environment is not an
operating system sandbox, and this server does not claim to be one.
"""

import hashlib
import json
import os
import subprocess
import sys
from pathlib import Path

# --------------------------------------------------------------------------
# Paths and caps
# --------------------------------------------------------------------------

HERE = Path(__file__).resolve().parent
REGISTRY_PATH = HERE.parent / "agents.json"
AUTHORIZED_PATH = HERE / "authorized.json"
HOME = Path.home()
MARK_OF_BLOOD_DIR = HOME / "workspace" / "grimoire-public" / "mark-of-blood"
CHAPTERS_DIR = HOME / "workspace" / "grimoire-chapters"

MAX_INPUT_BYTES = 1_048_576   # 1 MiB, the same cap spell.yaml declares
MAX_OUTPUT_BYTES = 1_048_576  # per stream; a run past the cap is killed
RUN_TIMEOUT_SECONDS = 5       # a run that exceeds the cap is killed

# Authorized executables live here, staged by the operator's hand. The
# server never executes a binary out of a spell clone: a clone is a
# workshop, and anything in the workshop can be rebuilt at any time.
OPERATOR_BIN_DIR = HOME / ".grimoire-mcp" / "bin"

# The child process receives this environment and nothing else. The host
# environment does not pass through: no tokens, no keys, no session state.
CHILD_ENV = {"PATH": "/usr/local/bin:/usr/bin:/bin"}

SERVER_NAME = "grimoire-mcp"
SERVER_VERSION = "0.3.0"
DEFAULT_PROTOCOL_VERSION = "2024-11-05"


def log(*args):
    """Diagnostics go to stderr. Stdout carries protocol frames only."""
    print("[grimoire-mcp]", *args, file=sys.stderr, flush=True)


# --------------------------------------------------------------------------
# Registry and spell locations
# --------------------------------------------------------------------------

def load_registry():
    with open(REGISTRY_PATH, "r", encoding="utf-8") as fh:
        data = json.load(fh)
    if isinstance(data, dict):
        return data.get("spells", [])
    return data


def find_spell(spells, name):
    for spell in spells:
        if spell.get("name") == name:
            return spell
    return None


def spell_dir(name):
    """Local clone of a spell's repo, or None when not cloned here."""
    if name == "mark-of-blood":
        candidate = MARK_OF_BLOOD_DIR
    else:
        candidate = CHAPTERS_DIR / name
    return candidate if candidate.is_dir() else None


# --------------------------------------------------------------------------
# Tool implementations. Each returns (text, is_error).
# --------------------------------------------------------------------------

def tool_list_spells(arguments):
    spells = load_registry()
    status = arguments.get("status")
    if status is not None:
        spells = [s for s in spells if s.get("status") == status]
    lines = []
    for spell in spells:
        lines.append(
            "{name} [{status}] - {summary} ({repo})".format(
                name=spell.get("name", "?"),
                status=spell.get("status", "?"),
                summary=spell.get("summary", ""),
                repo=spell.get("repo", ""),
            )
        )
    header = "Spells in the Grimoire: {} shown".format(len(lines))
    if status is not None:
        header += " (status filter: {})".format(status)
    return header + "\n" + "\n".join(lines), False


def tool_get_spell(arguments):
    name = arguments.get("name", "")
    spell = find_spell(load_registry(), name)
    if spell is None:
        return "No spell named '{}' stands in the book.".format(name), True
    parts = [json.dumps(spell, indent=2)]
    parts.append("repo: {}".format(spell.get("repo", "")))
    directory = spell_dir(name)
    if directory is not None:
        manifest = directory / "spell.yaml"
        if manifest.is_file():
            parts.append(
                "spell.yaml (from the local clone):\n"
                + manifest.read_text(encoding="utf-8").rstrip()
            )
        else:
            parts.append("spell.yaml: this spell's repo carries no spell.yaml yet.")
    else:
        parts.append("spell.yaml: no local clone of this spell on this machine.")
    return "\n\n".join(parts), False


def load_authorization():
    """The operator's authorization list: spell name to pinned digest.

    A missing or malformed list authorizes nothing. The server fails
    closed: an unreadable list is an empty list, never an open gate.
    A list that group or world can write also authorizes nothing: the
    list the restricted agents could edit is not the operator's list.
    """
    try:
        mode = os.stat(AUTHORIZED_PATH).st_mode
    except OSError as exc:
        log("authorization list unreadable ({}); nothing is authorized".format(exc))
        return {}
    if mode & 0o022:
        log("authorization list is group- or world-writable; "
            "nothing is authorized")
        return {}
    try:
        with open(AUTHORIZED_PATH, "r", encoding="utf-8") as fh:
            data = json.load(fh)
    except (OSError, ValueError) as exc:
        log("authorization list unreadable ({}); nothing is authorized".format(exc))
        return {}
    entries = data.get("spells", {}) if isinstance(data, dict) else {}
    pins = {}
    for name, entry in entries.items():
        if isinstance(entry, dict) and isinstance(entry.get("sha256"), str):
            pins[name] = entry["sha256"].strip().lower()
    return pins


def fd_digest(fd):
    """SHA-256 of the bytes behind an open file descriptor."""
    digest = hashlib.sha256()
    os.lseek(fd, 0, os.SEEK_SET)
    while True:
        chunk = os.read(fd, 65536)
        if not chunk:
            break
        digest.update(chunk)
    os.lseek(fd, 0, os.SEEK_SET)
    return digest.hexdigest()


def run_bounded(fd, data):
    """Run the verified inode behind fd, with bounded output.

    Execution goes through /proc/self/fd/<fd> with the descriptor held
    open and passed to the child, so the bytes that run are the bytes
    that were digested, whatever happens to any path afterwards. Both
    output streams are drained with a hard cap: a stream that exceeds
    the cap kills the run during execution, not after it.

    Returns (stdout_bytes, stderr_bytes, returncode, fault) where fault
    is None, "timeout", or "output".
    """
    import threading

    proc = subprocess.Popen(
        ["/proc/self/fd/{}".format(fd)],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        env=CHILD_ENV,
        pass_fds=(fd,),
    )
    out_buf = bytearray()
    err_buf = bytearray()
    state = {"fault": None}

    def feed():
        try:
            proc.stdin.write(data)
            proc.stdin.close()
        except (BrokenPipeError, OSError):
            pass

    def drain(stream, buf):
        while True:
            try:
                chunk = stream.read(65536)
            except (OSError, ValueError):
                break
            if not chunk:
                break
            room = MAX_OUTPUT_BYTES - len(buf)
            if room > 0:
                buf += chunk[:room]
            if len(chunk) > room:
                state["fault"] = "output"
                try:
                    proc.kill()
                except OSError:
                    pass

    threads = [
        threading.Thread(target=feed, daemon=True),
        threading.Thread(target=drain, args=(proc.stdout, out_buf), daemon=True),
        threading.Thread(target=drain, args=(proc.stderr, err_buf), daemon=True),
    ]
    for thread in threads:
        thread.start()
    try:
        proc.wait(timeout=RUN_TIMEOUT_SECONDS)
    except subprocess.TimeoutExpired:
        state["fault"] = "timeout"
        try:
            proc.kill()
        except OSError:
            pass
        proc.wait()
    # A killed child's own children can hold the pipes open, and a
    # buffered reader cannot be closed from another thread while a
    # read blocks. The drain threads are daemons: join briefly, then
    # return with the buffers as they stand. A late drain appends
    # nothing past the cap and cannot change the returned copy.
    for thread in threads:
        thread.join(timeout=1)
    return bytes(out_buf), bytes(err_buf), proc.returncode, state["fault"]


def tool_run_spell(arguments):
    name = arguments.get("name", "")
    text = arguments.get("input", "")
    spell = find_spell(load_registry(), name)
    if spell is None:
        return "No spell named '{}' stands in the book.".format(name), True
    status = spell.get("status", "")
    if status != "cast":
        return (
            "Refused. The spell '{name}' holds status '{status}'. "
            "This server runs cast spells only. "
            "A proposed spell is a name and a design. It has no binary to run."
        ).format(name=name, status=status), True
    pins = load_authorization()
    if name not in pins:
        return (
            "Refused. The spell '{name}' is cast but not authorized. "
            "Cast is not authorized. The operator's list in "
            "mcp/authorized.json does not name this spell, so the book "
            "does not run it."
        ).format(name=name), True
    data = text.encode("utf-8")
    if len(data) > MAX_INPUT_BYTES:
        return (
            "Refused. The input holds {} bytes. The cap is {} bytes."
        ).format(len(data), MAX_INPUT_BYTES), True
    staged = OPERATOR_BIN_DIR / name.replace("-", "_")
    if not staged.is_file():
        return (
            "Refused. The spell '{name}' is authorized, but no staged "
            "binary stands in the operator's bin directory. The server "
            "runs staged copies only, never a binary out of a clone. "
            "The operator stages the binary by hand before the book "
            "runs it."
        ).format(name=name), True
    try:
        fd = os.open(staged, os.O_RDONLY)
    except OSError as exc:
        return (
            "Refused. The staged binary for '{name}' cannot be opened "
            "({}).".format(name, exc)
        ), True
    try:
        opened = os.fstat(fd)
        named = os.stat(staged)
        if (opened.st_dev, opened.st_ino) != (named.st_dev, named.st_ino):
            return (
                "Refused. The staged path for '{name}' changed while "
                "it was being opened. The book runs nothing it cannot "
                "name exactly."
            ).format(name=name), True
        if not (opened.st_mode & 0o111):
            return (
                "Refused. The staged binary for '{name}' is not "
                "executable.".format(name=name)
            ), True
        actual = fd_digest(fd)
        if actual != pins[name]:
            return (
                "Refused. The binary for '{name}' does not match the "
                "digest the operator pinned. A rebuilt or swapped "
                "binary is a new artifact. The operator re-pins the "
                "digest by hand before the book runs it."
            ).format(name=name), True
        out_b, err_b, returncode, fault = run_bounded(fd, data)
    finally:
        os.close(fd)
    if fault == "timeout":
        return (
            "The spell '{}' ran past the {} second cap and was killed. "
            "No output stands.".format(name, RUN_TIMEOUT_SECONDS)
        ), True
    if fault == "output":
        return (
            "The spell '{}' produced more than the {} byte output cap "
            "and was killed. No output stands.".format(
                name, MAX_OUTPUT_BYTES)
        ), True
    out = out_b.decode("utf-8", errors="replace")
    err = err_b.decode("utf-8", errors="replace").strip()
    result = out
    if result and not result.endswith("\n"):
        result += "\n"
    result += "[exit code: {}]".format(returncode)
    if err:
        result += "\n[stderr: {}]".format(err)
    return result, False


TOOLS = [
    {
        "name": "list_spells",
        "description": (
            "List every spell in the Blood Grimoire registry (agents.json): "
            "name, status, one-line summary, repo URL. "
            "Optional argument 'status' filters the list, for example 'cast' "
            "or 'proposed'."
        ),
        "inputSchema": {
            "type": "object",
            "properties": {
                "status": {
                    "type": "string",
                    "description": "Optional status filter: cast or proposed.",
                }
            },
        },
        "handler": tool_list_spells,
    },
    {
        "name": "get_spell",
        "description": (
            "Return one spell's manifest detail: its agents.json entry, its "
            "spell.yaml contents when the spell's repo carries one, and its "
            "repo URL."
        ),
        "inputSchema": {
            "type": "object",
            "properties": {
                "name": {
                    "type": "string",
                    "description": "The spell's name, for example mark-of-blood.",
                }
            },
            "required": ["name"],
        },
        "handler": tool_get_spell,
    },
    {
        "name": "run_spell",
        "description": (
            "Run an AUTHORIZED spell's binary and return its stdout and "
            "exit code. Cast is not authorized: the spell must also stand "
            "on the operator's list in mcp/authorized.json, with a SHA-256 "
            "digest that matches the staged binary in the operator's bin "
            "directory. The server digests the staged file through an "
            "open descriptor and executes that same inode, so a later "
            "path swap cannot change what runs. The server never "
            "builds; a missing staged binary is a refusal. The 'input' text goes "
            "to the spell's stdin exactly, byte for byte, in the protocol "
            "the spell's SPELL.md or README defines (most spells read a "
            "command or header on the first line). Spells whose protocol "
            "needs a host-side file step still run at the binary level "
            "here: the caller shapes the stdin text, the spell never "
            "touches files itself. The child process runs with a scrubbed "
            "environment. Caps: input at most 1,048,576 bytes, output "
            "at most 1,048,576 bytes per stream, run at most 5 seconds, "
            "then the run is killed. Proposed spells and "
            "unauthorized spells are refused by name."
        ),
        "inputSchema": {
            "type": "object",
            "properties": {
                "name": {
                    "type": "string",
                    "description": "The cast spell's name, for example mark-of-blood.",
                },
                "input": {
                    "type": "string",
                    "description": "The exact text to pipe to the spell's stdin.",
                },
            },
            "required": ["name", "input"],
        },
        "handler": tool_run_spell,
    },
]

TOOL_BY_NAME = {tool["name"]: tool for tool in TOOLS}


def public_tool(tool):
    return {
        "name": tool["name"],
        "description": tool["description"],
        "inputSchema": tool["inputSchema"],
    }


# --------------------------------------------------------------------------
# JSON-RPC over stdio, newline-delimited
# --------------------------------------------------------------------------

def send(message):
    sys.stdout.write(json.dumps(message) + "\n")
    sys.stdout.flush()


def result_response(request_id, result):
    send({"jsonrpc": "2.0", "id": request_id, "result": result})


def error_response(request_id, code, message):
    send({"jsonrpc": "2.0", "id": request_id,
          "error": {"code": code, "message": message}})


def handle(request):
    method = request.get("method", "")
    request_id = request.get("id")
    params = request.get("params") or {}

    if method == "initialize":
        version = params.get("protocolVersion") or DEFAULT_PROTOCOL_VERSION
        result_response(request_id, {
            "protocolVersion": version,
            "capabilities": {"tools": {}},
            "serverInfo": {"name": SERVER_NAME, "version": SERVER_VERSION},
        })
        return
    if method.startswith("notifications/"):
        return  # notifications carry no id and expect no reply
    if method == "ping":
        result_response(request_id, {})
        return
    if method == "tools/list":
        result_response(request_id,
                        {"tools": [public_tool(t) for t in TOOLS]})
        return
    if method == "tools/call":
        name = params.get("name", "")
        arguments = params.get("arguments") or {}
        tool = TOOL_BY_NAME.get(name)
        if tool is None:
            error_response(request_id, -32602,
                           "Unknown tool: {}".format(name))
            return
        try:
            text, is_error = tool["handler"](arguments)
        except Exception as exc:  # a handler fault is a tool error, not a crash
            text, is_error = "Internal error: {}".format(exc), True
        result_response(request_id, {
            "content": [{"type": "text", "text": text}],
            "isError": is_error,
        })
        return
    if request_id is not None:
        error_response(request_id, -32601,
                       "Method not found: {}".format(method))


def main():
    log("serving on stdio; registry at {}".format(REGISTRY_PATH))
    for line in sys.stdin.buffer:
        line = line.strip()
        if not line:
            continue
        try:
            request = json.loads(line.decode("utf-8"))
        except (ValueError, UnicodeDecodeError) as exc:
            log("bad frame dropped: {}".format(exc))
            continue
        if isinstance(request, dict):
            handle(request)
    log("stdin closed; exiting")


if __name__ == "__main__":
    main()
