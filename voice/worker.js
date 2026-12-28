// ফোনে কোনো ভাষার ভয়েস না থাকলে এখান থেকে শব্দ তৈরি হয়। সবকিছু ফোনেই চলে, কোথাও কিছু পাঠায় না।
// ছোট ভয়েস: eSpeak NG (GPL-3.0)। স্বাভাবিক কণ্ঠ: Piper মডেল (bn, zh, ar), ONNX Runtime Web দিয়ে।
import Module from './espeak-ng.js';
const ES = {en: 'en-US', zh: 'cmn'};
let es, ort;
const engine = () => es ||= Module({locateFile: f => new URL(f, import.meta.url).href, print() {}, printErr() {}}).then(m => new m.eSpeakNGWorker());
const hq = {};
const natural = k => hq[k] ||= (async () => {
  ort ||= await import('./ort.wasm.min.mjs');
  ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = new URL('./', import.meta.url).href;
  const [cfg, res] = await Promise.all([fetch(new URL(k + '.json', import.meta.url)).then(r => r.json()), fetch(new URL(k + '.onnx', import.meta.url))]);
  if (!res.ok) throw Error('download');
  // নামার অগ্রগতি জানায়
  const all = +res.headers.get('content-length') || 21e6, rd = res.body.getReader(), ch = []; let n = 0, last = 0;
  for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); n += value.length; const pc = Math.min(99, Math.round(n / all * 100)); if (pc >= last + 5) postMessage({load: k, pc: last = pc}); }
  const s = await ort.InferenceSession.create(new Uint8Array(await new Blob(ch).arrayBuffer()), {executionProviders: ['wasm']});
  postMessage({load: k, pc: 100});
  return {cfg, s};
})().catch(e => { delete hq[k]; throw e; });
const num = t => t.replace(/[\r\n]+/g, ' ');
const plain = async (text, k, rate) => {
  const w = await engine(); w.set_voice('', ES[k] || k, 0, 0, 0); w.set_rate(Math.round(150 * rate)); w.set_pitch(50);
  const ch = []; w.synthesize(num(text), a => { if (a?.length) ch.push(a.slice()); });
  const pcm = new Float32Array(ch.reduce((n, a) => n + a.length, 0)); let o = 0;
  for (const a of ch) for (const v of a) pcm[o++] = v / 32768;
  return {pcm, sr: w.get_samplerate()};
};
const nice = async (text, k, rate) => {
  const [w, {cfg, s}] = await Promise.all([engine(), natural(k)]);
  w.set_voice('', cfg.v, 0, 0, 0);
  const out = [];
  for (const m of num(text).matchAll(/([^।.!?。！？,，;:،؟]+)([।.!?。！？,，;:،؟]*)/g)) {
    if (!m[1].trim()) continue;
    const ipa = w.synthesize_and_get_phonemes(m[1], () => {}).replace(/\([^)]*\)/g, '').replace(/[\n_\u200d\u0361]+/g, ' ').trim().normalize('NFD');
    const c = m[2][0] || '.', p = '?？؟'.includes(c) ? '?' : '!！'.includes(c) ? '!' : ',，;:،'.includes(c) ? ',' : '.';
    const ids = [cfg.m['^'], 0], cs = [...ipa, p];
    for (let i = 0; i < cs.length; i++) { const two = cs[i] + cs[i + 1]; const id = cfg.m[two] != null ? (i++, cfg.m[two]) : cfg.m[cs[i]]; if (id != null) ids.push(id, 0); }
    ids.push(cfg.m['$']);
    const f = {input: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]), input_lengths: new ort.Tensor('int64', BigInt64Array.of(BigInt(ids.length)), [1]), scales: new ort.Tensor('float32', Float32Array.of(cfg.inf.noise_scale, cfg.inf.length_scale / rate, cfg.inf.noise_w), [3])};
    if (cfg.n > 1) f.sid = new ort.Tensor('int64', BigInt64Array.of(BigInt(cfg.sid || 0)), [1]);
    const r = await s.run(f); out.push(Object.values(r)[0].data, new Float32Array(p === ',' ? 2500 : 5000));
  }
  const pcm = new Float32Array(out.reduce((n, a) => n + a.length, 0)); let o = 0, top = .01;
  for (const a of out) { pcm.set(a, o); o += a.length; }
  for (const v of pcm) top = Math.max(top, Math.abs(v));
  for (let i = 0; i < pcm.length; i++) pcm[i] *= .9 / top;
  return {pcm, sr: 22050};
};
onmessage = async ({data: d}) => {
  try {
    if (d.sid != null) (await natural(d.lang)).cfg.sid = d.sid;
    if (d.get) { await natural(d.get); return; }
    const r = await (d.nice ? nice : plain)(d.text, d.lang, d.rate);
    postMessage({id: d.id, ...r}, [r.pcm.buffer]);
  } catch (e) { postMessage({id: d.id, load: d.get, err: String(e?.message || e)}); }
};
