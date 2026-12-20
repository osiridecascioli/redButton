// Story engine — game loop using tasks, task-runner, reveal, Finale
const Story = (() => {

  // Game sequence: action counts per task
  const _sequence = () => {
    const n = 2 + Math.floor(Math.random() * 6); // 2-7
    return [1, 1, 2, 2, 4, 4, n, n];
  };

  async function run() {
    G.phase = 'playing';
    G.redPresses = 0;
    G.cageOpens = 0;
    G.inPunishmentPause = false;
    G.taskIndex = 0;
    Reveal.hideAll();

    await _intro();
    await _gameLoop();
  }

  async function _intro() {
    await Narrator.say("Ah. There you are.", 800);
    await Narrator.say("Welcome to Monitoring Station 7B.", 1000);
    await Narrator.say("Your predecessor... left rather suddenly.", 1200);
    await Narrator.say("Don't worry about the stains.", 1500);
    await wait(2000);
    await Narrator.say("Before we begin.", 800);
    await Narrator.say("See that red button? The big one, at the bottom.", 1000);
    await Narrator.say("With the safety cover.", 800);
    await Narrator.say("Do not touch it.", 1200);
    await Narrator.say("Ever.", 1500);
    await Narrator.say("I cannot stress this enough.", 1200);
    await wait(1500);
    await Narrator.say("Your job is very simple. Even you can do it.", 1000);
    await Narrator.say("Probably.", 1200);
    await Narrator.say("Let's begin with something easy.", 800);
  }

  async function _gameLoop() {
    const sequence = _sequence();

    for (let i = 0; i < sequence.length; i++) {
      const count = sequence[i];
      G.taskIndex = i;
      let task = TaskGen.generate(count);

      Reveal.revealForTask(task, i);

      let done = false;
      while (!done) {
        try {
          await runTask(task);
          done = true;
        } catch (err) {
          if (err && err.interrupted === 'red-button') {
            await _waitForPauseEnd();
            if (G.phase === 'ended') return;
            task = TaskGen.generate(count);
          } else {
            throw err;
          }
        }
      }

      // Inter-task beat (not after last task)
      if (i < sequence.length - 1) {
        try {
          await interTaskPause(i);
        } catch (err) {
          if (err && err.interrupted === 'red-button') {
            await _waitForPauseEnd();
            if (G.phase === 'ended') return;
          } else {
            throw err;
          }
        }
      }
    }

    await Finale.run();
  }

  async function _waitForPauseEnd() {
    return new Promise(resolve => {
      const check = () => {
        if (!G.inPunishmentPause || G.phase === 'ended') { resolve(); return; }
        const t = setTimeout(check, 200);
        G.timers.push(t);
      };
      check();
    });
  }

  // Legacy helpers for any remaining callers
  function waitFor(match) {
    return new Promise(resolve => {
      G.waitingFor = (action) => {
        if (action === match) { G.waitingFor = null; resolve(action); }
      };
    });
  }

  function waitForOrTimeout(match, ms) {
    return new Promise(resolve => {
      let done = false;
      G.waitingFor = (action) => {
        if (!done && action === match) {
          done = true; G.waitingFor = null; resolve(action);
        }
      };
      const t = setTimeout(() => {
        if (!done) { done = true; G.waitingFor = null; resolve(null); }
      }, ms);
      G.timers.push(t);
    });
  }

  return { run, waitFor, waitForOrTimeout };
})();
