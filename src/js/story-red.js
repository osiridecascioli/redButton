// Story: the red button sequence - the main event

async function redButtonSequence() {
  G.step = 100; // disable reactions - story handles red button now
  await Narrator.say("Now. I need to address something.", 1500);
  await Narrator.say("You've probably noticed the red button.", 1200);
  await Narrator.say("The big, beautiful, impossibly pressable red button.", 1500);
  await Narrator.say("Do not press it.", 2000);
  await Narrator.say("Do NOT open the safety cover.", 1500);
  await Narrator.say("Do not even THINK about it.", 1200);
  await Narrator.say("I'll know.", 1800);

  setStatus("DO NOT TOUCH THE RED BUTTON");

  // If player already opened cage during earlier chapters
  if (G.cageOpen) {
    await Narrator.say("I notice you already opened the safety cover.", 1500);
    await Narrator.say("During a completely unrelated task.", 1200);
    await Narrator.say("Classy.", 1500);
    await rebelPath();
    return;
  }

  await Narrator.say("Now, please set the throttle to position 2.", 500, true);
  setStatus("TASK: THROTTLE TO 2");

  const result = await raceRedOrTask();

  if (result === 'obeyed') {
    await obedientPath();
  } else {
    await rebelPath();
  }
}

async function raceRedOrTask() {
  return new Promise(resolve => {
    G.waitingFor = (action) => {
      if (action === 'cage:open') {
        G.waitingFor = null;
        resolve('rebel');
      } else if (action === 'lever:2') {
        G.waitingFor = null;
        resolve('obeyed');
      }
    };
  });
}

async function obedientPath() {
  Sfx.success();
  setScore(G.score + 20);
  await Narrator.say("You actually did what I asked.", 1200);
  await Narrator.say("How... obedient of you.", 1500);
  await Narrator.say("I bet you were great in school.", 1200);
  await Narrator.say("Teacher's pet.", 1000);
  await Narrator.say("Tell me. Does it feel good? Following orders?", 2000);
  await Narrator.say("...", 1500);
  await Narrator.say("The red button is RIGHT THERE.", 1200);
  await Narrator.say("I'll look away. I promise.", 2000);
  setStatus("...");

  const cave = await Story.waitForOrTimeout('cage:open', 12000);
  if (cave) {
    await rebelPath();
  } else {
    await Narrator.say("You're really not going to do it.", 1500);
    await Narrator.say("Remarkable self-control.", 1000);
    await Narrator.say("Or remarkable lack of curiosity.", 1200);
    await Narrator.say("Either way. Boring.", 2000);
    await ending('obedient');
  }
}

async function rebelPath() {
  // Listen for red press from NOW - even during narrator lines
  let pressed = false;
  const redPromise = new Promise(resolve => {
    G.redRebelResolve = () => { pressed = true; resolve(); };
  });

  await Narrator.say("You opened the safety cover.", 1200);
  await Narrator.say("I specifically said not to.", 1500);
  if (pressed) { await redPressedEnding(); return; }
  await Narrator.say("This is exactly how the last operator...", 1000);
  if (pressed) { await redPressedEnding(); return; }
  await Narrator.say("Never mind.", 1500);
  setStatus("⚠ RED BUTTON ARMED ⚠");
  if (pressed) { await redPressedEnding(); return; }

  await Narrator.say("Well? Go ahead then. Press it.", 800);
  if (pressed) { await redPressedEnding(); return; }
  await Narrator.say("I can't stop you, apparently.", 1500);

  if (!pressed) await redPromise;

  await redPressedEnding();
}
