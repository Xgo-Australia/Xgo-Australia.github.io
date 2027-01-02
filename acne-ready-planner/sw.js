// xgo sw stale-shell standard (1 Jan 2027): shell files (cover, manifest) are network-first with the cached copy as offline fallback, so upgrades reach installed buyers instead of the first cached copy winning forever.
// Xgo Acne Ready Planner -- offline app shell only (1 Jan 2027).
// Caches only this package's own static files so the planner still opens
// with no reception after a first visit on the live HTTPS link. Never
// caches cross-origin or non-GET responses (Stripe checkout included),
// and never stores anything typed into the planner.
const CACHE = "xgo-acne-ready-v1000-1";
const PREFIX = "xgo-acne-ready-v";
const SHELL = ["./", "./index.html", "./manifest.webmanifest"];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((p) => c.add(new Request(p, { cache: "reload" })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      // Only this package's own old caches: sibling Xgo packages share
      // this origin's cache storage and must keep their offline shells.
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE)
            .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    // Network first so updates land; this page's own cached copy when
    // offline (per-page: a 404/companion page never overwrites index).
    // The cache write is tied to the fetch event via waitUntil so the
    // browser cannot kill the worker before the copy is stored,
    // without delaying the response.
    let write;
    const response = fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        write = caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.open(CACHE).then(async (c) =>
      (await c.match(req, { ignoreSearch: true })) || c.match("./index.html")));
    event.waitUntil(response.then(() => write).catch(() => {}));
    event.respondWith(response);
    return;
  }
  if (!SHELL.some((p) => url.pathname.endsWith(p.replace("./", "/")))) return;
  // Network first so upgraded cover/manifest land; cached shell
  // copy when offline (cache-first here served the first copy forever).
  // Cache write tied to the fetch event via waitUntil, as above.
  let write;
  const response = fetch(req).then((res) => {
    if (res.ok) {
      const copy = res.clone();
      write = caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
    }
    return res;
  }).catch(() => caches.open(CACHE).then((c) => c.match(req)));
  event.waitUntil(response.then(() => write).catch(() => {}));
  event.respondWith(response);
});
