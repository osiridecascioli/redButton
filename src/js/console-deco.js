// Cosmetic decorations — static set dressing, no game logic
// NO addAction, NO checkAction, NOT in progressive reveal

function buildDeco() {
  _buildExtraGauges();
  _buildDeadIndicators();
  _buildWarningPlates();
}

function _buildExtraGauges() {
  const indicators = document.getElementById('indicators');
  if (!indicators) return;

  const extras = [
    { label: 'TEMP',   val: 67, color: '#2a7a2a' },
    { label: 'O2',     val: 94, color: '#2a7a2a' },
    { label: 'HULL',   val: 100, color: '#2a7a2a' },
    { label: 'SIGNAL', val: 23, color: '#aa8800' },
  ];

  extras.forEach(({ label, val, color }) => {
    const g = document.createElement('div');
    g.className = 'gauge';
    g.innerHTML = `
      <div class="gauge-label">${label}</div>
      <div class="gauge-meter">
        <div class="gauge-fill" style="width:${val}%;background:${color}"></div>
      </div>
      <div class="gauge-value">${val}%</div>`;
    indicators.appendChild(g);
  });
}

function _buildDeadIndicators() {
  const left = document.getElementById('controls-left');
  if (!left) return;

  const wrap = document.createElement('div');
  wrap.className = 'deco-indicators';
  ['RX', 'TX', 'ERR', 'SYNC'].forEach(lbl => {
    const ind = document.createElement('div');
    ind.className = 'deco-ind';
    ind.innerHTML = `<div class="deco-ind-dot"></div><span>${lbl}</span>`;
    wrap.appendChild(ind);
  });
  left.appendChild(wrap);

  left.appendChild(_plate('CAUTION: SECTOR 4 BOUNDARY'));
}

function _buildWarningPlates() {
  const center = document.getElementById('controls-center');
  if (center) center.appendChild(_plate('SERIAL: MS7B-0439'));

  const right = document.getElementById('controls-right');
  if (right) right.appendChild(_plate('DECK 3 — RESTRICTED ACCESS'));

  const bottom = document.getElementById('panel-bottom');
  if (bottom) {
    bottom.appendChild(_plate('VENTILATION — DO NOT OBSTRUCT'));
    bottom.appendChild(_plate('MAINTENANCE DUE: OVERDUE'));
  }
}

/** @param {string} text */
function _plate(text) {
  const el = document.createElement('div');
  el.className = 'deco-plate';
  el.textContent = text;
  return el;
}
