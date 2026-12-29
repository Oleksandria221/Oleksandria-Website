const CACHE_NAME = "oleksandria-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./kirova.html",
    "./history.html",
    "./districts.html",
    "./gallery.html",
    "./style.css",
    "./script.js",
    "./manifest.webmanifest",
    "./photo_2026-12-29_23-47-58.jpg"
];

// Сохраняем страницы и файлы
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );
});

// Удаляем старый кэш при обновлении
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );
        })
    );
});

// Открываем сохранённые страницы без интернета
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            return cachedResponse || fetch(event.request);
        })
    );
});