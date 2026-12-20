// Persistence layer — localStorage-backed save data
const Save = (() => {
  const KEY = 'redB';
  const VERSION = 1;
  const MAX_ENDINGS = 50;

  const DEFAULTS = {
    v: VERSION,
    totalGames: 0,
    totalPresses: 0,
    endings: [],
    lastPlayed: null,
  };

  /** Read and parse save data from localStorage. Returns defaults on any error. */
  function _load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { ...DEFAULTS, endings: [] };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || parsed.v !== VERSION) {
        return { ...DEFAULTS, endings: [] };
      }
      return {
        v: VERSION,
        totalGames: Number(parsed.totalGames) || 0,
        totalPresses: Number(parsed.totalPresses) || 0,
        endings: Array.isArray(parsed.endings) ? parsed.endings.slice() : [],
        lastPlayed: parsed.lastPlayed || null,
      };
    } catch (_) {
      return { ...DEFAULTS, endings: [] };
    }
  }

  /** Write data object to localStorage. Silently fails if unavailable. */
  function _save(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (_) {
      // private browsing or quota exceeded — ignore
    }
  }

  /**
   * Return the current save data snapshot.
   * @returns {{ totalGames: number, totalPresses: number, endings: string[] }}
   */
  function get() {
    const d = _load();
    return { totalGames: d.totalGames, totalPresses: d.totalPresses, endings: d.endings.slice() };
  }

  /**
   * Record a completed game.
   * @param {string} endingType  - e.g. "PREDICTABLE", "COMPLIANT", "IRREDEEMABLE"
   * @param {number} score       - final score
   * @param {number} presses     - red button presses this game
   */
  function addGame(endingType, score, presses) {
    const d = _load();
    d.totalGames += 1;
    d.totalPresses += (Number(presses) || 0);
    d.endings.push(String(endingType));
    if (d.endings.length > MAX_ENDINGS) d.endings.shift();
    d.lastPlayed = new Date().toISOString();
    _save(d);
  }

  /**
   * Shortcut for number of games played.
   * @returns {number}
   */
  function getGameCount() {
    return _load().totalGames;
  }

  /** Clear all save data. */
  function reset() {
    try {
      localStorage.removeItem(KEY);
    } catch (_) {
      // ignore
    }
  }

  return { get, addGame, getGameCount, reset };
})();
