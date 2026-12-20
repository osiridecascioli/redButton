// Story endings

async function redPressedEnding() {
  Sfx.bigPress();
  document.body.style.background = '#300';

  await wait(500);
  document.body.style.background = '#fff';
  await wait(100);
  document.body.style.background = '#300';
  await wait(200);
  document.body.style.background = '#0a0a0a';

  await Narrator.say("...", 2000);
  await Narrator.say("You pressed it.", 1500);
  await Narrator.say("You actually pressed the red button.", 1200);
  await Narrator.say("The one with the safety cover.", 1000);
  await Narrator.say("The one labeled 'DO NOT PRESS'.", 1200);
  await Narrator.say("The one I explicitly, repeatedly told you not to press.", 2000);
  await Narrator.say("And what did it do?", 1500);
  await Narrator.say("...", 2000);
  await Narrator.say("Nothing.", 2000);
  await Narrator.say("It's not connected to anything.", 1500);
  await Narrator.say("It never was.", 1200);
  await Narrator.say("I just wanted to see if you'd do it.", 2000);
  await Narrator.say("And you did.", 1500);
  setScore(G.score - 100);
  await Narrator.say("Would you like to know the high score?", 1200);
  await Narrator.say("It's 0. Everyone presses the button.", 2500);

  await ending('rebel');
}

async function ending(type) {
  G.phase = 'ended';

  const classification = type === 'rebel'
    ? 'PREDICTABLE' : 'SUSPICIOUSLY COMPLIANT';

  if (type === 'rebel') {
    await Narrator.say("Session complete. Operator classification: PREDICTABLE.", 2000);
  } else {
    await Narrator.say("Session complete. Operator classification: SUSPICIOUSLY COMPLIANT.", 2000);
    await Narrator.say("Honestly? That's worse.", 2000);
  }

  await Narrator.say("Thank you for your service to Monitoring Station 7B.", 1500);
  await Narrator.say("Your replacement starts Monday.", 2000);

  Narrator.clear();
  showGameOver(classification, G.score);
}
