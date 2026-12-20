// Control interactions - wiring up all the UI elements
const Controls = (() => {

  function onSwitch(id, el) {
    const on = el.dataset.state === 'off';
    el.dataset.state = on ? 'on' : 'off';
    G.switches[id] = on;
    on ? Sfx.switchOn() : Sfx.switchOff();
    addAction('switch:' + id + ':' + (on ? 'on' : 'off'));
    checkAction('switch:' + id + ':' + (on ? 'on' : 'off'));
  }

  function onColorBtn(color, el) {
    Sfx.click();
    el.classList.add('lit');
    setTimeout(() => el.classList.remove('lit'), 200);
    addAction('btn:' + color);
    checkAction('btn:' + color);
  }

  function onKeypad(key) {
    Sfx.click();
    if (key === 'C') {
      G.keypadInput = '';
    } else if (key === 'E') {
      addAction('keypad:' + G.keypadInput);
      checkAction('keypad:' + G.keypadInput);
      G.keypadInput = '';
    } else if (G.keypadInput.length < 4) {
      G.keypadInput += key;
    }
    const disp = document.getElementById('keypad-display');
    disp.textContent = (G.keypadInput + '----').slice(0, 4);
  }

  function onLever(dir) {
    const newPos = Math.max(0, Math.min(3, G.lever + dir));
    if (newPos === G.lever) return;
    G.lever = newPos;
    Sfx.click();
    const handle = document.getElementById('lever-handle');
    handle.style.bottom = (5 + newPos * 30) + 'px';
    addAction('lever:' + newPos);
    checkAction('lever:' + newPos);
  }

  function onDial() {
    G.dial = (G.dial + 1) % 10;
    Sfx.click();
    const knob = document.getElementById('dial-knob');
    knob.style.transform = 'rotate(' + (G.dial * 36) + 'deg)';
    document.getElementById('dial-value').textContent = G.dial;
    addAction('dial:' + G.dial);
    checkAction('dial:' + G.dial);
  }

  function onCage() {
    if (G.cageOpen) return;
    G.cageOpen = true;
    Sfx.alarm();
    document.getElementById('red-button-cage').classList.remove('closed');
    document.getElementById('red-button-cage').classList.add('open');
    document.getElementById('btn-red').classList.remove('disabled');
    addAction('cage:open');
    checkAction('cage:open');
    Reactions.onCageTouched();
  }

  function onRedButton() {
    G.redPressCount++;
    addAction('red:press:' + G.redPressCount);
    checkAction('red:press');
    // Direct resolver for rebel path (always listening)
    if (G.redRebelResolve) {
      G.redRebelResolve();
      G.redRebelResolve = null;
      return;
    }
    Reactions.onRedPressed();
  }

  // Story checks this
  function checkAction(action) {
    if (G.waitingFor && typeof G.waitingFor === 'function') {
      G.waitingFor(action);
    }
  }

  return { onSwitch, onColorBtn, onKeypad, onLever, onDial, onCage, onRedButton, checkAction };
})();
