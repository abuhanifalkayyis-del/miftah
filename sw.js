/* Miftah service worker. Naikkan VERSION setiap kali isi aplikasi diubah. */
const VERSION="miftah-v1.0.0";
const FILES=[
  "./","index.html","app.js","pwa.js","manifest.webmanifest",
  "fonts/fonts.css",
  "fonts/amiri-arabic-400-normal.woff2","fonts/amiri-arabic-700-normal.woff2","fonts/amiri-latin-400-normal.woff2",
  "fonts/alegreya-latin-700-normal.woff2","fonts/alegreya-latin-500-italic.woff2",
  "fonts/alegreya-sans-latin-400-normal.woff2","fonts/alegreya-sans-latin-500-normal.woff2","fonts/alegreya-sans-latin-700-normal.woff2",
  "icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/apple-touch-icon.png","icons/favicon-32.png"
];

self.addEventListener("install",e=>{
  e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))));
});

self.addEventListener("activate",e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys())if(k!==VERSION)await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});

self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return; /* hanya file milik aplikasi ini */

  /* Halaman: coba jaringan dulu agar selalu terbaru, jatuh ke cache saat offline */
  if(req.mode==="navigate"){
    e.respondWith((async()=>{
      try{
        const res=await fetch(req);
        const c=await caches.open(VERSION);c.put("index.html",res.clone());
        return res;
      }catch(err){
        return (await caches.match("index.html"))||Response.error();
      }
    })());
    return;
  }

  /* File lain: dari cache dulu (cepat & offline), lalu jaringan */
  e.respondWith((async()=>{
    const hit=await caches.match(req,{ignoreSearch:true});
    if(hit)return hit;
    const res=await fetch(req);
    if(res.ok&&res.type==="basic"){const c=await caches.open(VERSION);c.put(req,res.clone())}
    return res;
  })());
});
