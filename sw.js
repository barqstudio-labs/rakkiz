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
	"./icons/icon192.png",
	"./icons/icon512.png",
	"./icons/maskable192.png",
	"./icons/maskable512.png",
	"./site.webmanifest",
	"./icons/favicon.png",
	"./icons/appletouch.png"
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
