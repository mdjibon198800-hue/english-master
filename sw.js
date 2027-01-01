// ফাইল বদলালে V-এর সংখ্যা বাড়াবেন, তাহলে সবাই নতুন ভার্সন পাবে
const V = 'em-8';
const FILES = [
 './','index.html','data.js','extra.js','more1.js','more2.js','more3.js','pron.js','voice/worker.js','course1.js','course2.js','course3.js','jobs.js','biz.js','fix.js','stage1.js','stage2.js','stageui.js','app.js','manifest.webmanifest','icons/logo.svg','icons/icon-192.png','icons/owner.jpg','icons/icon-512.png','fonts/fonts.css',
 'fonts/AnekBangla-800-bengali.woff2',
 'fonts/AnekBangla-800-latin.woff2',
 'fonts/HindSiliguri-400-bengali.woff2',
 'fonts/HindSiliguri-400-latin.woff2',
 'fonts/HindSiliguri-600-bengali.woff2',
 'fonts/HindSiliguri-600-latin.woff2',
];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('em-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // অ্যাপের ভয়েস বড়, তাই দরকার হলে একবার নামিয়ে আলাদা জায়গায় রাখে
  if (new URL(e.request.url).pathname.includes('/voice/') && !e.request.url.endsWith('worker.js')) {
    e.respondWith(caches.open('voice-1').then(c => c.match(e.request).then(r => r || fetch(e.request).then(r => { if (r.ok) e.waitUntil(c.put(e.request, r.clone()).catch(() => {})); return r; })))); return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
