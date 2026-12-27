// ফাইল বদলালে V-এর সংখ্যা বাড়াবেন, তাহলে সবাই নতুন ভার্সন পাবে
const V = 'em-6';
const FILES = [
 './','index.html','data.js','extra.js','grammar.js','more1.js','more2.js','more3.js','pron.js','app.js','manifest.webmanifest','icons/logo.svg','icons/icon-192.png','icons/owner.jpg','icons/icon-512.png','fonts/fonts.css',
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
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
