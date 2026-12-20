// Reveal manager — controls progressive reveal of control groups
// Groups appear during gameplay via CSS transitions.

const Reveal = (() => {
  const shown = new Set();

  // All known group IDs (minus red-button which is always visible)
  const ALL_GROUPS = [
    'color-buttons', 'switches', 'keypad', 'lever', 'dial',
    'flip-switches', 'throttle', 'freq', 'leds', 'rotary',
  ];

  /**
   * Show a single control group with a fade-in animation.
   * @param {string} groupId
   */
  function revealGroup(groupId) {
    if (shown.has(groupId)) return;
    shown.add(groupId);
    const el = document.querySelector('[data-control-group="' + groupId + '"]');
    if (!el) return;
    el.style.display = '';
    // Trigger transition on next frame
    requestAnimationFrame(() => el.classList.add('revealed'));
  }

  /**
   * Reveal all control groups needed by a task. At tier boundaries
   * (task indices 2, 4, 6) also reveal extra groups as noise.
   * @param {Object} task - task definition with .controls array
   * @param {number} taskIndex - 0-based index of current task
   */
  function revealForTask(task, taskIndex) {
    // Always reveal what the task needs
    for (const group of task.controls) {
      revealGroup(group);
    }
    // Extra reveals at tier boundaries
    const extras = { 2: 2, 4: 4, 6: 3 };
    const extraCount = extras[taskIndex] || 0;
    if (extraCount > 0) _revealExtras(extraCount);
  }

  /**
   * Reveal a specific tier's worth of extra groups (by tier number 1-4).
   * @param {number} tierNumber
   */
  function revealTier(tierNumber) {
    const counts = { 1: 1, 2: 2, 3: 4, 4: ALL_GROUPS.length };
    const target = counts[tierNumber] || 0;
    _revealExtras(target - shown.size);
  }

  /** Hide all groups (reset for new game). */
  function hideAll() {
    shown.clear();
    for (const id of ALL_GROUPS) {
      const el = document.querySelector('[data-control-group="' + id + '"]');
      if (!el) continue;
      el.classList.remove('revealed');
      el.style.display = 'none';
    }
  }

  // ---- private ----

  function _revealExtras(count) {
    if (count <= 0) return;
    const hidden = ALL_GROUPS.filter(id => !shown.has(id));
    // Shuffle hidden array
    for (let i = hidden.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [hidden[i], hidden[j]] = [hidden[j], hidden[i]];
    }
    for (let i = 0; i < Math.min(count, hidden.length); i++) {
      revealGroup(hidden[i]);
    }
  }

  return { shown, revealGroup, revealForTask, revealTier, hideAll };
})();
