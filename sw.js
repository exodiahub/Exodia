/* ============================================================
   EXODIA HUB — Service Worker
   الفكرة: كل حاجة بتتحمّل من الشبكة الأول (عشان أي تعديل تنزله يظهر فورًا)،
   ولو مفيش نت بيرجع من الكاش. مفيش أي بيانات عميل بتتخزن هنا.
   ============================================================ */
const CACHE_NAME = "exodia-hub-v9";
const CORE_ASSETS = [
    "./",
    "./index.html",
    "./style.css?v=8",
    "./app.js?v=8",
    "./logo.jpg",
    "./manifest.webmanifest",
    "./img/p1-model.jpg",
    "./intro.html",
    "./track.html",
    "./icon-192.png",
    "./icon-512.png",
    "./apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    const request = event.request;
    if (request.method !== "GET") return;

    let url;
    try { url = new URL(request.url); } catch (e) { return; }
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(request)
            .then((response) => {
                if (response && response.ok && response.type === "basic") {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
                }
                return response;
            })
            .catch(() =>
                caches.match(request).then((cached) => {
                    if (cached) return cached;
                    if (request.mode === "navigate") return caches.match("./index.html");
                    return new Response("", { status: 504, statusText: "offline" });
                })
            )
    );
});
