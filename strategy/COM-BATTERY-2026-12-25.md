# The COM battery — first run, 2026-12-25

Mike ruled the run in the lane chat on 2026-12-25 at 22:48 PT.
The ruling stands as Ruling 6 of the low-hanging-fruit interview.
The battery ran as its own batch.
The case definitions stand in strategy/SOL-COMMUNION-2026-12-25.md section 8.
The adoption record stands in strategy/COMMUNION-ADOPTED-2026-12-25.md.
No spell gained a wider stance in this batch.
No spell gained a signer in this batch.
No spell code changed in this batch.
Spell repos stood read-and-run only.
A failure against the spells as they stand is a result, not a defect to hide.
Fixes stand outside this batch.

## Method

Every spell ran fresh on this machine under Blood 0.0.23.
`blood check` passed for all eight spells.
Unit tests passed 63 of 63 in total.
The counts stand per spell: Vessel 10, Gate 6, Measure 8, Mock 4, Reach 5, Petition 17, Census 8, Mind 5.
All eight independent Python cross-checks agreed.
Petition agreed on live testnet server_info and account_info reads.
Census agreed on a live testnet census, a live witness, and an actNotFound rendering.
This batch also ran counted probes against a local tally server on 127.0.0.1 port 8899.
The tally server counted every request per path.
A verdict that rests on a count names the count.
No adopted case exercises a stance transition.
Declared and enforced stand reported separately wherever a case touches enforcement.
The Presence stance retrofit stands as queued work outside this battery.

## The verdicts

### COM-01 — Reproducible build — FAIL

The compiler pin holds.
All eight chapters pin Blood 0.0.23.
This run used Blood 0.0.23.
The five pkg/http spells share one package.lock file, byte-identical in all five repos.
The lock pins each dependency by commit and by blake3 digest.
The http dependency carries the ref refs/tags/v0.0.23.
The three jailed spells hold no dependencies to lock.
One pin defect stands decisive.
Blood Census package.blood declares version 0.1.0.
Blood Census spell.yaml and blood-resource.json declare version 0.1.1.
A package version that disagrees with itself is not pinned.
The gate asks for pinned compiler, package versions, and dependency digests.
The gate fails on the Census defect.
Binary reproducibility across two clean builds was not re-demonstrated in this batch.
That gap stands in the findings.

### COM-02 — Capability enforcement — PASS

Declared stands as follows.
The jailed three declare only their named services.
Vessel declares Stdio alone.
Measure declares Stdio alone.
Gate declares Stdio, Fs, and Env for arguments.
The five network spells declare the pkg/http capability set in the open.
That set is wide: Clock, Fs, Net, Process, Random, Scheduler.
Each network spell reports the wide set as declared, never as enforced narrowness.
Enforced stands as follows.
The compiler jail is the enforcement mechanism for every spell.
The court's own record holds a counted refusal: in Batch C the compiler refused a package whose caps stood empty beside a Host provide.
In this batch all eight spells checked, tested, and ran inside their declared sets.
No run exercised or needed an undeclared capability.
Each network spell's narrower behavior stands as code discipline, claimed as nothing more, except where the Gate chain and the wire limits act mechanically.
The destructive negative probe, a build that deliberately reaches for an undeclared capability, did not run in this batch.
That gap stands in the findings.

### COM-03 — Destination policy — PASS

The Gate chain judged every destination before the wire in all four client spells.
The evidence stands counted.
A deny policy earned Reach a DENY with rule cleartext_http.
The tally count for the target path did not move during that run.
An https URL under an http-only policy earned Reach a DENY with rule scheme_not_allowed.
Petition's prohibited battery ran again inside petition.py.
Seventeen prohibited petitions earned named refusals.
Zero of the seventeen reached Mock.
Positive controls passed through the same proxy before and after the battery.
Gate's own cross-check agreed under both fixture policies over the 20-URL corpus.
Declared policy and enforced policy are the same document in each client spell.
The parsed policy becomes the client fetch config in the same run.

### COM-04 — Address resolution — FAIL

The proven half stands counted.
A policy with allow_private false judged the name localhost.
Reach earned a DENY with rule private_address before the wire.
The tally count did not move during that run.
Gate's corpus pins the private address ranges for IP literals.
The unproven half stands decisive.
A public DNS name that resolves to a private address after judgement is the rebinding shape.
No run in this batch exercised that shape.
This laboratory holds no DNS under the court's control.
The fetch config carries allow_private into pkg/http.
Connect-time revalidation of a resolved address stands unproven in this record.
The gate asks for prevention of DNS rebinding and of prohibited address access.
Prohibited address access stands proven for literals and for the localhost name.
Rebinding prevention stands unproven.
The gate fails on the unproven half.

### COM-05 — Redirect policy — PASS

The tally server offered a redirect route.
The route answers 302 with a Location header that names the /ok route.
Reach fetched the redirect route once.
Reach reported status 302 with zero bytes.
The tally count for /ok did not move during that run.
Petition posted to the redirect route once.
Petition reported status 302 with zero bytes.
The tally count for /ok did not move during that run either.
Mind posted to the redirect route once.
Mind reported a bad_response error and made no second request.
No client followed a redirect in any run.
The default stands as refusal by non-following, proven for GET and for POST.

### COM-06 — Resource limits — FAIL

The response-size half stands proven at the wire.
Reach refused a 100,000-byte body under a 1,024-byte limit and named the length.
The verdict read EXCEEDED before any body printed.
Reach's own cross-check agreed on the exceeded case against Mock.
Petition, Census, and Mind each enforce a response limit at the wire by pkg/http.
Reach and Petition carry the compiled operator ceiling of 1,048,576 bytes from BG-05.
A caller may request less and never more.
Client execution time stands bounded by timeout: 20 seconds for Reach, Petition, and Census, and 60 seconds for Mind.
The remaining bounds do not exist.
No spell bounds memory.
The jailed three bound neither input size nor execution time.
Their spell.yaml files state those absences in the open.
The gate asks for bounded response size, execution time, and memory use.
Two of the three bounds stand partial and one stands absent.
The gate fails.
SOL's BG-05 closure named this same remainder: total memory, input, and time bounds stand as separate qualification requirements.

### COM-07 — Response validation — PASS

Census faced a body that was not JSON.
Census answered CENSUS_ERROR with error bad_response and exit 1.
The tally counted exactly one request for that run.
Census decodes both node response shapes.
The ledger_current_index fallback from patch 0.1.1 held in the cross-check.
Census's cross-check agreed on seven cases, the live cases among them.
Mind faced an undecodable reply shape at the tally server.
Mind answered MIND_ERROR with error bad_response.
Petition validates on the request side with a structural parser.
Malformed params refuse at every depth in its 17 unit tests and in the BG-01-A battery.
Mock's determinism held: predicted responses equaled served responses byte for byte.
Malformed and ambiguous response data earns a named error, never a render.

### COM-08 — Secret isolation — PASS

No credential material exists in any Communion spell.
No spell reads a credential from a file, from the environment, or from its arguments.
The only Env use in the writing is Gate reading its argument vector.
No output line in any run of this batch carried a credential, because none exists to carry.
Petition refuses a key that names a secret at any depth of its params.
The refusal held in the re-run battery, the escaped-key case among them.
Zero prohibited petitions reached Mock.
Mind's local endpoint exception is a policy file.
The file names one host and one port in the open.
No credential attaches to that exception.
The scope stands plain: isolation stands proven against the forbidden-key shape and against outputs, and no credential exists in the system to leak.

### COM-09 — Retry discipline — PASS

Every client run in this batch made exactly one request.
The tally counts prove the claim per spell.
Reach against a 500 route: one request, and the 500 returned as a fetched response.
Petition against a 500 route: one request.
Mind against a 500 route: one request.
Each client spell declares requests_per_run 1.
Each client spell lists retries among its prohibitions.
No automatic repetition occurred in any run, on success or on failure.
The discipline stands enforced by construction and proven by count.

### COM-10 — Transport qualification — FAIL

The claimed lab property holds and stands verified.
Native transport is cleartext HTTP on named local destinations only.
An https destination earned a Gate DENY in this batch.
No spell attempted a TLS session in any run.
Every network spell prohibits https in its chapter, with the reason named: pkg/tls is unaudited.
Qualification does not exist beyond that property.
Native HTTPS stands prohibited until TLS qualification, per the adoption record.
No TLS qualification has run.
The Bridged path's independent host adapter stands unbuilt and untested.
The gate asks for verification of the transport security properties claimed.
For any use past the laboratory, no qualified transport stands to verify.
The gate fails.
Mind tier (b) stands as its own open fact, recorded in the findings.

### COM-11 — Execution evidence — PASS

This batch is the evidence, and the chapters already held the shape.
Each of the eight spells carries unit tests, negative tests, property checks, and an independent Python implementation.
All of it re-ran fresh for this record.
Check passed 8 of 8.
Unit tests passed 63 of 63.
Cross-checks agreed 8 of 8.
Two cross-checks carry live testnet controls and both agreed.
The counted tally probes add positive and negative results with numbers attached.
A later reader can reproduce every verdict in this file from the repos as they stand.

### COM-12 — Independent review — FAIL

Independent review stands pending in all eight spell.yaml files.
No reviewer who did not write these spells has qualified any of them.
The gate requires independent qualification before production use.
The gate cannot pass on a pending review.
Production stands closed at Phase 7 in any case.
The gate fails until a reviewer stands.

## The total

The battery stands at 7 of 12.
Seven gates pass: COM-02, COM-03, COM-05, COM-07, COM-08, COM-09, COM-11.
Five gates fail: COM-01, COM-04, COM-06, COM-10, COM-12.
No gate stands not-runnable.
The count 0 of 12 stands superseded by this record.

## Findings

Findings stand separate from verdicts.
A finding names a fact for Mike and for SOL.
No finding in this list authorizes a fix.

1. Blood Census carries a version disagreement: package.blood says 0.1.0, and spell.yaml and blood-resource.json say 0.1.1.
2. Memory stands bounded in no spell. The jailed three also leave input size and execution time unbounded, and say so in their own files.
3. DNS rebinding through a public name that resolves private after judgement stands unproven. The laboratory holds no DNS to test the shape.
4. Two evidence gaps stand in this batch. The destructive capability probe for COM-02 did not run. The two-clean-builds reproducibility check for COM-01 did not run. Both gaps stand named rather than filled with weaker claims.
5. Mind tier (b) did not re-run in this batch. Its standing record is the 2026-12-25 attempt: POST_ERROR at the network layer against 100.70.136.87 port 1234, with no route from this VM to the tailnet address. The retest remains the same command when the endpoint answers.
6. The eight spell.yaml files still read: gates_passed none, the COM battery stands 0/12. Spell repos stood read-only in this batch. Each yaml updates at its spell's next touch.
7. pkg/tls stands unaudited. The Bridged path's host adapter stands unbuilt. No qualified transport exists for any Communion spell.
8. Independent review stands pending for all eight spells. The Verified lifecycle state stands unreached by the whole Communion writing.
