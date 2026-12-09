/* ركّز (Rakkiz) - derived from Tomodoro by lazy-guy (MIT). See NOTICE.md. */
/* One-time migration of saved settings from the original app's key names. */
(function () {
	if (localStorage.getItem("rk-migrated")) return;
	Object.keys(localStorage).filter((k) => k.startsWith("pomo-")).forEach((k) => {
		if (localStorage.getItem("rk-" + k.slice(5)) === null) localStorage.setItem("rk-" + k.slice(5), localStorage.getItem(k));
	});
	localStorage.setItem("rk-migrated", "1");
})();
