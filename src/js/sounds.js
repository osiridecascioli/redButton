// Minimal sound effects via Web Audio API
const Sfx = (() => {
  let ctx;

  function getCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }

  function beep(freq, duration, vol) {
    const c = getCtx();
    const o = c.createOscillator();
    const g = c.createGain();
    o.connect(g);
    g.connect(c.destination);
    o.frequency.value = freq || 440;
    g.gain.value = vol || 0.1;
    o.start();
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + (duration || 0.1));
    o.stop(c.currentTime + (duration || 0.1));
  }

  function click() { beep(800, 0.05, 0.08); }
  function switchOn() { beep(600, 0.08, 0.06); }
  function switchOff() { beep(400, 0.08, 0.06); }
  function error() { beep(200, 0.3, 0.12); }
  function success() {
    beep(523, 0.1, 0.08);
    setTimeout(() => beep(659, 0.1, 0.08), 100);
    setTimeout(() => beep(784, 0.15, 0.08), 200);
  }
  function alarm() {
    beep(440, 0.2, 0.15);
    setTimeout(() => beep(330, 0.2, 0.15), 200);
    setTimeout(() => beep(440, 0.2, 0.15), 400);
  }
  function bigPress() { beep(80, 0.5, 0.2); }

  return { click, switchOn, switchOff, error, success, alarm, bigPress, beep };
})();
