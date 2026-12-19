const Nome = "autocarros-v17"
const Base = ["./", "index.html", "manifest.json", "src/Main.js", "src/Api.js", "src/Versoes.js", "src/Styles.css", "lib/maplibre-gl.js", "lib/motion.js", "lib/maplibre-gl.css", "icon-192.png", "icon-512.png"]

self.addEventListener("install", E => {
  self.skipWaiting()
  E.waitUntil(caches.open(Nome).then(C => C.addAll(Base)))
})

self.addEventListener("activate", E => E.waitUntil(caches.keys().then(K => Promise.all(K.filter(X => X != Nome).map(X => caches.delete(X)))).then(() => self.clients.claim())))

self.addEventListener("fetch", E => {
  if (new URL(E.request.url).origin != location.origin) return
  E.respondWith(fetch(E.request, { cache: "no-cache" }).then(R => {
    const Copia = R.clone()
    caches.open(Nome).then(C => C.put(E.request, Copia))
    return R
  }).catch(() => caches.match(E.request)))
})
