const cacheName = "rakkiz-v4";
const contentToCache = [
	"./",
	"./index.html",
	"./index.css",
	"./js/00-migrate.js",
	"./js/00-bootstrap.js",
	"./js/10-clock.js",
	"./js/20-timer-controls.js",
	"./js/30-notifications.js",
	"./js/40-audio.js",
	"./js/50-views.js",
	"./js/60-statistics.js",
	"./js/65-backup.js",
	"./js/70-theming.js",
	"./js/80-durations.js",
	"./js/90-pip.js",
	"./js/95-rakkiz-extras.js",
	"./worker.js",
	"./sw.js",
	"./site.webmanifest",
	"./icons/icon.svg",
	"./icons/icon-maskable.svg"
];

self.addEventListener("install", (e) => {
	console.log("Service Worker installed");
	e.waitUntil(
		(async () => {
			const cache = await caches.open(cacheName);
			await cache.addAll(contentToCache).catch(err => console.log(err));
		})()
	);
});

self.addEventListener("fetch", function (event) {
	event.respondWith(fetch(event.request).then((res) => {
		let response = res.clone();
        caches.open(cacheName).then((cache) => {
          cache.put(event.request, response);
        });
		return res
	}).catch((err) => {
		return caches.match(event.request)
	})
	);
});
