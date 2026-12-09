/* ركّز (Rakkiz) - derived from Tomodoro by lazy-guy (MIT). See NOTICE.md. */
//#region Timer Actions

let autoStartFocusRounds = true;
let autoStartBreakRounds = true;

let autoStartFocusSelect = document.getElementById("auto-start-focus");
let autoStartBreakSelect = document.getElementById("auto-start-break");

if(localStorage.getItem("rk-auto-start-focus")) {
	autoStartFocusRounds = localStorage.getItem("rk-auto-start-focus") === "true";
}

if(localStorage.getItem("rk-auto-start-break")) {
	autoStartBreakRounds = localStorage.getItem("rk-auto-start-break") === "true";
}

autoStartFocusSelect.value = autoStartFocusRounds ? "true" : "false";
autoStartBreakSelect.value = autoStartBreakRounds ? "true" : "false";

autoStartFocusSelect.addEventListener("change", function() {
	autoStartFocusRounds = this.value === "true";
	localStorage.setItem("rk-auto-start-focus", this.value);
});

autoStartBreakSelect.addEventListener("change", function() {
	autoStartBreakRounds = this.value === "true";
	localStorage.setItem("rk-auto-start-break", this.value);
});

function nextRound() {
	let wasFocus = roundInfo.current === "focus" && roundInfo.t >= config.focus - 1;
	let finished = fullname[roundInfo.current];
	let body = "ابدأ ";
	if (roundInfo.current === "focus") {
		if (audioType === "noise") {
			fadeOut();
		}
		focusEnd(roundInfo.t);
		finished += "";
		if (roundInfo.focusNum >= config.longGap) {
			roundInfo.current = "long";
			roundInfo.focusNum = 0;
		} else {
			roundInfo.current = "short";
		}
		body += fullname[roundInfo.current] + " لمدة " + Math.floor(config[roundInfo.current] / 60) + " دقيقة";
	} else {
		roundInfo.current = "focus";
		roundInfo.focusNum++;
		roundnoDiv.innerText = rkAr(roundInfo.focusNum + "/" + config.longGap);
		body += "التركيز لمدة " + Math.floor(config.focus / 60) + " دقيقة";
	}

	timer.className = "t-" + roundInfo.current;
	roundInfo.t = 0;
	setTime();
	if(roundInfo.running){
		let nextRunningStatus = roundInfo.running;
		if (roundInfo.current === "focus") {
			nextRunningStatus = autoStartFocusRounds;
		} else {
			nextRunningStatus = autoStartBreakRounds;
		}
		if (roundInfo.running === true && nextRunningStatus === false) {
			pauseplay();
		}
		roundInfo.running = nextRunningStatus;
	}
	if (roundInfo.running) {
		if (roundInfo.current === "focus" && audioType === "noise") {
			fadeIn();
		}
		timerWorker.postMessage({
			type: "start",
			maxDuration: config[roundInfo.current],
		});
	}
	notify(`انتهت: ${finished}`, body);
	rkAfterRound(wasFocus);
}

function pauseplay() {
	if (roundInfo.current === "none") {
		nextRound();
		pauseplaybtn.className = "playing";
		return;
	}
	if (roundInfo.running) {
		if (roundInfo.current === "focus" && audioType === "noise") {
			fadeOut();
		}
		timerWorker.postMessage({ type: "stop" });
		roundInfo.running = false;
		pauseplaybtn.title = "ابدأ المؤقت";
		pauseplaybtn.className = "paused";
	} else {
		if (roundInfo.current === "focus" && audioType === "noise") {
			fadeIn();
		}
		timerWorker.postMessage({
			type: "start",
			t: roundInfo.t,
			maxDuration: config[roundInfo.current],
		});
		roundInfo.running = true;
		pauseplaybtn.title = "أوقف المؤقت";
		pauseplaybtn.className = "playing";
	}
}

pauseplaybtn.addEventListener("click", pauseplay);

nextbtn.addEventListener("click", () => {
	nextRound();
});

document.getElementById("resetround").addEventListener("click", () => {
	if (roundInfo.running) pauseplay();
	roundInfo.t = 0;
	setTime();
});

document.addEventListener("keydown", (event) => {
	if (event.isComposing || event.keyCode === 229) {
		return;
	}
	if (event.code === "Space") {
		if (document.activeElement === pauseplaybtn || viewState !== "timer") {
			return;
		}
		pauseplaybtn.focus();
		pauseplay();
	}
});

//#endregion
