// Boot
Log.init();
Narrator.init();
Countdown.init();
DebugLog.init();
showTitle();

async function startGame() {
  const c = document.getElementById('console');
  c.classList.remove('hidden');
  buildConsole();
  await wait(500);
  Story.run();
}
