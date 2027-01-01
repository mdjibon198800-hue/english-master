'use strict';
// মঞ্চ বিভাগ: ৮টা ক্যাটাগরি, ৬০ দিনের কোর্স, কোচ ও দর্শক। app.js থেকে দরকারি জিনিস নেয়
const initStage = A => {
const {$, esc, bnNum, shuffle, svg, P, I, S, save, markDay, toast, speak, listen, stopAll, onStop, check, clean, page, row, tile, onGo, enter, back, reset, show, SR, MIC_ERR} = A;
Object.assign(P, {
  mouth: '<path d="M3 12c4-6 7-5 9-3 2-2 5-3 9 3-3 5-6 6-9 6s-6-1-9-6zM3 12h18"/>', heart: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
  mind: '<path d="M9 21v-3H7a2 2 0 0 1-2-2v-2l-2-1 2-4a7 7 0 1 1 12 5v7"/><path d="M12 7v4M10 9h4"/>', ask: '<path d="M4 5h16v11H11l-4 4v-4H4z"/><path d="M10 8.500a2 2 0 1 1 2 2.500M12 13.500v.01"/>',
  stage: '<path d="M4 20h16M7 20v-4h10v4M12 4v6M9 7a3 3 0 0 0 6 0M12 10v6"/><rect x="10" y="2" width="4" height="6" rx="2"/>', play: '<path d="M8 5l11 7-11 7z"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>', people: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a6 6 0 0 1 4 6"/>'
});
for (const k of ['stage', 'play', 'stop']) I[k] = svg(P[k]);
const M = S.m = {d: {}, p: {}, t: {}, l: {}, ex: {}, name: '', date: '', sec: 0, ...S.m};
const say = (t, r = .9) => speak(t.replace(/\[|\]/g, ''), 'bn-BD', r);

// ---------- পাঠ পড়া ----------
const CAT = {}; STAGE_CAT.forEach(([id, n, d, i]) => CAT[id] = {id, n, d, i, L: []});
let cat, les;
for (const line of STAGE.join('\n').split('\n')) {
  const k = line[0], v = line.slice(2).split('|');
  if (k === '#') cat = CAT[v[0]];
  else if (k === '@') cat.L.push(les = {id: cat.id + cat.L.length, cat, n: cat.L.length + 1, t: v[0], why: v[1], pts: [], bad: null, ex: [], do: [], g: ''});
  else if (k === '+') les.pts.push(v);
  else if (k === '-') les.bad = v;
  else if (k === 'e') les.ex.push(v);
  else if (k === 'g') les.g = v[0];
  else if (k === 'r') les.do.push({k, t: v[0]});
  else if (k === 'p') les.do.push({k, w: v[0].split(';').map(x => x.split(','))});
  else if (k === 'h') les.do.push({k, w: v[0].split(';').map(x => x.split('='))});
  else if (k === 't') les.do.push({k, t: v[0], h: v[1].split(';'), s: +v[2]});
  else if (k === 's') les.do.push({k: 't', lvl: +v[0], t: v[1], h: v[2].split(';'), s: +v[3]});
  else if (k === 'c') les.do.push({k, q: v[0], o: v.slice(1, 4), why: v[4], say: v[5]});
  else if (k === 'x') les.do.push({k, who: v[0]});
}
const EX = CAT.jor.L.flatMap(l => l.ex), CASES = [...CAT.psy.L, ...CAT.ask.L].flatMap(l => l.do.filter(x => x.k === 'c'));
const LES = {}; Object.values(CAT).forEach(c => c.L.forEach(l => LES[l.id] = l));
// প্রতি ১০ দিনে ৯টা পাঠ ও ১টা পরীক্ষা
const DAYS = []; STAGE_BLOCK.forEach(([, cs], b) => {
  const ls = cs.length < 2 ? CAT[cs[0]].L.slice(0, 9) : [...CAT[cs[0]].L.slice(0, 9 - CAT[cs[1]].L.length), ...CAT[cs[1]].L];
  ls.forEach((l, i) => { DAYS[b * 10 + i + 1] = l; l.day = b * 10 + i + 1; });
});
const TOTAL = 60, isEx = n => n % 10 === 0, done = n => !!(isEx(n) ? M.ex[n] : M.d[n]), open = n => n === 1 || done(n - 1);
const now = () => { for (let n = 1; n <= TOTAL; n++) if (!done(n)) return n; return 0; };

// ---------- রেকর্ড রাখা: শুধু এই ফোনে ----------
const db = (mode, f) => new Promise((yes, no) => { const o = indexedDB.open('em-stage', 1); o.onupgradeneeded = () => o.result.createObjectStore('rec'); o.onerror = () => no(o.error); o.onsuccess = () => { const t = o.result.transaction('rec', mode), r = f(t.objectStore('rec')); t.oncomplete = () => { yes(r.result); o.result.close(); }; t.onerror = t.onabort = () => no(t.error); }; });
const putRec = (k, blob, sec) => db('readwrite', s => s.put({blob, sec, at: Date.now()}, k)).then(() => true).catch(() => { toast('রেকর্ডটা জমা রাখা গেল না। ফোনে জায়গা কম থাকতে পারে।'); return false; });
const getRec = k => db('readonly', s => s.get(k)).catch(() => null);
const urls = [], urlOf = b => { const u = URL.createObjectURL(b); urls.push(u); return u; };

// ---------- দর্শক আর হাততালি ----------
let actx;
const clap = (big = 1) => {
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)(); actx.resume();
    const sec = 3.2, n = actx.sampleRate * sec, b = actx.createBuffer(1, n, actx.sampleRate), d = b.getChannelData(0), hits = 30 + big * 260;
    for (let i = 0; i < hits; i++) { const at = Math.random() * (sec - .1) * actx.sampleRate | 0, len = (.006 + Math.random() * .014) * actx.sampleRate | 0, a = .15 + Math.random() * .3; for (let j = 0; j < len * 4 && at + j < n; j++) d[at + j] += (Math.random() * 2 - 1) * a * Math.exp(-j / len); }
    const s = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .6;
    g.gain.setValueAtTime(0, actx.currentTime); g.gain.linearRampToValueAtTime(.5, actx.currentTime + .3); g.gain.setValueAtTime(.5, actx.currentTime + 1.9); g.gain.linearRampToValueAtTime(0, actx.currentTime + sec);
    s.connect(f).connect(g).connect(actx.destination); s.start(); cleanup.push(() => { try { s.stop(); } catch {} });
  } catch {}
};
// একেকজন দর্শকের ছবি একবার আঁকা থাকে, পরে শুধু বসানো হয়
const SHIRT = ['#3b57d9', '#6d3fd0', '#2f8fd6', '#4a4fb8', '#8a5be0', '#2b6fc4', '#5566e0'], person = [];
const people = () => {
  if (person.length) return person;
  for (let v = 0; v < 14; v++) {
    const c = document.createElement('canvas'), g = c.getContext('2d'), kind = v % 5, face = ['#9fb0ee', '#8b9de6', '#b3bff2'][v % 3], hair = ['#0b123f', '#131a52', '#1a1450'][v % 3]; c.width = 300; c.height = 360;
    const E = (x, y, a, b, f, r = 0, s = 0, e = 7) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, a, b, r, s, e); g.fill(); };
    const body = g.createLinearGradient(0, 190, 0, 360); body.addColorStop(0, SHIRT[v % 7]); body.addColorStop(1, '#0d1550');
    if (kind === 1) { E(150, 112, 70, 92, hair); g.fillStyle = hair; g.fillRect(82, 110, 136, 110); } // লম্বা চুল
    g.fillStyle = body; g.beginPath(); g.moveTo(22, 360); g.bezierCurveTo(22, 238, 70, 222, 118, 210); g.lineTo(182, 210); g.bezierCurveTo(230, 222, 278, 238, 278, 360); g.fill();
    g.fillStyle = face; g.fillRect(128, 160, 44, 50); g.beginPath(); g.ellipse(150, 210, 30, 18, 0, 0, Math.PI); g.fill();
    g.fillStyle = '#0a114540'; g.beginPath(); g.ellipse(150, 176, 30, 16, 0, 0, 7); g.fill();
    if (kind !== 3) { E(93, 120, 9, 15, face); E(207, 120, 9, 15, face); }
    E(150, 116, 56, 68, face);
    if (kind === 3) { // ওড়না
      g.fillStyle = SHIRT[(v + 3) % 7]; g.beginPath(); g.ellipse(150, 118, 78, 94, 0, 0, 7); g.ellipse(150, 124, 47, 58, 0, 0, 7, true); g.fill('evenodd'); g.beginPath(); g.moveTo(80, 160); g.bezierCurveTo(70, 250, 230, 250, 220, 160); g.bezierCurveTo(200, 205, 100, 205, 80, 160); g.fill();
    } else { g.fillStyle = hair; g.beginPath(); g.moveTo(92, 118); g.bezierCurveTo(80, 20, 220, 20, 208, 118); g.bezierCurveTo(200, 84, kind === 2 ? 180 : 170, 74, kind === 4 ? 110 : 140, 78); g.bezierCurveTo(112, 80, 98, 92, 92, 118); g.fill(); }
    g.strokeStyle = hair; g.lineWidth = 5; g.lineCap = 'round'; for (const e of [-1, 1]) { g.beginPath(); g.moveTo(150 + e * 15, 101); g.lineTo(150 + e * 33, 102); g.stroke(); E(150 + e * 23, 117, 5.5, 6.5, '#0b123f'); }
    if (v % 7 === 2) { g.lineWidth = 4; for (const e of [-1, 1]) { g.beginPath(); g.arc(150 + e * 23, 117, 16, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(143, 116); g.lineTo(157, 116); g.stroke(); }
    g.strokeStyle = '#56639f'; g.lineWidth = 4; g.beginPath(); g.moveTo(150, 124); g.quadraticCurveTo(156, 138, 147, 140); g.stroke(); g.strokeStyle = '#4a2f86'; g.lineWidth = 5; g.beginPath(); g.arc(150, 142, 18, .5, Math.PI - .5); g.stroke();
    person.push(c);
  }
  return person;
};
const crowd = (cv, n) => {
  const g = cv.getContext('2d'), W = cv.width = 1000, H = cv.height = 620, ps = people(), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // প্রতি সারি: কয়জন, মাপ, কোন উচ্চতায়
  const rows = n === 1 ? [[1, 1.25, 150]] : n === 5 ? [[2, .72, 190], [3, .95, 275]] : n === 50 ? [[14, .24, 225], [12, .3, 262], [10, .38, 308], [8, .5, 365], [6, .68, 430]] : Array.from({length: 15}, (_, i) => [Math.round(74 - i * 4.6), .045 + i * i * .0022, 205 + i * i * 1.45]);
  const heads = rows.flatMap(([c, s, y], r) => Array.from({length: c}, (_, i) => ({i: (r * 5 + i * 3 + (i * i) % 7) % ps.length, x: W * (i + .5 + (c > 1 && n !== 5 ? (r % 2 ? .2 : -.2) : 0)) / c + (Math.random() - .5) * 26 * s, y: y + Math.random() * 16 * s, s, p: Math.random() * 6.28})));
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#060A2E'); bg.addColorStop(.4, '#17248f'); bg.addColorStop(1, '#070C36');
  const fog = rows.map(() => 'rgba(13,21,90,.16)');
  const draw = t => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    let k = 0; rows.forEach(([c], r) => { for (let i = 0; i < c; i++) { const h = heads[k++], w = 300 * h.s, x = h.x + Math.sin(t / 1500 + h.p) * 7 * h.s, y = h.y + Math.cos(t / 2100 + h.p) * 4 * h.s; g.drawImage(ps[h.i], x - w / 2, y, w, 360 * h.s); } if (r < rows.length - 1) { g.fillStyle = fog[r]; g.fillRect(0, 0, W, H); } });
    g.globalCompositeOperation = 'lighter';
    [[.08, '#12B0FF'], [.5, '#5CD6FF'], [.92, '#8B1CF5']].forEach(([x, c], i) => { const a = W * x, b = W * (.5 + (x - .5) * .5) + Math.sin(t / 2600 + i * 2) * 110, l = g.createLinearGradient(a, 0, b, H); l.addColorStop(0, c + '66'); l.addColorStop(.75, c + '12'); l.addColorStop(1, c + '00'); g.fillStyle = l; g.beginPath(); g.moveTo(a - 6, 0); g.lineTo(a + 6, 0); g.lineTo(b + 190, H); g.lineTo(b - 190, H); g.fill(); });
    g.globalCompositeOperation = 'source-over';
  };
  draw(0); if (still) return;
  let last = 0, id = requestAnimationFrame(function f(t) { if (!cv.isConnected) return; if (t - last > 50) { last = t; draw(t); } id = requestAnimationFrame(f); });
  cleanup.push(() => cancelAnimationFrame(id));
};

// ---------- চলমান জিনিস থামানো ----------
let cleanup = [];
const wipe = () => { const c = cleanup; cleanup = []; c.forEach(f => f()); };
onStop.push(wipe);
const mmss = s => bnNum(Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'));
const LVL = {1: '১ জন', 5: '৫ জন', 50: '৫০ জন', 1000: '১০০০ জন'};

// ---------- কথা বলার ঘর: রেকর্ড, শব্দ গোনা বা মাইক ছাড়া ----------
const FILL = ['মানে', 'ইয়ে', 'আসলে', 'তারপরে', 'উম', 'এ্যা', 'অ্যা'].map(clean);
const analyse = lv => { // প্রতি ১০০ মিলিসেকেন্ডে আওয়াজের মাপ থেকে কথা ও চুপ থাকা আলাদা করে
  const s = [...lv].sort((a, b) => a - b), q = p => s[Math.floor((s.length - 1) * p)] || 0, th = Math.max(.006, Math.min(q(.15) * 2.5, q(.95) * .3));
  let voiced = 0, run = 0, pauses = 0, long = 0, began = false;
  for (const v of lv) { if (v > th) { if (began && run >= 15) { pauses++; long = Math.max(long, run); } run = 0; began = true; voiced++; } else run++; }
  const loud = lv.filter(v => v > th), avg = loud.reduce((a, b) => a + b, 0) / (loud.length || 1), sd = Math.sqrt(loud.reduce((a, b) => a + (b - avg) ** 2, 0) / (loud.length || 1));
  return {heard: q(.95) > .008 && voiced > 10, ratio: voiced / (lv.length || 1), pauses, long: long / 10, vary: avg ? sd / avg : 0, soft: avg < .02};
};
const talkRoom = (o, fin) => { // o: t,h,s,text,lvl,key,exam,prog
  wipe();
  page('', `${o.lvl ? `<div class="hall"><canvas id="hall" role="img" aria-label="সামনে ${LVL[o.lvl]} দর্শক"></canvas><span>${LVL[o.lvl]} দর্শক</span></div>` : ''}<p class="kick">${o.exam ? 'পরীক্ষা' : 'মুখে বলুন'}</p><h2 class="ask">${o.t}</h2>${o.text ? `<p class="script" lang="${o.en ? 'en' : 'bn'}">${esc(o.text)}</p>` : ''}${o.h?.length ? `<ul class="ticks">${o.h.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<div id="out"></div>`,
    `<div id="ctl"></div>`, o.prog ?? 0);
  if (o.lvl) crowd($('hall'), o.lvl);
  const need = o.s, idle = () => {
    $('ctl').innerHTML = `<p class="note mid">লক্ষ্য: ${mmss(need)} মিনিট</p><button class="mic wide" id="r1">${I.mic}<span>রেকর্ড করে বলুন</span></button><div class="bar"><button class="btn alt sm grow" id="r2">কোচ শব্দ গুনুক</button><button class="btn alt sm grow" id="r3">মাইক ছাড়া</button></div>${o.exam ? '' : '<button class="btn alt wide" id="sk">এখন বাদ দিন</button>'}`;
    $('r1').onclick = recMode; $('r2').onclick = cntMode; $('r3').onclick = () => live(() => ({self: true}), () => {}); if ($('sk')) $('sk').onclick = () => { stopAll(); fin(null); };
  };
  const live = (stop, tick) => { // চলার সময়ের পর্দা
    let ended = false; const t0 = Date.now(); if (o.lvl) $('hall').scrollIntoView({block: 'start'});
    $('out').innerHTML = '';
    $('ctl').innerHTML = `<div class="clock"><b id="tm">০:০০</b><div class="lv"><i id="lv"></i></div></div><p class="note mid" id="lh">বলুন, তাড়া নেই।</p><button class="btn wide" id="end">${I.stop} শেষ করুন</button>`;
    const iv = setInterval(() => { const s = (Date.now() - t0) / 1000; $('tm').textContent = mmss(s); tick(); if (s >= need && !$('tm').className) { $('tm').className = 'g'; $('lh').textContent = 'লক্ষ্য পূরণ! চাইলে আরও বলুন।'; } if (s > Math.max(600, need * 2)) end(); }, 100);
    const end = async () => { if (ended) return; ended = true; clearInterval(iv); const sec = (Date.now() - t0) / 1000, r = await stop(); if ($('ctl')) result(sec, r || {}); };
    $('end').onclick = end; cleanup.push(() => { ended = true; clearInterval(iv); });
  };
  const recMode = async () => {
    const gone = {v: false}; stopAll(); if (o.lvl) crowd($('hall'), o.lvl); cleanup.push(() => gone.v = true); $('r1').disabled = true;
    let st; try { st = await navigator.mediaDevices.getUserMedia({audio: true}); } catch { if (gone.v) return; toast('মাইক চালু করা গেল না। ফোনের সেটিংসে মাইকের অনুমতি দিন, অথবা "মাইক ছাড়া" চাপুন।'); $('r1').disabled = false; return; }
    const off = () => st.getTracks().forEach(t => t.stop()); if (gone.v) return off();
    try {
      const r = new MediaRecorder(st, {audioBitsPerSecond: 32000}), ch = [], lv = []; r.ondataavailable = e => e.data.size && ch.push(e.data);
      actx ||= new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); const an = actx.createAnalyser(), ms = actx.createMediaStreamSource(st); an.fftSize = 2048; ms.connect(an); const buf = new Float32Array(2048);
      cleanup.push(() => { if (r.state !== 'inactive') r.stop(); off(); ms.disconnect(); }); r.start(1000);
      live(() => new Promise(y => { r.onstop = () => { off(); ms.disconnect(); y({blob: new Blob(ch, {type: r.mimeType}), ...analyse(lv)}); }; r.stop(); }),
        () => { an.getFloatTimeDomainData(buf); let s = 0; for (const x of buf) s += x * x; const v = Math.sqrt(s / buf.length); lv.push(v); $('lv').style.width = Math.min(100, v * 700) + '%'; });
    } catch { off(); toast('এই ব্রাউজারে রেকর্ড চলে না। "মাইক ছাড়া" দিয়ে করুন।'); $('r1').disabled = false; }
  };
  const cntMode = () => {
    if (!SR) { toast('এই ব্রাউজারে কথা চেনা যায় না। "রেকর্ড করে বলুন" চাপুন।'); return; }
    stopAll(); if (o.lvl) crowd($('hall'), o.lvl);
    let on = true, all = '', cur = '', r, err = '';
    const go = () => { r = new SR(); r.lang = o.en ? 'en-US' : 'bn-BD'; r.interimResults = true; r.onresult = e => cur = [...e.results].map(x => x[0].transcript).join(' '); r.onerror = e => { if (!['no-speech', 'aborted'].includes(e.error)) { err = e.error; on = false; } }; r.onend = () => { all += ' ' + cur; cur = ''; if (on) setTimeout(() => { if (on) go(); }, 120); else if (err && $('lh')) { toast(MIC_ERR[err] || 'কথা চেনা যাচ্ছে না।'); $('end')?.click(); } }; try { r.start(); } catch { on = false; } };
    cleanup.push(() => { on = false; try { r.abort(); } catch {} }); go();
    live(() => { on = false; try { r.stop(); } catch {} return new Promise(y => setTimeout(() => y({said: (all + ' ' + cur).trim(), err}), 700)); }, () => { const t = (all + ' ' + cur).trim(); if (t) $('lh').textContent = '… ' + t.split(' ').slice(-7).join(' '); });
  };
  const result = async (sec, r) => {
    const box = [], tip = [], m = (a, b) => box.push(`<div><small>${a}</small><b>${b}</b></div>`);
    let ok = sec >= need * .9; m('সময়', mmss(sec));
    if (r.blob) {
      if (!r.heard) { ok = false; tip.push('আওয়াজ প্রায় শোনা যায়নি। ফোন কাছে এনে আবার বলুন।'); }
      else {
        m('কথা বলেছেন', bnNum(Math.round(r.ratio * 100)) + '%'); m('লম্বা থামা', bnNum(r.pauses) + ' বার'); if (r.ratio < .3) ok = false;
        if (r.soft) tip.push('আওয়াজ একটু আস্তে ছিল। পেটে দম নিয়ে আরেকটু জোরে বলুন।');
        if (r.pauses > sec / 12) tip.push('অনেকবার থেমেছেন। বলার আগে তিনটা মূল শব্দ মনে মনে সাজিয়ে নিন।'); else if (!r.pauses && sec > 40) tip.push('একবারও থামেননি। মূল কথার পরে এক-দুই সেকেন্ড থামলে বুঝতে সহজ হয়।'); else tip.push('থামার মাত্রা ভালো ছিল।');
        if (r.vary < .45) tip.push('গলা প্রায় এক রকম ছিল। দরকারি শব্দে একটু জোর দিন।');
      }
    } else if (r.said != null) {
      const w = clean(r.said).split(' ').filter(Boolean), wpm = Math.round(w.length / (sec / 60)), f = FILL.map(x => [x, w.filter(y => y === x).length]).filter(x => x[1]);
      if (w.length < 5) { ok = false; tip.push('কোচ কথা ধরতে পারেনি। ইন্টারনেট দেখে আবার চেষ্টা করুন, অথবা রেকর্ড করে বলুন।'); }
      else {
        m('শব্দ', bnNum(w.length)); m('মিনিটে', bnNum(wpm) + ' শব্দ'); if (wpm < 30) ok = false;
        tip.push(wpm > 160 ? 'একটু দ্রুত বলছেন। বাক্যের শেষে শ্বাস নিন।' : wpm < 80 ? 'গতি ধীর, অথবা কোচ সব শব্দ ধরতে পারেনি।' : 'গতি আরামদায়ক।');
        if (f.length) tip.push('বারবার এসেছে: ' + f.map(([a, n]) => `"${a}" ${bnNum(n)} বার`).join(', ') + '। এর বদলে একটু চুপ থাকুন।'); else if (!o.en) tip.push('"মানে", "ইয়ে" ধরা পড়েনি। ভালো!');
        if (o.text) { const c = check(o.text, r.said); m('লেখার সাথে মিল', bnNum(c.pc) + '%'); }
      }
    } else tip.push('নিজে নিজে বিচার করুন: পুরোটা জোরে বলেছেন? শেষ পর্যন্ত গেছেন?');
    if (sec < need * .9) tip.push(`লক্ষ্য ছিল ${mmss(need)}। আরেকবার বললে বেশি কথা আসবে।`);
    M.sec += Math.min(sec, 600); save();
    if (r.blob && o.key && ok) await putRec(o.key, r.blob, sec);
    if (!$('ctl')) return;
    if (o.lvl && ok) clap(o.lvl > 50 ? 3 : o.lvl > 5 ? 1.4 : .3);
    $('out').innerHTML = `<div class="card out">${box.join('')}</div>${r.blob ? `<audio controls src="${urlOf(r.blob)}"></audio>` : ''}<ul class="ticks">${tip.map(x => `<li>${x}</li>`).join('')}</ul>${o.exam && ok ? `<div class="card"><b>নিজেকে নিজে দেখুন</b>${['শেষ পর্যন্ত থেমে যাইনি', 'শব্দগুলো পরিষ্কার ছিল', 'মূল কথাটা বোঝা গেছে'].map(x => `<label class="chk self"><input type="checkbox"><span>${x}</span></label>`).join('')}</div>` : ''}`;
    $('ctl').innerHTML = `${ok || !o.exam ? `<button class="btn wide" id="nx">${o.exam ? 'পরীক্ষা জমা দিন' : 'পরেরটা'}</button>` : ''}<button class="btn alt wide" id="ag">আবার বলি</button>`;
    if ($('nx')) $('nx').onclick = () => { stopAll(); fin({ok, sec}); }; $('ag').onclick = () => { stopAll(); talkRoom(o, fin); }; $('out').scrollIntoView({block: 'nearest'});
  };
  idle();
};

// ---------- এক এক করে ধাপ ----------
const run = (q, fin) => {
  let i = -1;
  const next = () => { stopAll(); i++; const s = q[i]; if (!s) return fin(); const prog = i / q.length * 100; STEP[s.k](s, next, prog); };
  next();
};
const NX = t => `<button class="btn wide" id="nx">${t}</button>`;
const STEP = {
  intro(s, next, prog) { page('', `<p class="kick">${s.kick}</p><h1 class="big">${s.t}</h1><p>${s.d}</p>`, NX('শুরু করুন'), prog); $('nx').onclick = next; },
  e(s, next, prog) {
    const [t, how, sec] = s.e, C = 2 * Math.PI * 54; let left = +sec, iv;
    page('', `<p class="kick">মুখের ব্যায়াম</p><h1 class="big">${t}</h1><p class="how">${how}</p><svg class="timer" viewBox="0 0 120 120" role="timer" aria-label="${bnNum(sec)} সেকেন্ড"><circle cx="60" cy="60" r="54"/><circle class="v" id="tr" cx="60" cy="60" r="54" stroke-dasharray="${C}"/><text id="tt" x="60" y="71">${bnNum(sec)}</text></svg>`, `<button class="btn wide" id="go">${I.play} সময় শুরু</button><button class="btn alt wide" id="nx">পরেরটা</button>`, prog);
    say(how); $('nx').onclick = next;
    $('go').onclick = () => { if (iv) return; stopAll(); $('go').hidden = true; iv = setInterval(() => { left--; $('tt').textContent = bnNum(left); $('tr').style.strokeDashoffset = C * (1 - left / sec); if (left <= 0) { clearInterval(iv); $('tt').textContent = 'শেষ'; $('nx').className = 'btn wide'; navigator.vibrate?.(200); } }, 1000); cleanup.push(() => clearInterval(iv)); };
  },
  r(s, next, prog) {
    page('', `<p class="kick">${s.tw ? 'জিহ্বা জড়ানো বাক্য: ধীরে ৩ বার, তারপর দ্রুত ৩ বার' : 'শুনুন, তারপর জোরে বলুন'}</p><div class="card flash"><div class="en bnb">${s.t}</div><div class="bar"><button class="btn alt" id="p1">শুনুন</button><button class="btn alt" id="p2">ধীরে শুনুন</button></div></div><div class="res" id="res" aria-live="polite"></div>`, `<button class="mic wide" id="say">${I.mic}<span>এবার আপনি বলুন</span></button><button class="btn alt wide" id="own">নিজের কণ্ঠ রেকর্ড করে শুনুন</button>${NX('পরেরটা')}`, prog);
    $('p1').onclick = () => say(s.t); $('p2').onclick = () => say(s.t, .6); A.bindOwn($('own')); $('nx').onclick = next;
    $('say').onclick = () => listen('bn-BD', $('say'), (t, f) => { if (!$('res')) return; if (!f) { $('res').textContent = t; return; } const c = check(s.t, t); $('res').innerHTML = `${c.html}<br>${c.pc >= 80 ? 'পরিষ্কার শোনা গেছে!' : 'দাগ দেওয়া শব্দগুলো ধীরে আবার বলুন।'} মিল ${bnNum(c.pc)}%`; });
    say(s.t, .85);
  },
  p(s, next, prog) {
    page('', `<p class="kick">জোড়া শব্দ</p><h2 class="ask">পার্থক্যটা কানে ধরুন, তারপর বলুন</h2>${s.w.map(([a, b]) => `<div class="pair">${[a, b].map(x => `<button data-t="${x}">${x}${I.vol}</button>`).join('')}</div>`).join('')}<p class="note">কোচের কণ্ঠ মেশিনের, তাই কোনো জোড়ায় পার্থক্য কম লাগতে পারে। তখন জিহ্বা ও বাতাসের নিয়মটা মেনে বলুন।</p>`, `<button class="btn alt wide" id="own">নিজের কণ্ঠ রেকর্ড করে শুনুন</button>${NX('পরেরটা')}`, prog);
    $('v-run').onclick = e => { const b = e.target.closest('[data-t]'); if (b) say(b.dataset.t, .75); }; A.bindOwn($('own')); $('nx').onclick = next;
  },
  h(s, next, prog) {
    page('', `<p class="kick">কঠিন শব্দ</p><h2 class="ask">লেখা আর বলা মিলিয়ে দেখুন</h2>${s.w.map(([a, b]) => `<button class="row" data-t="${a}"><span><b class="e">${a}</b><small>বলতে হয়: ${b}</small></span><i class="play">${I.vol}</i></button>`).join('')}`, `<button class="btn alt wide" id="own">নিজের কণ্ঠ রেকর্ড করে শুনুন</button>${NX('পরেরটা')}`, prog);
    $('v-run').onclick = e => { const b = e.target.closest('[data-t]'); if (b) say(b.dataset.t, .75); }; A.bindOwn($('own')); $('nx').onclick = next;
  },
  t(s, next, prog) { talkRoom({...s, prog}, next); },
  c(s, next, prog) {
    page('', `<p class="kick">বাস্তব ঘটনা</p><h2 class="ask">${s.q}</h2><div id="os">${shuffle(s.o).map(o => `<button class="opt" data-o="${s.o.indexOf(o)}">${o}</button>`).join('')}</div><div id="why" aria-live="polite"></div>`, `<div class="res" id="res"></div><button class="mic wide" id="say" hidden>${I.mic}<span>কথাটা মুখে বলুন</span></button><button class="btn wide" id="nx" disabled>পরেরটা</button>`, prog);
    let over = false; $('nx').onclick = next;
    $('os').onclick = e => { const b = e.target.closest('[data-o]'); if (!b || over) return; over = true; const ok = b.dataset.o === '0'; if (!ok) b.classList.add('bad'); $('os').querySelector('[data-o="0"]').classList.add('ok'); s.hit?.(ok, s);
      $('why').innerHTML = `<div class="card"><b>${ok ? 'ভালো বেছেছেন' : 'এভাবে ভাবুন'}</b><p>${s.why}</p><button class="ans" id="ln"><span>${s.say}</span>${I.vol}</button></div>`; $('ln').onclick = () => say(s.say); $('nx').disabled = false; $('say').hidden = !!s.exam; say(s.why); $('why').scrollIntoView({block: 'nearest'}); };
    $('say').onclick = () => listen('bn-BD', $('say'), (t, f) => { if ($('res')) $('res').innerHTML = f ? `আপনি বলেছেন: ${esc(t)}` : esc(t); });
  },
  x(s, next, prog) { chat(s.who, {turns: 6, prog}, next); }
};

// ---------- প্রশ্ন করার প্র্যাকটিস: কোচ একেকজন মানুষ সাজে ----------
const N = s => s.normalize('NFC');
const OPEN = new RegExp(N('কেন|কীভাবে|কিভাবে|কেমন|কোথায়|কোথা|কখন|কবে|কোন|কাকে|কার |কী |কী$|কি কি|কী কী|কি হয়েছে|কি হলো|কি করলে|কি কারণে|কত|বলবেন|বলুন তো|বলো তো')), CLOSED = new RegExp(N('কি না$|কি$|তাই না$|ঠিক$| কি |নাকি')), KIND = new RegExp(N('দুঃখিত|বুঝতে পার|বুঝেছি|কষ্ট|শুনছি|শুনব|ধন্যবাদ|পাশে আছি|খারাপ লাগ|সাহায্য')), HARSH = new RegExp(N('কেন করেন ?ন|আপনার দোষ|তোমার দোষ|চুপ কর|বোকা|মাথা ঠান্ডা|বেতন কত|বিয়ে কর|এ আর এমন কী|কাঁদার কী|পাগল'));
const judge = t => {
  const q = / ?[?？]$/.test(t), s = clean(t);
  if (HARSH.test(s)) return [0, 'এটা শুনতে খোঁচা বা চাপ মনে হতে পারে। দোষ না দিয়ে "কী হলে ভালো হয়" ধরনের প্রশ্ন করুন।'];
  if (KIND.test(s) && OPEN.test(s)) return [2, 'দারুণ! আগে অনুভূতি মেনে নিয়ে তারপর প্রশ্ন করেছেন।'];
  if (KIND.test(s)) return [2, 'ভালো। এতে মানুষ বোঝে আপনি তার পাশে আছেন।'];
  if (OPEN.test(s)) return [2, 'খোলা প্রশ্ন। এতে মানুষ নিজের মতো বলতে পারে।'];
  if (CLOSED.test(s) || q) return [1, 'এটা হ্যাঁ বা না দিয়ে শেষ হয়ে যায়। কী, কেন, কেমন দিয়ে করলে বেশি কথা আসবে।'];
  return [0, 'নিজের কথা বলা ভালো। এবার তার উত্তর থেকে একটা প্রশ্ন করুন।'];
};
const chat = (id, o, fin) => {
  const who = PEOPLE[id], log = [{t: who.o}], used = new Set(); let fb = 0, turns = 0, good = 0;
  const draw = () => {
    page('', `<p class="kick">${o.exam ? 'পরীক্ষা' : 'আলাপ'}: ${who.n}</p><p class="note">${who.d} ${bnNum(turns)}/${bnNum(o.turns)}</p><div class="log" id="log">${log.map(m => m.me ? `<div class="line you">${esc(m.t)}</div><div class="fix ${m.g ? 'tip' : ''}"><small>${m.w}</small></div>` : `<div class="line">${m.t}</div>`).join('')}</div>`,
      `<div class="res" id="hint" aria-live="polite"></div><div class="mini two"><button id="t1">আবার শুনুন</button>${o.exam ? '' : '<button id="t3">একটা নমুনা প্রশ্ন</button>'}<button id="t4">${o.exam ? 'ছেড়ে দিন' : 'এখানেই শেষ'}</button></div><button class="mic wide" id="say">${I.mic}<span>চাপ দিয়ে বলুন</span></button><form class="type2" id="tf"><input type="text" id="tq" autocomplete="off" aria-label="বাংলায় লিখুন" placeholder="অথবা লিখুন"><button class="btn">পাঠান</button></form>`, o.prog ?? turns / o.turns * 100);
    $('t1').onclick = () => say(log.findLast(m => !m.me).t); if ($('t3')) $('t3').onclick = () => { $('hint').textContent = who.eg; say(who.eg); };
    $('t4').onclick = end;
    $('say').onclick = () => listen('bn-BD', $('say'), (t, f) => { if ($('hint')) { $('hint').textContent = t; if (f) reply(t); } });
    $('tf').onsubmit = e => { e.preventDefault(); const t = $('tq').value.trim(); if (t) reply(t); }; $('main').scrollTop = 1e6;
  };
  const reply = t => {
    const [g, w] = judge(t), s = clean(t), rep = used.has(s); stopAll(); turns++; if (g === 2 && !rep) good++; used.add(s); log.push({me: 1, t, g: g === 2 && !rep, w: rep ? 'এই কথাটা আগেই বলেছেন। তার শেষ উত্তর থেকে নতুন কিছু ধরুন।' : w});
    const hit = who.k.find(([k], i) => !used.has('#' + i) && new RegExp(N(k)).test(s)); let a;
    if (hit) { used.add('#' + who.k.indexOf(hit)); a = hit[1]; } else a = who.f[fb++ % who.f.length];
    log.push({t: a}); if (turns >= o.turns) { draw(); cleanup.push((x => () => clearTimeout(x))(setTimeout(end, 3500))); } else draw(); say(a);
  };
  const end = () => { stopAll(); if (o.exam) return fin({turns, good});
    page('', `<div class="score ok"><b>${bnNum(good)}</b><p>${bnNum(turns)} বার কথার মধ্যে ভালো প্রশ্ন বা সহানুভূতির কথা</p></div><p class="note mid">কোচ তৈরি উত্তর দেয় আর প্রশ্নের ধরন দেখে। আসল মানুষের সাথে করলে সবচেয়ে বেশি শিখবেন।</p>`, `<button class="btn wide" id="nx">চালিয়ে যান</button><button class="btn alt wide" id="ag">আবার আলাপ করি</button>`, o.prog); $('nx').onclick = () => fin(); $('ag').onclick = () => chat(id, o, fin); };
  draw(); say(who.o);
};

// ---------- পাঠের পাতা ----------
const lessonBody = l => `<p class="kick">${l.cat.n}</p><h1 class="big">${l.t}</h1><p class="why">${l.why}</p><div class="nums lis">${l.pts.map(([a, b]) => `<div><b>${a}</b><p>${b}</p><button class="play" data-t="${esc(a + '। ' + b)}" aria-label="শুনুন">${I.vol}</button></div>`).join('')}</div>${l.bad ? `<div class="versus"><div><small>এভাবে নয়</small><p>${l.bad[0]}</p></div><div class="y"><small>এভাবে</small><p>${l.bad[1]}</p></div></div>` : ''}`;
const bindT = () => $('v-run').onclick = e => { const b = e.target.closest('[data-t]'); if (b) say(b.dataset.t); };
const practice = l => [...l.ex.map(e => ({k: 'e', e})), ...l.do];
const readPage = (l, label, go) => { page(l.day ? 'দিন ' + bnNum(l.day) : 'বাড়তি পাঠ', lessonBody(l) + `<div class="card task"><b>আজকের বাস্তব কাজ</b><p>${l.g}</p></div>`, NX(label)); bindT(); $('nx').onclick = go; };
const finish = (t, d) => { stopAll(); page('', `<div class="score ok"><b>${svg(P.ok, 64)}</b><p>${t}</p></div><p class="mid">${d}</p>`, NX('চালিয়ে যান')); $('nx').onclick = back; };
const lessonPage = l => readPage(l, 'প্র্যাকটিস শুরু করুন', () => enter(() => run(practice(l), () => { M.l[l.id] = 1; markDay(); finish('পাঠ শেষ!', 'আজকের বাস্তব কাজটা করতে ভুলবেন না।'); })));

// ---------- একটা দিন ----------
const warm = n => { const e = [0, 1, 2].map(i => EX[(n * 3 + i) % EX.length]); return [...e.map(x => ({k: 'e', e: x})), {k: 'r', tw: 1, t: TWIST[n % TWIST.length]}]; };
const PARTS = n => { const l = DAYS[n]; return [['a', 'mouth', 'মুখ গরম করা', 'ছোট ৩টা ব্যায়াম ও একটা জড়ানো বাক্য'], ['b', 'bulb', 'আজকের পাঠ', l.t], ['c', 'mic', 'কোচের সাথে প্র্যাকটিস', n === 1 ? 'শেষে আপনার প্রথম রেকর্ড' : 'মুখে বলে বলে'], ['g', 'people', 'বাস্তবের কাজ', l.g]]; };
const dayPage = n => {
  const l = DAYS[n], ps = PARTS(n), ok = k => M.p[n + k], nx = ps.find(p => !ok(p[0]));
  page('দিন ' + bnNum(n), `<p class="kick">${l.cat.n}</p><h1 class="big">${l.t}</h1><div class="steps">${ps.map(p => row(p[0], svg(P[ok(p[0]) ? 'ok' : p[1]], 22), p[2], p[3], ok(p[0]) ? 'done' : '')).join('')}</div>${nx ? '' : `<div class="card win"><b>আজকের সব শেষ!</b><p>${isEx(n + 1) ? 'এবার পরীক্ষা। মুখ গরম করে নিয়ে শুরু করুন।' : 'কাল আবার আসুন। রোজ একটু করে করাই আসল।'}</p></div>`}`,
    nx ? `<button class="btn wide" data-go="${nx[0]}">${nx[2]}</button>` : `<button class="btn wide" data-go="next">${isEx(n + 1) ? 'পরীক্ষায় যান' : 'পরের দিন'}</button>`);
  onGo($('v-run'), g => {
    if (g === 'next') { reset(); return enter(isEx(n + 1) ? () => examPage(n + 1) : () => dayPage(n + 1)); }
    const fin = () => { M.p[n + g] = 1; if (['a', 'b', 'c', 'g'].every(ok)) { M.d[n] = 1; M.l[l.id] = 1; } markDay(); };
    if (g === 'a') enter(() => run(warm(n), () => { fin(); finish('মুখ তৈরি!', 'এবার আজকের পাঠে যান।'); }));
    if (g === 'b') enter(() => readPage(l, 'বুঝেছি', () => { fin(); back(); }));
    if (g === 'c') enter(() => run([...practice(l), ...(n === 1 ? [{k: 't', key: 'd1', t: 'নিজের পরিচয় দিন, যেমন পারেন', h: ['নাম ও এলাকা', 'কী করেন', 'কেন সুন্দর করে কথা বলতে চান'], s: 30}] : [])], () => { fin(); finish('প্র্যাকটিস শেষ!', n === 1 ? 'রেকর্ড করে থাকলে সেটা জমা আছে। ৬০ দিন পরে মিলিয়ে শুনবেন।' : 'এবার বাস্তবের ছোট কাজটা করুন।'); }));
    if (g === 'g') enter(() => { page('বাস্তবের কাজ', `<div class="hero"><p class="kick">আজ আসল মানুষের সাথে</p><h2>${l.g}</h2></div><p class="note">অ্যাপের প্র্যাকটিস মুখ খোলে, কিন্তু সাহস আসে আসল মানুষের সাথে বললে। ছোট করে হলেও করুন।</p>`, `<button class="btn wide" id="y1">করেছি</button><button class="btn alt wide" id="y2">আজ পারিনি, কাল করব</button>`); const end = d => { if (d) M.t[n] = 1; fin(); back(); }; $('y1').onclick = () => end(1); $('y2').onclick = () => end(0); });
  });
};

// ---------- পরীক্ষা ----------
const examPage = n => {
  const x = STAGE_EX[n], b = STAGE_BLOCK[n / 10 - 1];
  page('পরীক্ষা', `<div class="hero"><p class="kick">দিন ${bnNum(n)}: ${b[0]}</p><h2>${x.t}</h2><p>${M.ex[n] ? 'পাস করেছেন। চাইলে আবার দিতে পারেন।' : n === 60 ? 'এটাই শেষ ধাপ। পাস করলে সার্টিফিকেট।' : 'পাস করলে পরের ১০ দিন খুলবে।'}</p></div><ul class="ticks">${x.kind === 'talk' ? '<li>অন্তত লক্ষ্যের সময় পর্যন্ত বলতে হবে।</li><li>রেকর্ড করে দিলে সেটা আপনার ফোনে জমা থাকবে।</li><li>আগে মুখ গরম করে নিন, এক চুমুক পানি খান।</li>' : x.kind === 'case' ? '<li>প্রতিটা ঘটনায় সবচেয়ে ভালো কথাটা বাছুন।</li>' : '<li>খোলা প্রশ্ন আর সহানুভূতির কথা ভালো হিসেবে গোনা হবে।</li><li>মুখে বলুন, মাইক না চললে লিখুন।</li>'}</ul>${n === 60 ? `<label class="fld">সার্টিফিকেটে যে নাম থাকবে (ইংরেজিতে)<input type="text" id="cn" maxlength="40" autocomplete="name" value="${esc(M.name || S.c.name)}" placeholder="Your full name"></label>` : ''}`, `<button class="btn wide" id="go">পরীক্ষা শুরু</button>${n === 60 && M.ex[60] ? '<button class="btn alt wide" id="ct">সার্টিফিকেট দেখুন</button>' : ''}`);
  if ($('ct')) $('ct').onclick = () => enter(certPage);
  const end = (ok, d) => {
    stopAll(); if (ok) { M.ex[n] = 1; if (n === 60 && !M.date) M.date = new Date().toISOString().slice(0, 10); } markDay(); if (ok) clap(2);
    page('ফল', `<div class="score ${ok ? 'ok' : ''}"><b>${ok ? svg(P.ok, 64) : 'আরেকবার'}</b><p>${ok ? (n === 60 ? 'অভিনন্দন! দুই মাসের পথ শেষ করলেন।' : 'পাস করেছেন!') : 'এবার হয়নি, সমস্যা নেই।'}</p></div><p class="mid">${d}</p>`, ok ? NX(n === 60 ? 'সার্টিফিকেট নিন' : 'চালিয়ে যান') : `${NX('আবার দিন')}<button class="btn alt wide" id="bk">পাঠগুলো দেখে আসি</button>`);
    $('nx').onclick = () => { if (!ok) return back(); reset(); if (n === 60) enter(certPage); else show('stage'); }; if ($('bk')) $('bk').onclick = () => { const c = b[1][0]; reset(); enter(() => catPage(c)); };
  };
  $('go').onclick = () => {
    if (n === 60) { const v = $('cn').value.trim(); if (!v) { toast('আগে সার্টিফিকেটের জন্য নাম লিখুন।'); $('cn').focus(); return; } M.name = v; save(); }
    enter(() => {
      if (x.kind === 'talk') talkRoom({...x, exam: 1, key: 'd' + n}, r => end(r.ok, `${mmss(r.sec)} মিনিট বলেছেন।`));
      if (x.kind === 'case') { let hit = 0; run(shuffle(CASES).slice(0, 5).map(c => ({...c, exam: 1, hit: ok => hit += ok})), () => end(hit >= x.need, `৫টার মধ্যে ${bnNum(hit)}টা ঠিক হয়েছে।`)); }
      if (x.kind === 'ask') chat(shuffle(Object.keys(PEOPLE))[0], {turns: x.turns, exam: 1}, r => end(r.good >= x.need, `${bnNum(r.turns)} বার কথার মধ্যে ${bnNum(r.good)}টা ভালো ছিল, দরকার ${bnNum(x.need)}টা।`));
    });
  };
};
const certPage = () => A.certView({name: M.name, date: M.date, lines: ['for completing the 2-Month Public Speaking Course', 'and all 6 stage tests, including a 5-minute speech.'], file: 'Public-Speaking-Certificate.png', note: 'এটা English Master অ্যাপের মঞ্চ কোর্স শেষ করার সার্টিফিকেট। সরকারি সনদ নয়।'});

// ---------- ক্যাটাগরি, বক্তৃতা, রেকর্ড ----------
const catPage = id => {
  const c = CAT[id], x = {jor: [['warm', 'play', '৫ মিনিটের মুখের রুটিন', 'সব ব্যায়াম একটার পর একটা'], ['tw', 'redo', 'জিহ্বা জড়ানো বাক্য', bnNum(TWIST.length) + 'টা বাক্য']], ask: Object.entries(PEOPLE).map(([k, p]) => ['x' + k, 'ask', 'আলাপ: ' + p.n, p.d]), pres: [['hall', 'people', 'মঞ্চে উঠুন', 'দর্শক বেছে যেকোনো বিষয়ে বলুন'], ['sp', 'doc', 'তৈরি বক্তৃতা', 'বাংলা ও ইংরেজিতে ৫ রকম']], psy: [['cs', 'mind', 'বাস্তব ঘটনা', 'এলোমেলো ৫টা ঘটনা']]}[id] || [];
  page(c.n, `<p class="note">${c.d}</p>${x.length ? '<h2 class="t">প্র্যাকটিস</h2>' + x.map(r => row(r[0], svg(P[r[1]], 22), r[2], r[3])).join('') : ''}<h2 class="t">পাঠ</h2>${c.L.map((l, i) => row('l' + i, M.l[l.id] ? svg(P.ok, 22) : bnNum(i + 1), l.t, l.why, M.l[l.id] ? 'done' : '')).join('')}${id === 'jor' ? '<p class="card alert">' + svg(P.warn, 24) + '<span>ছোটবেলা থেকে তোতলামি থাকলে বা হঠাৎ কথা জড়িয়ে গেলে শুধু অ্যাপে ভরসা করবেন না। স্পিচ থেরাপিস্ট বা ডাক্তার দেখান।</span></p>' : ''}${id === 'fear' ? '<p class="card alert">' + svg(P.warn, 24) + '<span>ভয়ে যদি রোজকার কাজ, পড়া বা চাকরি আটকে যায়, একজন মনোচিকিৎসক বা কাউন্সেলরের সাথে কথা বলুন। এটা সাধারণ ব্যাপার, লজ্জার নয়।</span></p>' : ''}`);
  const over = () => finish('দারুণ!', 'রোজ একটু করে করলে সবচেয়ে বেশি কাজ হয়।');
  onGo($('v-run'), g => {
    if (g === 'hall') return enter(hallPage); if (g === 'sp') return enter(speechList);
    if (g === 'warm') return enter(() => run([...EX.slice(0, 8).map(e => ({k: 'e', e}))], over));
    if (g === 'tw') return enter(() => run(shuffle(TWIST).slice(0, 8).map(t => ({k: 'r', tw: 1, t})), over));
    if (g === 'cs') return enter(() => run(shuffle(CASES).slice(0, 5), over));
    if (g[0] === 'x') return enter(() => chat(g.slice(1), {turns: 8}, over));
    enter(() => lessonPage(c.L[+g.slice(1)]));
  });
};
const hallPage = () => {
  page('মঞ্চে উঠুন', `<label class="fld">কী নিয়ে বলবেন<input type="text" id="ht" maxlength="80" placeholder="যেমন: আমার গ্রাম"></label><h2 class="t">সামনে কতজন?</h2><div class="tiles">${Object.entries(LVL).map(([k, n]) => tile(k, k === '1' ? 'owner' : 'people', n, {1: 'শুরু করার জন্য', 5: 'ক্লাস বা মিটিং', 50: 'হলরুম', 1000: 'বড় মঞ্চ'}[k])).join('')}</div>`);
  onGo($('v-run'), g => { const t = $('ht').value.trim() || 'নিজের পছন্দের যেকোনো বিষয়ে বলুন'; enter(() => talkRoom({t: esc(t), h: ['সালাম ও শুরু', 'তিনটা কথা', 'শেষ কথা ও ধন্যবাদ'], s: 60, lvl: +g}, () => finish('মঞ্চ থেকে নামলেন!', 'পরেরবার আরেকটু বড় দর্শক বেছে দেখুন।'))); });
};
const speechList = () => { page('তৈরি বক্তৃতা', '<p class="note">[ ] চিহ্নের জায়গায় নিজের তথ্য বসিয়ে বলুন।</p>' + SPEECH.map((s, i) => row(i, svg(P.doc, 22), s[0], 'বাংলা ও ইংরেজি')).join('')); onGo($('v-run'), i => enter(() => speechPage(SPEECH[i], 1))); };
const speechPage = (s, k) => {
  page(s[0], `<div class="bar seg"><button class="btn sm ${k === 1 ? '' : 'alt'}" id="k1">বাংলা</button><button class="btn sm ${k === 2 ? '' : 'alt'}" id="k2">English</button></div><div class="card script" lang="${k === 1 ? 'bn' : 'en'}">${esc(s[k])}</div>`, `<button class="btn wide" id="pr">মঞ্চে দাঁড়িয়ে বলি</button><button class="btn alt wide" id="ls">শুনুন</button>`);
  $('k1').onclick = () => { stopAll(); speechPage(s, 1); }; $('k2').onclick = () => { stopAll(); speechPage(s, 2); };
  $('ls').onclick = () => k === 1 ? say(s[1]) : speak(s[2].replace(/\[|\]/g, ''), 'en-US', .9);
  $('pr').onclick = () => enter(() => talkRoom({t: s[0], text: s[k], en: k === 2, h: [], s: 45, lvl: 50}, () => finish('সুন্দর!', 'কাগজ কম দেখে আরেকবার বলুন।')));
};
const recPage = async () => {
  page('আমার রেকর্ড', '<p class="note">খুঁজছি…</p>');
  const ks = ['d1', 'd10', 'd20', 'd30', 'd60'], rs = await Promise.all(ks.map(getRec)); if (!document.querySelector('#v-run .ptop h2')?.textContent.includes('আমার রেকর্ড')) return;
  const it = ks.map((k, i) => ({k, n: +k.slice(1), r: rs[i]})).filter(x => x.r);
  $('v-run').querySelector('.pbody').innerHTML = it.length ? `<p>প্রথম দিনেরটা আর শেষেরটা পরপর শুনুন। উন্নতিটা কানেই ধরা পড়বে।</p>${it.map(x => `<div class="card"><b>দিন ${bnNum(x.n)}</b><small class="dim"> · ${mmss(x.r.sec)} মিনিট · ${new Date(x.r.at).toLocaleDateString('bn-BD')}</small><audio controls src="${urlOf(x.r.blob)}"></audio><button class="btn alt sm" data-del="${x.k}">মুছে ফেলুন</button></div>`).join('')}<p class="note">রেকর্ড শুধু এই ফোনে থাকে, কোথাও পাঠানো হয় না।</p>` : '<p class="card">এখনো কোনো রেকর্ড জমা নেই। প্রথম দিনের প্র্যাকটিসের শেষে "রেকর্ড করে বলুন" চাপলে এখানে জমা হবে।</p>';
  $('v-run').onclick = async e => { const b = e.target.closest('[data-del]'); if (!b) return; if (!b.sure) { b.sure = 1; b.textContent = 'সত্যিই মুছব? আবার চাপুন'; return; } try { await db('readwrite', s => s.delete(b.dataset.del)); recPage(); } catch { toast('মোছা গেল না।'); } };
};

// ---------- প্রথম পাতা ----------
const home = () => {
  const n = now(), cnt = Array.from({length: TOTAL}, (_, i) => i + 1).filter(done).length, C = 2 * Math.PI * 34, tasks = Object.keys(M.t).length;
  $('v-stage').innerHTML = `<div class="hero"><div class="hrow"><div><p class="kick">২ মাসের কথা বলার কোর্স</p><h2>${!n ? 'কোর্স শেষ, অভিনন্দন!' : isEx(n) ? 'পরীক্ষার দিন' : DAYS[n].t}</h2></div><svg class="ring" viewBox="0 0 80 80" role="img" aria-label="${bnNum(cnt)} দিন শেষ, মোট ৬০"><circle cx="40" cy="40" r="34"/><circle class="v" cx="40" cy="40" r="34" stroke-dasharray="${cnt / TOTAL * C} ${C}"/><text x="40" y="44">${bnNum(n || 60)}</text><text x="40" y="58" class="s">দিন</text></svg></div>
    <p>মোট কথা বলেছেন ${bnNum(Math.round(M.sec / 60))} মিনিট, বাস্তব কাজ করেছেন ${bnNum(tasks)}টা।</p><button class="btn wide" data-go="${n ? 'd' + n : 'cert'}">${!n ? 'সার্টিফিকেট দেখুন' : cnt ? 'আজকেরটা চালিয়ে যান' : 'প্রথম দিন শুরু করুন'}</button></div>
  <h2 class="t">যা শিখতে চান</h2><div class="tiles">${Object.values(CAT).map(c => tile('c' + c.id, c.i, c.n, c.d)).join('')}</div>
  <h2 class="t">মঞ্চে উঠুন</h2><button class="card cta" data-go="hall"><i class="gi">${svg(P.people, 30)}</i><span><b>দর্শকের সামনে বলুন</b><small>১ জন থেকে ১০০০ জনের হল</small></span></button><button class="card cta" data-go="rec"><i class="gi">${svg(P.mic, 30)}</i><span><b>আমার রেকর্ড</b><small>প্রথম দিন আর আজকের কণ্ঠ মিলিয়ে শুনুন</small></span></button>
  <h2 class="t">৬০ দিনের পথ</h2>${STAGE_BLOCK.map((b, i) => `<article class="card month"><header><div><small>দিন ${bnNum(i * 10 + 1)}-${bnNum(i * 10 + 10)}</small><h3>${b[0]}</h3></div><p><b>পরীক্ষা: ${b[2]}</b></p></header><div class="ten">${Array.from({length: 10}, (_, k) => { const d = i * 10 + k + 1, ok = done(d), op = open(d); return `<button data-go="d${d}" class="${ok ? 'ok' : op ? 'cur' : 'no'}${isEx(d) ? ' ex' : ''}" aria-label="দিন ${bnNum(d)}${isEx(d) ? ', পরীক্ষা' : ''}${ok ? ', শেষ' : op ? '' : ', বন্ধ'}">${isEx(d) ? svg(P.star, 20) : bnNum(d)}</button>`; }).join('')}</div></article>`).join('')}
  <details class="card"><summary>যা জেনে রাখা ভালো</summary><p>রোজ ১৫-২০ মিনিট লাগে। ক্যাটাগরির সব পাঠ যেকোনো সময় খোলা যায়, কোর্সের দিনগুলো একটার পর একটা খোলে।</p><p>নিয়মিত করলে স্পষ্ট উন্নতি আশা করা যায়, তবে কতটা হবে তা মানুষভেদে আলাদা।</p><p>কোচ নিয়ম মেনে চলে। সময়, থামা, গতি ও শব্দ মাপে, কিন্তু কথাটা কত সুন্দর হলো তা বিচার করতে পারে না। ফোনের কথা চেনার সুবিধা চালাতে সাধারণত ইন্টারনেট লাগে।</p></details>`;
};
onGo($('v-stage'), g => {
  reset('stage');
  if (g === 'hall') return enter(hallPage); if (g === 'rec') return enter(recPage); if (g === 'cert') return enter(certPage); if (g[0] === 'c') return enter(() => catPage(g.slice(1)));
  const n = +g.slice(1); if (!open(n)) return toast(isEx(n - 1) && n > 1 ? 'আগের পরীক্ষায় পাস করলে এটা খুলবে।' : 'আগের দিনটা শেষ করলে এটা খুলবে। ওপরের ক্যাটাগরি থেকে যেকোনো পাঠ এখনই দেখা যায়।');
  enter(isEx(n) ? () => examPage(n) : () => dayPage(n));
});
return home;
};
