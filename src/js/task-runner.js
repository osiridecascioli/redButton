// Task runner — executes a generated task from TaskGen.generate()
// Depends on: Narrator, Phrases, G, Sfx, setScore, setStatus

const TASK_TIMEOUT = 15000;
const RED_INTERRUPT = 'red-button';

/** Map task index → emotional phase name. */
function _getPhase(taskIndex) {
  if (taskIndex < 2) return 'condescending';
  if (taskIndex < 4) return 'grudging';
  if (taskIndex < 6) return 'nervous';
  return 'unraveling';
}

/**
 * Run a single task. Resolves when complete, rejects with
 * { interrupted: 'red-button' } if the red button is pressed mid-task.
 * @param {Object} task - generated task from TaskGen.generate()
 * @returns {Promise<void>}
 */
async function runTask(task) {
  const total = task.actions.length;
  setProgress(0);

  await Narrator.say(task.instruction, 500, true);
  setStatus('TASK ACTIVE');

  for (let i = 0; i < task.actions.length; i++) {
    const match = task._matches[i];
    let result = null;

    while (true) {
      result = await _waitWithInterrupt(match, TASK_TIMEOUT);

      if (result === RED_INTERRUPT) {
        throw { interrupted: RED_INTERRUPT };
      }

      if (result === null) {
        await Narrator.sayPool('task.timeout', 800);
        continue;
      }

      if (result === match) break;

      setScore(G.score - 5);
      await Narrator.sayPool('task.wrong', 800);
    }

    setProgress((i + 1) / total * 100);
  }

  completeProgress();
  Sfx.success();
  setScore(G.score + 20);
  await Narrator.sayPool('success.' + _getPhase(G.taskIndex), 1000);
}


/**
 * Pause between tasks with positional narrative beat.
 * Interruptible by red button.
 * @param {number} taskIndex - 0-based index of task just completed
 * @returns {Promise<void>}
 */
async function interTaskPause(taskIndex) {
  const delay = 3000 + Math.floor(Math.random() * 3) * 1000;
  const result = await _waitWithInterrupt('__none__', delay);

  if (result === RED_INTERRUPT) {
    throw { interrupted: RED_INTERRUPT };
  }

  // Positional beat: after.1 through after.7 (index 0 → "after.1")
  const beatKey = 'after.' + (taskIndex + 1);
  await Narrator.sayPool(beatKey, 1200);
}

/**
 * Wait for a matching action, any red press, or timeout.
 * Returns the matched action string, null on timeout,
 * or the RED_INTERRUPT sentinel.
 */
function _waitWithInterrupt(match, ms) {
  return new Promise(resolve => {
    let done = false;

    G.waitingFor = (action) => {
      if (done) return;
      if (action === 'red:press') {
        done = true;
        G.waitingFor = null;
        resolve(RED_INTERRUPT);
        return;
      }
      if (action === match) {
        done = true;
        G.waitingFor = null;
        resolve(action);
      }
    };

    const t = setTimeout(() => {
      if (!done) { done = true; G.waitingFor = null; resolve(null); }
    }, ms);
    G.timers.push(t);
  });
}
