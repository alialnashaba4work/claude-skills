// ASEEN offline support: the page and its files are kept on the phone, so the site opens without a connection.
const CACHE = "aseen-v1";
const FILES = [
"./",
"index.html",
"manifest.webmanifest",
"assets/fonts/montserrat-var.woff2",
"assets/fonts/shamel-bold.woff2",
"assets/fonts/shamel-light.woff2",
"assets/fonts/shamel-regular.woff2",
"assets/img/aseen-bites.webp",
"assets/img/aseen-mix.webp",
"assets/img/cakes-script.svg",
"assets/img/cheesecake-ny.webp",
"assets/img/choco-molds.webp",
"assets/img/cookie-break.webp",
"assets/img/crunchy-cake.webp",
"assets/img/crunchy-t.webp",
"assets/img/deluxe.webp",
"assets/img/kunafa-truffle.webp",
"assets/img/lava.webp",
"assets/img/layers.webp",
"assets/img/mango-truffle.webp",
"assets/img/matilda.webp",
"assets/img/melt-dates.webp",
"assets/img/pecan-cheesecake.webp",
"assets/img/rice-crispy.webp",
"assets/img/rocky-cake.webp",
"assets/img/rocky-road.webp",
"assets/img/scoop-cookies-t.webp",
"assets/img/sweets-script.svg",
"assets/img/winter-cake.webp",
"assets/icons/apple-touch-icon.png",
"assets/icons/favicon-32.png",
"assets/icons/icon-192.png",
"assets/icons/icon-512.png",
"assets/icons/icon.svg",
"assets/icons/maskable-512.png"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return; // WhatsApp and other sites go straight to the network
  if (r.mode === "navigate") { // the page itself: newest copy when online, saved copy when offline
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(k => k.put("index.html", c)); return res; }).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return res; })));
});
