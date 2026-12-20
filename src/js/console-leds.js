// LED indicator row — 6 clickable LEDs (S1-S6)
// Action: led:{pattern}  (e.g. led:101010)

function buildLEDs(container) {
  const area = document.createElement('div');
  area.id = 'leds-area';

  const label = document.createElement('div');
  label.className = 'control-label';
  label.textContent = 'STATUS';
  area.appendChild(label);

  const row = document.createElement('div');
  row.className = 'led-row';
  area.appendChild(row);

  const states = [false, false, false, false, false, false];

  states.forEach((_, i) => {
    const unit = document.createElement('div');
    unit.className = 'led-unit';

    const dot = document.createElement('div');
    dot.className = 'led-dot';
    dot.id = 'led-' + (i + 1);

    const lbl = document.createElement('div');
    lbl.className = 'led-dot-label';
    lbl.textContent = 'S' + (i + 1);

    dot.addEventListener('click', () => {
      states[i] = !states[i];
      dot.classList.toggle('on', states[i]);
      Sfx.click();
      const pattern = states.map(s => s ? '1' : '0').join('');
      G.leds = pattern;
      addAction('led:' + pattern);
      Controls.checkAction('led:' + pattern);
    });

    unit.appendChild(dot);
    unit.appendChild(lbl);
    row.appendChild(unit);
  });

  container.appendChild(area);
}
