// Flip switches (aircraft-style with protective covers)
// Action: flip:{name}:{on|off}

function buildFlipSwitches(container) {
  const area = document.createElement('div');
  area.id = 'flip-switches-area';

  const label = document.createElement('div');
  label.className = 'control-label';
  label.textContent = 'GUARDED';
  area.appendChild(label);

  ['ALPHA', 'OMEGA'].forEach(name => {
    area.appendChild(_buildFlipUnit(name));
  });

  container.appendChild(area);
}

function _buildFlipUnit(name) {
  const unit = document.createElement('div');
  unit.className = 'flip-switch-unit';
  let coverOpen = false;
  let state = false;

  const cover = document.createElement('div');
  cover.className = 'flip-cover';
  cover.title = 'Lift cover first';

  const toggle = document.createElement('div');
  toggle.className = 'flip-toggle blocked';

  const lbl = document.createElement('div');
  lbl.className = 'flip-label';
  lbl.textContent = name;

  cover.addEventListener('click', () => {
    if (coverOpen) return;
    coverOpen = true;
    cover.classList.add('open');
    toggle.classList.remove('blocked');
    Sfx.click();
    addAction('flip-cover:' + name.toLowerCase() + ':open');
    Controls.checkAction('flip-cover:' + name.toLowerCase());
  });

  toggle.addEventListener('click', () => {
    if (!coverOpen) return;
    state = !state;
    toggle.classList.toggle('on', state);
    state ? Sfx.switchOn() : Sfx.switchOff();
    const val = state ? 'on' : 'off';
    G.flipSwitches[name.toLowerCase()] = state;
    addAction('flip:' + name.toLowerCase() + ':' + val);
    Controls.checkAction('flip:' + name.toLowerCase() + ':' + val);
  });

  unit.appendChild(cover);
  unit.appendChild(toggle);
  unit.appendChild(lbl);
  return unit;
}
