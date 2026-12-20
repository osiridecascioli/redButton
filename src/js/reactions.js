// Reactive narrator — red button and cage interactions
// Depends on: Narrator, Phrases, G, Sfx, Countdown, Finale

const Reactions = (() => {
  let enabled = true;

  // ---- Cage interaction ----

  async function onCageTouched() {
    if (!enabled || G.phase !== 'playing') return;
    G.cageOpens++;

    const handle = Narrator.interrupt();

    const lines = Phrases.getRaw('red.cage_open');
    const idx = Math.min(G.cageOpens - 1, lines.length - 1);
    await handle.say(lines[idx], 1200);

    Countdown.start();
    await wait(1500);
    handle.release();
  }

  // ---- Red button press ----

  async function onRedPressed() {
    if (!enabled || G.phase !== 'playing') return;

    G.redPresses++;
    Sfx.bigPress();
    _alarm();

    if (G.redPresses >= 2) {
      Countdown.stop();
      await _secondPress();
      return;
    }

    Countdown.start();
    await _firstPress();
  }

  async function _firstPress() {
    const handle = Narrator.interrupt();
    _interruptAll();
    G.inPunishmentPause = true;

    const lines = Phrases.getRaw('red.first_press');
    for (const line of lines) {
      await handle.say(line, 1200);
    }

    const resolved = await _punishmentPause(30000);
    G.inPunishmentPause = false;
    handle.release();

    if (resolved === 'red') return;

    if (resolved === 'timeout') {
      await Narrator.sayKey('red.timeout_resume', 1000);
    } else {
      await Narrator.sayKey('red.resume', 1000);
    }
  }

  async function _secondPress() {
    _interruptAll();

    const lines = Phrases.getRaw('red.second_press');
    for (const line of lines) {
      await Narrator.say(line, 1500);
    }

    await Finale.endGame('IRREDEEMABLE');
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
        if (action === 'red:press') {
          done = true;
          clearInterval(dotInterval);
          clearTimeout(timer);
          G.waitingFor = null;
          resolve('red');
          return;
        }
        if (action === 'cage:open') {
          Narrator.sayKey('red.cage_open', 800);
          return;
        }
        done = true;
        clearInterval(dotInterval);
        clearTimeout(timer);
        G.waitingFor = null;
        resolve('input');
      };
    });
  }

  // ---- Helpers ----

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
