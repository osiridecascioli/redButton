// Boot
Log.init();
Narrator.init();
showTitle();

async function startGame() {
  const c = document.getElementById('console');
  c.classList.remove('hidden');
  buildConsole();
  await wait(500);
  Story.run();
}
