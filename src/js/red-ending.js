// Full-screen red ending sequence (2nd press → overlay → game over)
// Depends on: Narrator, Phrases, G, Countdown, Save, showGameOver

const RedEnding = (() => {

  async function run() {
    // Disable button + close cage
    const btn = document.getElementById('btn-red');
    if (btn) btn.classList.add('disabled');
    const cage = document.getElementById('red-button-cage');
    if (cage) { cage.classList.remove('open'); cage.classList.add('closed'); }

    await _redFlash();

    // Hide narrator and log — overlay takes over
    Narrator.clear();
    const log = document.getElementById('log-panel');
    if (log) log.style.display = 'none';

    // Build overlay
    const overlay = document.createElement('div');
    overlay.id = 'red-press-overlay';
    document.body.appendChild(overlay);
    const textEl = document.createElement('div');
    textEl.id = 'red-press-text';
    overlay.appendChild(textEl);

    await wait(500); // let overlay fade in

    // Second press monologue
    const pressLines = Phrases.getRaw('red.second_press');
    for (const line of pressLines) {
      await _overlayType(textEl, line, 1500);
    }

    // Ending lines
    const endLines = Phrases.getRaw('ending.irredeemable');
    if (endLines) {
      for (const line of endLines) {
        await _overlayType(textEl, line, 1500);
      }
    }

    await wait(2000);

    G.phase = 'ended';
    Countdown.stop();
    Save.addGame('IRREDEEMABLE', G.score, G.redPresses);
    showGameOver('IRREDEEMABLE', G.score);
  }

  async function _redFlash() {
    const flash = document.createElement('div');
    flash.id = 'red-flash';
    document.body.appendChild(flash);

    flash.style.background = '#cc0000';
    await wait(100);
    flash.style.background = '#fff';
    await wait(100);
    flash.style.background = '#cc0000';
    await wait(100);
    flash.style.background = '#000';
    await wait(300);
    flash.remove();
  }

  async function _overlayType(el, text, pause) {
    el.textContent = '';
    for (let i = 0; i < text.length; i++) {
      el.textContent = text.slice(0, i + 1);
      await wait(45);
    }
    if (typeof G !== 'undefined' && G.actionsLog) {
      G.actionsLog.push({ narrator: text, time: Date.now() });
    }
    await wait(pause);
  }

  return { run };
})();
