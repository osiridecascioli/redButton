// Log panel - keeps a history of narrator lines
const Log = (() => {
  let entries;

  function init() {
    const panel = document.createElement('div');
    panel.id = 'log-panel';
    panel.classList.add('hidden');
    panel.innerHTML = `
      <div id="log-header">Transmission Log</div>
      <div id="log-entries"></div>`;
    document.body.appendChild(panel);
    entries = document.getElementById('log-entries');
  }

  function add(text, isInstruction) {
    const div = document.createElement('div');
    div.className = 'log-entry' + (isInstruction ? ' instruction' : '');
    div.textContent = text;
    entries.appendChild(div);
    entries.scrollTop = entries.scrollHeight;
  }

  function clear() {
    if (entries) entries.innerHTML = '';
  }

  return { init, add, clear };
})();
