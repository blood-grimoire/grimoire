# Emission-template generation — CASTLE-08 verification report

Generator: `template_gen.py` in this directory (canonical copy;
the lab copy beside `template_verify.py` in
`~/workspace/blood-deep-dive/hooks-spike/cookbook/` is identical).
It builds the shared 238-byte Payment emission template FROM each
chapter's `template-spec.json` (header + placeholder splice, in
spec field order), asserts the byte count (238) and the literal
element count (238), and verifies byte-identity against the
template literal in `main.blood` and against the built
`module.wasm`.

Run: 2026-12-26 (America/Los_Angeles), CASTLE-08 lane.

## VALVE

- Generated: 238 bytes from spec (11 fields); byte count and
  element count asserted.
- Book `main.blood` literal: **byte-identical** (238 bytes, 238
  elements).
- Lab `main.blood` literal: **byte-identical**.
- Built `module.wasm` (4,810 bytes): **FINDING** — the template
  does not appear verbatim in the binary; the longest verbatim run
  is 4 bytes. The Blood compiler lowers the array literal into
  code, so no contiguous template copy exists in the module. This
  holds for every chapter, the donor included; it is a property of
  the compiler's lowering, not a disagreement between the
  generator and the chapter's source. No chapter source was
  rewritten.

## TOLL

- Generated: 238 bytes from spec (11 fields); byte count and
  element count asserted.
- Book `main.blood` literal: **byte-identical** (238 bytes, 238
  elements).
- Lab `main.blood` literal: **byte-identical**.
- Built `module.wasm` (4,440 bytes): **FINDING** — same as valve:
  no verbatim template in the binary; longest verbatim run 4
  bytes; compiler lowering, not a source disagreement. No chapter
  source was rewritten.

## Verdict

Generation is a no-op proof for both chapters: the generated
bytes are byte-identical to what is already in `valve/main.blood`
and `toll/main.blood`. The hand-maintained literals can be retired
in favour of build-time generation (`template_gen.py --emit
<chapter>` prints the literal) without changing a single byte.
