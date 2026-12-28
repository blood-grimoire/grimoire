// Castle evidence preservation (Milestone 2, Astra follow-up §8.2).
//
// Fetches the raw public ledger record for the Castle season-1
// interval from a public Xahau testnet node and stores it in
// ./evidence-preserved/ so the Rev. 2 verdict can be reproduced
// OFFLINE after the testnet's history is gone. Public testnets are
// temporary research environments; this set is the court's copy.
//
// Contents of the set:
//   headers.jsonl            one raw `ledger` result object per line,
//                            ledgers seasonOpeningLedger..freezeLedger
//   account-tx/<role>.json   raw account_tx pages for each of the nine
//                            perimeter accounts over the interval
//   hook-state.json          raw ledger_entry responses for the
//                            Dispenser's GTOT and SEAS Hook state
//   receipt-check.json       the book receipt checker's run over the
//                            KILL-fix evidence files (exit + output)
//   preservation-manifest.json  fetch provenance: endpoint, node
//                            version, runtime, digests, counts
//
// No secrets are fetched or stored: every object here is a public
// ledger response. Usage:
//   node preserve-evidence.mjs [--rpc https://xahau-test.net]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const BOOK_ROOT = join(HERE, '..', '..', '..');
const OUT = join(HERE, 'evidence-preserved');
mkdirSync(join(OUT, 'account-tx'), { recursive: true });

const args = process.argv.slice(2);
const rpcUrl = args.includes('--rpc') ? args[args.indexOf('--rpc') + 1] : 'https://xahau-test.net';
const manifest = JSON.parse(readFileSync(join(HERE, 'opening-manifest.json'), 'utf8'));
const addresses = JSON.parse(readFileSync(join(HERE, 'addresses.json'), 'utf8'));
const FROM = manifest.seasonOpeningLedger;
const TO = manifest.freezeLedger;
const NAMESPACE = manifest.namespace;

async function rpc(method, params) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(rpcUrl, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ method, params: [params] }),
      });
      const j = await res.json();
      if (j.result) return j.result;
    } catch { /* retry */ }
    await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
  }
  return null;
}

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const digests = {};

// ---- server info (provenance) ----
const info = await rpc('server_info', {});
const nodeVersion = info?.info?.build_version ?? null;
console.log('node:', rpcUrl, 'build:', nodeVersion);

// ---- headers, opening..freeze inclusive ----
{
  const lines = [];
  const seqs = [];
  for (let s = FROM; s <= TO; s++) seqs.push(s);
  let failed = 0;
  for (let i = 0; i < seqs.length; i += 96) {
    const batch = seqs.slice(i, i + 96);
    const results = await Promise.all(batch.map((s) => rpc('ledger', { ledger_index: s, transactions: false })));
    for (let k = 0; k < batch.length; k++) {
      const L = results[k]?.ledger;
      if (!L) { failed++; lines.push(JSON.stringify({ ledger_index: batch[k], fetchError: true })); }
      else lines.push(JSON.stringify(L));
    }
    if ((i / 96) % 20 === 0) console.log(`headers ${batch[0]}.. (${lines.length}/${seqs.length}, ${failed} failed)`);
  }
  const buf = Buffer.from(lines.join('\n') + '\n');
  writeFileSync(join(OUT, 'headers.jsonl'), buf);
  digests['headers.jsonl'] = { sha256: sha256(buf), bytes: buf.length, lines: lines.length, fetchFailures: failed };
  console.log('headers.jsonl:', buf.length, 'bytes,', failed, 'failures');
}

// ---- account_tx for the nine perimeter accounts ----
const accountTxCounts = {};
for (const [role, addr] of Object.entries(addresses.perimeterRoles)) {
  const pages = [];
  let marker;
  do {
    const params = {
      account: addr, ledger_index_min: FROM + 1, ledger_index_max: TO,
      limit: 400, binary: false,
    };
    if (marker) params.marker = marker;
    const result = await rpc('account_tx', params);
    if (!result) throw new Error(`account_tx failed for ${role} (${addr})`);
    pages.push(result);
    marker = result.marker;
  } while (marker);
  const buf = Buffer.from(JSON.stringify({ account: addr, role, pages }, null, 1));
  writeFileSync(join(OUT, 'account-tx', `${role}.json`), buf);
  const n = pages.reduce((a, p) => a + (p.transactions?.length ?? 0), 0);
  accountTxCounts[role] = n;
  digests[`account-tx/${role}.json`] = { sha256: sha256(buf), bytes: buf.length, transactions: n };
  console.log('account-tx', role, n, 'entries in', pages.length, 'page(s)');
}

// ---- Hook state: GTOT / SEAS on the Dispenser ----
{
  const nameHex = (s) => Buffer.from(s, 'utf8').toString('hex').toUpperCase();
  const state = {};
  for (const key of ['GTOT', 'SEAS']) {
    const keyHex = nameHex(key).padStart(64, '0').toUpperCase();
    const result = await rpc('ledger_entry', {
      hook_state: { account: addresses.perimeterRoles.dispenser, namespace_id: NAMESPACE, key: keyHex },
      ledger_index: 'validated',
    });
    state[key] = result;
    console.log('hook-state', key, result?.node?.HookStateData ?? '(none)');
  }
  const buf = Buffer.from(JSON.stringify(state, null, 1));
  writeFileSync(join(OUT, 'hook-state.json'), buf);
  digests['hook-state.json'] = { sha256: sha256(buf), bytes: buf.length };
}

// ---- receipt checker over the KILL-fix evidence (as the original run did) ----
{
  let record;
  try {
    const out = execFileSync('python3', [
      join(BOOK_ROOT, 'tools', 'check_receipts.py'),
      join(HERE, 'evidence-killfix.json'),
      join(HERE, 'evidence-killfix-keep.json'),
    ], { encoding: 'utf8', timeout: 280000 });
    record = { ran: true, exitCode: 0, tail: out.trim().split('\n').slice(-8) };
  } catch (e) {
    record = { ran: true, exitCode: e.status ?? null, tail: String(e.stdout ?? e).trim().split('\n').slice(-8) };
  }
  const buf = Buffer.from(JSON.stringify(record, null, 1));
  writeFileSync(join(OUT, 'receipt-check.json'), buf);
  digests['receipt-check.json'] = { sha256: sha256(buf), bytes: buf.length };
  console.log('receipt-check exit:', record.exitCode);
}

// ---- preservation manifest ----
const pm = {
  about: 'Castle season-1 evidence preservation set (Milestone 2, Astra follow-up §8.2). Raw public ledger responses for the recorded interval, preserved 2026-12-27 so the Rev. 2 verdict can be reproduced offline. No secrets, no signing material, no private account-generation material.',
  preservedOn: '2026-12-27',
  source: { rpcEndpoint: rpcUrl, nodeBuildVersion: nodeVersion, network: manifest.network, networkId: manifest.networkId },
  interval: { fromLedgerExclusive: FROM, toLedgerInclusive: TO, seasonOpeningHash: manifest.seasonOpeningHash, freezeHash: manifest.freezeHash },
  runtime: { node: process.version, verifier: 'verify-castle.mjs (this package)', originalVerifier: 'verify-rev2.mjs (preserved, laboratory-coupled)' },
  compiler: { blood: '0.0.23', note: 'The court pins Blood 0.0.23 (book README; the Hook modules in opening-manifest.json were built under it). Compiler artifact digest pinning is Milestone 3 work (Astra follow-up §7) and is not claimed here.' },
  expectedResults: 'verdict-rev2.json (the original verifier output) and results/ in this package (the Milestone 2 verifier runs, both modes)',
  files: digests,
  accountTxCounts,
};
writeFileSync(join(OUT, 'preservation-manifest.json'), JSON.stringify(pm, null, 1));
console.log('preservation manifest written');
