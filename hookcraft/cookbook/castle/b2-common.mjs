// Castle build-2 shared harness. Xahau TESTNET ONLY.
// Extends the season-1 wallet file with build-2 wallets
// (operator, sacrificial cage account, a fresh claimant) without
// disturbing the existing entries. Seeds stay in ./secrets.json
// (mode 600). Nothing in this tree signs for mainnet.
import { readFileSync, writeFileSync, chmodSync } from 'node:fs';
import { Wallet } from 'xahau';
import {
  connect, ensureFunded, submit, hookExecutions, accountInfo,
  NAMESPACE, HOOK_ON_ALL,
} from '../live-common.mjs';
import {
  installHook, pay, txRecord, readState, hooksOnAccount, balance,
  findOutgoing, moduleHex, hookHashOf, saveJson, P, be64, be8,
  nameHex, idHex, MODULES,
} from './castle-common.mjs';

export {
  connect, ensureFunded, submit, hookExecutions, accountInfo,
  NAMESPACE, HOOK_ON_ALL, installHook, pay, txRecord, readState,
  hooksOnAccount, balance, findOutgoing, moduleHex, hookHashOf,
  saveJson, P, be64, be8, nameHex, idHex, MODULES,
};

export const EXTRA_NAMES = ['operator', 'cagekeep', 'claimant3'];
export const PORTCULLIS_MODULE =
  '/home/hatch/workspace/blood-deep-dive/hooks-spike/cookbook/portcullis/out/module.wasm';

export function wallets2() {
  const raw = JSON.parse(readFileSync('secrets.json', 'utf8'));
  let changed = false;
  for (const n of EXTRA_NAMES) {
    if (!raw[n]) {
      const w = Wallet.generate();
      raw[n] = { seed: w.seed, address: w.classicAddress };
      changed = true;
    }
  }
  if (changed) {
    writeFileSync('secrets.json', JSON.stringify(raw, null, 1), { mode: 0o600 });
    chmodSync('secrets.json', 0o600);
    console.log('extended secrets.json with build-2 wallets (mode 600)');
  }
  const out = {};
  for (const [n, v] of Object.entries(raw)) out[n] = Wallet.fromSeed(v.seed);
  return out;
}
