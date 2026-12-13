// Gấu Hub: lưu sẵn vỏ app để mở được cả khi rớt mạng. Đổi số phiên bản khi sửa app.
const V = "gauhub-4";
const FILES = ["./", "index.html", "manifest.webmanifest", "favicon-64.png", "icon-192.png", "icon-512.png", "icon-180.png", "maskable-192.png", "maskable-512.png", "img/el-sparkles.webp", "img/mochi-ava.webp", "img/sheep-box.webp", "img/sheep-coffee.webp", "img/sheep-heart.webp", "img/sheep-laptop.webp", "img/sheep-question.webp", "img/sheep-reading.webp", "img/sheep-sleep.webp", "img/sheep-writing.webp"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Có mạng thì lấy bản mới nhất, rớt mạng thì dùng bản đã lưu
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
