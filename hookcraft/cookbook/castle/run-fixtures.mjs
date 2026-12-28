// Fixture runner for the Castle verifier (Milestone 2, F06/F07/F08).
// Runs verify-castle.mjs in offline mode over every synthetic
// fixture in ./fixtures and asserts the expected outcome: verdict,
// minimum breach counts, uniqueness violations, policy-check
// results, and evidence gaps. These are the permanent regression
// cases for the verifier's completeness rules.
//   node verify-castle.mjs --fixtures [DIR]
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

export async function runFixtures(fixturesDir, verifierPath) {
  const names = readdirSync(fixturesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory()).map((d) => d.name).sort();
  let failures = 0;
  for (const name of names) {
    const dir = join(fixturesDir, name);
    const expected = JSON.parse(readFileSync(join(dir, 'expected.json'), 'utf8'));
    const outPath = join(tmpdir(), `castle-fixture-${name}.json`);
    const cmdArgs = [
      verifierPath, '--mode', 'offline',
      '--manifest', join(dir, 'manifest.json'),
      '--addresses', join(dir, 'addresses.json'),
      '--evidence', join(dir, 'evidence'),
      '--out', outPath,
    ];
    if (expected.portcullisHash) cmdArgs.push('--portcullis-hash', expected.portcullisHash);
    const problems = [];
    let out = null;
    try {
      execFileSync('node', cmdArgs, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      out = JSON.parse(readFileSync(outPath, 'utf8'));
    } catch (e) {
      problems.push(`verifier run failed: ${String(e.stderr ?? e).slice(-400)}`);
    }
    if (out) {
      if (out.verdict.result !== expected.result) {
        problems.push(`verdict ${out.verdict.result}, expected ${expected.result}`);
      }
      for (const [cat, min] of Object.entries(expected.minCounts ?? {})) {
        const n = out.classification[cat]?.length ?? 0;
        if (n < min) problems.push(`${cat} count ${n} < expected minimum ${min}`);
      }
      if (expected.uniquenessViolations !== undefined
        && (out.uniqueness.violations?.length ?? 0) < expected.uniquenessViolations) {
        problems.push(`uniqueness violations ${out.uniqueness.violations?.length ?? 0} < ${expected.uniquenessViolations}`);
      }
      for (const [property, result] of Object.entries(expected.policy ?? {})) {
        const check = out.policyChecks.find((p) => p.property === property);
        if (!check || check.result !== result) {
          problems.push(`policy check "${property}" = ${check?.result}, expected ${result}`);
        }
      }
      if (expected.claims) {
        for (const [k, v] of Object.entries(expected.claims)) {
          if (out.claims[k] !== v) problems.push(`claims.${k} = ${out.claims[k]}, expected ${v}`);
        }
      }
      if (expected.minGaps !== undefined && (out.evidence.gaps?.length ?? 0) < expected.minGaps) {
        problems.push(`evidence gaps ${out.evidence.gaps?.length ?? 0} < ${expected.minGaps}`);
      }
    }
    if (problems.length) {
      failures++;
      console.log(`FAIL ${name}: ${problems.join('; ')}`);
    } else {
      console.log(`PASS ${name}: verdict ${expected.result} as expected`);
    }
  }
  console.log(failures === 0
    ? `fixtures: all ${names.length} PASS`
    : `fixtures: ${failures} of ${names.length} FAILED`);
  if (failures > 0) process.exitCode = 1;
}
