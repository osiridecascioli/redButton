// Reactive narrator — red button and cage interactions
// New behavior: 2 presses max, 30-second punishment pause, task interruption

const Reactions = (() => {
  let enabled = true;

  // ---- Cage interaction ----

  async function onCageTouched() {
    if (!enabled || G.phase !== 'playing') return;
    G.cageOpens++;
    // Interrupt narrator immediately, then react
    _interruptNarrator();
    await Narrator.sayKey('red.cage_open', 1200);
    // Task continues — cage open does not reset or end task
  }

  // ---- Red button press ----

  async function onRedPressed() {
    if (!enabled || G.phase !== 'playing') return;

    G.redPresses++;
    Sfx.bigPress();
    _alarm();

    if (G.redPresses >= 2) {
      await _secondPress();
      return;
    }

    await _firstPress();
  }

  async function _firstPress() {
    // Interrupt everything
    _interruptAll();
    G.inPunishmentPause = true;

    await Narrator.sayKey('red.first_press', 1000);

    // 30-second punishment pause with suspension dots
    const resolved = await _punishmentPause(30000);

    G.inPunishmentPause = false;

    if (resolved === 'red') {
      // Red pressed again during pause — handled by onRedPressed re-entry
      return;
    }

    // Player interacted with another control or timeout expired
    if (resolved === 'timeout') {
      await Narrator.sayKey('red.timeout_resume', 1000);
    } else {
      await Narrator.sayKey('red.resume', 1000);
    }
  }

  async function _secondPress() {
    _interruptAll();
    await Narrator.sayKey('red.second_press', 1500);
    G.phase = 'ended';
    Narrator.clear();
    showGameOver('IRREDEEMABLE', G.score);
  }

  // ---- Punishment pause ----
  // Returns 'red' | 'input' | 'timeout'

  function _punishmentPause(ms) {
    return new Promise(resolve => {
      let done = false;
      let dotCount = 0;
      const el = document.getElementById('narrator-text');

      const dotInterval = setInterval(() => {
        dotCount = (dotCount % 3) + 1;
        if (el) el.textContent = '.'.repeat(dotCount);
      }, 2000);
      G.timers.push(dotInterval);  // won't clear via clearTimeout but that's ok

      const timer = setTimeout(() => {
        if (done) return;
        done = true;
        clearInterval(dotInterval);
        G.waitingFor = null;
        resolve('timeout');
      }, ms);
      G.timers.push(timer);

      G.waitingFor = (action) => {
        if (done) return;
        if (action === 'red:press' || action.startsWith('red:press')) {
          done = true;
          clearInterval(dotInterval);
          clearTimeout(timer);
          G.waitingFor = null;
          resolve('red');
          return;
        }
        // cage opens during pause: irritated comment, dots continue
        if (action === 'cage:open') {
          Narrator.sayKey('red.cage_open', 800);
          return;
        }
        // Any other control ends the pause
        done = true;
        clearInterval(dotInterval);
        clearTimeout(timer);
        G.waitingFor = null;
        resolve('input');
      };
    });
  }

  // ---- Helpers ----

  function _interruptNarrator() {
    // Skip typewriter animation only — do NOT call clearTimers(),
    // which would destroy task runner timeouts and freeze the game.
    Narrator.skip();
  }

  function _interruptAll() {
    clearTimers();
    G.waitingFor = null;
  }

  function _alarm() {
    Sfx.alarm();
    setTimeout(() => Sfx.alarm(), 300);
  }

  function disable() { enabled = false; }
  function enable()  { enabled = true; }

  return { onCageTouched, onRedPressed, disable, enable };
})();
