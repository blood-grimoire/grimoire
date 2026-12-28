# Scanner baseline — accepted findings

`blood-scanner-baseline.toml` records the findings we accept on purpose,
for HOL Blood Scanner (rules 2.6.0). Run with:

```sh
blood-scanner scan . --baseline blood-scanner-baseline.toml
```

Accepted findings stop failing a run but keep their effect on the score;
the score cap from native code stands and is not argued with.

## What is accepted, and why

The 19 hookcraft cookbook packages each ship a `module.wasm` and an `ffi`
block in `package.blood`:

- **`NATIVE_BINARY_COMMITTED` (19 × `module.wasm`)** — each wasm file is
  the compiled Xahau Hook built from the `.blood` source in the same
  package. Shipping the compiled artifact next to its source is the
  cookbook's point: the exact bytes that were verified are the bytes a
  reader can inspect, hash, and install.
- **`FFI_SELF` (19 × `package.blood`)** — a Hook package has to declare
  the Xahau host functions it links against (`accept`, `rollback`,
  `otxn_*`, state, emit, utilities). The ffi block is that declaration;
  there is no Hook without it.

Nothing else is accepted. Secrets, unpinned actions and unpinned
toolchains are fixed, not baselined. Entries expire 2027-06-30 and are
re-argued at each re-verification round.
