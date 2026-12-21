const CACHE_NAME = "espacio-musical-alpha-v1";
const PRECACHE = [
  "/",
  "/index.html",
  "/live-suite.html",
  "/offline.html",
  "/manifest.webmanifest",
  "/src/styles/theme.css",
  "/src/main.js",
  "/src/data/pieces.js",
  "/src/ui/score-renderer.js",
  "/public/pitchProcessor.js",
  "/public/biblioteca_z12.json",
  "/public/icons/icon-192.png",
  "/public/icons/icon-512.png",
  "/public/icons/apple-touch-icon.png",
  "/public/icons/icons.svg",
  "/packages/z12-core/theory.js",
  "/packages/z12-core/fractal-renderer.js",
  "/packages/audio-engine/synth.js",
  "/packages/audio-engine/detector.js",
  "/packages/storage/storage.js",
  "/packages/broadcast/bus.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim()).then(async () => {
      // Safari/iOS: usar client.postMessage en vez de BroadcastChannel desde el SW
      const clients = await self.clients.matchAll({ includeUncontrolled: true, type: "window" });
      clients.forEach((client) => client.postMessage({ source: "service-worker", type: "SW_UPDATED", version: CACHE_NAME }));
    })
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Datos JSON: network-first con respaldo en caché
  if (url.pathname.endsWith(".json")) {
    event.respondWith(
      fetch(req).then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  // Estáticos: cache-first con fallback offline para navegación
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => req.mode === "navigate" ? caches.match("/offline.html") : undefined);
    })
  );
});
