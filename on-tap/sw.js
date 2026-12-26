// Gấu Ôn Tập: lưu sẵn vỏ app. Bài và điểm luôn lấy online từ Apps Script.
// Sửa hình hoặc thêm file thì tăng số phiên bản.
const V = "gauontap-2";
const FILES = ["./", "index.html", "manifest.webmanifest", "favicon-64.png", "icon-180.png", "icon-192.png", "icon-512.png", "maskable-192.png", "maskable-512.png", "img/doc-sach.webp", "img/mat-mang.webp", "img/logo.webp", "img/nhay-mat.webp"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  // chỉ xoá bản cũ của app này: Gấu Hub, Sổ thi đua dùng chung tên miền
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("gauontap-") && k !== V).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(V).then(x => x.put(e.request, c))); }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) ||
    (e.request.mode === "navigate" ? caches.match("index.html") : Response.error())));
});
