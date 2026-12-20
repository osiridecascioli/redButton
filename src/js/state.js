// Global game state
const G = {
  phase: 'title',       // title | intro | playing | ended
  step: 0,              // current story step
  score: 0,
  redPressCount: 0,
  redPresses: 0,        // 0, 1, or 2 — resets on new game
  cageOpens: 0,         // count of cage opens
  inPunishmentPause: false,
  cageOpen: false,
  switches: { aux: false, backup: false, override: false },
  flipSwitches: { alpha: false, omega: false },
  lever: 0,             // 0-3
  dial: 0,              // 0-9
  throttle: 0,          // 0-100 step 10
  freq: 100.0,          // 100.0-999.9
  leds: '000000',       // 6-char binary string
  rotary: 'A',          // A, B, C, D
  taskIndex: 0,         // 0-7, set by story loop
  keypadInput: '',
  waitingFor: null,     // what action the story expects
  actionsLog: [],       // tracks player choices
  timers: [],
};

function addAction(action) {
  G.actionsLog.push({ action, time: Date.now() });
}

function setScore(n) {
  G.score = n;
  const el = document.getElementById('score');
  if (el) el.textContent = n;
}

function setStatus(text) {
  const el = document.getElementById('status-text');
  if (el) el.textContent = text;
}

function clearTimers() {
  G.timers.forEach(t => clearTimeout(t));
  G.timers = [];
}

function wait(ms) {
  return new Promise(r => {
    const t = setTimeout(r, ms);
    G.timers.push(t);
  });
}
