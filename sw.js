/* Murderthon Codex Service Worker — Instant-Boot Cache-First + Background Updates */
const APP_VERSION = "1.4.1";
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
  "./stickers/mechanic.webp?v=4",
  "./stickers/cloaker.webp?v=4",
  "./stickers/medic.webp?v=4",
  "./stickers/trapper.webp?v=4",
  "./stickers/handyman.webp?v=4",
  "./stickers/recon.webp?v=4",
  "./stickers/saboteur.webp?v=4",
  "./stickers/enforcer.webp?v=4",
  "./stickers/fate.webp?v=4",
  "./stickers/sheol.webp?v=4",
  "./stickers/ripe.webp?v=4",
  "./stickers/sin.webp?v=4",
  "./stickers/jammed.webp?v=4",
  "./stickers/plague.webp?v=4",
  "./stickers/slasher.webp?v=4",
  "./stickers/pierce.webp?v=4",
  "./stickers/lens.webp?v=4",
  "./stickers/divide.webp?v=4"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      // Bypass browser HTTP cache on install so every new release populates clean fresh assets
      await Promise.all(
        PRECACHE_ASSETS.map(async url => {
          try {
            const req = new Request(url, { cache: "reload" });
            const res = await fetch(req);
            if (res && res.ok) await cache.put(url, res);
          } catch (_) {
            // Skip transient errors without breaking install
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

  // version.json always checks network first so background update detection is instant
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

  // Instant-Boot Cache-First for app shell (index.html, data.js) & assets (~5-20ms cold launch).
  // Updates arrive cleanly via versioned SW install + "Доступно обновление" prompt!
  if (req.mode === "navigate") {
    event.respondWith(
      caches.open(CACHE_NAME).then(async cache => {
        const cached = (await cache.match("./index.html")) || (await cache.match("./"));
        if (cached) return cached;
        const net = await fetch(req);
        if (net && net.ok) cache.put("./index.html", net.clone());
        return net;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async cache => {
      const cached = await cache.match(req);
      if (cached) return cached;
      const net = await fetch(req);
      if (net && net.ok) cache.put(req, net.clone());
      return net;
    })
  );
});
