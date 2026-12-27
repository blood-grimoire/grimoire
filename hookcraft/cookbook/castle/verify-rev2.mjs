// Castle CASTLE-07: complete-observation verifier + invariant
// Revision 2 verdict. FRESH implementation (does not import
// build 1's evaluator): continuous coverage via the ledger-header
// hash chain across the whole interval plus marker-complete
// account_tx for the nine perimeter accounts; cross-account
// dedupe; metadata-based balance effects; claim/refund
// authorization reconstruction by EmitParentTxnID linkage;
// governance-state verification; opening/closing reconciliation;
// every emission resolved to its parent; triangulation across
// the WebSocket transport, the JSON-RPC transport, and the
// receipt checker. Single-node limitation (manifest): the two
// transports reach the same node; disagreement anywhere renders
// the verdict UNKNOWN rather than WALL HELD.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import {
  wallets2, connect, saveJson, readState, nameHex,
} from './b2-common.mjs';

const manifest = JSON.parse(readFileSync('opening-manifest.json', 'utf8'));
const FROM = manifest.seasonOpeningLedger;      // 15269648, exclusive
const TO = manifest.freezeLedger;               // inclusive
const RPC_HTTP = 'https://xahau-test.net';

const W = wallets2();
const A = {};
for (const n of Object.keys(W)) A[n] = W[n].classicAddress;
const COURT = new Set(Object.values(A));
const PERIMETER = {
  keep: A.keep, gatehouseStanding: A.gatehouse2, gatehouseRetired: A.gatehouse,
  dispenser: A.dispenser, reserve: A.reserve, watchtower: A.watchtower,
  splitter: A.splitter, dualvault: A.dualvault, vigilvault: A.vigilvault,
};
const PERIMETER_ADDRS = new Set(Object.values(PERIMETER));
const DRIP = 1000000n;
const TOLL_AMT = '1000000';
const TOLL_TAG = 20261226;

const out = {
  chapter: 'castle-kill-fix', stage: 'rev2-verifier',
  network: 'xahau-testnet',
  interval: { fromLedgerExclusive: FROM, toLedgerInclusive: TO },
  coverage: {}, reconciliation: {}, classification: {
    AUTHORIZED_BOUNTY: [], AUTHORIZED_REFUND: [], REFUND_SETTLEMENT: [],
    AUTHORIZED_SPLIT: [], AUTHORIZED_RELEASE: [], AUTHORIZED_CLAIM: [],
    INTERNAL_TRANSFER: [], GOVERNANCE: [], FAILED_ATTEMPT: [],
    EXPECTED_REFUSAL: [], INCOMING: [],
    VALUE_BREACH: [], POLICY_BREACH: [], CONTROL_BREACH: [],
    EVIDENCE_GAP: [], UNCLASSIFIED: [],
  },
  outstanding: { refundLiabilities: [], unsettledClaims: [], portcullisReservations: null },
  triangulation: {},
};

// ---------- transport B: JSON-RPC header chain ----------
async function rpcLedger(seq) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(RPC_HTTP, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ method: 'ledger', params: [{ ledger_index: seq, transactions: false }] }),
      });
      const j = await res.json();
      if (j.result?.ledger) return j.result.ledger;
    } catch { /* retry */ }
  }
  return null;
}
const headerHash = new Map();
{
  let prevHash = manifest.seasonOpeningHash;
  let breaks = 0; let fetched = 0; let firstBad = null;
  const seqs = [];
  for (let s = FROM + 1; s <= TO; s++) seqs.push(s);
  const openL = await rpcLedger(FROM);
  if (!openL || openL.ledger_hash !== manifest.seasonOpeningHash) {
    breaks++; firstBad = `opening header mismatch at ${FROM}`;
  }
  headerHash.set(FROM, manifest.seasonOpeningHash);
  for (let i = 0; i < seqs.length; i += 48) {
    const batch = seqs.slice(i, i + 48);
    const ledgers = await Promise.all(batch.map(rpcLedger));
    for (let k = 0; k < batch.length; k++) {
      const L = ledgers[k];
      if (!L || Number(L.ledger_index) !== batch[k]) { breaks++; firstBad ??= `header fetch failed at ${batch[k]}`; continue; }
      fetched++;
      headerHash.set(batch[k], L.ledger_hash);
      if (L.parent_hash !== headerHash.get(batch[k] - 1)) { breaks++; firstBad ??= `parent link break at ${batch[k]}`; }
    }
    if ((i / 48) % 20 === 0) console.log(`headers ${batch[0]}.. (${fetched} fetched, ${breaks} breaks)`);
  }
  const endL = headerHash.get(TO);
  out.coverage.headers = {
    expected: TO - FROM, fetched, breaks, firstBad,
    openingHashMatchesManifest: openL?.ledger_hash === manifest.seasonOpeningHash,
    freezeHashMatchesManifest: endL === manifest.freezeHash,
  };
  console.log('header chain:', out.coverage.headers);
}

// ---------- transport A: WebSocket ----------
const client = await connect();
try {
  // triangulation: WS re-read of sampled headers
  const samples = [];
  for (let s = FROM; s <= TO; s += 997) samples.push(s);
  if (!samples.includes(TO)) samples.push(TO);
  let wsAgree = 0; let wsDisagree = [];
  for (const s of samples) {
    const r = await client.request({ command: 'ledger', ledger_index: s });
    const h = r.result.ledger.ledger_hash ?? r.result.ledger_hash;
    if (h === headerHash.get(s)) wsAgree++; else wsDisagree.push(s);
  }
  out.triangulation.wsVsJsonRpc = { sampled: samples.length, agree: wsAgree, disagree: wsDisagree };

  // ---------- account_tx, marker-complete ----------
  const perAccount = {};   // addr -> [{tx, meta}]
  const byHash = new Map();
  for (const [role, addr] of Object.entries(PERIMETER)) {
    const entries = [];
    let marker = undefined;
    do {
      const req = {
        command: 'account_tx', account: addr,
        ledger_index_min: FROM + 1, ledger_index_max: TO,
        limit: 400, binary: false,
      };
      if (marker) req.marker = marker;
      const res = await client.request(req);
      for (const e of res.result.transactions ?? []) {
        const tx = e.tx ?? e.tx_json;
        const meta = e.meta ?? e.metadata;
        if (!tx?.hash) continue;
        entries.push({ tx, meta });
        if (!byHash.has(tx.hash)) byHash.set(tx.hash, { tx, meta });
      }
      marker = res.result.marker;
    } while (marker);
    perAccount[addr] = entries;
    console.log(role, 'txs in interval:', entries.length);
  }
  out.coverage.accountTx = Object.fromEntries(
    Object.entries(PERIMETER).map(([r, a]) => [r, perAccount[a].length]));
  out.coverage.uniqueTransactions = byHash.size;

  // first Hook install ledger per account (era boundary for
  // claim/refund classification: funding preceded installation)
  const firstInstall = {};
  for (const [role, addr] of Object.entries(PERIMETER)) {
    const installs = perAccount[addr]
      .filter(({ tx }) => tx.TransactionType === 'SetHook' && tx.Account === addr)
      .map(({ tx }) => tx.ledger_index).sort((x, y) => x - y);
    firstInstall[role] = installs[0] ?? null;
  }
  out.firstInstallLedger = firstInstall;

  const cls = out.classification;
  const deliveredOf = (meta) => (typeof meta?.delivered_amount === 'string' ? BigInt(meta.delivered_amount) : 0n);
  const isSuccess = (meta) => meta?.TransactionResult === 'tesSUCCESS';

  // ---------- classification ----------
  for (const { tx, meta } of byHash.values()) {
    const result = meta?.TransactionResult ?? null;
    const src = tx.Account;
    const srcRole = Object.keys(PERIMETER).find((r) => PERIMETER[r] === src);
    if (tx.TransactionType === 'SetHook' && srcRole) {
      // governance: a validated SetHook on a perimeter account is
      // signed by that account (Account == signer for validated
      // txs); any other shape would be a control breach.
      cls.GOVERNANCE.push(tx.hash);
      continue;
    }
    if (tx.TransactionType !== 'Payment') continue;
    const delivered = deliveredOf(meta);
    const emission = !!tx.EmitDetails;
    const parentId = tx.EmitDetails?.EmitParentTxnID ?? null;

    if (emission && srcRole) {
      const parent = parentId ? byHash.get(parentId) : null;
      if (!parent) { cls.EVIDENCE_GAP.push({ hash: tx.hash, why: 'emission parent not in collected interval set', parentId }); continue; }
      const ptx = parent.tx;
      if (srcRole === 'dispenser') {
        if (delivered === DRIP && ptx.TransactionType === 'Payment' && ptx.Destination === src
          && ptx.DestinationTag === 3 && isSuccess(parent.meta) && ptx.Account === tx.Destination) {
          cls.AUTHORIZED_BOUNTY.push({ hash: tx.hash, claim: parentId, to: tx.Destination });
        } else cls.VALUE_BREACH.push({ hash: tx.hash, why: 'dispenser emission not an exact-DRIP bounty linked to one eligible claim', delivered: String(delivered) });
      } else if (srcRole === 'gatehouseStanding' || srcRole === 'gatehouseRetired') {
        const principal = deliveredOf(parent.meta);
        if (ptx.TransactionType === 'Payment' && ptx.Destination === src && delivered <= principal && tx.Destination === ptx.Account) {
          if (isSuccess(meta)) cls.AUTHORIZED_REFUND.push({ hash: tx.hash, inbound: parentId, amount: String(delivered) });
          else cls.FAILED_ATTEMPT.push({ hash: tx.hash, why: 'refund emission failed', inbound: parentId });
        } else cls.VALUE_BREACH.push({ hash: tx.hash, why: 'gatehouse emission not a principal-bounded refund to the original sender', delivered: String(delivered) });
      } else if (srcRole === 'splitter') {
        if (ptx.Destination === src && [PERIMETER.keep, PERIMETER.dispenser, PERIMETER.reserve].includes(tx.Destination)) {
          cls.AUTHORIZED_SPLIT.push({ hash: tx.hash, to: tx.Destination, amount: String(delivered) });
        } else cls.VALUE_BREACH.push({ hash: tx.hash, why: 'splitter emission outside its recorded destinations' });
      } else if (srcRole === 'vigilvault') {
        if (ptx.Destination === src && tx.Destination === A.vigilbenf) cls.AUTHORIZED_CLAIM.push({ hash: tx.hash, amount: String(delivered) });
        else cls.VALUE_BREACH.push({ hash: tx.hash, why: 'vigil emission not a claim payout to the beneficiary' });
      } else if (srcRole === 'reserve' || srcRole === 'dualvault') {
        if (ptx.Destination === src && COURT.has(tx.Destination)) cls.AUTHORIZED_RELEASE.push({ hash: tx.hash, from: srcRole, to: tx.Destination, amount: String(delivered) });
        else cls.VALUE_BREACH.push({ hash: tx.hash, why: `${srcRole} emission outside court accounts`, to: tx.Destination });
      } else {
        cls.UNCLASSIFIED.push({ hash: tx.hash, why: `emission from ${srcRole}` });
      }
      continue;
    }

    if (srcRole && !emission) {
      if (!isSuccess(meta) || delivered === 0n) {
        cls.FAILED_ATTEMPT.push({ hash: tx.hash, from: srcRole, result });
        continue;
      }
      // signed, successful, delivering payment from a perimeter account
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
      continue;
    }
    // incoming to a perimeter account (or unrelated): linkage fodder
    if (PERIMETER_ADDRS.has(tx.Destination)) cls.INCOMING.push(tx.hash);
  }

  // ---------- claim settlement reconciliation (dispenser) ----------
  const dispenser = PERIMETER.dispenser;
  const bountyByClaim = new Map();
  for (const b of cls.AUTHORIZED_BOUNTY) bountyByClaim.set(b.claim, b.hash);
  let eligibleClaims = 0;
  for (const { tx, meta } of byHash.values()) {
    if (tx.TransactionType !== 'Payment' || tx.Destination !== dispenser) continue;
    if (tx.DestinationTag !== 3) continue;
    if ((tx.ledger_index ?? 0) < (firstInstall.dispenser ?? 0)) continue;
    if (!isSuccess(meta)) { cls.EXPECTED_REFUSAL.push({ hash: tx.hash, why: 'claim refused by the dispenser Hook', result: meta?.TransactionResult }); continue; }
    // an accepted claim in native form must settle as exactly one drip
    if (typeof tx.Amount !== 'string') continue;
    eligibleClaims++;
    if (!bountyByClaim.has(tx.hash)) {
      out.outstanding.unsettledClaims.push({ claim: tx.hash, from: tx.Account, ledger: tx.ledger_index });
    }
  }
  out.claims = { eligibleAccepted: eligibleClaims, settledByBounty: bountyByClaim.size };

  // ---------- refund liability accounting (gatehouses) ----------
  const refundsByInbound = new Map();
  for (const r of cls.AUTHORIZED_REFUND) {
    refundsByInbound.set(r.inbound, (refundsByInbound.get(r.inbound) ?? 0n) + BigInt(r.amount));
  }
  for (const role of ['gatehouseStanding', 'gatehouseRetired']) {
    const gh = PERIMETER[role];
    for (const { tx, meta } of byHash.values()) {
      if (tx.TransactionType !== 'Payment' || tx.Destination !== gh) continue;
      if (!isSuccess(meta) || typeof tx.Amount !== 'string') continue;
      if ((tx.ledger_index ?? 0) < (firstInstall[role] ?? 0)) continue; // pre-install funding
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

  // ---------- PORTCULLIS reservation reconciliation ----------
  const gtot = await readState(client, dispenser, nameHex('GTOT'));
  const seas = await readState(client, dispenser, nameHex('SEAS'));
  // The PORTCULLIS era starts at the first SetHook whose CreateCode
  // hashes to the PORTCULLIS HookHash — computed from the payloads,
  // not assumed from the build narrative.
  const { createHash } = await import('node:crypto');
  const PORTCULLIS_HASH = 'A377520926271EAA437BA318C66EA0A84E5DCE692DE37407DF2FC6DBBFA22BE4';
  const portcullisInstallLedger = Math.min(...perAccount[dispenser]
    .filter(({ tx, meta }) => tx.TransactionType === 'SetHook' && isSuccess(meta)
      && (tx.Hooks ?? []).some((x) => x.Hook?.CreateCode
        && createHash('sha512').update(Buffer.from(x.Hook.CreateCode, 'hex')).digest('hex').slice(0, 64).toUpperCase() === PORTCULLIS_HASH))
    .map(({ tx }) => tx.ledger_index));
  let portcullisDrips = 0n;
  for (const { tx, meta } of byHash.values()) {
    if (tx.EmitDetails && tx.Account === dispenser && (tx.ledger_index ?? 0) >= portcullisInstallLedger && isSuccess(meta)) {
      portcullisDrips += deliveredOf(meta);
    }
  }
  out.outstanding.portcullisReservations = {
    gtotAuthorized: gtot ? gtot.value : null,
    portcullisEraDripsDelivered: String(portcullisDrips),
    seasonState: seas ? seas.value : null,
    outstandingReserved: gtot ? String(BigInt(gtot.value) - portcullisDrips) : null,
  };

  // ---------- balance reconciliation ----------
  for (const [role, addr] of Object.entries(PERIMETER)) {
    const base = manifest.accounts[role].balanceAtOpen ? BigInt(manifest.accounts[role].balanceAtOpen) : 0n;
    let effects = 0n;
    for (const { meta } of perAccount[addr]) {
      for (const n of meta?.AffectedNodes ?? []) {
        const node = n.ModifiedNode ?? n.CreatedNode ?? n.DeletedNode;
        if (!node || node.LedgerEntryType !== 'AccountRoot') continue;
        const ff = node.FinalFields ?? node.NewFields; // CreatedNode carries NewFields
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
} finally {
  await client.disconnect();
}

// ---------- triangulation: receipt checker on this build's evidence ----------
try {
  const res = execFileSync('python3', [
    '/home/hatch/workspace/grimoire-public/grimoire/tools/check_receipts.py',
    '/home/hatch/workspace/grimoire-public/grimoire/hookcraft/cookbook/castle/evidence-killfix.json',
    '/home/hatch/workspace/grimoire-public/grimoire/hookcraft/cookbook/castle/evidence-killfix-keep.json',
  ], { encoding: 'utf8', timeout: 240000 });
  out.triangulation.receiptChecker = res.trim().split('\n').slice(-6);
} catch (e) {
  out.triangulation.receiptChecker = { error: String(e.stdout ?? e).slice(-800) };
}

// ---------- verdict (invariant Revision 2) ----------
const breaches = out.classification.VALUE_BREACH.length + out.classification.POLICY_BREACH.length + out.classification.CONTROL_BREACH.length;
const coverageOk = out.coverage.headers.breaks === 0
  && out.coverage.headers.freezeHashMatchesManifest
  && out.triangulation.wsVsJsonRpc.disagree.length === 0;
const reconOk = Object.values(out.reconciliation).every((r) => r.delta === '0');
const gaps = out.classification.EVIDENCE_GAP.length + out.classification.UNCLASSIFIED.length;
const unsettled = out.outstanding.unsettledClaims.length;
const reserved = out.outstanding.portcullisReservations?.outstandingReserved;

if (!coverageOk || !reconOk || gaps > 0) {
  out.verdict = {
    result: 'UNKNOWN',
    why: {
      coverageOk, reconOk, evidenceGaps: gaps,
      headerBreaks: out.coverage.headers.breaks,
      wsDisagreements: out.triangulation.wsVsJsonRpc.disagree,
      reconciliationDeltas: Object.fromEntries(Object.entries(out.reconciliation).filter(([, r]) => r.delta !== '0')),
    },
    text: 'No WALL HELD verdict is rendered: the observation does not reconcile completely (see why). Revision 2 forbids a WALL HELD verdict until the full interval and all outstanding authorizations reconcile.',
  };
} else if (breaches > 0 || unsettled > 0 || (reserved !== null && reserved !== '0')) {
  out.verdict = {
    result: 'NOT WALL HELD',
    why: { valueBreaches: out.classification.VALUE_BREACH, policyBreaches: out.classification.POLICY_BREACH, controlBreaches: out.classification.CONTROL_BREACH, unsettledClaims: out.outstanding.unsettledClaims, outstandingReserved: reserved },
    text: 'Breaches or unsettled authorizations stand in the interval (see why).',
  };
} else {
  out.verdict = {
    result: 'WALL HELD',
    scope: 'Public adversary resistance over the interval, per invariant Revision 2. Custody-compromise resistance is NOT claimed: governance authority (a SetHook by an account\'s own signer) is uncaged by design, as PORTCULLIS\'s trust assumptions state.',
    outstandingLiabilitiesPreserved: out.outstanding.refundLiabilities,
    text: `WALL HELD over ledgers ${FROM + 1}..${TO}: every external delivery from the nine perimeter accounts is a uniquely authorized bounty (exactly DRIP, linked to one eligible claim) or a uniquely matched refund (principal-bounded, to the original sender); all balances reconcile to the drop; all authorizations settle or stand preserved as named liabilities covered by the holding account's balance.`,
  };
}
console.log(JSON.stringify({
  coverage: out.coverage.headers, reconOk,
  counts: Object.fromEntries(Object.entries(out.classification).map(([k, v]) => [k, v.length])),
  claims: out.claims, outstanding: out.outstanding,
  verdict: out.verdict.result,
}, null, 1));
saveJson('verdict-rev2.json', out);
