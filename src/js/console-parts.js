// Individual console part builders

function buildSwitches() {
  const area = document.querySelector('[data-control-group="switches"]');
  ['aux', 'backup', 'override'].forEach(id => {
    const labels = { aux: 'AUX POWER', backup: 'BACKUP SYS', override: 'OVERRIDE' };
    const div = document.createElement('div');
    div.className = 'control-group';
    div.innerHTML = `
      <div class="control-label">${labels[id]}</div>
      <div class="toggle-switch" id="switch-${id}" data-state="off">
        <div class="toggle-handle"></div>
      </div>`;
    div.querySelector('.toggle-switch').addEventListener('click', function() {
      Controls.onSwitch(id, this);
    });
    area.appendChild(div);
  });
}

function buildColorButtons() {
  const area = document.querySelector('[data-control-group="color-buttons"]');
  ['green', 'blue', 'yellow'].forEach(color => {
    const div = document.createElement('div');
    div.className = 'button-row';
    div.innerHTML = `
      <button class="console-btn btn-${color}" id="btn-${color}">
        <div class="btn-light"></div>
      </button>
      <div class="btn-label">${color.toUpperCase()}</div>`;
    div.querySelector('button').addEventListener('click', function() {
      Controls.onColorBtn(color, this);
    });
    area.appendChild(div);
  });
}

function buildKeypad() {
  const area = document.querySelector('[data-control-group="keypad"]');
  area.innerHTML = `<div id="keypad">
    <div class="keypad-display" id="keypad-display">----</div>
    <div class="keypad-grid"></div></div>`;
  const grid = area.querySelector('.keypad-grid');
  const keys = '123456789C0E';
  keys.split('').forEach(k => {
    const btn = document.createElement('button');
    btn.className = 'key-btn' + (k === 'C' ? ' key-clear' : k === 'E' ? ' key-enter' : '');
    btn.textContent = k === 'E' ? '⏎' : k;
    btn.addEventListener('click', () => Controls.onKeypad(k));
    grid.appendChild(btn);
  });
}
