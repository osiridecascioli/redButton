// Chapter 6: contradictory instructions / chaos

async function chapter6() {
  await Narrator.say("Your evaluation is almost complete.", 1200);
  await Narrator.say("One final assessment.", 1000);
  await Narrator.say("A test of... independent thinking.", 1800);

  await Narrator.say("Turn OFF all three switches.", 500);
  setStatus("TASK: ALL SWITCHES OFF");

  await waitAllSwitches(false);
  Sfx.success();
  await Narrator.say("Good.", 600);

  await Narrator.say("Now turn them all ON.", 500);
  setStatus("TASK: ALL SWITCHES ON");
  await waitAllSwitches(true);
  Sfx.success();
  await Narrator.say("Good.", 600);

  await Narrator.say("Now turn them OFF again.", 500);
  setStatus("TASK: ALL SWITCHES OFF AGAIN");
  await waitAllSwitches(false);

  await Narrator.say("And ON again.", 300);
  setStatus("TASK: ALL SWITCHES ON AGAIN");
  await waitAllSwitches(true);

  await Narrator.say("Off.", 200);
  await waitAllSwitches(false);
  await Narrator.say("On.", 200);
  await waitAllSwitches(true);

  await Narrator.say("Off.", 150);
  setStatus("...");
  await waitAllSwitches(false);

  await Narrator.say("Are you tired yet?", 1500);
  await Narrator.say("Because I'm not.", 1000);
  await Narrator.say("I don't have hands.", 1200);
  await Narrator.say("I could do this forever.", 1500);
  await Narrator.say("But I won't.", 1000);
  await Narrator.say("Not because I care about you.", 1200);
  await Narrator.say("I'm just running low on material.", 2000);

  setScore(G.score + 30);
}

async function waitAllSwitches(targetOn) {
  return new Promise(resolve => {
    function check() {
      const all = G.switches.aux === targetOn
        && G.switches.backup === targetOn
        && G.switches.override === targetOn;
      if (all) { G.waitingFor = null; resolve(); }
    }
    check(); // maybe already correct
    G.waitingFor = () => check();
  });
}
