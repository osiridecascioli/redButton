// Countdown timer — purely cosmetic tension device.
// Independent lifecycle: does NOT use G.timers.

const Countdown = (() => {
  let el;
  let intervalId = null;
  let remaining = 0; // hundredths of a second

  function init() {
    el = document.getElementById('countdown');
  }

  /** Start or restart the countdown from 10.00 seconds. */
  function start() {
    remaining = 1000;
    _show();
    _clearInterval();
    intervalId = setInterval(_tick, 10);
  }

  /** Immediately hide and stop the countdown. */
  function stop() {
    _clearInterval();
    remaining = 0;
    _hide();
  }

  function _tick() {
    remaining--;
    if (remaining <= 0) {
      remaining = 0;
      _clearInterval();
      _update();
      setTimeout(() => {
        _hide();
        if (G.phase !== 'ended') Narrator.sayKey('countdown.expired', 1000);
      }, 500);
      return;
    }
    _update();
  }

  function _update() {
    if (!el) return;
    const secs = Math.floor(remaining / 100);
    const hundredths = remaining % 100;
    el.textContent = secs + '.' + String(hundredths).padStart(2, '0');
    el.classList.toggle('urgent', remaining < 300);
  }

  function _show() {
    if (!el) return;
    el.classList.remove('hidden', 'urgent');
  }

  function _hide() {
    if (!el) return;
    el.classList.add('hidden');
    el.classList.remove('urgent');
  }

  function _clearInterval() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  return { init, start, stop };
})();
