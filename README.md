# ركّز (Rakkiz)

Arabic-first, offline Pomodoro timer (PWA) with a daily goal, tasks, statistics, white noise and a floating window. Data stays in your browser.

Derived from Tomodoro by lazy-guy (MIT). See NOTICE.md and LICENSE-ORIGINAL-MIT.md.

## Run
`python3 -m http.server 8765` in this folder, then open http://localhost:8765 (service workers need http, not file://).

## Structure (js/)
00-migrate · 00-bootstrap (state, helpers) · 10-clock · 20-timer-controls · 30-notifications · 40-audio · 50-views · 60-statistics · 65-backup · 70-theming · 80-durations · 90-pip · 95-rakkiz-extras (daily goal, dhikr).

## Test
`npm test` runs `tests/smoke.test.js` (static checks: every script file referenced and cached by the service worker, license files present, no leftover third-party promo links, no Latin UI strings).
