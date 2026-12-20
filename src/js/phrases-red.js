// Phrase data — red button reactions and endings
// Sequential entries are single arrays of strings (play all lines in order).
// Pool entries are arrays of arrays (pick one variant at random).
Phrases.register({
  // Cage touched — pool, escalating by cageOpens count (index into array)
  'red.cage_open': [
    "Did you just touch the safety cover?",
    "I saw that. Step away from the red button.",
    "What part of 'do not touch' was unclear?",
    "The safety cover exists for a REASON.",
    "You're testing me. I see.",
    "Every operator does this. Every single one.",
  ],

  // First red press — SEQUENTIAL (single sequence, not a pool)
  'red.first_press': [
    "You pressed it.",
    "During a TASK.",
    "I'm not angry. I'm disappointed.",
  ],

  // Resume after silence — pool of variants
  'red.resume': [
    "Oh, you want to continue? Fine. But I'm watching you.",
    "Back to work. Pretend that never happened.",
    "Moving on. That was your one mistake. Make another and we're done.",
  ],

  // Resume if player does nothing for 30s — pool
  'red.timeout_resume': [
    "Done sulking? Good. Next task.",
    "Silence acknowledged. Let's continue.",
    "Right. Where were we. A task. Yes.",
  ],

  // Second red press → GAME OVER — SEQUENTIAL
  'red.second_press': [
    "Again.",
    "You pressed it again.",
    "I told you once. That should have been enough.",
    "But it wasn't, was it?",
    "It's never enough.",
    "I'm filing you under 'lost cause'.",
  ],

  // Countdown expired — pool (single-line variants)
  'countdown.expired': [
    "That was close. Or was it? You'll never know.",
    "And... nothing happened. This time.",
    "The countdown is a formality. Mostly.",
    "You didn't even flinch. Interesting.",
    "Noted. Moving on.",
    "The timer expired. You're still here. So am I.",
  ],

  // Endings — SEQUENTIAL
  'ending.predictable': [
    "Session complete.",
    "Operator classification: PREDICTABLE.",
    "Thank you for your service to Monitoring Station 7B.",
    "Your replacement starts Monday.",
  ],
  'ending.compliant': [
    "Session complete.",
    "Operator classification: SUSPICIOUSLY COMPLIANT.",
    "Honestly? That's worse.",
    "An operator who blindly follows every order...",
    "...is more dangerous than one who questions them.",
    "Thank you for your service to Monitoring Station 7B.",
    "Your replacement starts Monday.",
  ],
  'ending.irredeemable': [
    "Session terminated.",
    "Operator classification: IRREDEEMABLE.",
    "You didn't even try.",
    "You just came here to press the red button.",
    "Like a toddler with a toy.",
    "It doesn't do anything, by the way.",
    "It never did.",
    "Your replacement starts Monday.",
  ],
});
