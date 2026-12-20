// Story: intro and chapter 1

async function intro() {
  await Narrator.say("Ah. There you are.", 1500);
  await Narrator.say("Welcome to Monitoring Station 7B.", 1200);
  await Narrator.say("Your predecessor... left rather suddenly.", 1500);
  await Narrator.say("Don't worry about the stains.", 1000);
  await Narrator.say("Before we begin. See that red button?", 1500);
  await Narrator.say("The big one, at the bottom. With the safety cover.", 1200);
  await Narrator.say("Do not touch it.", 1500);
  await Narrator.say("Ever.", 2000);
  await Narrator.say("I cannot stress this enough.", 1200);
  await Narrator.say("Your job is very simple. Even you can do it.", 1500);
  await Narrator.say("Probably.", 2000);
  await Narrator.say("Let's begin with something easy.", 1200);
}

async function chapter1() {
  // Step 1: press the green button
  await Narrator.say("Press the GREEN button.", 500, true);
  setStatus("TASK: PRESS GREEN");

  const raceResult = await raceActions('btn:green', 15000);

  if (raceResult === 'btn:green') {
    Sfx.success();
    setScore(G.score + 10);
    await Narrator.say("Good. You can follow instructions.", 1000);
    await Narrator.say("I'm genuinely surprised.", 1500);
  } else if (raceResult === null) {
    await Narrator.say("...Are you still there?", 1200);
    await Narrator.say("The GREEN button. The big green one. On the right.", 1000, true);
    await Story.waitFor('btn:green');
    Sfx.success();
    setScore(G.score + 5);
    await Narrator.say("Finally.", 1500);
  } else {
    // Pressed something else
    setScore(G.score - 5);
    await Narrator.say("That... was not green.", 1200);
    await Narrator.say("I said GREEN. It's a color. You may have heard of it.", 1500);
    await Story.waitFor('btn:green');
    Sfx.success();
    setScore(G.score + 5);
    await Narrator.say("There we go. Only took two attempts.", 1200);
  }
}

// Race: waits for specific action OR any other action OR timeout
async function raceActions(expected, ms) {
  return new Promise(resolve => {
    let done = false;
    G.waitingFor = (action) => {
      if (done) return;
      done = true;
      G.waitingFor = null;
      resolve(action.startsWith(expected) ? expected : action);
    };
    const t = setTimeout(() => {
      if (!done) { done = true; G.waitingFor = null; resolve(null); }
    }, ms);
    G.timers.push(t);
  });
}
