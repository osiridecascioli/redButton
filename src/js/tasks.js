// Task registry — pool-based task system
// Tasks are grouped by difficulty tier: 1, 2, 4, N

const Tasks = (() => {
  // Track used task ids per session to avoid repeats within a playthrough
  const _used = { 1: new Set(), 2: new Set(), 4: new Set(), N: new Set() };

  // Game sequence: always [1, 1, 2, 2, 4, 4, N, N]
  // N is a random integer 2-7, rolled once per slot
  const groups = [1, 1, 2, 2, 4, 4, 'N', 'N'];

  const _pool = {
    1: [
      { id: 'green-btn',  group: 1, actions: [{ type: 'btn', target: 'green' }],   controls: ['color-buttons'], instructionKey: 'task.green_btn' },
      { id: 'blue-btn',   group: 1, actions: [{ type: 'btn', target: 'blue' }],    controls: ['color-buttons'], instructionKey: 'task.blue_btn' },
      { id: 'yellow-btn', group: 1, actions: [{ type: 'btn', target: 'yellow' }],  controls: ['color-buttons'], instructionKey: 'task.yellow_btn' },
      { id: 'aux-on',     group: 1, actions: [{ type: 'switch', target: 'aux', value: 'on' }], controls: ['switches'], instructionKey: 'task.aux_on' },
      { id: 'backup-on',  group: 1, actions: [{ type: 'switch', target: 'backup', value: 'on' }], controls: ['switches'], instructionKey: 'task.backup_on' },
      { id: 'aux-off',    group: 1, actions: [{ type: 'switch', target: 'aux', value: 'off' }], controls: ['switches'], instructionKey: 'task.aux_off' },
      { id: 'backup-off', group: 1, actions: [{ type: 'switch', target: 'backup', value: 'off' }], controls: ['switches'], instructionKey: 'task.backup_off' },
      { id: 'lever-1',    group: 1, actions: [{ type: 'lever', target: null, value: 1 }], controls: ['lever'], instructionKey: 'task.lever_1' },
    ],
    2: [
      { id: 'green-blue',       group: 2, actions: [{ type: 'btn', target: 'green' }, { type: 'btn', target: 'blue' }], controls: ['color-buttons'], instructionKey: 'task.green_blue' },
      { id: 'aux-green',        group: 2, actions: [{ type: 'switch', target: 'aux', value: 'on' }, { type: 'btn', target: 'green' }], controls: ['switches', 'color-buttons'], instructionKey: 'task.aux_green' },
      { id: 'lever-dial',       group: 2, actions: [{ type: 'lever', target: null, value: 2 }, { type: 'dial', target: null, value: 5 }], controls: ['lever', 'dial'], instructionKey: 'task.lever_dial' },
      { id: 'code-simple',      group: 2, actions: [{ type: 'key', code: '1234' }, { type: 'btn', target: 'blue' }], controls: ['keypad', 'color-buttons'], instructionKey: 'task.code_simple' },
      { id: 'backup-yellow',    group: 2, actions: [{ type: 'switch', target: 'backup', value: 'on' }, { type: 'btn', target: 'yellow' }], controls: ['switches', 'color-buttons'], instructionKey: 'task.backup_yellow' },
      { id: 'aux-on-off',       group: 2, actions: [{ type: 'switch', target: 'aux', value: 'on' }, { type: 'switch', target: 'aux', value: 'off' }], controls: ['switches'], instructionKey: 'task.aux_on_off' },
      { id: 'throttle-up-down', group: 2, actions: [{ type: 'lever', target: null, value: 3 }, { type: 'lever', target: null, value: 0 }], controls: ['lever'], instructionKey: 'task.throttle_up_down' },
    ],
    4: [
      { id: 'aux-dial-backup-blue', group: 4, actions: [{ type: 'switch', target: 'aux', value: 'on' }, { type: 'dial', target: null, value: 7 }, { type: 'switch', target: 'backup', value: 'on' }, { type: 'btn', target: 'blue' }], controls: ['switches', 'dial', 'color-buttons'], instructionKey: 'task.aux_dial_backup' },
      { id: 'lever-code-green',     group: 4, actions: [{ type: 'lever', target: null, value: 3 }, { type: 'key', code: '9999' }, { type: 'btn', target: 'green' }, { type: 'btn', target: 'yellow' }], controls: ['lever', 'keypad', 'color-buttons'], instructionKey: 'task.lever_code_green' },
      { id: 'full-sequence',        group: 4, actions: [{ type: 'switch', target: 'override', value: 'on' }, { type: 'dial', target: null, value: 3 }, { type: 'btn', target: 'blue' }, { type: 'key', code: '0000' }], controls: ['switches', 'dial', 'color-buttons', 'keypad'], instructionKey: 'task.full_sequence' },
      { id: 'lever-switches',       group: 4, actions: [{ type: 'lever', target: null, value: 2 }, { type: 'switch', target: 'aux', value: 'on' }, { type: 'switch', target: 'backup', value: 'on' }, { type: 'btn', target: 'yellow' }], controls: ['lever', 'switches', 'color-buttons'], instructionKey: 'task.lever_switches' },
    ],
    N: [
      { id: 'triple-btn',   group: 'N', actions: [{ type: 'btn', target: 'green' }, { type: 'btn', target: 'blue' }, { type: 'btn', target: 'yellow' }], controls: ['color-buttons'], instructionKey: 'task.triple_btn' },
      { id: 'dial-sequence',group: 'N', actions: [{ type: 'dial', target: null, value: 1 }, { type: 'dial', target: null, value: 4 }, { type: 'dial', target: null, value: 7 }, { type: 'btn', target: 'green' }, { type: 'btn', target: 'blue' }], controls: ['dial', 'color-buttons'], instructionKey: 'task.dial_sequence' },
      { id: 'memory-test',  group: 'N', actions: [{ type: 'switch', target: 'aux', value: 'on' }, { type: 'lever', target: null, value: 1 }, { type: 'dial', target: null, value: 6 }, { type: 'btn', target: 'yellow' }], controls: ['switches', 'lever', 'dial', 'color-buttons'], instructionKey: 'task.memory_test' },
      { id: 'rapid-switch', group: 'N', actions: [{ type: 'switch', target: 'override', value: 'on' }, { type: 'switch', target: 'aux', value: 'on' }, { type: 'switch', target: 'backup', value: 'on' }, { type: 'btn', target: 'green' }, { type: 'btn', target: 'blue' }, { type: 'btn', target: 'yellow' }], controls: ['switches', 'color-buttons'], instructionKey: 'task.rapid_switch' },
    ],
  };

  /**
   * Pick a random task from the given group, avoiding repeats.
   * @param {number|string} group - 1, 2, 4, or 'N'
   * @returns {Object} task definition (deep copy)
   */
  function pick(group) {
    const pool = _pool[group];
    if (!pool || pool.length === 0) return null;
    const used = _used[group];
    let available = pool.filter(t => !used.has(t.id));
    if (available.length === 0) {
      // Pool exhausted — allow repeats, reset used set
      used.clear();
      available = pool.slice();
    }
    const task = available[Math.floor(Math.random() * available.length)];
    used.add(task.id);
    // Deep copy actions array so callers can't mutate pool
    return { ...task, actions: task.actions.map(a => ({ ...a })) };
  }

  /** Reset used-task tracking (call at start of each game). */
  function reset() {
    for (const g of Object.keys(_used)) _used[g].clear();
  }

  return { pick, reset, groups, _pool };
})();
