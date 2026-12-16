/* Orizon offline support. Pages and images you open are kept so they still
   work on a ward with no signal. Nothing personal is cached: API, sign-in and
   Supabase requests always go to the network. */
const VERSION = "orizon-v1";
const PAGES = `${VERSION}-pages`;
const ASSETS = `${VERSION}-assets`;
const START = ["/", "/library", "/calculators"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(PAGES).then((c) => c.addAll(START)).catch(() => undefined));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

function isAsset(url) {
  return url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/figures/") ||
    url.pathname.startsWith("/images/") || /\.(?:woff2?|svg|png|jpg|jpeg|webp|ico)$/.test(url.pathname);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/auth") || url.pathname.startsWith("/sign-in")) return;

  if (isAsset(url)) {
    // Cache first: these files are fingerprinted or never change.
    event.respondWith(
      caches.open(ASSETS).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      }),
    );
    return;
  }

  // Pages and page data: network first, fall back to the last copy we saw.
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(PAGES).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(async () => {
        const hit = await caches.match(req);
        if (hit) return hit;
        if (req.mode === "navigate") {
          const lib = await caches.match("/library");
          if (lib) return lib;
        }
        return new Response("You are offline and this page has not been opened before.", {
          status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      }),
  );
});
