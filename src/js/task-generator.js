// Task generator — dynamic task creation from current G state.
// Depends on: G, ACTION_GENERATORS (task-generators-data.js)

/** Map action type → control group ID used by Reveal */
function _controlGroupFor(action) {
  const map = {
    btn:      'color-buttons',
    switch:   'switches',
    key:      'keypad',
    lever:    'lever',
    dial:     'dial',
    flip:     'flip-switches',
    throttle: 'throttle',
    freq:     'freq',
    led:      'leds',
    mode:     'rotary',
  };
  return map[action.type] || action.type;
}

/** Fisher-Yates shuffle in place. */
function _shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

/** Pick a random element from an array. */
function _randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const TaskGen = (() => {

  /**
   * Generate a task with `count` actions, each from a different
   * control type, guaranteed to require a state change.
   * @param {number} count - 1, 2, 4, or 2–7 for the N slot
   * @returns {{ actions, instruction, controls, _matches }}
   */
  function generate(count) {
    const shuffled = [...ACTION_GENERATORS];
    _shuffle(shuffled);

    const picked = [];
    const usedTypes = new Set();

    for (const gen of shuffled) {
      if (picked.length >= count) break;
      if (usedTypes.has(gen.type)) continue;
      const result = gen.generate();
      picked.push(result);
      usedTypes.add(gen.type);
    }

    // If count > available types, allow repeats to fill remainder
    while (picked.length < count) {
      const gen = _randomFrom(ACTION_GENERATORS);
      picked.push(gen.generate());
    }

    return {
      actions:     picked.map(p => p.action),
      instruction: picked.map(p => p.text).join(' '),
      controls:    [...new Set(picked.map(p => _controlGroupFor(p.action)))],
      _matches:    picked.map(p => p.match),
    };
  }

  return { generate };
})();
