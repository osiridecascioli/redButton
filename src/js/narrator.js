// Typewriter narrator system
const Narrator = (() => {
  let el, typing = false, skipRequested = false;
  const SPEED = 35; // ms per char

  // Interrupt lock — prevents race between cage/red reactions and ongoing sequences
  let _interruptPromise = null;
  let _interruptResolve = null;

  function init() {
    el = document.getElementById('narrator-text');
    document.getElementById('narrator');
    el.addEventListener('click', () => { skipRequested = true; });
  }

  function show() {
    document.getElementById('narrator').classList.add('active');
  }

  function hide() {
    document.getElementById('narrator').classList.remove('active');
  }

  async function _sayCore(text, pause, instruction) {
    if (typeof pause === 'undefined') pause = 800;
    show();
    typing = true;
    skipRequested = false;
    el.innerHTML = '<span class="cursor"></span>';

    for (let i = 0; i < text.length; i++) {
      if (skipRequested) {
        el.innerHTML = text;
        break;
      }
      el.innerHTML = text.slice(0, i + 1) + '<span class="cursor"></span>';
      await wait(SPEED);
    }

    el.innerHTML = text;
    typing = false;

    if (text !== '...') Log.add(text, !!instruction);

    if (typeof G !== 'undefined' && G.actionsLog) {
      G.actionsLog.push({ narrator: text, time: Date.now() });
    }

    if (pause > 0) {
      await wait(pause);
    }
  }

  /**
   * Interrupt current narrator flow. Skips current typewriter and
   * holds a lock so the interrupted sequence waits before resuming.
   * @returns {{ release: Function, say: Function }}
   */
  function interrupt() {
    skipRequested = true;
    _interruptPromise = new Promise(r => { _interruptResolve = r; });
    return {
      release() {
        if (_interruptResolve) _interruptResolve();
        _interruptPromise = null;
        _interruptResolve = null;
      },
      /** Say text without checking the interrupt lock (no deadlock). */
      say(text, pause, instruction) {
        return _sayCore(text, pause, instruction);
      },
    };
  }

  async function say(text, pause, instruction) {
    if (_interruptPromise) await _interruptPromise;
    return _sayCore(text, pause, instruction);
  }

  async function sayLines(lines) {
    for (const line of lines) {
      if (typeof line === 'string') {
        await say(line, 1200);
      } else {
        await say(line.text, line.pause || 1200);
      }
    }
  }

  /**
   * Pick a random variant from the Phrases pool for `key` and say it.
   * If the variant is an array of strings, say each line in sequence.
   * @param {string} key - dot-notation phrase key
   * @param {number} [pause=1200]
   */
  async function sayPool(key, pause) {
    const variant = (typeof Phrases !== 'undefined') ? Phrases.get(key) : key;
    if (Array.isArray(variant)) {
      for (const line of variant) {
        await say(line, pause || 1200);
      }
    } else {
      await say(variant, pause || 1200);
    }
  }

  /**
   * Say a phrase looked up from the Phrases pool.
   * @param {string} key - dot-notation phrase key
   * @param {number} [pause=800]
   * @param {boolean} [instruction=false]
   */
  async function sayKey(key, pause, instruction) {
    const text = (typeof Phrases !== 'undefined') ? Phrases.get(key) : key;
    await say(text, pause, instruction);
  }

  function clear() {
    el.innerHTML = '';
    hide();
  }

  /** Skip the current typewriter animation to end immediately. */
  function skip() { skipRequested = true; }

  return { init, say, sayKey, sayLines, sayPool, interrupt, clear, show, hide, skip };
})();
