# SOL — xrpl.blood strategy feedback (delivered by Mike, 2026-12-25)

Filed as a faithful rendering. Connective prose is trimmed. Every proposal, table, and ruling-relevant claim stands. The full original stands in the lane chat history. SOL states its own research boundary in the text: SOL has not audited the current implementation or measured performance. The proposals are architectural recommendations.

## The positioning

If xrpl.blood reaches the functional capability of xrpl.js while it preserves Blood typed effects, capability restrictions, and explicit failure handling, position the SDK as a foundation for capability-restricted financial agents, not as another XRPL SDK. JavaScript holds the mature ecosystem. Convenience alone wins nothing. The advantage is financial authority that a program expresses in its design, an independent layer enforces, and a third party verifies.

Tagline: **xrpl.blood — Ledger capability without unrestricted authority.**

## The ten highest-value applications

1. Capability-restricted financial agents (XRPL Muse, Clavi5). Flagship.
2. Independent transaction verification (Blood Ward). Flagship.
3. Xahau Hook development (Hookcraft). Flagship.
4. Ledger monitoring infrastructure (HookSentinel). Flagship.
5. Restricted autonomous trading (XAH Autobot). High.
6. Local financial intelligence (Blood Mind, Rufus). High.
7. Treasury policy enforcement (SAFE Treasury). High.
8. Agent payment infrastructure (TrustLink). High.
9. Portable ledger identity (XAO Passport). High.
10. Embedded ledger applications (SIGNET, local AI stations). Research.

SOL marks the list as strategic priority assessment. The list is not a performance claim or a market forecast.

## The architecture

One SDK that gives every application every capability is the wrong shape. The modular split: Core protocol (types, addresses, amounts, serialization, definitions). Ledger Read (queries, no signing authority). Ledger Build (unsigned transactions, no signing authority). Ledger Verify (policy and byte inspection, no signing authority). Ledger Watch (events and reconciliation, no signing authority). Ledger Sign (external signer interface, restricted authority). Ledger Submit (authorized signed blobs, restricted authority). XRPL and Xahau stand as network implementations under the shared core. A monitor never links signing code. A builder runs with no network. A signer holds no unrestricted network. A submitter holds no private keys.

## The flagship: Blood Covenant

An open-source framework for agents that operate on XRPL under explicit, enforceable mandates. A mandate names the network, the permitted capabilities (read, construct payment, construct offer, submit authorized), the denied capabilities (private keys), a maximum payment, and an authorization policy (human per transaction, or an independent pre-authorized mandate). The default is deny. The agent reasons freely. The agent cannot expand its own authority, rewrite its mandate, grant itself signing authority, or bypass the signer. The framework unifies the XRPL Muse, Clavi5, and Autobot patterns. The framework stays independent of any one model provider.

## The shared policy core (Xahau)

Write one deterministic policy in Blood. Compile the policy core for two environments: a native off-chain executable (agent checks, preparation, local simulation) and a Xahau Hook in WASM (ledger checks, enforcement, Hook state validation). Run independent equivalence tests: identical inputs, equivalent decisions. The whole SDK never enters a Hook. Hooks hold different restrictions. Only the deterministic, Hook-compatible policy core is shared. Both builds could inherit one compiler defect. Independent reference implementations and differential tests stay necessary.

## The independent verification engine

Use xrpl.blood as a second implementation beside xrpl.js. Feed one transaction fixture to both. Compare byte for byte: canonical serialization, field values, amounts, digests. A match continues verification. A mismatch stops the line for investigation. The two implementations share a derivation, so inherited defects are possible. Compare also against xrpld, xrpl-py, and independently generated protocol fixtures. Publish a cross-language XRPL conformance suite as an ecosystem good.

## Performance

Measure before claiming. Candidate advantage workloads: transaction decoding, historical ledger analysis, Hook monitoring, governance simulation, agent tool execution, local AI infrastructure, policy evaluation, edge deployment. Benchmark executable size, cold start, peak memory, throughput, median latency, tail latency. Publish the results, including the workloads where Blood loses. Network latency and ledger close time still bound transaction performance.

## The NOT-do table (SOL wording, condensed)

Never replace xrpl.js across production projects immediately. Never use native Blood cryptography for live funds. Never use native Blood TLS for production connections. Never give AI agents wallet seeds. Never authorize transactions automatically from model output. Never combine signing, networking, and unrestricted agent execution. Never treat capability declarations as a complete sandbox. Never reimplement cryptographic algorithms from scratch. Never treat XRPL and Xahau as interchangeable. Never chase trading speed as the primary advantage. Never introduce a token to monetize the SDK. Never claim official XRPL SDK status.

XRPL-specific requirements for the architecture: exact integer drops arithmetic and protocol-correct issued-currency decimals; explicit partial-payment and delivered-amount handling; network-specific definitions; expiration and sequence management; persistent reconciliation of submissions; no assumption that a submission success means a payment success. The official Reliable Transaction Submission guidance is mandatory reading. An unknown outcome never triggers an automatic replacement payment.

## The coverage matrix

Maintain a public coverage matrix. Each area names its evidence: RPC methods (request and response fixtures), transaction types (valid and invalid examples), ledger objects (schema and decoding tests), binary codec (byte-exact vectors), address codec (round-trip and rejection tests), amount arithmetic (boundary and precision tests), network extensions (network-specific conformance), capability policies (negative authority tests), Hook compatibility (actual VM validation and execution). Preserve upstream licenses and attribution. Pin the xrpl.js source revision used for the port. Record deviations from upstream behavior.

## Sustainability sketch

Keep the SDK, protocol implementation, conformance tests, and foundational spells open source. Paid services stand around the open core: supported integrations, hosted HookSentinel monitoring, managed policy infrastructure, independent verification services, configured local AI workstations, qualification testing, developer training.

## The seven phases

I The Foundation (protocol types, codecs, amounts, definitions, serialization — current). II The Mirror (differential tests against xrpl.js, xrpl-py, independent evidence). III The Observer (read-only integration through qualified transport adapters). IV The Covenant (restricted mandates, policies, external signer interfaces). V The Hook (shared deterministic policy compilation research, parallel). VI The Court (independent audits, fault injection, recovery tests, upstream maturity). VII The Release (selective production adoption only after the gates pass, conditional).

## The closing frame

Three flagships: the Foundation (xrpl.blood), the Authority (Blood Covenant), the Enforcement (Hookcraft). The specialty: verifiable financial automation for humans and AI agents. The greatest advantage is not the power the SDK gives an agent. The greatest advantage is how precisely the power gets limited while the agent still does useful work.
