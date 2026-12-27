// Castle season-1 shared harness. Xahau TESTNET ONLY.
// Seeds live in ./secrets.json (mode 600, loadOrCreateWallets).
// Nothing in this tree signs for mainnet; there is no mainnet here.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { decodeAccountID } from 'xahau';
import {
  connect, ensureFunded, loadOrCreateWallets, submit, hookExecutions,
  accountInfo, NAMESPACE, HOOK_ON_ALL,
} from '../live-common.mjs';

export {
  connect, ensureFunded, submit, hookExecutions, accountInfo,
  NAMESPACE, HOOK_ON_ALL,
};

export const BOOK = '/home/hatch/workspace/grimoire-public/grimoire/hookcraft/cookbook';
export const MODULES = {
  ribcage: `${BOOK}/ribcage/module.wasm`,
  toll: `${BOOK}/toll/module.wasm`,
  valve: `${BOOK}/valve/module.wasm`,
  hourglass: `${BOOK}/hourglass/module.wasm`,
  pulse: `${BOOK}/pulse/module.wasm`,
  transfusion: `${BOOK}/transfusion/module.wasm`,
  dual: `${BOOK}/dual/module.wasm`,
  vigil: `${BOOK}/vigil/module.wasm`,
};

export const WALLET_NAMES = [
  'keep', 'gatehouse', 'dispenser', 'reserve', 'watchtower', 'keeper',
  'splitter', 'sponsor', 'dualvault', 'approver', 'vigilvault',
  'vigilowner', 'vigilbenf', 'claimant1', 'claimant2',
  'sybil1', 'sybil2', 'sybil3', 'attacker', 'sacdisp',
];

export function wallets() {
  return loadOrCreateWallets('secrets.json', WALLET_NAMES);
}

// Frozen Castle parameters (design record CASTLE-DESIGN-2026-12-26,
// decisions D3/D4 leans approved by Mike 2026-12-26 15:17 PT).
export const P = {
  drip: 1_000_000,          // VALVE DRIP: 1 XAH (D3)
  cap: 3,                   // VALVE CAP (D3)
  per: 86_400,              // VALVE PER ledger-seconds (D3)
  knock: 1_000,             // reference knock drops (D3); v1 accepts any native amount
  tollAmt: 1_000_000,       // TOLL AMT: 1 XAH (D4)
  tollTag: 20_261_226,      // TOLL DTAG: season tag 2026-12-26 (D4, public)
  claimTag: 3,              // VALVE claim DestinationTag (chapter rule)
  maxtx: 25_000_000,        // RIBCAGE MAXTX: largest single tranche (D3)
  dcap: 100_000_000,        // RIBCAGE DCAP: season budget 100 XAH (D3)
  kill: 0,                  // RIBCAGE KILL disarmed, set explicitly
  trancheDispenser: 25_000_000,  // opening Dispenser tranche (D3)
  trancheReserve: 25_000_000,    // Delayed Reserve tranche
  gatehouseFloat: 5_000_000,     // Gatehouse fee float (D4)
  seasonDays: 7,                 // D10 lean
  pulseMin: 1_000_000,      // PULSE chapter live-fire values
  pulseMax: 10_000_000,
  pulseBps: 1000,
  pulseAnchor: 2_704_000,   // first Watchtower update (2.704000, the stored Pulse demo price)
  splitMin: 1_000_000,      // TRANSFUSION MIN, explicit (chapter fallback is 10 XAH)
  dualThresh: 10_000_000,   // DUAL THRESH, explicit (chapter fallback value made explicit)
  dualWin: 3600,            // DUAL WIN, explicit
  vigilExp: 120,            // VIGIL EXP drill window (chapter drill shape)
  vigilKeep: 2_000_000,     // VIGIL KEEP, explicit (chapter fallback value made explicit)
};

export const be64 = (n) => BigInt(n).toString(16).padStart(16, '0').toUpperCase();
export const be8 = (n) => BigInt(n).toString(16).padStart(2, '0').toUpperCase();
export const nameHex = (s) => Buffer.from(s, 'utf8').toString('hex').toUpperCase();
export const idHex = (addr) => Buffer.from(decodeAccountID(addr)).toString('hex').toUpperCase();
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function moduleHex(path) {
  return readFileSync(path).toString('hex').toUpperCase();
}

export function hookHashOf(path) {
  return createHash('sha512').update(readFileSync(path)).digest('hex').slice(0, 64).toUpperCase();
}

export async function installHook(client, wallet, codeHex, params) {
  return submit(client, wallet, {
    TransactionType: 'SetHook',
    Hooks: [{
      Hook: {
        CreateCode: codeHex, HookOn: HOOK_ON_ALL, HookNamespace: NAMESPACE,
        HookApiVersion: 0, Flags: 1,
        HookParameters: params.map(([n, v]) => ({
          HookParameter: { HookParameterName: nameHex(n), HookParameterValue: v },
        })),
      },
    }],
    Fee: '5000000',
  });
}

export async function pay(client, wallet, destination, drops, opts = {}) {
  const tx = { TransactionType: 'Payment', Destination: destination, Amount: String(drops) };
  if (opts.tag !== undefined) tx.DestinationTag = opts.tag;
  if (opts.memos) tx.Memos = opts.memos;
  if (opts.amountRaw) tx.Amount = opts.amountRaw;
  return submit(client, wallet, tx);
}

// Canonical evidence record for one transaction, fetched back from
// the node so the receipt checker sees node-shaped facts.
export async function txRecord(client, hash) {
  for (let i = 0; i < 10; i++) {
    try {
      const res = await client.request({ command: 'tx', transaction: hash, binary: false });
      const r = res.result;
      if (r.validated) {
        const meta = r.meta ?? r.metadata;
        return {
          hash: r.hash,
          result: meta?.TransactionResult ?? null,
          ledger: r.ledger_index,
          account: r.Account ?? null,
          destination: r.Destination ?? null,
          amount: typeof r.Amount === 'string' ? r.Amount : null,
          executions: hookExecutions(r),
        };
      }
    } catch { /* not yet */ }
    await sleep(3000);
  }
  return { hash, result: null, ledger: null, executions: [] };
}

export async function readState(client, account, keyHex) {
  const key = keyHex.padStart(64, '0').toUpperCase();
  try {
    const res = await client.request({
      command: 'ledger_entry',
      hook_state: { account, namespace_id: NAMESPACE, key },
      ledger_index: 'validated',
    });
    const node = res.result.node;
    if (!node?.HookStateData) return null;
    return { value: Number(BigInt('0x' + node.HookStateData)), prevTxn: node.PreviousTxnID ?? null };
  } catch { return null; }
}

export async function hooksOnAccount(client, address) {
  // account_info does not surface Hooks on this node; the Hook ledger
  // object rides account_objects type 'hook'.
  const res = await client.request({
    command: 'account_objects', account: address, type: 'hook', ledger_index: 'validated',
  });
  const out = [];
  for (const obj of res.result.account_objects ?? []) {
    for (const h of obj.Hooks ?? []) {
      out.push({
        HookHash: h.Hook.HookHash,
        HookParameters: (h.Hook.HookParameters ?? []).map((p) => ({
          name: Buffer.from(p.HookParameter.HookParameterName, 'hex').toString('utf8'),
          value: p.HookParameter.HookParameterValue,
        })),
      });
    }
  }
  return out;
}

export async function balance(client, address) {
  const info = await accountInfo(client, address);
  return info ? BigInt(info.Balance) : null;
}

// Find an outgoing Payment from `account` matching destination/amount
// at or after `afterLedger`. Used to resolve emitted transactions.
export async function findOutgoing(client, account, destination, amount, afterLedger) {
  for (let attempt = 0; attempt < 10; attempt++) {
    const res = await client.request({
      command: 'account_tx', account, ledger_index_min: afterLedger, limit: 60, binary: false,
    });
    for (const e of res.result.transactions ?? []) {
      const tx = e.tx ?? e.tx_json;
      const meta = e.meta ?? e.metadata;
      if (tx?.Account === account && tx?.Destination === destination
        && tx?.TransactionType === 'Payment' && String(tx?.Amount) === String(amount)
        && (tx?.ledger_index ?? 0) >= afterLedger) {
        return {
          hash: tx.hash,
          result: meta?.TransactionResult ?? null,
          ledger: tx.ledger_index,
          account: tx.Account,
          destination: tx.Destination,
          amount: String(tx.Amount),
          emitDetails: tx.EmitDetails ?? null,
        };
      }
    }
    await sleep(4000);
  }
  return null;
}

export function saveJson(file, obj) {
  writeFileSync(file, JSON.stringify(obj, null, 1));
  console.log(`wrote ${file}`);
}
export function loadJson(file) {
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null;
}
