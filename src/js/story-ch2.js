// Story: chapter 2 - simon says sequence

async function chapter2() {
  await Narrator.say("Now. A sequence.", 1000);
  await Narrator.say("I'll tell you what to press. You press it. Revolutionary concept.", 1500);
  await Narrator.say("GREEN, BLUE, YELLOW. In that order. Go.", 500, true);
  setStatus("SEQUENCE: GREEN BLUE YELLOW");

  const seq = ['green', 'blue', 'yellow'];
  let correct = 0;

  for (let i = 0; i < seq.length; i++) {
    const action = await Story.waitFor('btn:');
    if (action === 'btn:' + seq[i]) {
      correct++;
    } else {
      break;
    }
  }

  if (correct === 3) {
    Sfx.success();
    setScore(G.score + 30);
    await Narrator.say("Perfect. Three for three.", 1000);
    await Narrator.say("Don't get cocky. A trained pigeon could do that.", 1500);
  } else {
    Sfx.error();
    setScore(G.score - 10);
    await Narrator.say("Wrong.", 800);
    await Narrator.say("You got " + correct + " out of 3.", 1000);
    await Narrator.say("I want you to know that the minimum passing score is 3.", 1500);
    await Narrator.say("Let's... let's just move on.", 1200);
  }

  // Interlude
  await Narrator.say("Your metrics are updating.", 800);
  animateGauges();
  await wait(1500);

  await Narrator.say("Morale is at 12%.", 1000);
  await Narrator.say("That's yours, by the way. Not mine.", 1200);
  await Narrator.say("Mine is incalculable.", 1500);
}

function animateGauges() {
  const vals = [Math.random() * 100, Math.random() * 100, 12];
  ['gf-1', 'gf-2', 'gf-3'].forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) {
      el.style.width = vals[i] + '%';
      if (vals[i] > 80) el.style.background = '#a44';
      else if (vals[i] > 50) el.style.background = '#aa4';
      else el.style.background = '#2a6e2a';
    }
  });
}
