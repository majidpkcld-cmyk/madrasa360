// പൊതുവായ ആപ്പ് ഫയലുകൾ മാത്രം കാഷ് ചെയ്യുന്നു; സ്വകാര്യ വിവരങ്ങൾ ഒരിക്കലും ഇല്ല
const CACHE = 'm360-v2';
const FILES = ['./','index.html','style.css','app.js','manifest.webmanifest','icon-192.png','icon-512.png','offline.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('m360-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// ആദ്യം നെറ്റ്‌വർക്ക്, കിട്ടിയില്ലെങ്കിൽ കാഷ്
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(async () => {
    const hit = await caches.match(e.request);
    if (hit) return hit;
    if (e.request.mode === 'navigate') return caches.match('offline.html');
    return Response.error();
  }));
});
