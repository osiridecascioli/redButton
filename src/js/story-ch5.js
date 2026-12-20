// Chapter 5: memory test - longer sequence

async function chapter5() {
  await Narrator.say("Your cognitive evaluation.", 1200);
  await Narrator.say("I will flash a sequence of buttons.", 1000);
  await Narrator.say("You will repeat it.", 800);
  await Narrator.say("This is not optional.", 1500);

  // Flash sequence
  const colors = ['green', 'blue', 'yellow', 'green', 'blue'];
  const names = colors.map(c => c.toUpperCase()).join(', ');

  await Narrator.say("Watch carefully.", 1000);
  setStatus("WATCH THE SEQUENCE");

  for (const color of colors) {
    const btn = document.getElementById('btn-' + color);
    btn.classList.add('lit');
    Sfx.beep(color === 'green' ? 523 : color === 'blue' ? 659 : 784, 0.2, 0.1);
    await wait(500);
    btn.classList.remove('lit');
    await wait(300);
  }

  await Narrator.say("Now repeat it.", 500);
  setStatus("REPEAT: 5 BUTTONS");

  let correct = 0;
  for (let i = 0; i < colors.length; i++) {
    const action = await Story.waitFor('btn:');
    const pressed = action.replace('btn:', '');
    if (pressed === colors[i]) {
      correct++;
    } else {
      Sfx.error();
      break;
    }
  }

  if (correct === 5) {
    Sfx.success();
    setScore(G.score + 50);
    await Narrator.say("Five for five. Perfect recall.", 1200);
    await Narrator.say("Your memory is better than your judgment.", 1500);
    await Narrator.say("That's not a compliment, by the way.", 1200);
  } else if (correct >= 3) {
    setScore(G.score + 20);
    await Narrator.say("You got " + correct + " out of 5.", 1000);
    await Narrator.say("That's... passing. Technically.", 1200);
    await Narrator.say("Like how a D- is technically passing.", 1500);
  } else {
    setScore(G.score - 20);
    await Narrator.say("You got " + correct + " out of 5.", 1000);
    await Narrator.say("I showed them to you three seconds ago.", 1500);
    await Narrator.say("Do you need me to write them down?", 1000);
    await Narrator.say("On your hand, perhaps? Like a child?", 1800);
  }
}
