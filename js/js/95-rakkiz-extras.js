/* ركّز (Rakkiz) - derived from Tomodoro by lazy-guy (MIT). See NOTICE.md. */
//#region ركّز additions: daily goal + dhikr on breaks (original code, MIT-compatible)
const rkDhikr = [
	"سبحان الله وبحمده، سبحان الله العظيم",
	"أستغفر الله العظيم وأتوب إليه",
	"لا حول ولا قوة إلا بالله",
	"اللهم أعني على ذكرك وشكرك وحسن عبادتك",
	"الحمد لله الذي بنعمته تتم الصالحات",
	"قم وتحرك قليلًا، واشرب ماءً، وأرح عينيك",
];
const rkGoalEl = document.getElementById("rk-goal");
const rkDhikrEl = document.getElementById("rk-dhikr");
const rkGoalInput = document.getElementById("goal-input");
const rkDay = () => new Date().toLocaleDateString("en-CA");
let rkGoal = parseInt(localStorage.getItem("rk-goal")) || 6;
function rkCount() {
	try {
		const o = JSON.parse(localStorage.getItem("rk-done") || "{}");
		return o.day === rkDay() ? o.n : 0;
	} catch (e) { return 0; }
}
function rkRender() {
	const n = rkCount();
	rkGoalEl.textContent = "هدف اليوم: " + rkAr(n) + " من " + rkAr(rkGoal) + (n >= rkGoal ? " ✓ بارك الله في جهدك" : "");
	rkGoalInput.value = rkGoal;
	rkDhikrEl.textContent = roundInfo.current === "focus" ? "" : rkDhikr[Math.floor(Math.random() * rkDhikr.length)];
}
function rkAfterRound(wasFocus) {
	if (wasFocus) localStorage.setItem("rk-done", JSON.stringify({ day: rkDay(), n: rkCount() + 1 }));
	rkRender();
}
function rkSetGoal(v) {
	rkGoal = Math.min(30, Math.max(1, v || 6));
	localStorage.setItem("rk-goal", rkGoal);
	rkRender();
}
rkGoalInput.addEventListener("change", () => rkSetGoal(parseInt(rkGoalInput.value)));
document.getElementById("goal-dec").addEventListener("click", () => rkSetGoal(rkGoal - 1));
document.getElementById("goal-inc").addEventListener("click", () => rkSetGoal(rkGoal + 1));
rkRender();
//#endregion
