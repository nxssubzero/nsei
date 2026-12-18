const Nome = "autocarros-v4"
const Base = ["./", "index.html", "manifest.json", "src/Main.js", "src/Api.js", "src/Styles.css", "lib/maplibre-gl.js", "lib/maplibre-gl.css", "icon-192.png", "icon-512.png"]

self.addEventListener("install", E => E.waitUntil(caches.open(Nome).then(C => C.addAll(Base))))

self.addEventListener("fetch", E => {
  if (new URL(E.request.url).origin != location.origin) return
  E.respondWith(fetch(E.request).then(R => {
    const Copia = R.clone()
    caches.open(Nome).then(C => C.put(E.request, Copia))
    return R
  }).catch(() => caches.match(E.request)))
})
