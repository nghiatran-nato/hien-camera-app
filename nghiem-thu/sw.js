// TỰ SINH bởi tools/dung-tinh.js — mạng trước, mất mạng thì dùng bản đã lưu
const CACHE = 'hien-nt-tinh-mxzpmicy', TEP = ['./', './index.html', './manifest.webmanifest', './icon.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(TEP)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ds => Promise.all(ds.filter(d => d.startsWith('hien-nt-tinh-') && d !== CACHE).map(d => caches.delete(d)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // gọi cổng API (POST, khác nguồn) không đụng tới
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const b = r.clone(); caches.open(CACHE).then(c => c.put(e.request, b)); } return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
