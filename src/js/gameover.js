// Game over screen

function showGameOver(classification, score) {
  const div = document.createElement('div');
  div.id = 'gameover';
  div.innerHTML = `
    <div id="gameover-classification">
      OPERATOR CLASSIFICATION: ${classification}
    </div>
    <div id="gameover-title">SESSION TERMINATED</div>
    <div id="gameover-score">FINAL SCORE: ${score}</div>
    <div id="gameover-thanks">Thank you for playing.</div>
    <div id="gameover-next">Further instructions will follow.</div>
    <button id="gameover-restart">NEW OPERATOR</button>`;

  document.body.appendChild(div);

  // Fade in sequence
  requestAnimationFrame(() => {
    div.classList.add('visible');
  });

  setTimeout(() => {
    div.querySelector('#gameover-next').classList.add('visible');
  }, 3000);

  setTimeout(() => {
    div.querySelector('#gameover-restart').classList.add('visible');
  }, 5000);

  div.querySelector('#gameover-restart').addEventListener('click', () => {
    location.reload();
  });
}
