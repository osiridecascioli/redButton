// Story beats - the narrator's script
const Story = (() => {

  // Returns a promise that resolves when the player does the expected action
  function waitFor(match) {
    return new Promise(resolve => {
      G.waitingFor = (action) => {
        if (action.startsWith(match) || action === match) {
          G.waitingFor = null;
          resolve(action);
        }
      };
    });
  }

  // Also resolve on timeout (player is too slow or ignoring)
  function waitForOrTimeout(match, ms) {
    return new Promise(resolve => {
      let done = false;
      G.waitingFor = (action) => {
        if (!done && (action.startsWith(match) || action === match)) {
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

  // Catch any action while narrator talks
  function waitForAny() {
    return new Promise(resolve => {
      G.waitingFor = (action) => {
        G.waitingFor = null;
        resolve(action);
      };
    });
  }

  async function run() {
    G.phase = 'playing';
    await intro();
    await chapter1();
    await chapter2();
    await chapter3();
    await chapter4();
    await chapter5();
    await chapter6();
    await redButtonSequence();
  }

  return { run, waitFor, waitForOrTimeout, waitForAny };
})();
