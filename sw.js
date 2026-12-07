// Tuinmaatje service worker: werkt ook zonder internet (bijv. achter in de tuin).
const CACHE = "tuinmaatje-1.14";   // gelijk houden met VERSIE in index.html
const BESTANDEN = ["./", "index.html", "bibliotheek.js?v=1.14", "manifest.webmanifest", "icon.svg", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BESTANDEN)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Eigen bestanden: eerst netwerk (nieuwste versie), anders uit de cache. Supabase-verkeer niet cachen.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    // altijd even bij de server checken (navigatie-requests mogen geen opties krijgen, dus dan via de url)
    fetch(e.request.mode === "navigate" ? e.request.url : e.request, { cache: "no-cache" }).then(r => { const kopie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, kopie)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
