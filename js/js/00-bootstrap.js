/* ركّز (Rakkiz) - derived from Tomodoro by lazy-guy (MIT). See NOTICE.md. */
if ("serviceWorker" in navigator) {
	navigator.serviceWorker.register("./sw.js");
}

let timerWorker = new Worker("./worker.js");

let root = document.documentElement;

let mainel = document.getElementById("main");
let statisticsDiv = document.getElementById("statistics");
let menu = document.getElementById("menu");
let manageTasks = document.getElementById("managetasks");

let timediv = document.getElementById("time");
let timer = document.getElementById("timer");
let roundnoDiv = document.getElementById("roundno");
let pauseplaybtn = document.getElementById("pauseplay");
let progress = document.getElementById("progress");

let nextbtn = document.getElementById("next");
let menubtn = document.getElementById("menubtn");
let taskSelect = document.getElementById("task-select");

let volumeContainer = document.getElementById("slider-container");
let volumeSlider = document.getElementById("volume-slider");
let volumeValue = document.getElementById("volume-value");

const timerInputs = {
	focus: document.getElementById("focus-input"),
	short: document.getElementById("short-input"),
	long: document.getElementById("long-input"),
	rounds: document.getElementById("rounds-input"),
};

let colorsDiv = document.getElementById("colors");

let pipActive = false;

const fullname = {
	focus: "التركيز",
	short: "استراحة قصيرة",
	long: "استراحة طويلة",
};

let viewState = "timer";

let config = {
	focus: 1500,
	short: 300,
	long: 900,
	longGap: 4,
};

let audioType = "";

let volume = 80;

const audioTypes = ["noise"];

let roundInfo = {
	t: 0,
	focusNum: 1,
	current: "focus",
	running: false,
};


//#region ركّز helpers: Arabic digits and plural forms
const rkAr = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
function rkPlural(n, one, two, few, many) {
	n = Math.round(n);
	if (n === 1) return one;
	if (n === 2) return two;
	if (n >= 3 && n <= 10) return rkAr(n) + " " + few;
	return rkAr(n) + " " + many;
}
const rkMinutes = (n) => rkPlural(n, "دقيقة واحدة", "دقيقتان", "دقائق", "دقيقة");
const rkHours = (n) => rkPlural(n, "ساعة واحدة", "ساعتان", "ساعات", "ساعة");
const rkRounds = (n) => rkPlural(n, "جولة واحدة", "جولتان", "جولات", "جولة");
//#endregion
