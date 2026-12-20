// Frequency selector — digital display, coarse + fine knobs
// Action: freq:{value}  (e.g. freq:121.5)

/**
 * Clamp and round a frequency value to valid range 100.0–999.9.
 * @param {number} v
 * @returns {number}
 */
function clampFreq(v) {
  return Math.round(Math.max(100.0, Math.min(999.9, v)) * 10) / 10;
}

function buildFreqSelector(container) {
  const area = document.createElement('div');
  area.id = 'freq-area';

  // Random starting value between 100.0 and 999.9
  let freqVal = clampFreq(100 + Math.random() * 899.9);

  area.innerHTML = `
    <div class="control-label">FREQ</div>
    <div id="freq-display">${freqVal.toFixed(1)}</div>
    <div class="freq-knobs">
      <div class="freq-knob">
        <div class="freq-knob-btn" id="freq-coarse-up">▲</div>
        <div class="freq-knob-label">×100</div>
        <div class="freq-knob-btn" id="freq-coarse-dn">▼</div>
      </div>
      <div class="freq-knob">
        <div class="freq-knob-btn" id="freq-med-up">▲</div>
        <div class="freq-knob-label">×10</div>
        <div class="freq-knob-btn" id="freq-med-dn">▼</div>
      </div>
      <div class="freq-knob">
        <div class="freq-knob-btn" id="freq-fine-up">▲</div>
        <div class="freq-knob-label">×0.1</div>
        <div class="freq-knob-btn" id="freq-fine-dn">▼</div>
      </div>
    </div>`;

  container.appendChild(area);

  const display = area.querySelector('#freq-display');

  function update(delta) {
    freqVal = clampFreq(freqVal + delta);
    G.freq = freqVal;
    display.textContent = freqVal.toFixed(1);
    Sfx.click();
    addAction('freq:' + freqVal.toFixed(1));
    Controls.checkAction('freq:' + freqVal.toFixed(1));
  }

  area.querySelector('#freq-coarse-up').addEventListener('click', () => update(100));
  area.querySelector('#freq-coarse-dn').addEventListener('click', () => update(-100));
  area.querySelector('#freq-med-up').addEventListener('click', () => update(10));
  area.querySelector('#freq-med-dn').addEventListener('click', () => update(-10));
  area.querySelector('#freq-fine-up').addEventListener('click', () => update(0.1));
  area.querySelector('#freq-fine-dn').addEventListener('click', () => update(-0.1));
}
