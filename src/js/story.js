// Story engine — new game loop using tasks, task-runner, reveal
const Story = (() => {

  // Game sequence: groups to run, in order
  const _sequence = () => {
    const n = 2 + Math.floor(Math.random() * 6); // 2-7
    return [1, 1, 2, 2, 4, 4, n, n];
  };

  async function run() {
    G.phase = 'playing';
    G.redPresses = 0;
    G.cageOpens = 0;
    G.inPunishmentPause = false;
    Tasks.reset();
    Reveal.hideAll();

    await _intro();
    await _gameLoop();
  }

  async function _intro() {
    await Narrator.sayKey('intro.welcome', 1000);
    await Narrator.sayKey('intro.red_warning', 1200);
    await Narrator.sayKey('intro.start', 500);
  }

  async function _gameLoop() {
    const sequence = _sequence();

    for (let i = 0; i < sequence.length; i++) {
      const group = sequence[i];
      let task = Tasks.pick(group);

      Reveal.revealForTask(task, i);

      // Run task (with retry on red button interruption)
      let done = false;
      while (!done) {
        try {
          await runTask(task);
          done = true;
        } catch (err) {
          if (err && err.interrupted === 'red-button') {
            // Punishment pause handled by Reactions.onRedPressed
            // After it resolves, pick a new task from same group
            await _waitForPauseEnd();
            if (G.phase === 'ended') return;
            task = Tasks.pick(group);
          } else {
            throw err;
          }
        }
      }

      // Inter-task pause (not after last task)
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

    await _finale();
  }

  async function _waitForPauseEnd() {
    // Poll until punishment pause is over or game ended
    return new Promise(resolve => {
      const check = () => {
        if (!G.inPunishmentPause || G.phase === 'ended') { resolve(); return; }
        const t = setTimeout(check, 200);
        G.timers.push(t);
      };
      check();
    });
  }

  async function _finale() {
    if (G.phase === 'ended') return;
    G.step = 100; // disable mid-game reactions

    await Narrator.say("All tasks complete. Impressive.", 1200);
    await wait(1800);

    if (G.redPresses > 0) {
      await Narrator.say("You've already pressed it once. Want to try again?", 1200);
    } else {
      await Narrator.say("The red button is now unlocked. You may press it.", 1200);
      await Narrator.say("Or don't. I don't care.", 1500);
    }

    setStatus("...");
    const result = await _waitRedOrTimeout(10000);
    await _endGame(result === 'red' ? 'PREDICTABLE' : 'COMPLIANT');
  }

  function _waitRedOrTimeout(ms) {
    return new Promise(resolve => {
      let done = false;
      G.waitingFor = (action) => {
        if (done) return;
        if (action === 'red:press' || action.startsWith('red:press')) {
          done = true; G.waitingFor = null; resolve('red');
        }
      };
      const t = setTimeout(() => {
        if (!done) { done = true; G.waitingFor = null; resolve('timeout'); }
      }, ms);
      G.timers.push(t);
    });
  }

  async function _endGame(endingType) {
    G.phase = 'ended';
    if (endingType === 'PREDICTABLE') {
      Sfx.bigPress();
      await Narrator.sayKey('ending.predictable', 1500);
    } else {
      await Narrator.sayKey('ending.compliant', 1500);
    }
    await Narrator.say("Your replacement starts Monday.", 1800);
    Narrator.clear();
    Save.addGame(endingType, G.score, G.redPresses);
    showGameOver(endingType, G.score);
  }

  // Expose waitFor for any remaining legacy callers
  function waitFor(match) {
    return new Promise(resolve => {
      G.waitingFor = (action) => {
        if (action.startsWith(match) || action === match) {
          G.waitingFor = null; resolve(action);
        }
      };
    });
  }

  function waitForOrTimeout(match, ms) {
    return new Promise(resolve => {
      let done = false;
      G.waitingFor = (action) => {
        if (!done && (action.startsWith(match) || action === match)) {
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
