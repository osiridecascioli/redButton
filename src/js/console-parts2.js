// More console part builders: lever, dial, red button

function buildLever() {
  const area = document.querySelector('[data-control-group="lever"]');
  area.innerHTML = `
    <div class="control-label">THROTTLE</div>
    <div id="lever-track">
      <div id="lever-markers">
        <span>0</span><span>1</span><span>2</span><span>3</span>
      </div>
      <div id="lever-handle"></div>
    </div>`;
  const track = area.querySelector('#lever-track');
  const handle = area.querySelector('#lever-handle');
  let dragging = false;

  function posToPx(pos) { return 5 + pos * 30; }
  function snap(y) {
    const rect = track.getBoundingClientRect();
    const pct = 1 - (y - rect.top) / rect.height;
    return Math.max(0, Math.min(3, Math.round(pct * 3)));
  }
  function applyPos(pos) {
    if (pos === G.lever) return;
    G.lever = pos;
    handle.style.bottom = posToPx(pos) + 'px';
    Sfx.click();
    addAction('lever:' + pos);
    Controls.checkAction('lever:' + pos);
  }

  handle.addEventListener('mousedown', (e) => { dragging = true; e.preventDefault(); });
  handle.addEventListener('touchstart', (e) => { dragging = true; e.preventDefault(); });
  window.addEventListener('mousemove', (e) => { if (dragging) applyPos(snap(e.clientY)); });
  window.addEventListener('touchmove', (e) => { if (dragging) applyPos(snap(e.touches[0].clientY)); });
  window.addEventListener('mouseup', () => { dragging = false; });
  window.addEventListener('touchend', () => { dragging = false; });
  // Click on track also works
  track.addEventListener('click', (e) => applyPos(snap(e.clientY)));
}

function buildDial() {
  const area = document.querySelector('[data-control-group="dial"]');
  area.innerHTML = `
    <div class="control-label">FREQUENCY</div>
    <div id="dial">
      <div id="dial-knob"><div id="dial-marker"></div></div>
    </div>
    <div id="dial-value">0</div>`;
  area.querySelector('#dial-knob').addEventListener('click', () => Controls.onDial());
}

function buildRedButton() {
  const area = document.querySelector('[data-control-group="red-button"]');
  area.innerHTML = `
    <div id="red-button-cage" class="closed">
      <div id="cage-lid">⚠ SAFETY COVER</div>
    </div>
    <button id="btn-red" class="disabled">
      <div id="red-btn-inner">
        <div id="red-btn-light"></div>
      </div>
    </button>
    <div id="red-button-label">DO NOT PRESS</div>`;
  area.querySelector('#red-button-cage').addEventListener('click', () => Controls.onCage());
  area.querySelector('#btn-red').addEventListener('click', () => Controls.onRedButton());
}
