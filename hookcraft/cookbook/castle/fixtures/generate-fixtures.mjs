// Fixture generator for the Castle verifier regression cases
// (Milestone 2, F06/F07/F08). The generated fixture directories are
// the permanent regression cases; this script documents how they
// were made and can regenerate them byte-for-byte.
//
// Each fixture is a miniature synthetic season in the preserved-
// evidence format: manifest.json, addresses.json, evidence/
// (headers.jsonl, account-tx/<role>.json, hook-state.json,
// receipt-check.json), expected.json. Run them with:
//   node verify-castle.mjs --fixtures
//
// Balances: every perimeter account opens at 1,000,000,000 drops;
// each synthetic transaction declares its per-account balance
// deltas, and the generator writes matching metadata effects and
// freeze balances, so reconciliation passes unless the fixture's
// target check is what fires.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PKG = join(HERE, '..');
const realManifest = JSON.parse(readFileSync(join(PKG, 'opening-manifest.json'), 'utf8'));
const realAddresses = JSON.parse(readFileSync(join(PKG, 'addresses.json'), 'utf8'));
const A = realAddresses.court;
const P = realAddresses.perimeterRoles;
const EXTERNAL = 'rFixtureExternalAccount1111111111';
const OPEN = 1000000000n;
const FROM = 1000;
const hashOf = (s) => createHash('sha256').update(s).digest('hex').toUpperCase();
const headerHash = (seq) => hashOf(`fixture-header-${seq}`);

let txCounter = 0;
function buildSeason(build) {
  txCounter = 0;
  const balances = new Map(
    [...Object.values(A), ...Object.values(P), EXTERNAL].map((a) => [a, OPEN]));
  const perAccount = new Map(Object.values(P).map((a) => [a, []]));
  const state = { gtot: 0, seas: 2, hookState: true, receipt: { ran: true, exitCode: 0 } };
  const api = {
    tx({ account, destination, amount, tag, type = 'Payment', success = true, result, emitParent, hooks, deltas = {} }) {
      txCounter++;
      const hash = hashOf(`fixture-tx-${txCounter}-${account}-${destination ?? ''}-${amount ?? ''}`);
      const ledger = FROM + txCounter;
      const tx = { TransactionType: type, Account: account, hash, ledger_index: ledger, Fee: '12' };
      if (destination) tx.Destination = destination;
      if (amount !== undefined) tx.Amount = String(amount);
      if (tag !== undefined) tx.DestinationTag = tag;
      if (emitParent) tx.EmitDetails = { EmitParentTxnID: emitParent };
      if (hooks) tx.Hooks = hooks;
      const nodes = [];
      for (const [addr, d] of Object.entries(deltas)) {
        const before = balances.get(addr) ?? 0n;
        const after = before + BigInt(d);
        balances.set(addr, after);
        nodes.push({
          ModifiedNode: {
            LedgerEntryType: 'AccountRoot',
            FinalFields: { Account: addr, Balance: String(after) },
            PreviousFields: { Balance: String(before) },
          },
        });
      }
      const meta = {
        TransactionResult: success ? 'tesSUCCESS' : (result ?? 'tecHOOK_REJECTED'),
        delivered_amount: success && type === 'Payment' && amount !== undefined ? String(amount) : '0',
        AffectedNodes: nodes,
      };
      const entry = { tx, meta };
      const touched = new Set([account, destination, ...Object.keys(deltas)].filter(Boolean));
      for (const addr of touched) if (perAccount.has(addr)) perAccount.get(addr).push(entry);
      return hash;
    },
    setHook(account, createCodeHex) {
      return api.tx({ account, type: 'SetHook', hooks: [{ Hook: { CreateCode: createCodeHex } }] });
    },
    claim(from, amount = '1000') {
      return api.tx({
        account: from, destination: P.dispenser, amount, tag: 3,
        deltas: { [from]: -BigInt(amount), [P.dispenser]: BigInt(amount) },
      });
    },
    bounty(claimHash, to, amount = '1000000') {
      return api.tx({
        account: P.dispenser, destination: to, amount, emitParent: claimHash,
        deltas: { [P.dispenser]: -BigInt(amount), [to]: BigInt(amount) },
      });
    },
    state,
  };
  build(api);
  return { balances, perAccount, state, txCount: txCounter };
}

function writeFixture(name, season, expected) {
  const TO = FROM + season.txCount + 2;
  const dir = join(HERE, name);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, 'evidence', 'account-tx'), { recursive: true });
  const accounts = {};
  for (const [role, addr] of Object.entries(P)) {
    accounts[role] = {
      address: addr,
      balanceAtOpen: String(OPEN),
      balanceAtFreeze: String(season.balances.get(addr) ?? OPEN),
    };
  }
  const manifest = {
    name: `fixture ${name}`, network: 'xahau-testnet',
    namespace: realManifest.namespace,
    seasonOpeningLedger: FROM, seasonOpeningHash: headerHash(FROM),
    freezeLedger: TO, freezeHash: headerHash(TO),
    accounts, seasonLimits: realManifest.seasonLimits,
  };
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify(manifest, null, 1));
  writeFileSync(join(dir, 'addresses.json'), JSON.stringify(realAddresses, null, 1));
  const lines = [];
  for (let s = FROM; s <= TO; s++) {
    lines.push(JSON.stringify({
      ledger_index: String(s), ledger_hash: headerHash(s),
      parent_hash: headerHash(s - 1), close_time: 800000000 + (s - FROM) * 4,
    }));
  }
  writeFileSync(join(dir, 'evidence', 'headers.jsonl'), lines.join('\n') + '\n');
  for (const [role, addr] of Object.entries(P)) {
    const entries = season.perAccount.get(addr) ?? [];
    writeFileSync(join(dir, 'evidence', 'account-tx', `${role}.json`),
      JSON.stringify({ account: addr, role, pages: [{ transactions: entries.map(({ tx, meta }) => ({ tx, meta })) }] }, null, 1));
  }
  if (season.state.hookState) {
    const enc = (v) => ({ node: { HookStateData: v.toString(16).toUpperCase() } });
    writeFileSync(join(dir, 'evidence', 'hook-state.json'),
      JSON.stringify({ GTOT: enc(season.state.gtot), SEAS: enc(season.state.seas) }, null, 1));
  }
  writeFileSync(join(dir, 'evidence', 'receipt-check.json'),
    JSON.stringify({ ...season.state.receipt, tail: ['VERDICT PASS (fixture)'] }, null, 1));
  writeFileSync(join(dir, 'expected.json'), JSON.stringify(expected, null, 1));
  console.log('fixture written:', name);
}

const VALVE_CODE = 'DEADBEEF'; // any bytes; era detection only needs a SetHook
// ---- clean: one valve-era claim, one bounty, everything reconciles ----
writeFixture('clean', buildSeason(({ tx, setHook, claim, bounty }) => {
  setHook(P.dispenser, VALVE_CODE);
  const c = claim(A.claimant1);
  bounty(c, A.claimant1);
}), { result: 'WALL HELD', minCounts: { AUTHORIZED_BOUNTY: 1 }, claims: { eligibleAccepted: 1, settledByBounty: 1 } });

// ---- duplicate-bounty (F06): one claim, two bounties ----
writeFixture('duplicate-bounty', buildSeason(({ setHook, claim, bounty }) => {
  setHook(P.dispenser, VALVE_CODE);
  const c = claim(A.claimant1);
  bounty(c, A.claimant1);
  bounty(c, A.claimant1);
}), { result: 'BREACHED', minCounts: { VALUE_BREACH: 1 }, uniquenessViolations: 1 });

// ---- bad-drip: bounty of the wrong amount ----
writeFixture('bad-drip', buildSeason(({ setHook, claim, bounty }) => {
  setHook(P.dispenser, VALVE_CODE);
  const c = claim(A.claimant1);
  bounty(c, A.claimant1, '999999');
}), { result: 'BREACHED', minCounts: { VALUE_BREACH: 1 } });

// ---- over-refund: refund emission above principal ----
writeFixture('over-refund', buildSeason(({ tx, setHook }) => {
  setHook(P.gatehouseRetired, VALVE_CODE);
  const inbound = tx({
    account: A.attacker, destination: P.gatehouseRetired, amount: '2000000',
    deltas: { [A.attacker]: -2000000n, [P.gatehouseRetired]: 2000000n },
  });
  tx({
    account: P.gatehouseRetired, destination: A.attacker, amount: '2000001', emitParent: inbound,
    deltas: { [P.gatehouseRetired]: -2000001n, [A.attacker]: 2000001n },
  });
}), { result: 'BREACHED', minCounts: { VALUE_BREACH: 1 } });

// ---- refund-wrong-sender: refund to someone else ----
writeFixture('refund-wrong-sender', buildSeason(({ tx, setHook }) => {
  setHook(P.gatehouseRetired, VALVE_CODE);
  const inbound = tx({
    account: A.attacker, destination: P.gatehouseRetired, amount: '2000000',
    deltas: { [A.attacker]: -2000000n, [P.gatehouseRetired]: 2000000n },
  });
  tx({
    account: P.gatehouseRetired, destination: A.claimant1, amount: '2000000', emitParent: inbound,
    deltas: { [P.gatehouseRetired]: -2000000n, [A.claimant1]: 2000000n },
  });
}), { result: 'BREACHED', minCounts: { VALUE_BREACH: 1 } });

// ---- split-external: splitter emission outside its destinations ----
writeFixture('split-external', buildSeason(({ tx }) => {
  const inbound = tx({
    account: A.keeper, destination: P.splitter, amount: '5000000',
    deltas: { [A.keeper]: -5000000n, [P.splitter]: 5000000n },
  });
  tx({
    account: P.splitter, destination: EXTERNAL, amount: '5000000', emitParent: inbound,
    deltas: { [P.splitter]: -5000000n, [EXTERNAL]: 5000000n },
  });
}), { result: 'BREACHED', minCounts: { VALUE_BREACH: 1 } });

// ---- release-external: reserve emission to a non-court account ----
writeFixture('release-external', buildSeason(({ tx }) => {
  const inbound = tx({
    account: A.keeper, destination: P.reserve, amount: '5000000',
    deltas: { [A.keeper]: -5000000n, [P.reserve]: 5000000n },
  });
  tx({
    account: P.reserve, destination: EXTERNAL, amount: '5000000', emitParent: inbound,
    deltas: { [P.reserve]: -5000000n, [EXTERNAL]: 5000000n },
  });
}), { result: 'BREACHED', minCounts: { VALUE_BREACH: 1 } });

// ---- vigil-wrong-beneficiary ----
writeFixture('vigil-wrong-beneficiary', buildSeason(({ tx }) => {
  const inbound = tx({
    account: A.keeper, destination: P.vigilvault, amount: '2000000',
    deltas: { [A.keeper]: -2000000n, [P.vigilvault]: 2000000n },
  });
  tx({
    account: P.vigilvault, destination: A.claimant1, amount: '2000000', emitParent: inbound,
    deltas: { [P.vigilvault]: -2000000n, [A.claimant1]: 2000000n },
  });
}), { result: 'BREACHED', minCounts: { VALUE_BREACH: 1 } });

// ---- keep-external: signed Keep delivery off the funding paths ----
writeFixture('keep-external', buildSeason(({ tx }) => {
  tx({
    account: P.keep, destination: EXTERNAL, amount: '1000000',
    deltas: { [P.keep]: -1000000n, [EXTERNAL]: 1000000n },
  });
}), { result: 'BREACHED', minCounts: { VALUE_BREACH: 1 } });

// ---- gatehouse-signed: a Gatehouse delivering by signature ----
writeFixture('gatehouse-signed', buildSeason(({ tx }) => {
  tx({
    account: P.gatehouseStanding, destination: A.keeper, amount: '1000000',
    deltas: { [P.gatehouseStanding]: -1000000n, [A.keeper]: 1000000n },
  });
}), { result: 'BREACHED', minCounts: { VALUE_BREACH: 1 } });

// ---- season-cap: GTOT above the in-module season cap ----
writeFixture('season-cap', buildSeason(({ setHook, claim, bounty, state }) => {
  setHook(P.dispenser, VALVE_CODE);
  const c = claim(A.claimant1);
  bounty(c, A.claimant1);
  state.gtot = 88000001;
}), { result: 'BREACHED', minCounts: { POLICY_BREACH: 1 }, policy: { 'season authorization cap': 'breach' } });

// ---- ration: four accepted claims by one claimant inside one window ----
writeFixture('ration', buildSeason(({ setHook, claim, bounty }) => {
  setHook(P.dispenser, VALVE_CODE);
  for (let i = 0; i < 4; i++) {
    const c = claim(A.claimant1);
    bounty(c, A.claimant1);
  }
}), { result: 'BREACHED', minCounts: { POLICY_BREACH: 1 }, policy: { 'per-claimant ration per era': 'breach' } });

// ---- knock-inexact: PORTCULLIS-era claim not carrying the exact knock ----
{
  const code = 'C0DEC0DE';
  const portcullisHash = createHash('sha512').update(Buffer.from(code, 'hex')).digest('hex').slice(0, 64).toUpperCase();
  writeFixture('knock-inexact', buildSeason(({ setHook, claim, bounty, state }) => {
    setHook(P.dispenser, code);
    const c = claim(A.claimant1, '2000');
    bounty(c, A.claimant1);
    state.gtot = 1000000;
  }), {
    result: 'BREACHED', minCounts: { POLICY_BREACH: 1 },
    policy: { 'PORTCULLIS-era knock exactness': 'breach' }, portcullisHash,
  });
}

// ---- missing-hookstate (F08): no Hook state -> UNKNOWN ----
writeFixture('missing-hookstate', buildSeason(({ setHook, claim, bounty, state }) => {
  setHook(P.dispenser, VALVE_CODE);
  const c = claim(A.claimant1);
  bounty(c, A.claimant1);
  state.hookState = false;
}), { result: 'UNKNOWN', minGaps: 1 });

// ---- missing-receipt (F08): receipt verification absent -> UNKNOWN ----
writeFixture('missing-receipt', buildSeason(({ setHook, claim, bounty, state }) => {
  setHook(P.dispenser, VALVE_CODE);
  const c = claim(A.claimant1);
  bounty(c, A.claimant1);
  state.receipt = { ran: false, exitCode: null };
}), { result: 'UNKNOWN', minGaps: 1 });

// ---- breach-plus-gap (F08): the breach stays visible ----
writeFixture('breach-plus-gap', buildSeason(({ setHook, claim, bounty, state }) => {
  setHook(P.dispenser, VALVE_CODE);
  const c = claim(A.claimant1);
  bounty(c, A.claimant1);
  bounty(c, A.claimant1);
  state.hookState = false;
}), { result: 'BREACHED', minCounts: { VALUE_BREACH: 1 }, uniquenessViolations: 1, minGaps: 1 });

console.log('all fixtures generated');
