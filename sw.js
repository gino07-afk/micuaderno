// micuaderno: funciona sin internet.
const CACHE = "micuaderno-v10";
const ASSETS = [
  "./", "./index.html", "./app.js", "./manifest.webmanifest",
  "./fonts/caveat-latin-600-normal.woff2", "./fonts/kalam-latin-300-normal.woff2", "./fonts/kalam-latin-400-normal.woff2",
  "./fonts/nunito-latin-500-normal.woff2", "./fonts/nunito-latin-700-normal.woff2", "./fonts/oswald-latin-500-normal.woff2",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png",
  "./vendor/jspdf.umd.min.js"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  // Letras, íconos y librerías casi nunca cambian: primero la copia guardada.
  const stable = /\/(fonts|icons|vendor)\//.test(url.pathname);
  // La app (página y código): primero internet, así siempre tenés la última versión; sin conexión, la copia.
  const key = req.mode === "navigate" ? "./index.html" : req;
  if (stable) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return res; })));
    return;
  }
  e.respondWith(fetch(req, { cache: "no-cache" }).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(key, c)); }
    return res;
  }).catch(() => caches.match(key).then(hit => hit || caches.match("./index.html"))));
});
