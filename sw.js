// Web trường: luôn lấy bản mới trên mạng, mất mạng thì mở bản đã lưu.
const V='baoloc-1',NEN=new URL('./',self.location).pathname;
const VO=['./','chan-va.css','gau-style.js','lap-lanh.js','gau-song.js','manifest.webmanifest','assets/st/dau.webp','assets/st/gau-khongmat.webp','assets/st/dau-nho.webp','assets/logo.webp','assets/app/ava.webp','assets/app/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(VO)));self.skipWaiting()});
self.addEventListener('activate',e=>{
  // chỉ dọn bản cũ của app này: Gấu Ôn Tập, Sổ thi đua dùng chung tên miền
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('baoloc-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const p=u.pathname,tkb=p.startsWith('/ExportHTML/');
  if(!tkb&&(!p.startsWith(NEN)||/^(on-tap|gau-hub)(\/|$)/.test(p.slice(NEN.length))))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r})
    .catch(async()=>{const c=await caches.open(V);return await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&!tkb?await c.match('./'):0)||Response.error()}));
});
