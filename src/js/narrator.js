// Typewriter narrator system
const Narrator = (() => {
  let el, typing = false, skipRequested = false;
  const SPEED = 35; // ms per char

  function init() {
    el = document.getElementById('narrator-text');
    const box = document.getElementById('narrator');
    el.addEventListener('click', () => { skipRequested = true; });
  }

  function show() {
    document.getElementById('narrator').classList.add('active');
  }

  function hide() {
    document.getElementById('narrator').classList.remove('active');
  }

  // say(text, pause) or say(text, pause, true) to mark as instruction
  async function say(text, pause, instruction) {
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

    if (pause > 0) {
      await wait(pause);
    }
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

  function clear() {
    el.innerHTML = '';
    hide();
  }

  return { init, say, sayLines, clear, show, hide };
})();
