// Chapter 4: switches and dial combo

async function chapter4() {
  await Narrator.say("Time for a real procedure.", 1200);
  await Narrator.say("This is the Auxiliary Power Initialization Sequence.", 1000);
  await Narrator.say("It has three steps. Try to keep up.", 1500);

  // Step 1: AUX switch
  await Narrator.say("Step 1: Flip the AUX POWER switch to ON.", 500, true);
  setStatus("STEP 1: AUX POWER ON");
  await Story.waitFor('switch:aux');

  if (!G.switches.aux) {
    await Narrator.say("You turned it off. It was already off.", 1200);
    await Narrator.say("ON means the other direction.", 1500);
    await Story.waitFor('switch:aux');
  }

  Sfx.success();
  await Narrator.say("Step 1 complete.", 800);

  // Step 2: Dial to 7
  await Narrator.say("Step 2: Set frequency to 7.", 500, true);
  setStatus("STEP 2: FREQUENCY TO 7");

  await waitForDial(7);
  Sfx.success();
  await Narrator.say("Step 2 complete.", 800);

  // Step 3: Backup switch
  await Narrator.say("Step 3: Activate BACKUP SYS.", 500, true);
  setStatus("STEP 3: BACKUP SYS ON");
  await Story.waitFor('switch:backup');

  if (!G.switches.backup) {
    await Narrator.say("...ON. Flip it ON.", 1200);
    await Story.waitFor('switch:backup');
  }

  Sfx.success();
  setScore(G.score + 40);
  animateGauges();
  await Narrator.say("Auxiliary power online.", 1000);
  await Narrator.say("The lights got slightly brighter. Can you tell?", 1200);
  await Narrator.say("No? That's because they didn't.", 1500);
  await Narrator.say("The auxiliary power system has been broken since 1987.", 1200);
  await Narrator.say("But the PROCEDURE is what matters.", 1800);
}

function waitForDial(target) {
  return new Promise(resolve => {
    G.waitingFor = (action) => {
      if (action === 'dial:' + target) {
        G.waitingFor = null;
        resolve();
      }
    };
  });
}
