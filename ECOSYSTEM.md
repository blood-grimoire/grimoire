# Ecosystem notes

The court records public Blood work by other builders. Each entry states the claim and the scope of the claim. The court files sightings only. A sighting is not an endorsement and not a partnership.

## 2026-12-25 — microGPT in pure Blood

- Source: an X post by @TheVixhal, 2026-12-24. The main chat mined the post and the repo on 2026-12-25.
- Repo: `vixhal-baraiya/microgpt-blood`. License: MIT. Created 2026-12-24. Stars at mining time: 96.
- The work: Karpathy's microGPT, written from scratch in pure Blood. One Blood file. The standard library only. The file holds the forward pass, the backward pass, the Adam optimizer, and the sampler.
- The model: 4,192 parameters. One layer. Four heads. Embeddings of width 16. Context of 16 characters. The model trains on about 32,000 names in under one second. The model generates new names.
- The claim: 10 million tokens per second on one Apple M5 Pro core. The claim is true inside its scope. The scope is a toy name generator. A reply on the post stated the same calibration. The court records the claim with the scope attached. The pair is a model for claim discipline.
- The speed method: SIMD in Blood, column-packed weights, interleaved attention heads, and the Schraudolph fast exponential approximation. The repo file `docs/PERFORMANCE.md` explains each method. The methods prove that Blood SIMD works today. Spell authors can study the file before a kernel optimization.
- The verification pattern: the tests check the gradient of every matrix against finite differences. The tests check the decoder logits against the training forward pass. The pattern matches the court law in spirit. An independent method checks the primary method.
- Build facts: `blood build --lto full`. The repo asks for Blood 0.0.22 and Clang 16 or later. The court runs Blood 0.0.23.
- Relation to the court: none. The court made no contact. The entry exists so sanguinerians can learn from the work.
