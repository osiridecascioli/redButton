// Chapter 3: the keypad puzzle

async function chapter3() {
  await Narrator.say("Moving on. The keypad.", 1000);
  await Narrator.say("Every station has a daily security code.", 1200);
  await Narrator.say("Today's code is 4823. Enter it now.", 500, true);
  setStatus("TASK: ENTER CODE 4823");

  const result = await Story.waitFor('keypad:');

  if (result === 'keypad:4823') {
    Sfx.success();
    setScore(G.score + 25);
    await Narrator.say("Correct.", 800);
    await Narrator.say("I'll be honest, I half-expected you to type 1234.", 1500);
  } else {
    Sfx.error();
    setScore(G.score - 10);
    await Narrator.say("That was '" + result.replace('keypad:', '') + "'.", 1000);
    await Narrator.say("The code was 4823.", 1200);
    await Narrator.say("Four digits. I even told you what they were.", 1500);
    await Narrator.say("Try again. I'll wait.", 500);
    setStatus("TASK: ENTER CODE 4823 (RETRY)");
    await waitForCode('4823');
    setScore(G.score + 10);
    await Narrator.say("There. Was that so hard?", 1200);
    await Narrator.say("Don't answer that.", 1000);
  }

  await Narrator.say("Security code accepted. You now have Level 1 clearance.", 1200);
  await Narrator.say("That's the lowest level. It grants access to this room.", 1000);
  await Narrator.say("Which you're already in.", 1500);
  await Narrator.say("Bureaucracy.", 1200);
}

async function waitForCode(code) {
  while (true) {
    const r = await Story.waitFor('keypad:');
    if (r === 'keypad:' + code) { Sfx.success(); return; }
    Sfx.error();
  }
}
