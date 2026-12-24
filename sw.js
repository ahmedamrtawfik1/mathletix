/* Mathletix offline support.
   Network first: players online always get the newest version, and the copy
   kept here is only used when the network cannot answer. */
const CACHE = "mathletix-v4";
const FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  // Only this game's old caches: other sites on the same github.io address share the storage.
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("mathletix-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === "navigate" ? new URL("./", self.registration.scope).href : e.request;
  e.respondWith(
    // Give a slow connection four seconds, then play from the saved copy.
    Promise.race([fetch(e.request), new Promise((_, no) => setTimeout(() => no(new Error("slow")), 4000))])
      .then(res => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); } return res; })
      .catch(() => caches.match(key).then(hit => hit || fetch(e.request)))
  );
});
