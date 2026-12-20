// Task runner — executes a task definition from tasks.js
// Depends on: Story.waitFor, Narrator, Phrases, G, Sfx, setScore, setStatus

const TASK_TIMEOUT = 15000;
const RED_INTERRUPT = 'red-button';

/**
 * Run a single task. Resolves when complete, rejects with
 * { interrupted: 'red-button' } if the red button is pressed mid-task.
 * @param {Object} task - task definition from Tasks.pick()
 * @returns {Promise<void>}
 */
async function runTask(task) {
  await Narrator.sayKey(task.instructionKey, 500, true);
  setStatus('TASK: ' + task.id.toUpperCase().replace(/-/g, ' '));

  for (const action of task.actions) {
    if (_isAlreadyCorrect(action)) {
      await Narrator.sayKey('task.already_correct', 600);
      continue;
    }

    const match = _actionMatch(action);
    let result = null;
    let attempts = 0;

    while (true) {
      result = await _waitWithInterrupt(match, TASK_TIMEOUT);

      if (result === RED_INTERRUPT) {
        throw { interrupted: RED_INTERRUPT };
      }

      if (result === null) {
        // timeout
        await Narrator.sayKey('task.timeout', 800);
        attempts++;
        continue;
      }

      if (_matches(result, action)) break;

      // Wrong action
      setScore(G.score - 5);
      await Narrator.sayKey('task.wrong', 800);
      attempts++;
    }
  }

  Sfx.success();
  setScore(G.score + 20);
  await Narrator.sayKey('task.success', 800);
}

/**
 * Pause between tasks. Narrator discourages red button presses.
 * Interruptible by red button (triggers punishment pause flow).
 * @param {number} taskIndex - 0-based index of task just completed
 * @returns {Promise<void>}
 */
async function interTaskPause(taskIndex) {
  const tier = taskIndex < 3 ? 'calm' : taskIndex < 6 ? 'nervous' : 'desperate';
  const delay = 3000 + Math.floor(Math.random() * 3) * 1000;

  // Wait the random delay, interruptible by red button
  const result = await _waitWithInterrupt('__none__', delay);

  if (result === RED_INTERRUPT) {
    throw { interrupted: RED_INTERRUPT };
  }

  await Narrator.sayKey('between.' + tier, 800);
}

/** Build the action match string from an action definition. */
function _actionMatch(action) {
  switch (action.type) {
    case 'btn':    return 'btn:' + action.target;
    case 'switch': return 'switch:' + action.target.toLowerCase() + ':' + action.value;
    case 'lever':  return 'lever:' + action.value;
    case 'dial':   return 'dial:' + action.value;
    case 'key':    return 'keypad:' + action.code;
    default:       return action.type;
  }
}

/** Check if a fired action matches the expected action definition. */
function _matches(fired, action) {
  return fired === _actionMatch(action);
}

/**
 * Returns true if the control is already in the target state,
 * so no interaction is needed.
 */
function _isAlreadyCorrect(action) {
  switch (action.type) {
    case 'switch':
      return G.switches[action.target.toLowerCase()] === (action.value === 'on');
    case 'lever':
      return G.lever === action.value;
    case 'dial':
      return G.dial === action.value;
    default:
      return false; // buttons, keypad: always require interaction
  }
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
      if (action === 'red:press' || action.startsWith('red:press')) {
        done = true;
        G.waitingFor = null;
        resolve(RED_INTERRUPT);
        return;
      }
      if (action.startsWith(match) || action === match) {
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
