// Phrase registry — core module + get() API
// Pool entries are added by phrases-intro.js, phrases-tasks.js, phrases-red.js

const Phrases = (() => {
  const _pool = {};

  /**
   * Register one or more keys into the pool.
   * @param {Object} entries - { key: [variant, ...] }
   */
  function register(entries) {
    for (const [key, variants] of Object.entries(entries)) {
      _pool[key] = variants;
    }
  }

  /**
   * Return a random variant string for the given key.
   * If the key doesn't exist, returns the key itself as a fallback.
   * @param {string} key
   * @returns {string}
   */
  function get(key) {
    const variants = _pool[key];
    if (!variants || variants.length === 0) return key;
    return variants[Math.floor(Math.random() * variants.length)];
  }

  /**
   * Return the raw pool entry for `key` without random pick.
   * Used for sequential content (endings, red press sequences).
   * @param {string} key
   * @returns {Array|null}
   */
  function getRaw(key) {
    return _pool[key] || null;
  }

  return { register, get, getRaw, _pool };
})();
