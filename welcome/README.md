# Welcome

The court's greeting, written in Blood.

`main.blood` is a Stdio-only Blood program. It prints the greeting and can do nothing else. It declares no Fs, Env, or Net service. The greeting blocks on the book's README and on the org's front door are this program's verbatim output.

Run it:

```
blood check
blood lint
blood test
blood build
./welcome
```

The census line in the greeting is a literal snapshot of `agents.json`, the one canonical registry. The line is a snapshot by choice, not by accident: a greeting that reads the registry would need Fs, and this program holds no Fs. `tools/check_registry.py` guards the snapshot. When the census moves and the greeting does not, the checker names the drift.
