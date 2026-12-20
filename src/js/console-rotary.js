// Rotary selector — 4 positions A/B/C/D
// Action: mode:{position}  (e.g. mode:C)

const ROTARY_POSITIONS = ['A', 'B', 'C', 'D'];
const ROTARY_ANGLES = { A: -120, B: -40, C: 40, D: 120 };

function buildRotarySelector(container) {
  const area = document.createElement('div');
  area.id = 'rotary-area';

  area.innerHTML = `
    <div class="control-label">MODE</div>
    <div id="rotary-container">
      <div id="rotary-knob"><div id="rotary-marker"></div></div>
    </div>
    <div class="rotary-labels">
      <span>A</span><span>B</span><span>C</span><span>D</span>
    </div>
    <div id="rotary-value">A</div>`;

  container.appendChild(area);

  const knob = area.querySelector('#rotary-knob');
  const display = area.querySelector('#rotary-value');
  let posIdx = 0;

  function applyIdx(idx) {
    posIdx = idx;
    knob.style.transform = 'rotate(' + ROTARY_ANGLES[ROTARY_POSITIONS[idx]] + 'deg)';
    display.textContent = ROTARY_POSITIONS[idx];
    G.rotary = ROTARY_POSITIONS[idx];
    Sfx.click();
    addAction('mode:' + ROTARY_POSITIONS[idx]);
    Controls.checkAction('mode:' + ROTARY_POSITIONS[idx]);
  }

  // Click cycles forward; right-click (contextmenu) goes back
  knob.addEventListener('click', () => {
    applyIdx((posIdx + 1) % ROTARY_POSITIONS.length);
  });
  knob.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    applyIdx((posIdx + ROTARY_POSITIONS.length - 1) % ROTARY_POSITIONS.length);
  });
}
