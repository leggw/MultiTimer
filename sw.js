const scope = self.registration.scope;
const cachePrefix = "multitimer:" + scope + ":";
const cacheName = cachePrefix + "v1";
const page = new URL("./index.html", scope).href;
const assets = [
  page,
  new URL("./manifest.webmanifest", scope).href,
  new URL("./icons/icon-180.png", scope).href,
  new URL("./icons/icon-192.png", scope).href,
  new URL("./icons/icon-512.png", scope).href
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(assets)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  url.search = "";
  const appNavigation = request.mode === "navigate" && (url.href === scope || url.href === page);
  if (!appNavigation && !assets.includes(url.href)) return;

  event.respondWith(networkFirst(request, appNavigation ? page : url.href));
});

async function networkFirst(request, key) {
  let response;
  try {
    response = await fetch(request);
    if (response.ok) {
      try {
        const cache = await caches.open(cacheName);
        await cache.put(key, response.clone());
      } catch (error) {
        console.warn("MultiTimer could not cache", key, error);
      }
      return response;
    }
  } catch {
    // Use the last cached copy when the network is unavailable.
  }

  const cache = await caches.open(cacheName);
  return await cache.match(key) || response || Response.error();
}
