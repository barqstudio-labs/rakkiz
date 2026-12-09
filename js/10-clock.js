/* ركّز (Rakkiz) - derived from Tomodoro by lazy-guy (MIT). See NOTICE.md. */
//#region Time

function setTime() {
	let seconds = config[roundInfo.current] - roundInfo.t;
	if (seconds < 0) {
		nextRound();
		return;
	}
	let timestr =
		Math.floor(seconds / 60)
			.toString()
			.padStart(2, "0") +
		":" +
		(seconds % 60).toString().padStart(2, "0");
	timediv.innerText = rkAr(timestr);
	document.title = `${rkAr(timestr)} ${fullname[roundInfo.current]} - ركّز`;
	progress.style.strokeDashoffset = (roundInfo.t / config[roundInfo.current]) * 100;
	if (pipActive) loop();
}

timerWorker.addEventListener("message", (e) => {
	roundInfo.t = e.data.t;
	setTime();
	if (!e.data.running) {
		timer.style.setProperty("--progress", "0");
		nextRound();
	}
});

//#endregion
