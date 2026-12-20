// Finale sequences — called by story.js after all 8 tasks complete
// Depends on: Narrator, Phrases, G, Sfx, Countdown, Save, showGameOver,
//             Reactions, setStatus, wait

const Finale = (() => {

  async function run() {
    if (G.phase === 'ended') return;
    G.phase = 'finale';
    Reactions.disable();

    await Narrator.say("All tasks complete.", 1500);
    await wait(2000);
    await Narrator.say("Impressive.", 1200);
    await Narrator.say("I mean that. You are the first operator in...", 1000);
    await Narrator.say("Actually, let me check.", 1200);
    await wait(1500);
    await Narrator.say("No. You're not the first. I lied.", 1000);
    await Narrator.say("But you're close.", 1500);

    Reactions.enable();

    if (G.redPresses === 0) {
      await _pathA();
    } else {
      await _pathB();
    }
  }

  async function _pathA() {
    await Narrator.say("Now. I need to address something.", 1000);
    await Narrator.say("You've been very good. Suspiciously good.", 1200);
    await Narrator.say("You haven't touched the red button once.", 1000);
    await Narrator.say("Not once.", 1500);
    await Narrator.say("That should make me happy.", 1000);
    await Narrator.say("It doesn't.", 2000);
    await Narrator.say("The red button is now unlocked.", 1200);
    await Narrator.say("You may press it.", 1000);
    await Narrator.say("Or don't.", 800);
    await Narrator.say("I don't care.", 1500);
    await wait(1500);
    await Narrator.say("...", 1200);
    await Narrator.say("It's RIGHT THERE.", 1000);
    await Narrator.say("I'll look away. I promise.", 1500);

    setStatus("...");
    const result = await _waitRedOrTimeout(12000);
    if (result === 'red') {
      await _redPressedEnding();
    } else {
      await endGame('COMPLIANT');
    }
  }

  async function _pathB() {
    await Narrator.say("Now. About what happened earlier.", 1000);
    await Narrator.say("With the red button.", 1200);
    await Narrator.say("I said I wasn't angry.", 1000);
    await Narrator.say("I lied about that too.", 1500);
    await wait(1500);
    await Narrator.say("The button is right there. Unlocked.", 1000);
    await Narrator.say("Want to try again?", 1200);
    await Narrator.say("I already know the answer.", 1500);

    setStatus("...");
    const result = await _waitRedOrTimeout(10000);
    if (result === 'red') {
      await _redPressedEnding();
    } else {
      await endGame('COMPLIANT');
    }
  }

  async function _redPressedEnding() {
    Sfx.bigPress();
    await Narrator.say("...", 2000);
    await Narrator.say("You pressed it.", 1200);
    await Narrator.say("You actually pressed the red button.", 1000);
    await Narrator.say("The one with the safety cover.", 1000);
    await Narrator.say("The one labeled 'DO NOT PRESS'.", 1000);
    await Narrator.say("The one I explicitly, repeatedly told you not to press.", 1500);
    await wait(1500);
    await Narrator.say("And what did it do?", 1500);
    await wait(2000);
    await Narrator.say("...", 2000);
    await Narrator.say("Nothing.", 1500);
    await Narrator.say("It's not connected to anything.", 1200);
    await Narrator.say("It never was.", 1500);
    await wait(1500);
    await Narrator.say("I just wanted to see if you'd do it.", 1200);
    await Narrator.say("And you did.", 1500);
    await wait(1500);
    await Narrator.say("Would you like to know the high score?", 1200);
    await Narrator.say("It's zero. Everyone presses the button.", 1000);
    await Narrator.say("Every. Single. One.", 2000);
    await endGame('PREDICTABLE');
  }

  /**
   * End the game: say ending sequence, save, show game over.
   * @param {string} endingType - PREDICTABLE | COMPLIANT | IRREDEEMABLE
   */
  async function endGame(endingType) {
    G.phase = 'ended';
    Countdown.stop();

    const key = endingType === 'PREDICTABLE' ? 'ending.predictable'
      : endingType === 'COMPLIANT' ? 'ending.compliant'
      : 'ending.irredeemable';

    const lines = Phrases.getRaw(key);
    if (lines) {
      for (const line of lines) {
        await Narrator.say(line, 1500);
      }
    }

    await wait(2000);
    Narrator.clear();
    Save.addGame(endingType, G.score, G.redPresses);
    showGameOver(endingType, G.score);
  }

  function _waitRedOrTimeout(ms) {
    return new Promise(resolve => {
      let done = false;
      G.waitingFor = (action) => {
        if (done) return;
        if (action === 'red:press') {
          done = true; G.waitingFor = null; resolve('red');
        }
      };
      const t = setTimeout(() => {
        if (!done) { done = true; G.waitingFor = null; resolve('timeout'); }
      }, ms);
      G.timers.push(t);
    });
  }

  return { run, endGame };
})();
