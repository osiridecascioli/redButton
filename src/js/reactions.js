// Reactive narrator - responds to off-script actions
// Especially the red button, which should ALWAYS get a reaction

const Reactions = (() => {
  let enabled = true;
  let reacting = false;
  let cageWarnings = 0;
  let redWarnings = 0;
  const RED_OVERRIDE_THRESHOLD = 6;

  const cageLines = [
    "Did you just touch the safety cover?",
    "I saw that. Step away from the red button.",
    "What part of 'do not touch' was unclear?",
    "The safety cover exists for a REASON.",
    "You're testing me. I see.",
    "Every operator does this. Every single one.",
  ];

  const redLines = [
    ["You pressed it.", "During a TASK.", "I'm not angry. I'm disappointed."],
    ["Again?", "Really?", "You know it doesn't do anything, right?", "...Right?"],
    ["At this point I think you have a problem.", "A clinical, diagnosable problem."],
    ["I'm going to stop reacting.", "That's what you want, isn't it?", "Attention."],
    ["...", "Fine. Press it again. See if I care."],
    ["I don't care."],
  ];

  async function onCageTouched() {
    if (!enabled || reacting || G.phase !== 'playing') return;
    if (G.step >= 100) return;
    reacting = true;
    const line = cageLines[Math.min(cageWarnings, cageLines.length - 1)];
    cageWarnings++;
    await Narrator.say(line, 1200);
    reacting = false;
  }

  async function onRedPressed() {
    if (!enabled || reacting || G.phase !== 'playing') return;
    if (G.step >= 100) return;
    reacting = true;

    if (redWarnings >= RED_OVERRIDE_THRESHOLD) {
      // Player won't stop - abandon story, go to override ending
      await redOverrideEnding();
      return;
    }

    const lines = redLines[Math.min(redWarnings, redLines.length - 1)];
    redWarnings++;
    for (const line of lines) {
      await Narrator.say(line, 1000);
    }
    reacting = false;
  }

  async function redOverrideEnding() {
    G.phase = 'ended';
    clearTimers();
    G.waitingFor = null;

    await Narrator.say("You know what? Fine.", 1500);
    await Narrator.say("You clearly have no interest in doing your job.", 1200);
    await Narrator.say("You just came here to press the red button.", 1500);
    await Narrator.say("Over and over.", 1000);
    await Narrator.say("Like a toddler with a toy.", 1500);
    await Narrator.say("I had a whole training program prepared.", 1200);
    await Narrator.say("Sequences. Procedures. A cognitive evaluation.", 1500);
    await Narrator.say("But no. The red button.", 2000);
    await Narrator.say("You didn't even ask what it does.", 1200);
    await Narrator.say("It doesn't do anything, by the way.", 1500);
    await Narrator.say("It never did.", 1200);
    setScore(G.score - 200);
    await Narrator.say("I'm filing you under 'lost cause'.", 2000);

    Narrator.clear();
    showGameOver('IRREDEEMABLE', G.score);
  }

  function disable() { enabled = false; }
  function enable() { enabled = true; }
  function isReacting() { return reacting; }

  return { onCageTouched, onRedPressed, disable, enable, isReacting };
})();
