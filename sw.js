// 先抓網路最新版，離線時用快取。版本號由 tools/stamp.mjs 在打包時更新
const C = 'moyu-office-c4917b1f', FILES = ['./', 'index.html', 'style.css', 'app.js', 'icon.svg', 'icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('moyu-office-') && n !== C).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
// 自己的檔案每次都向網站確認是不是最新，不直接用瀏覽器留著的舊檔。別的網站只管字型，連線的資料（Firebase）不經過這裡
self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET') return; const u = new URL(e.request.url), own = u.origin === location.origin; if (!own && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return; e.respondWith((own ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request)).then((r) => { if (r.ok) { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
