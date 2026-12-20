// Debug action log export — localhost only
const DebugLog = (() => {
  function init() {
    const host = location.hostname;
    if (host !== 'localhost' && host !== '127.0.0.1') return;

    const btn = document.createElement('button');
    btn.id = 'debug-export';
    btn.textContent = '📋 LOG';
    btn.title = 'Copy action log to clipboard';
    btn.style.cssText = `
      position: fixed;
      bottom: 8px;
      right: 8px;
      z-index: 9999;
      background: #1a1a1a;
      color: #666;
      border: 1px solid #333;
      padding: 4px 10px;
      font-size: 10px;
      font-family: 'Courier New', monospace;
      cursor: pointer;
      opacity: 0.5;
    `;
    btn.addEventListener('mouseenter', () => { btn.style.opacity = '1'; });
    btn.addEventListener('mouseleave', () => { btn.style.opacity = '0.5'; });
    btn.addEventListener('click', _export);
    document.body.appendChild(btn);
  }

  function _export() {
    const data = {
      timestamp: new Date().toISOString(),
      phase: G.phase,
      score: G.score,
      redPresses: G.redPresses,
      cageOpens: G.cageOpens,
      taskIndex: G.taskIndex,
      actions: G.actionsLog,
    };

    const text = JSON.stringify(data, null, 2);

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text)
        .then(() => _flash('Copied!'))
        .catch(() => _download(text));
    } else {
      _download(text);
    }
  }

  function _download(text) {
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'redb-log-' + Date.now() + '.json';
    a.click();
    URL.revokeObjectURL(url);
    _flash('Downloaded!');
  }

  function _flash(msg) {
    const btn = document.getElementById('debug-export');
    if (!btn) return;
    const orig = btn.textContent;
    btn.textContent = msg;
    setTimeout(() => { btn.textContent = orig; }, 1500);
  }

  return { init };
})();
