/* Murderthon Codex Service Worker */
const APP_VERSION = "1.0.0";
const CACHE_PREFIX = "murderthon-codex-";
const CACHE_NAME = CACHE_PREFIX + "v" + APP_VERSION;

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./data.js",
  "./manifest.json",
  "./version.json",
  "./icons/favicon-32.png",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./stickers/mechanic.png?v=2",
  "./stickers/cloaker.png?v=2",
  "./stickers/medic.png?v=2",
  "./stickers/trapper.png?v=2",
  "./stickers/handyman.png?v=2",
  "./stickers/recon.png?v=2",
  "./stickers/saboteur.png?v=2",
  "./stickers/enforcer.png?v=2",
  "./stickers/fate.png?v=2",
  "./stickers/sheol.png?v=2",
  "./stickers/ripe.png?v=2",
  "./stickers/sin.png?v=2",
  "./stickers/jammed.png?v=2",
  "./stickers/plague.png?v=2",
  "./stickers/slasher.png?v=2",
  "./stickers/pierce.png?v=2",
  "./stickers/lens.png?v=2",
  "./stickers/divide.png?v=2"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      // Bypass browser HTTP cache on install so updated builds always enter the new cache cleanly
      await Promise.all(
        PRECACHE_ASSETS.map(async url => {
          try {
            const req = new Request(url, { cache: "reload" });
            const res = await fetch(req);
            if (res && res.ok) await cache.put(url, res);
          } catch (_) {
            // Skip individual transient errors without breaking install
          }
        })
      );
    })
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
          .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", event => {
  if (!event.data) return;
  if (event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Always check fresh version.json over network (fallback to cache when offline)
  if (url.pathname.endsWith("/version.json") || url.pathname === "/version.json") {
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // HTML & data.js: Network-first with cache fallback for freshness + offline support
  const isCoreDoc =
    req.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith("data.js");

  if (isCoreDoc) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(req);
          if (cached) return cached;
          if (req.mode === "navigate") {
            return caches.match("./index.html") || caches.match("./");
          }
          return Response.error();
        })
    );
    return;
  }

  // Static assets (stickers, icons, manifest): Cache-first with background fill
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
