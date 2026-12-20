// Builds the console DOM and wires events
function buildConsole() {
  const c = document.getElementById('console');
  c.innerHTML = `
    <div id="panel-top">
      <span class="panel-label">MONITORING STATION 7B — SECTOR 4</span>
      <div id="indicators">
        <div class="gauge"><div class="gauge-label">PRESSURE</div>
          <div class="gauge-meter"><div class="gauge-fill" id="gf-1" style="width:73%"></div></div>
          <div class="gauge-value">73%</div></div>
        <div class="gauge"><div class="gauge-label">FLUX</div>
          <div class="gauge-meter"><div class="gauge-fill" id="gf-2" style="width:41%"></div></div>
          <div class="gauge-value">41%</div></div>
        <div class="gauge"><div class="gauge-label">MORALE</div>
          <div class="gauge-meter"><div class="gauge-fill" id="gf-3" style="width:12%"></div></div>
          <div class="gauge-value">12%</div></div>
      </div>
    </div>
    <div id="panel-main">
      <div id="controls-left"></div>
      <div id="controls-center"></div>
      <div id="controls-right"></div>
    </div>
    <div id="panel-bottom">
      <div id="lever-area"></div>
      <div id="red-button-area"></div>
      <div id="dial-area"></div>
    </div>
    <div id="status-bar">
      <span id="status-text">SYSTEM READY</span>
      <span>SCORE: <span id="score">0</span></span>
    </div>`;

  buildSwitches();
  buildKeypad();
  buildColorButtons();
  buildLever();
  buildRedButton();
  buildDial();
}
