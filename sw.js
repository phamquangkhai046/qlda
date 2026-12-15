// Bộ nhớ đệm để app mở được khi mất mạng. Đổi số phiên bản mỗi lần cập nhật app.
const V = 'qlda-v9';
const SHELL = ['./', './index.html', './app.js', './store.js', './config.js', './template.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const CDN = /^https:\/\/(www\.gstatic\.com\/firebasejs|cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com)\//;
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL))); self.skipWaiting() });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(res => { caches.open(V).then(c => c.put('./index.html', res.clone())); return res }).catch(() => caches.match('./index.html'))); return }
  if (CDN.test(r.url)) { e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === 'opaque') caches.open(V).then(c => c.put(r, res.clone())); return res }))); return }
  if (u.origin === location.origin) e.respondWith(caches.match(r).then(m => { const f = fetch(r).then(res => { if (res.ok) caches.open(V).then(c => c.put(r, res.clone())); return res }).catch(() => m); return m || f }));
});
