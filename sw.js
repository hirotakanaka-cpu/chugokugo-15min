// 一度開けば電車の中（電波なし）でも開けるように、ページを端末に保存する。
// つながるときは新しい版を取りに行き、つながらないときは保存した版を使う。
const C='zh15-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=e.request.url;
 const keep=u.startsWith(self.location.origin)||u.includes('fonts.g');if(!keep)return;
 e.respondWith(fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res})
  .catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});
