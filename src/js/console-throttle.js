// Throttle slider — vertical, 0-100 in steps of 10
// Action: throttle:{value}

function buildThrottle(container) {
  const area = document.createElement('div');
  area.id = 'throttle-area';

  area.innerHTML = `
    <div class="control-label">THRUST</div>
    <div id="throttle-track">
      <div id="throttle-handle"></div>
    </div>
    <div id="throttle-value">0</div>`;

  container.appendChild(area);

  const track = area.querySelector('#throttle-track');
  const handle = area.querySelector('#throttle-handle');
  const display = area.querySelector('#throttle-value');
  let throttleVal = 0;
  let dragging = false;

  function snap(clientY) {
    const rect = track.getBoundingClientRect();
    const pct = 1 - (clientY - rect.top) / rect.height;
    return Math.max(0, Math.min(10, Math.round(pct * 10))) * 10;
  }

  function applyVal(v) {
    if (v === throttleVal) return;
    throttleVal = v;
    G.throttle = throttleVal;
    const pct = throttleVal / 100;
    const maxBottom = track.offsetHeight - handle.offsetHeight - 2;
    handle.style.bottom = Math.round(pct * maxBottom) + 'px';
    display.textContent = throttleVal;
    Sfx.click();
    addAction('throttle:' + throttleVal);
    Controls.checkAction('throttle:' + throttleVal);
  }

  handle.addEventListener('mousedown', (e) => { dragging = true; e.preventDefault(); });
  handle.addEventListener('touchstart', (e) => { dragging = true; e.preventDefault(); });
  window.addEventListener('mousemove', (e) => { if (dragging) applyVal(snap(e.clientY)); });
  window.addEventListener('touchmove', (e) => { if (dragging) applyVal(snap(e.touches[0].clientY)); });
  window.addEventListener('mouseup', () => { dragging = false; });
  window.addEventListener('touchend', () => { dragging = false; });
  track.addEventListener('click', (e) => applyVal(snap(e.clientY)));
}
