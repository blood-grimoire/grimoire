import { readFileSync } from 'node:fs';

// Stub check for the Toll (the Invoice Gate). The stub keeps
// a persistent state store across hook() calls for the CNT
// entry. The stub captures every emission and verifies all
// 238 template bytes, following the Bloodbank stub shape.
const bytes = readFileSync(process.argv[2] ?? 'out/module.wasm');

const GATE = new Uint8Array(20).map((_, i) => 0xa0 + i);
const PAYER = new Uint8Array(20).map((_, i) => 0xb0 + i);
const OTHER = new Uint8Array(20).map((_, i) => 0xe0 + i);

const SF_ACCOUNT = 524289;
const SF_AMOUNT = 393217;
const SF_DESTINATION = 524291;
const SF_DEST_TAG = 131086;
const SF_FLAGS = 131074;
const LEDGER_SEQ = 5000;
const FEE = 10n;
const DET_BYTE = (i) => (i * 7 + 3) & 0xff;

let instance = null;
let scenario = null;
const calls = [];
let emitted = [];
const store = new Map();

function mem() { return new Uint8Array(instance.exports.memory.buffer); }
function readStr(ptr, len) { return new TextDecoder().decode(mem().subarray(ptr, ptr + len)); }
function hex(u8) { return [...u8].map((b) => b.toString(16).padStart(2, '0')).join(''); }
function amountBytes(drops) {
  let v = (1n << 62n) | BigInt(drops);
  const out = new Uint8Array(8);
  for (let i = 7; i >= 0; i--) { out[i] = Number(v & 0xffn); v >>= 8n; }
  return out;
}
function be64(n) {
  let v = BigInt(n);
  const out = new Uint8Array(8);
  for (let i = 7; i >= 0; i--) { out[i] = Number(v & 0xffn); v >>= 8n; }
  return out;
}
function u32be(n) {
  const out = new Uint8Array(4);
  out[0] = (n >>> 24) & 0xff; out[1] = (n >>> 16) & 0xff; out[2] = (n >>> 8) & 0xff; out[3] = n & 0xff;
  return out;
}
function parseAmount(t, off) {
  let v = 0n;
  for (let i = 0; i < 8; i++) v = (v << 8n) | BigInt(t[off + i]);
  return v & ((1n << 62n) - 1n);
}
function cntVal() {
  const v = store.get(hex(new Uint8Array([67, 78, 84])));
  if (!v) return null;
  let n = 0n;
  for (const b of v) n = (n << 8n) | BigInt(b);
  return n;
}

const env = {
  _g: (id, maxiter) => { calls.push(`_g(${id},${maxiter})`); return 0; },
  accept: (ptr, len, code) => { calls.push(`accept("${readStr(ptr, Number(len))}",${code})`); return 0n; },
  rollback: (ptr, len, code) => { calls.push(`rollback("${readStr(ptr, Number(len))}",${code})`); return 0n; },
  otxn_type: () => BigInt(scenario.type),
  otxn_field: (ptr, len, fieldId) => {
    if (fieldId === SF_DESTINATION) { mem().set(scenario.dest, ptr); return 20n; }
    if (fieldId === SF_ACCOUNT) { mem().set(scenario.sender, ptr); return 20n; }
    if (fieldId === SF_DEST_TAG) {
      if (scenario.tag === null || scenario.tag === undefined) return -5n;
      mem().set(u32be(scenario.tag), ptr);
      return 4n;
    }
    if (fieldId === SF_AMOUNT) {
      if (scenario.amount === 'iou') return 48n;
      mem().set(amountBytes(scenario.amount), ptr);
      return 8n;
    }
    if (fieldId === SF_FLAGS) {
      if (scenario.flags === null || scenario.flags === undefined) {
        if (scenario.flags === null) return -5n;
        mem().set(u32be(0), ptr);
        return 4n;
      }
      mem().set(u32be(scenario.flags), ptr);
      return 4n;
    }
    return -5n;
  },
  hook_account: (ptr, len) => { mem().set(GATE, ptr); return 20n; },
  hook_param: (wptr, wlen, rptr, rlen) => {
    const name = readStr(rptr, Number(rlen));
    const val = scenario.params[name];
    if (val === undefined) return -5n;
    mem().set(val, wptr);
    return BigInt(val.length);
  },
  state: (wptr, wlen, kptr, klen) => {
    const key = hex(mem().subarray(kptr, kptr + Number(klen)));
    const val = store.get(key);
    if (!val) return -5n;
    mem().set(val, wptr);
    return 8n;
  },
  state_set: (rptr, rlen, kptr, klen) => {
    const key = hex(mem().subarray(kptr, kptr + Number(klen)));
    store.set(key, mem().slice(rptr, rptr + Number(rlen)));
    return BigInt(rlen);
  },
  ledger_seq: () => BigInt(LEDGER_SEQ),
  etxn_reserve: (count) => (scenario.failReserve ? -1n : 0n),
  etxn_details: (ptr, len) => {
    const m = mem();
    for (let i = 0; i < Number(len); i++) m[ptr + i] = DET_BYTE(i);
    return 0n;
  },
  etxn_fee_base: (ptr, len) => FEE,
  emit: (hptr, hlen, tptr, tlen) => {
    if (scenario.failEmit) return -1n;
    emitted.push(mem().slice(tptr, tptr + Number(tlen)));
    return 32n;
  },
};

({ instance } = await WebAssembly.instantiate(bytes, { env }));
if (instance.exports.__wasm_call_ctors) instance.exports.__wasm_call_ctors();

function checkTemplate(t, wantDrops, wantDest) {
  const errs = [];
  if (t.length !== 238) errs.push(`len ${t.length}`);
  if (!(t[0] === 0x12 && t[3] === 0x22 && t[8] === 0x24)) errs.push('header bytes');
  const fls = (t[15] << 24) | (t[16] << 16) | (t[17] << 8) | t[18];
  const lls = (t[21] << 24) | (t[22] << 16) | (t[23] << 8) | t[24];
  if (fls !== LEDGER_SEQ + 1 || lls !== LEDGER_SEQ + 5) errs.push(`window ${fls}/${lls}`);
  if (parseAmount(t, 26) !== BigInt(wantDrops)) errs.push(`amount ${parseAmount(t, 26)} != ${wantDrops}`);
  if (parseAmount(t, 35) !== FEE) errs.push(`fee ${parseAmount(t, 35)}`);
  if (!t.subarray(80, 100).every((b, i) => b === GATE[i])) errs.push('account bytes');
  if (!t.subarray(102, 122).every((b, i) => b === wantDest[i])) errs.push('destination bytes');
  for (let i = 0; i < 116; i++) if (t[122 + i] !== DET_BYTE(i)) { errs.push(`details byte ${i}`); break; }
  return errs;
}

// Standard install: AMT 2000000 drops, DTAG 4242.
const STD = { AMT: be64(2_000_000), DTAG: be64(4242) };

const steps = [
  { name: 'exact payment pays the invoice', params: STD, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: 4242, expect: 'accept("paid",0)', emits: [], cnt: 1n },
  { name: 'wrong amount with the mark refunds in full', params: STD, type: 0, dest: GATE, sender: PAYER, amount: 1_500_000, tag: 4242, expect: 'accept("refunded",0)', emits: [[1_500_000, PAYER]], cnt: 1n },
  { name: 'wrong mark at the exact amount refunds', params: STD, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: 999, expect: 'accept("refunded",0)', emits: [[2_000_000, PAYER]], cnt: 1n },
  { name: 'untagged payment at the exact amount refunds', params: STD, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: null, expect: 'accept("refunded",0)', emits: [[2_000_000, PAYER]], cnt: 1n },
  { name: 'IOU payment rolls back', params: STD, type: 0, dest: GATE, sender: PAYER, amount: 'iou', tag: 4242, expect: 'rollback("not native XAH",2)', emits: [], cnt: 1n },
  { name: 'non-payment accepts', params: STD, type: 7, dest: GATE, sender: PAYER, amount: 0, tag: null, expect: 'accept("ok",0)', emits: [], cnt: 1n },
  { name: 'payment to another account accepts', params: STD, type: 0, dest: OTHER, sender: PAYER, amount: 2_000_000, tag: 4242, expect: 'accept("ok",0)', emits: [], cnt: 1n },
  { name: 'self payment accepts', params: STD, type: 0, dest: GATE, sender: GATE, amount: 2_000_000, tag: 4242, expect: 'accept("ok",0)', emits: [], cnt: 1n },
  { name: 'no AMT parameter rolls back (HC-06, open gate retired)', params: {}, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: 4242, expect: 'rollback("invalid AMT",8)', emits: [], cnt: 1n },
  { name: 'AMT wrong length rolls back (HC-06)', params: { AMT: new Uint8Array([0, 0, 30, 64]), DTAG: be64(4242) }, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: 4242, expect: 'rollback("invalid AMT",8)', emits: [], cnt: 1n },
  { name: 'AMT disabled marker (8-byte zero) accepts ordinary payment (HC-06)', params: { AMT: be64(0), DTAG: be64(4242) }, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: 4242, expect: 'accept("ok",0)', emits: [], cnt: 1n },
  { name: 'partial-payment flag rolls back (HC-06)', params: STD, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: 4242, flags: 0x00020000, expect: 'rollback("partial payment",7)', emits: [], cnt: 1n },
  { name: 'tag value 0 pays when the mark is 0 (HC-05 boundary)', params: { AMT: be64(2_000_000), DTAG: be64(0) }, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: 0, expect: 'accept("paid",0)', emits: [], cnt: 2n },
  { name: 'tag value 4294967295 pays when the mark is max (HC-05 boundary)', params: { AMT: be64(2_000_000), DTAG: be64(4294967295) }, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: 4294967295, expect: 'accept("paid",0)', emits: [], cnt: 3n },
  { name: 'absent tag refunds even when mark equals the old sentinel 4294967294 (HC-05)', params: { AMT: be64(2_000_000), DTAG: be64(4294967294) }, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: null, expect: 'accept("refunded",0)', emits: [[2_000_000, PAYER]], cnt: 3n },
  { name: 'missing DTAG with a valid invoice rolls back (HC-06)', params: { AMT: be64(2_000_000) }, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: 4242, expect: 'rollback("invalid DTAG",9)', emits: [], cnt: 3n },
  { name: 'absent Flags field is treated as no flags', params: STD, type: 0, dest: GATE, sender: PAYER, amount: 1_500_000, tag: 4242, flags: null, expect: 'accept("refunded",0)', emits: [[1_500_000, PAYER]], cnt: 3n },
  { name: 'refund emission failure rolls the payment back', params: STD, type: 0, dest: GATE, sender: PAYER, amount: 1_500_000, tag: 4242, failEmit: true, expect: 'rollback("refund failed",3)', emits: [], cnt: 3n },
  { name: 'a second exact payment pays and counts', params: STD, type: 0, dest: GATE, sender: PAYER, amount: 2_000_000, tag: 4242, expect: 'accept("paid",0)', emits: [], cnt: 4n },
];

let allPass = true;
for (const s of steps) {
  scenario = s;
  calls.length = 0;
  emitted = [];
  const ret = instance.exports.hook(0);
  const joined = calls.join(' ');
  const errs = [];
  if (!joined.includes(s.expect)) errs.push(`expected ${s.expect}, got: ${joined}`);
  if (emitted.length !== s.emits.length) errs.push(`emitted ${emitted.length}, want ${s.emits.length}`);
  emitted.forEach((t, i) => {
    const [drops, dest] = s.emits[i] ?? [0, PAYER];
    errs.push(...checkTemplate(t, drops, dest));
  });
  if (cntVal() !== s.cnt) errs.push(`CNT = ${cntVal()}, want ${s.cnt}`);
  const ok = errs.length === 0;
  allPass = allPass && ok;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${s.name}`);
  if (!ok) { console.log(`      hook returned ${ret}`); for (const e of errs) console.log(`      ${e}`); }
}
console.log(allPass ? 'ALL BEHAVIOR CASES PASS' : 'SOME BEHAVIOR CASES FAILED');
process.exit(allPass ? 0 : 1);
