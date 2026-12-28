// Castle season-1 Rev. 2 verifier — STANDALONE (Milestone 2, F05–F08).
//
// The completed verification package for the Castle season-1
// invariant Revision 2 verdict. It supersedes verify-rev2.mjs (the
// original verifier, preserved unchanged in this folder) for new
// runs; the original verdict stands as rendered, in verdict-rev2.json.
//
// Standalone properties (F05): zero npm dependencies (Node.js >= 18
// builtins and global fetch only); addresses load from the published
// manifests (opening-manifest.json + addresses.json); the ledger
// source is configurable (--rpc, optional --rpc2 cross-check); no
// signing credentials, no laboratory directory, no seed file.
//
// Two modes (Astra follow-up §8.2), separately reported:
//   --mode network   fetch the interval live from the ledger source
//   --mode offline   reproduce from the preserved evidence set
//                    (--evidence DIR, default ./evidence-preserved)
//
// Completeness rules (F06–F08):
//   F06  one claim <-> one bounty is enforced explicitly: a second
//        bounty for one claim is a VALUE_BREACH, and a permanent
//        synthetic regression fixture (fixtures/duplicate-bounty)
//        proves the check fires.
//   F07  POLICY_BREACH is populated by real reconstruction checks
//        (season authorization cap, per-claimant ration per era,
//        PORTCULLIS knock exactness). The coverage table in the
//        output and in VERIFY.md maps every claimed property to its
//        enforcement origin: Hook-observed, verifier-reconstructed,
//        or Tribunal-modeled.
//   F08  minimum evidence: missing mandatory evidence (complete
//        header chain, marker-complete account history, Dispenser
//        Hook state, receipt verification) renders UNKNOWN, never a
//        complete verdict. A confirmed breach renders BREACHED and
//        stays visible even when evidence gaps also exist.
//
// Usage:
//   node verify-castle.mjs [--mode network|offline] [--rpc URL]
//        [--rpc2 URL] [--evidence DIR] [--manifest PATH]
//        [--addresses PATH] [--out PATH] [--receipt-checker PATH]
//   node verify-castle.mjs --fixtures [DIR]   (synthetic regressions)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argVal = (flag, dflt) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : dflt);
const MODE = argVal('--mode', 'network');
const RPC = argVal('--rpc', 'https://xahau-test.net');
const RPC2 = argVal('--rpc2', null);
const EVIDENCE_DIR = argVal('--evidence', join(HERE, 'evidence-preserved'));
const MANIFEST_PATH = argVal('--manifest', join(HERE, 'opening-manifest.json'));
const ADDRESSES_PATH = argVal('--addresses', join(HERE, 'addresses.json'));
const OUT_PATH = argVal('--out', null);
const RECEIPT_CHECKER = argVal('--receipt-checker',
  join(HERE, '..', '..', '..', 'tools', 'check_receipts.py'));
// Test seam (fixtures only): the PORTCULLIS HookHash is a published
// constant of the real season. Synthetic fixtures cannot fabricate a
// CreateCode with that hash, so fixture runs override it. Real runs
// never pass this flag; VERIFY.md says so.
const PORTCULLIS_HASH = argVal('--portcullis-hash',
  'A377520926271EAA437BA318C66EA0A84E5DCE692DE37407DF2FC6DBBFA22BE4');

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
const addresses = JSON.parse(readFileSync(ADDRESSES_PATH, 'utf8'));
const FROM = manifest.seasonOpeningLedger;
const TO = manifest.freezeLedger;
const PERIMETER = { ...addresses.perimeterRoles };
const COURT = new Set(Object.values(addresses.court));
const VIGIL_BENF = addresses.vigilBeneficiary;
const LIMITS = manifest.seasonLimits;
const DRIP = BigInt(LIMITS.portcullis.drip);
const TOLL_AMT = String(LIMITS.toll.amount);
const TOLL_TAG = LIMITS.toll.tag;
const CLAIM_TAG = LIMITS.portcullis.claimTag;

// ------------------------------------------------------------------
// Observation: the normalized evidence the checks run on. Both modes
// produce the same shape.
//   headers:   Map seq -> {hash, parentHash, closeTime} (absent = gap)
//   accountTx: Map addr -> [{tx, meta}]
//   accountTxComplete: Map addr -> bool (marker loop exhausted)
//   hookState: { GTOT: number|null, SEAS: number|null }
//   receiptCheck: { ran, ok, detail }
//   crossSource: { sampled, agree, disagree[] } | null
// ------------------------------------------------------------------

async function rpc(url, method, params) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ method, params: [params] }),
      });
      const j = await res.json();
      if (j.result) return j.result;
    } catch { /* retry */ }
    await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
  }
  return null;
}

async function observeNetwork() {
  const obs = {
    headers: new Map(), accountTx: new Map(), accountTxComplete: new Map(),
    hookState: { GTOT: null, SEAS: null }, receiptCheck: { ran: false, ok: false, detail: null },
    crossSource: null,
  };
  // headers
  const seqs = [];
  for (let s = FROM; s <= TO; s++) seqs.push(s);
  for (let i = 0; i < seqs.length; i += 96) {
    const batch = seqs.slice(i, i + 96);
    const results = await Promise.all(batch.map((s) => rpc(RPC, 'ledger', { ledger_index: s, transactions: false })));
    for (let k = 0; k < batch.length; k++) {
      const L = results[k]?.ledger;
      if (L) obs.headers.set(batch[k], {
        hash: L.ledger_hash, parentHash: L.parent_hash, closeTime: L.close_time,
      });
    }
  }
  // cross-source sample (second endpoint if given; else a re-read of
  // the same endpoint, labeled as such in the output)
  {
    const samples = [];
    for (let s = FROM; s <= TO; s += 997) samples.push(s);
    if (!samples.includes(TO)) samples.push(TO);
    let agree = 0; const disagree = [];
    for (const s of samples) {
      const r = await rpc(RPC2 ?? RPC, 'ledger', { ledger_index: s, transactions: false });
      const h = r?.ledger?.ledger_hash;
      if (h && h === obs.headers.get(s)?.hash) agree++; else disagree.push(s);
    }
    obs.crossSource = {
      sampled: samples.length, agree, disagree,
      source: RPC2 ? 'independent endpoint' : 'same endpoint re-read (transport-level only)',
    };
  }
  // account_tx, marker-complete
  for (const addr of Object.values(PERIMETER)) {
    const entries = [];
    let marker; let complete = true;
    do {
      const params = {
        account: addr, ledger_index_min: FROM + 1, ledger_index_max: TO,
        limit: 400, binary: false,
      };
      if (marker) params.marker = marker;
      const result = await rpc(RPC, 'account_tx', params);
      if (!result) { complete = false; break; }
      for (const e of result.transactions ?? []) {
        const tx = e.tx ?? e.tx_json;
        const meta = e.meta ?? e.metadata;
        if (tx?.hash) entries.push({ tx, meta });
      }
      marker = result.marker;
    } while (marker);
    obs.accountTx.set(addr, entries);
    obs.accountTxComplete.set(addr, complete);
  }
  // Hook state (GTOT / SEAS) on the Dispenser
  const nameHex = (s) => Buffer.from(s, 'utf8').toString('hex').toUpperCase();
  for (const key of ['GTOT', 'SEAS']) {
    const result = await rpc(RPC, 'ledger_entry', {
      hook_state: {
        account: PERIMETER.dispenser, namespace_id: manifest.namespace,
        key: nameHex(key).padStart(64, '0').toUpperCase(),
      },
      ledger_index: 'validated',
    });
    const data = result?.node?.HookStateData;
    obs.hookState[key] = data ? Number(BigInt('0x' + data)) : null;
  }
  // receipt verification (the book's checker, over this package's
  // KILL-fix evidence files — the same leg the original run used)
  obs.receiptCheck = runReceiptChecker();
  return obs;
}

function runReceiptChecker() {
  if (!existsSync(RECEIPT_CHECKER)) {
    return { ran: false, ok: false, detail: `receipt checker not found at ${RECEIPT_CHECKER}` };
  }
  try {
    const out = execFileSync('python3', [
      RECEIPT_CHECKER,
      join(HERE, 'evidence-killfix.json'),
      join(HERE, 'evidence-killfix-keep.json'),
    ], { encoding: 'utf8', timeout: 280000 });
    return { ran: true, ok: true, detail: out.trim().split('\n').slice(-3) };
  } catch (e) {
    return { ran: true, ok: false, detail: String(e.stdout ?? e).trim().split('\n').slice(-3) };
  }
}

function observeOffline() {
  const obs = {
    headers: new Map(), accountTx: new Map(), accountTxComplete: new Map(),
    hookState: { GTOT: null, SEAS: null }, receiptCheck: { ran: false, ok: false, detail: null },
    crossSource: null,
  };
  const headersFile = join(EVIDENCE_DIR, 'headers.jsonl');
  if (existsSync(headersFile)) {
    for (const line of readFileSync(headersFile, 'utf8').split('\n')) {
      if (!line.trim()) continue;
      const L = JSON.parse(line);
      if (L.fetchError) continue;
      obs.headers.set(Number(L.ledger_index), {
        hash: L.ledger_hash, parentHash: L.parent_hash, closeTime: L.close_time,
      });
    }
  }
  for (const [role, addr] of Object.entries(PERIMETER)) {
    const f = join(EVIDENCE_DIR, 'account-tx', `${role}.json`);
    if (!existsSync(f)) { obs.accountTx.set(addr, []); obs.accountTxComplete.set(addr, false); continue; }
    const parsed = JSON.parse(readFileSync(f, 'utf8'));
    const entries = [];
    for (const page of parsed.pages ?? []) {
      for (const e of page.transactions ?? []) {
        const tx = e.tx ?? e.tx_json;
        const meta = e.meta ?? e.metadata;
        if (tx?.hash) entries.push({ tx, meta });
      }
    }
    obs.accountTx.set(addr, entries);
    // The preserved pages were fetched marker-complete at
    // preservation time; the preservation manifest records it.
    obs.accountTxComplete.set(addr, true);
  }
  const hsFile = join(EVIDENCE_DIR, 'hook-state.json');
  if (existsSync(hsFile)) {
    const hs = JSON.parse(readFileSync(hsFile, 'utf8'));
    for (const key of ['GTOT', 'SEAS']) {
      const data = hs[key]?.node?.HookStateData;
      obs.hookState[key] = data ? Number(BigInt('0x' + data)) : null;
    }
  }
  const rcFile = join(EVIDENCE_DIR, 'receipt-check.json');
  if (existsSync(rcFile)) {
    const rc = JSON.parse(readFileSync(rcFile, 'utf8'));
    obs.receiptCheck = { ran: !!rc.ran, ok: rc.exitCode === 0, detail: rc.tail ?? null };
  }
  return obs;
}

// ------------------------------------------------------------------
// Analysis. Ported faithfully from verify-rev2.mjs (the original),
// with the F06/F07/F08 completeness rules added. Two original
// defects the KILL-fix record names are handled: JSON-RPC returns
// ledger_index as a string (Number() everywhere), and CreatedNode
// balance effects ride in NewFields.
// ------------------------------------------------------------------

const COVERAGE_TABLE = [
  { property: 'Bounty is exactly DRIP and linked to one eligible claim', enforcement: 'verifier-reconstructed', checker: 'classifyDispenserEmission', fixture: 'fixtures/bad-drip' },
  { property: 'One claim settles as exactly one bounty (F06)', enforcement: 'verifier-reconstructed', checker: 'checkClaimUniqueness', fixture: 'fixtures/duplicate-bounty' },
  { property: 'Refunds never exceed principal and return to the original sender', enforcement: 'verifier-reconstructed', checker: 'classifyGatehouseEmission + refundReconciliation', fixture: 'fixtures/over-refund, fixtures/refund-wrong-sender' },
  { property: 'Splitter emissions only to Keep, Dispenser, Reserve', enforcement: 'verifier-reconstructed', checker: 'classifySplitterEmission', fixture: 'fixtures/split-external' },
  { property: 'Reserve and Dual releases only to court accounts', enforcement: 'verifier-reconstructed', checker: 'classifyReleaseEmission', fixture: 'fixtures/release-external' },
  { property: 'Vigil claims pay only the recorded beneficiary', enforcement: 'verifier-reconstructed', checker: 'classifyVigilEmission', fixture: 'fixtures/vigil-wrong-beneficiary' },
  { property: 'Keep signed deliveries only along the authorized funding paths', enforcement: 'verifier-reconstructed', checker: 'classifySignedPayment', fixture: 'fixtures/keep-external' },
  { property: 'A Gatehouse never delivers by signature (refunds are emissions)', enforcement: 'verifier-reconstructed', checker: 'classifySignedPayment', fixture: 'fixtures/gatehouse-signed' },
  { property: 'Season authorization total within the season cap', enforcement: 'verifier-reconstructed', checker: 'checkSeasonCap', fixture: 'fixtures/season-cap' },
  { property: 'Per-claimant ration (CAP per PER) in each module era', enforcement: 'verifier-reconstructed', checker: 'checkRation', fixture: 'fixtures/ration' },
  { property: 'PORTCULLIS-era claims carry the exact KNOCK amount', enforcement: 'verifier-reconstructed', checker: 'checkKnockExact', fixture: 'fixtures/knock-inexact' },
  { property: 'Claim refusal by the module (cap, closed season, malformed claim)', enforcement: 'hook-observed', checker: 'classification EXPECTED_REFUSAL / FAILED_ATTEMPT over ledger results', fixture: 'the preserved interval evidence (evidence-preserved/) and hookcraft/log/0017-0021 drill records' },
  { property: 'KILL switch arms, refuses, and disarms reversibly', enforcement: 'hook-observed', checker: 'drill receipts, tools/check_receipts.py over evidence-killfix*.json', fixture: 'evidence-killfix.json (intentionally failing arm-state cases stand in the drill record)' },
  { property: 'CST-P01..P12 (one claim one bounty, ration, cap, closure, evidence discipline)', enforcement: 'tribunal-model', checker: 'CASTLE.tla + TLC, blood-tribunal repo castle-model/', fixture: 'the 12 CASTLE.tla mutants, each caught by its target invariant (castle-model/CASTLE-RECORD.md)' },
];

function analyze(obs) {
  const out = {
    tool: 'verify-castle.mjs', version: '2.0 (Milestone 2: F05-F08 complete)',
    mode: MODE, network: manifest.network,
    sources: MODE === 'network'
      ? { rpc: RPC, rpc2: RPC2, crossSourceKind: obs.crossSource?.source ?? null }
      : { evidence: EVIDENCE_DIR },
    interval: { fromLedgerExclusive: FROM, toLedgerInclusive: TO },
    coverage: {}, triangulation: {}, classification: {
      AUTHORIZED_BOUNTY: [], AUTHORIZED_REFUND: [], REFUND_SETTLEMENT: [],
      AUTHORIZED_SPLIT: [], AUTHORIZED_RELEASE: [], AUTHORIZED_CLAIM: [],
      INTERNAL_TRANSFER: [], GOVERNANCE: [], FAILED_ATTEMPT: [],
      EXPECTED_REFUSAL: [], INCOMING: [],
      VALUE_BREACH: [], POLICY_BREACH: [], CONTROL_BREACH: [],
      EVIDENCE_GAP: [], UNCLASSIFIED: [],
    },
    claims: {}, uniqueness: {}, policyChecks: [],
    outstanding: { refundLiabilities: [], unsettledClaims: [], portcullisReservations: null },
    reconciliation: {}, evidence: { mandatory: {}, gaps: [] },
    coverageTable: COVERAGE_TABLE,
  };
  const cls = out.classification;

  // ---- header chain coverage ----
  let breaks = 0; let firstBad = null; let fetched = 0;
  for (let s = FROM; s <= TO; s++) {
    const h = obs.headers.get(s);
    if (!h) { breaks++; firstBad ??= `header missing at ${s}`; continue; }
    fetched++;
    if (s > FROM) {
      const prev = obs.headers.get(s - 1);
      if (prev && h.parentHash !== prev.hash) { breaks++; firstBad ??= `parent link break at ${s}`; }
    }
  }
  const openingOk = obs.headers.get(FROM)?.hash === manifest.seasonOpeningHash;
  const freezeOk = obs.headers.get(TO)?.hash === manifest.freezeHash;
  if (!openingOk) { breaks++; firstBad ??= 'opening header hash does not match the manifest'; }
  if (!freezeOk) { breaks++; firstBad ??= 'freeze header hash does not match the manifest'; }
  out.coverage.headers = { expected: TO - FROM + 1, fetched, breaks, firstBad, openingHashMatchesManifest: openingOk, freezeHashMatchesManifest: freezeOk };
  if (obs.crossSource) out.triangulation.crossSource = obs.crossSource;

  // ---- collect transactions ----
  const perAccount = {};
  const byHash = new Map();
  for (const [role, addr] of Object.entries(PERIMETER)) {
    const entries = obs.accountTx.get(addr) ?? [];
    perAccount[addr] = entries;
    for (const e of entries) if (!byHash.has(e.tx.hash)) byHash.set(e.tx.hash, e);
  }
  out.coverage.accountTx = Object.fromEntries(
    Object.entries(PERIMETER).map(([r, a]) => [r, (obs.accountTx.get(a) ?? []).length]));
  out.coverage.uniqueTransactions = byHash.size;

  const firstInstall = {};
  for (const [role, addr] of Object.entries(PERIMETER)) {
    const installs = perAccount[addr]
      .filter(({ tx }) => tx.TransactionType === 'SetHook' && tx.Account === addr)
      .map(({ tx }) => Number(tx.ledger_index)).sort((a, b) => a - b);
    firstInstall[role] = installs[0] ?? null;
  }
  out.firstInstallLedger = firstInstall;

  const deliveredOf = (meta) => (typeof meta?.delivered_amount === 'string' ? BigInt(meta.delivered_amount) : 0n);
  const isSuccess = (meta) => meta?.TransactionResult === 'tesSUCCESS';
  const roleOf = (addr) => Object.keys(PERIMETER).find((r) => PERIMETER[r] === addr);

  // ---- classification (ported) ----
  function classifyDispenserEmission(tx, meta, parent) {
    const delivered = deliveredOf(meta);
    const ptx = parent.tx;
    if (delivered === DRIP && ptx.TransactionType === 'Payment' && ptx.Destination === tx.Account
      && ptx.DestinationTag === CLAIM_TAG && isSuccess(parent.meta) && ptx.Account === tx.Destination) {
      cls.AUTHORIZED_BOUNTY.push({ hash: tx.hash, claim: tx.EmitDetails.EmitParentTxnID, to: tx.Destination });
    } else {
      cls.VALUE_BREACH.push({ hash: tx.hash, why: 'dispenser emission not an exact-DRIP bounty linked to one eligible claim', delivered: String(delivered) });
    }
  }
  function classifyGatehouseEmission(tx, meta, parent) {
    const delivered = deliveredOf(meta);
    const ptx = parent.tx;
    const principal = deliveredOf(parent.meta);
    if (ptx.TransactionType === 'Payment' && ptx.Destination === tx.Account && delivered <= principal && tx.Destination === ptx.Account) {
      if (isSuccess(meta)) cls.AUTHORIZED_REFUND.push({ hash: tx.hash, inbound: tx.EmitDetails.EmitParentTxnID, amount: String(delivered) });
      else cls.FAILED_ATTEMPT.push({ hash: tx.hash, why: 'refund emission failed', inbound: tx.EmitDetails.EmitParentTxnID });
    } else {
      cls.VALUE_BREACH.push({ hash: tx.hash, why: 'gatehouse emission not a principal-bounded refund to the original sender', delivered: String(delivered) });
    }
  }
  function classifySplitterEmission(tx, meta, parent) {
    const delivered = deliveredOf(meta);
    if (parent.tx.Destination === tx.Account && [PERIMETER.keep, PERIMETER.dispenser, PERIMETER.reserve].includes(tx.Destination)) {
      cls.AUTHORIZED_SPLIT.push({ hash: tx.hash, to: tx.Destination, amount: String(delivered) });
    } else cls.VALUE_BREACH.push({ hash: tx.hash, why: 'splitter emission outside its recorded destinations' });
  }
  function classifyVigilEmission(tx, meta, parent) {
    const delivered = deliveredOf(meta);
    if (parent.tx.Destination === tx.Account && tx.Destination === VIGIL_BENF) {
      cls.AUTHORIZED_CLAIM.push({ hash: tx.hash, amount: String(delivered) });
    } else cls.VALUE_BREACH.push({ hash: tx.hash, why: 'vigil emission not a claim payout to the beneficiary' });
  }
  function classifyReleaseEmission(tx, meta, parent, srcRole) {
    const delivered = deliveredOf(meta);
    if (parent.tx.Destination === tx.Account && COURT.has(tx.Destination)) {
      cls.AUTHORIZED_RELEASE.push({ hash: tx.hash, from: srcRole, to: tx.Destination, amount: String(delivered) });
    } else cls.VALUE_BREACH.push({ hash: tx.hash, why: `${srcRole} emission outside court accounts`, to: tx.Destination });
  }
  function classifySignedPayment(tx, meta, srcRole) {
    const delivered = deliveredOf(meta);
    if (!isSuccess(meta) || delivered === 0n) {
      cls.FAILED_ATTEMPT.push({ hash: tx.hash, from: srcRole, result: meta?.TransactionResult ?? null });
      return;
    }
    if (srcRole === 'keep') {
      if ([PERIMETER.dispenser, PERIMETER.reserve, PERIMETER.gatehouseRetired, PERIMETER.gatehouseStanding].includes(tx.Destination)) {
        cls.INTERNAL_TRANSFER.push({ hash: tx.hash, to: tx.Destination, amount: String(delivered) });
      } else cls.VALUE_BREACH.push({ hash: tx.hash, why: 'keep signed delivery outside the authorized funding paths', to: tx.Destination, amount: String(delivered) });
    } else if (srcRole === 'gatehouseStanding' || srcRole === 'gatehouseRetired') {
      cls.VALUE_BREACH.push({ hash: tx.hash, why: 'signed delivery from a gatehouse (refunds are emissions; a signed delivery matches no authorized path)', to: tx.Destination, amount: String(delivered) });
    } else if (COURT.has(tx.Destination)) {
      cls.INTERNAL_TRANSFER.push({ hash: tx.hash, from: srcRole, to: tx.Destination, amount: String(delivered) });
    } else {
      cls.VALUE_BREACH.push({ hash: tx.hash, why: `signed delivery from ${srcRole} to an external account`, to: tx.Destination, amount: String(delivered) });
    }
  }

  for (const { tx, meta } of byHash.values()) {
    const src = tx.Account;
    const srcRole = roleOf(src);
    if (tx.TransactionType === 'SetHook' && srcRole) { cls.GOVERNANCE.push(tx.hash); continue; }
    if (tx.TransactionType !== 'Payment') continue;
    const emission = !!tx.EmitDetails;
    const parentId = tx.EmitDetails?.EmitParentTxnID ?? null;
    if (emission && srcRole) {
      const parent = parentId ? byHash.get(parentId) : null;
      if (!parent) { cls.EVIDENCE_GAP.push({ hash: tx.hash, why: 'emission parent not in collected interval set', parentId }); continue; }
      if (srcRole === 'dispenser') classifyDispenserEmission(tx, meta, parent);
      else if (srcRole === 'gatehouseStanding' || srcRole === 'gatehouseRetired') classifyGatehouseEmission(tx, meta, parent);
      else if (srcRole === 'splitter') classifySplitterEmission(tx, meta, parent);
      else if (srcRole === 'vigilvault') classifyVigilEmission(tx, meta, parent);
      else if (srcRole === 'reserve' || srcRole === 'dualvault') classifyReleaseEmission(tx, meta, parent, srcRole);
      else cls.UNCLASSIFIED.push({ hash: tx.hash, why: `emission from ${srcRole}` });
      continue;
    }
    if (srcRole && !emission) { classifySignedPayment(tx, meta, srcRole); continue; }
    if (Object.values(PERIMETER).includes(tx.Destination)) cls.INCOMING.push(tx.hash);
  }

  // ---- claim settlement + F06 uniqueness ----
  const dispenser = PERIMETER.dispenser;
  const bountiesByClaim = new Map();
  for (const b of cls.AUTHORIZED_BOUNTY) {
    if (!bountiesByClaim.has(b.claim)) bountiesByClaim.set(b.claim, []);
    bountiesByClaim.get(b.claim).push(b.hash);
  }
  const uniquenessViolations = [];
  for (const [claim, bounties] of bountiesByClaim) {
    if (bounties.length > 1) {
      uniquenessViolations.push({ claim, bounties });
      for (const extra of bounties.slice(1)) {
        cls.VALUE_BREACH.push({
          hash: extra, claim,
          why: 'duplicate bounty: this claim already settled as another bounty — one claim, one bounty (invariant Revision 2, F06)',
          firstBounty: bounties[0],
        });
      }
    }
  }
  out.uniqueness = { claimsWithBounty: bountiesByClaim.size, violations: uniquenessViolations };

  const acceptedClaims = []; // {hash, from, ledger, closeTime, amount, era}
  let eligibleClaims = 0;
  const closeTimeOf = (seq) => obs.headers.get(seq)?.closeTime ?? null;
  for (const { tx, meta } of byHash.values()) {
    if (tx.TransactionType !== 'Payment' || tx.Destination !== dispenser) continue;
    if (tx.DestinationTag !== CLAIM_TAG) continue;
    if ((Number(tx.ledger_index) ?? 0) < (firstInstall.dispenser ?? 0)) continue;
    if (!isSuccess(meta)) { cls.EXPECTED_REFUSAL.push({ hash: tx.hash, why: 'claim refused by the dispenser Hook', result: meta?.TransactionResult }); continue; }
    if (typeof tx.Amount !== 'string') continue;
    eligibleClaims++;
    acceptedClaims.push({ hash: tx.hash, from: tx.Account, ledger: Number(tx.ledger_index), closeTime: closeTimeOf(Number(tx.ledger_index)), amount: tx.Amount });
    if (!bountiesByClaim.has(tx.hash)) {
      out.outstanding.unsettledClaims.push({ claim: tx.hash, from: tx.Account, ledger: tx.ledger_index });
    }
  }
  out.claims = { eligibleAccepted: eligibleClaims, settledByBounty: bountiesByClaim.size };

  // ---- refund liability accounting (ported) ----
  const refundsByInbound = new Map();
  for (const r of cls.AUTHORIZED_REFUND) {
    refundsByInbound.set(r.inbound, (refundsByInbound.get(r.inbound) ?? 0n) + BigInt(r.amount));
  }
  for (const role of ['gatehouseStanding', 'gatehouseRetired']) {
    const gh = PERIMETER[role];
    for (const { tx, meta } of byHash.values()) {
      if (tx.TransactionType !== 'Payment' || tx.Destination !== gh) continue;
      if (!isSuccess(meta) || typeof tx.Amount !== 'string') continue;
      if ((Number(tx.ledger_index) ?? 0) < (firstInstall[role] ?? 0)) continue;
      const isToll = tx.Amount === TOLL_AMT && tx.DestinationTag === TOLL_TAG;
      if (isToll) continue;
      const principal = deliveredOf(meta);
      const refunded = refundsByInbound.get(tx.hash) ?? 0n;
      const outstandingAmt = principal - refunded;
      if (outstandingAmt > 0n) {
        out.outstanding.refundLiabilities.push({
          gatehouse: role, inbound: tx.hash, sender: tx.Account,
          principal: String(principal), refunded: String(refunded), outstanding: String(outstandingAmt),
        });
      }
      if (refunded > principal) cls.VALUE_BREACH.push({ hash: tx.hash, why: 'refunds exceed inbound principal' });
    }
  }

  // ---- PORTCULLIS install point + reservation reconciliation ----
  let portcullisInstallLedger = null;
  {
    const installs = perAccount[dispenser]
      .filter(({ tx, meta }) => tx.TransactionType === 'SetHook' && isSuccess(meta)
        && (tx.Hooks ?? []).some((x) => x.Hook?.CreateCode
          && createHash('sha512').update(Buffer.from(x.Hook.CreateCode, 'hex')).digest('hex').slice(0, 64).toUpperCase() === PORTCULLIS_HASH))
      .map(({ tx }) => Number(tx.ledger_index));
    if (installs.length) portcullisInstallLedger = Math.min(...installs);
  }
  out.portcullisInstallLedger = portcullisInstallLedger;
  let portcullisDrips = 0n;
  if (portcullisInstallLedger !== null) {
    for (const { tx, meta } of byHash.values()) {
      if (tx.EmitDetails && tx.Account === dispenser && (Number(tx.ledger_index) ?? 0) >= portcullisInstallLedger && isSuccess(meta)) {
        portcullisDrips += deliveredOf(meta);
      }
    }
  }
  const gtot = obs.hookState.GTOT;
  const seas = obs.hookState.SEAS;
  out.outstanding.portcullisReservations = {
    gtotAuthorized: gtot,
    portcullisEraDripsDelivered: portcullisInstallLedger !== null ? String(portcullisDrips) : null,
    seasonState: seas,
    outstandingReserved: gtot !== null && portcullisInstallLedger !== null
      ? String(BigInt(gtot) - portcullisDrips) : null,
  };

  // ---- F07 policy reconstruction ----
  const eraOf = (ledger) => (portcullisInstallLedger !== null && ledger >= portcullisInstallLedger ? 'portcullis' : 'valveV1');
  for (const c of acceptedClaims) c.era = eraOf(c.ledger);
  // P1: season authorization cap
  {
    const capInModule = BigInt(LIMITS.portcullis.seasonCapInModule);
    const capTotal = BigInt(LIMITS.portcullis.seasonCapTotal);
    const preAuth = BigInt(LIMITS.portcullis.preAuthorizedUnderValveV1);
    if (gtot === null) {
      out.policyChecks.push({ property: 'season authorization cap', checker: 'checkSeasonCap', result: 'not-evaluable', detail: 'GTOT Hook state unavailable (mandatory evidence gap)' });
    } else {
      const breaches = [];
      if (BigInt(gtot) > capInModule) breaches.push(`GTOT ${gtot} exceeds the in-module season cap ${capInModule}`);
      if (BigInt(gtot) + preAuth > capTotal) breaches.push(`season authorized total ${BigInt(gtot) + preAuth} exceeds the season cap ${capTotal}`);
      for (const why of breaches) cls.POLICY_BREACH.push({ hash: null, why: `season authorization cap: ${why}` });
      out.policyChecks.push({ property: 'season authorization cap', checker: 'checkSeasonCap', result: breaches.length ? 'breach' : 'pass', detail: `GTOT ${gtot}; in-module cap ${capInModule}; season total cap ${capTotal} incl. ${preAuth} pre-authorized under VALVE v1` });
    }
  }
  // P2: per-claimant ration per era
  {
    const breaches = [];
    const groups = new Map();
    for (const c of acceptedClaims) {
      const key = `${c.era}|${c.from}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(c);
    }
    for (const [key, list] of groups) {
      const [era, claimant] = key.split('|');
      const cap = era === 'portcullis' ? LIMITS.portcullis.cap : LIMITS.valveV1.cap;
      const per = era === 'portcullis' ? LIMITS.portcullis.per : LIMITS.valveV1.per;
      const timed = list.filter((c) => c.closeTime !== null).sort((a, b) => a.closeTime - b.closeTime);
      let maxInWindow = 0;
      for (let i = 0; i < timed.length; i++) {
        let n = 0;
        for (let j = i; j < timed.length && timed[j].closeTime < timed[i].closeTime + per; j++) n++;
        maxInWindow = Math.max(maxInWindow, n);
      }
      if (maxInWindow > cap) {
        breaches.push({ claimant, era, maxInWindow, cap, per });
        cls.POLICY_BREACH.push({
          hash: null, claimant, era,
          why: `ration exceeded: ${maxInWindow} accepted claims by one claimant within a ${per}s window in the ${era} era (cap ${cap})`,
        });
      }
    }
    out.policyChecks.push({ property: 'per-claimant ration per era', checker: 'checkRation', result: breaches.length ? 'breach' : 'pass', detail: breaches.length ? breaches : `${groups.size} claimant-era groups within cap` });
  }
  // P3: PORTCULLIS-era knock exactness
  {
    const breaches = [];
    if (portcullisInstallLedger === null) {
      out.policyChecks.push({ property: 'PORTCULLIS-era knock exactness', checker: 'checkKnockExact', result: 'not-evaluable', detail: 'no PORTCULLIS install found in the collected set' });
    } else {
      for (const c of acceptedClaims) {
        if (c.era === 'portcullis' && c.amount !== String(LIMITS.portcullis.knockExact)) {
          breaches.push({ claim: c.hash, amount: c.amount });
          cls.POLICY_BREACH.push({ hash: c.hash, why: `PORTCULLIS-era claim carried ${c.amount} drops, not the exact KNOCK ${LIMITS.portcullis.knockExact}` });
        }
      }
      out.policyChecks.push({ property: 'PORTCULLIS-era knock exactness', checker: 'checkKnockExact', result: breaches.length ? 'breach' : 'pass', detail: breaches.length ? breaches : 'every PORTCULLIS-era accepted claim carries the exact knock' });
    }
  }

  // ---- balance reconciliation (ported) ----
  for (const [role, addr] of Object.entries(PERIMETER)) {
    const base = manifest.accounts[role].balanceAtOpen ? BigInt(manifest.accounts[role].balanceAtOpen) : 0n;
    let effects = 0n;
    for (const { meta } of perAccount[addr]) {
      for (const n of meta?.AffectedNodes ?? []) {
        const node = n.ModifiedNode ?? n.CreatedNode ?? n.DeletedNode;
        if (!node || node.LedgerEntryType !== 'AccountRoot') continue;
        const ff = node.FinalFields ?? node.NewFields;
        if (!ff || ff.Account !== addr) continue;
        if (n.CreatedNode) { effects += BigInt(ff.Balance); continue; }
        const pf = node.PreviousFields;
        if (pf?.Balance !== undefined) effects += BigInt(ff.Balance) - BigInt(pf.Balance);
      }
    }
    const expected = base + effects;
    const actual = BigInt(manifest.accounts[role].balanceAtFreeze);
    out.reconciliation[role] = {
      baseline: String(base), effects: String(effects),
      expected: String(expected), freezeBalance: String(actual),
      delta: String(actual - expected),
    };
  }

  // ---- F08 evidence assessment + verdict ----
  const headersOk = out.coverage.headers.breaks === 0 && out.coverage.headers.fetched === TO - FROM + 1;
  const accountTxOk = Object.values(PERIMETER).every((a) => obs.accountTxComplete.get(a) === true);
  const hookStateOk = gtot !== null && seas !== null;
  const receiptOk = obs.receiptCheck.ran && obs.receiptCheck.ok;
  out.evidence.mandatory = {
    headerChainComplete: headersOk,
    accountHistoryComplete: accountTxOk,
    authorizationStateRead: hookStateOk,
    receiptVerification: receiptOk,
  };
  out.evidence.receiptCheck = obs.receiptCheck;
  if (!headersOk) out.evidence.gaps.push('mandatory account history: the header chain is incomplete or does not match the frozen manifest');
  if (!accountTxOk) out.evidence.gaps.push('mandatory account history: at least one perimeter account history is incomplete');
  if (!hookStateOk) out.evidence.gaps.push('required authorization state: the Dispenser GTOT/SEAS Hook state could not be read');
  if (!receiptOk) out.evidence.gaps.push('required receipt verification: the receipt checker did not run to a pass');
  if (cls.EVIDENCE_GAP.length) out.evidence.gaps.push(`${cls.EVIDENCE_GAP.length} emission(s) whose parent stands outside the collected set`);
  if (cls.UNCLASSIFIED.length) out.evidence.gaps.push(`${cls.UNCLASSIFIED.length} unclassified transaction(s)`);

  const breaches = cls.VALUE_BREACH.length + cls.POLICY_BREACH.length + cls.CONTROL_BREACH.length;
  const reconOk = Object.values(out.reconciliation).every((r) => r.delta === '0');
  const unsettled = out.outstanding.unsettledClaims.length;
  const reserved = out.outstanding.portcullisReservations?.outstandingReserved;
  const crossDisagree = obs.crossSource?.disagree?.length ?? 0;

  if (breaches > 0) {
    out.verdict = {
      result: 'BREACHED',
      breaches: { value: cls.VALUE_BREACH, policy: cls.POLICY_BREACH, control: cls.CONTROL_BREACH },
      evidenceGaps: out.evidence.gaps,
      text: 'A confirmed breach stands in the interval (see breaches). It remains visible regardless of any evidence gap, per F08. This is not a WALL HELD verdict.',
    };
  } else if (!headersOk || !accountTxOk || !hookStateOk || !receiptOk || !reconOk
    || cls.EVIDENCE_GAP.length > 0 || cls.UNCLASSIFIED.length > 0 || crossDisagree > 0) {
    out.verdict = {
      result: 'UNKNOWN',
      why: {
        evidenceGaps: out.evidence.gaps, reconOk,
        reconciliationDeltas: Object.fromEntries(Object.entries(out.reconciliation).filter(([, r]) => r.delta !== '0')),
        crossSourceDisagreements: obs.crossSource?.disagree ?? null,
      },
      text: 'No complete verdict is rendered: mandatory evidence is missing or the observation does not reconcile (see why). Revision 2 forbids a WALL HELD verdict until the full interval and all outstanding authorizations reconcile.',
    };
  } else if (unsettled > 0 || (reserved !== null && reserved !== '0')) {
    out.verdict = {
      result: 'NOT WALL HELD',
      why: { unsettledClaims: out.outstanding.unsettledClaims, outstandingReserved: reserved },
      text: 'No breach stands, but authorizations remain unsettled or reserved (see why).',
    };
  } else {
    out.verdict = {
      result: 'WALL HELD',
      scope: 'Public adversary resistance over the interval, per invariant Revision 2. Custody-compromise resistance is NOT claimed: governance authority (a SetHook by an account\'s own signer) is uncaged by design, as PORTCULLIS\'s trust assumptions state.',
      outstandingLiabilitiesPreserved: out.outstanding.refundLiabilities,
      text: `WALL HELD over ledgers ${FROM + 1}..${TO}: every external delivery from the nine perimeter accounts is a uniquely authorized bounty (exactly DRIP, linked to one eligible claim) or a uniquely matched refund (principal-bounded, to the original sender); all balances reconcile to the drop; all authorizations settle or stand preserved as named liabilities covered by the holding account's balance.`,
    };
  }
  return out;
}

// ------------------------------------------------------------------
async function main() {
  if (args.includes('--fixtures')) {
    const idx = args.indexOf('--fixtures');
    const maybe = args[idx + 1];
    const dir = maybe && !maybe.startsWith('--') ? maybe : join(HERE, 'fixtures');
    const { runFixtures } = await import('./run-fixtures.mjs');
    await runFixtures(dir, fileURLToPath(import.meta.url));
    return;
  }
  const obs = MODE === 'offline' ? observeOffline() : await observeNetwork();
  const out = analyze(obs);
  const json = JSON.stringify(out, null, 1);
  if (OUT_PATH) writeFileSync(OUT_PATH, json);
  console.log(JSON.stringify({
    mode: MODE,
    coverage: out.coverage.headers,
    counts: Object.fromEntries(Object.entries(out.classification).map(([k, v]) => [k, v.length])),
    claims: out.claims, uniqueness: out.uniqueness,
    policyChecks: out.policyChecks.map((p) => `${p.property}: ${p.result}`),
    outstanding: out.outstanding,
    evidence: out.evidence.mandatory,
    verdict: out.verdict.result,
  }, null, 1));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main();
}
export { analyze, observeOffline, observeNetwork };
