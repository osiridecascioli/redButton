// Title screen
function showTitle() {
  const ts = document.getElementById('title-screen');
  ts.innerHTML = `
    <div id="title-logo">red<span class="red">B</span></div>
    <div id="title-sub">a very important simulation</div>
    <button id="start-btn">BEGIN TRAINING</button>`;

  ts.querySelector('#start-btn').addEventListener('click', () => {
    Sfx.click();
    ts.classList.add('hidden');
    document.getElementById('log-panel').classList.remove('hidden');
    document.body.classList.add('game-active');
    startGame();
  });
}
