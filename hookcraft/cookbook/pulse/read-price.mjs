import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { connect, NAMESPACE } from '../live-common.mjs';

// The Oracle Keeper read path. A website reads the price exactly
// this way: one ledger_entry request per state key, the key
// right-aligned in a 32-byte field under the cookbook namespace.
// No key, no signature, no account of the reader takes part.
// Usage: node read-price.mjs [oracle-address]
// With no argument the address comes from this folder's
// secrets.json (the throwaway oracle account of the live run).
const KEYS = ['PRICE', 'LTIME', 'UPDN'];
const RIPPLE_EPOCH = 946684800; // 2000-01-01T00:00:00Z in unix time

export async function readPrice(client, account) {
  const out = { account, namespace: NAMESPACE };
  for (const keyName of KEYS) {
    const keyHex = '00'.repeat(32 - keyName.length)
      + Buffer.from(keyName).toString('hex').toUpperCase();
    try {
      const res = await client.request({
        command: 'ledger_entry',
        hook_state: { account, namespace_id: NAMESPACE, key: keyHex },
        ledger_index: 'validated',
      });
      const node = res.result.node;
      out[keyName] = {
        index: res.result.index,
        HookStateData: node.HookStateData,
        value: Number(BigInt('0x' + node.HookStateData)),
        PreviousTxnID: node.PreviousTxnID,
      };
    } catch (e) {
      out[keyName] = { error: e.message ?? String(e) };
    }
  }
  if (out.PRICE && !out.PRICE.error) {
    out.priceMicro = out.PRICE.value;
    out.priceUnits = (out.PRICE.value / 1_000_000).toFixed(6);
  }
  if (out.LTIME && !out.LTIME.error) {
    out.ledgerTime = out.LTIME.value;
    out.ledgerTimeISO = new Date((out.LTIME.value + RIPPLE_EPOCH) * 1000).toISOString();
  }
  if (out.UPDN && !out.UPDN.error) out.updateCount = out.UPDN.value;
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let account = process.argv[2];
  if (!account) {
    const saved = JSON.parse(readFileSync('secrets.json', 'utf8'));
    account = saved.oracle.address;
  }
  const client = await connect();
  try {
    const r = await readPrice(client, account);
    console.log(`oracle account: ${r.account}`);
    if (r.priceMicro !== undefined) {
      console.log(`price: ${r.priceMicro} micro-units (${r.priceUnits} units)`);
      console.log(`last update ledger time: ${r.ledgerTime} (${r.ledgerTimeISO})`);
      console.log(`updates accepted: ${r.updateCount}`);
    } else {
      console.log(`no price state yet: ${JSON.stringify(r.PRICE)}`);
    }
    console.log(JSON.stringify(r, null, 1));
  } finally {
    await client.disconnect();
  }
}
