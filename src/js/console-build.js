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
      <div id="controls-left">
        <div data-control-group="switches"      class="control-group-container" style="display:none"></div>
        <div data-control-group="flip-switches" class="control-group-container" style="display:none"></div>
        <div data-control-group="leds"          class="control-group-container" style="display:none"></div>
      </div>
      <div id="controls-center">
        <div data-control-group="keypad"        class="control-group-container" style="display:none"></div>
        <div data-control-group="freq"          class="control-group-container" style="display:none"></div>
      </div>
      <div id="controls-right">
        <div data-control-group="color-buttons" class="control-group-container" style="display:none"></div>
        <div data-control-group="rotary"        class="control-group-container" style="display:none"></div>
      </div>
    </div>
    <div id="panel-bottom">
      <div id="lever-area">
        <div data-control-group="lever"    class="control-group-container" style="display:none"></div>
      </div>
      <div id="throttle-area-wrap">
        <div data-control-group="throttle" class="control-group-container" style="display:none"></div>
      </div>
      <div id="red-button-area">
        <div data-control-group="red-button" class="control-group-container revealed"></div>
      </div>
      <div id="dial-area">
        <div data-control-group="dial"     class="control-group-container" style="display:none"></div>
      </div>
    </div>
    <div id="progress-bar-track">
      <div id="progress-bar-fill"></div>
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
  buildFlipSwitches(document.querySelector('[data-control-group="flip-switches"]'));
  buildThrottle(document.querySelector('[data-control-group="throttle"]'));
  buildFreqSelector(document.querySelector('[data-control-group="freq"]'));
  buildLEDs(document.querySelector('[data-control-group="leds"]'));
  buildRotarySelector(document.querySelector('[data-control-group="rotary"]'));
  buildDeco();
  buildDecoAnim();
}
