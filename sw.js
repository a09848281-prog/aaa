const SHELL_CACHE = "trw-shell-v4";
const RUNTIME_CACHE = "trw-runtime-v4";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./data/sources.json", "./ATTRIBUTION.md"];
const MAX_RUNTIME_ENTRIES = 650;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(SHELL_CACHE).then(cache => cache.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("trw-") && ![SHELL_CACHE, RUNTIME_CACHE].includes(k)).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function shouldCache(url) {
  return url.origin === self.location.origin ||
    url.hostname === "api.plateauview.mlit.go.jp" ||
    url.hostname === "tile.plateauview.mlit.go.jp" ||
    url.hostname === "cyberjapandata.gsi.go.jp" ||
    url.hostname === "cesium.com" ||
    url.hostname === "unpkg.com";
}

async function trimCache(cache) {
  const keys = await cache.keys();
  const excess = keys.length - MAX_RUNTIME_ENTRIES;
  if (excess > 0) await Promise.all(keys.slice(0, excess).map(key => cache.delete(key)));
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (!shouldCache(url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(url.origin === self.location.origin ? SHELL_CACHE : RUNTIME_CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response && (response.ok || response.type === "opaque")) {
      await cache.put(request, response.clone());
      await trimCache(cache);
    }
    return response;
  })().catch(async error => {
    const cached = await caches.match(request);
    if (cached) return cached;
    throw error;
  }));
});