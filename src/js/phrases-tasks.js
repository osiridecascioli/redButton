// Phrase pool — task instructions, success, failure, timeout
Phrases.register({
  'task.success': [
    "Acceptable.",
    "Correct. Don't let it go to your head.",
    "Good. Try to repeat that.",
    "Fine. That worked.",
  ],
  'task.wrong': [
    "No. Try again.",
    "That wasn't it. Pay attention.",
    "Incorrect. I'll give you another chance. Generously.",
  ],
  'task.timeout': [
    "...Still waiting.",
    "At some point today would be appreciated.",
    "I'm not getting younger. Neither are you.",
  ],
  // Task-specific instruction keys — all variants must contain imperative verbs
  'task.green_btn':    [
    "Press the GREEN button.",
    "Green button. Press it.",
    "The green button. I trust you can find it.",
  ],
  'task.blue_btn':     [
    "Press the BLUE button.",
    "Blue button. Press it now.",
    "The blue button. Try to get it right.",
  ],
  'task.yellow_btn':   [
    "Press the YELLOW button.",
    "Yellow button. Press it.",
    "Find the yellow button and press it. That's all.",
  ],
  'task.aux_on':       [
    "Engage the AUX switch.",
    "Flip the AUX switch to ON.",
    "Enable AUX power. The switch is right there.",
  ],
  'task.backup_on':    [
    "Enable the BACKUP switch.",
    "Flip BACKUP to ON.",
    "Engage the BACKUP system. Use the switch.",
  ],
  'task.aux_off': [
    "Turn AUX off. It wasn't doing anything anyway.",
    "Disable AUX. Don't ask why.",
    "Flip AUX off. Yes, the one you just turned on.",
  ],
  'task.backup_off': [
    "Disable the BACKUP switch. Trust me, it's fine.",
    "Turn BACKUP off. It was never backing up anything.",
    "Flip BACKUP off. We won't be needing it. Probably.",
  ],
  'task.aux_on_off': [
    "Engage AUX. Good. Now turn it off again.",
    "Flip AUX on. Done? Great. Now flip it off.",
    "Turn AUX on, then immediately off. Don't question it.",
  ],
  'task.throttle_up_down': [
    "Set throttle to 3. Now bring it back to 0.",
    "Pull throttle to maximum. Good. Now all the way down.",
    "Throttle up to 3, then back to zero. Standard procedure.",
  ],
  'task.already_correct': [
    "That one's already done. How convenient.",
    "Already set. You're welcome.",
    "Look at that, it's already correct. Moving on.",
    "Done before you started. Don't get used to it.",
  ],
  'task.lever_1':      [
    "Set the throttle to position 1.",
    "Set the throttle to 1.",
    "Pull the throttle to position one. Carefully.",
  ],
  'task.green_blue':   [
    "Press GREEN, then BLUE.",
    "Green button first, then blue. In that order.",
    "Press green. Then press blue. That's two actions.",
  ],
  'task.aux_green':    [
    "Engage the AUX switch, then press GREEN.",
    "Flip AUX on, then hit the green button.",
    "Enable AUX first. Then press the green button.",
  ],
  'task.lever_dial':   [
    "Set the throttle to 2, then turn the frequency to 5.",
    "Move the throttle to 2. Rotate the frequency dial to 5.",
    "Pull throttle to 2. Turn the frequency dial until it reads 5.",
  ],
  'task.code_simple':  [
    "Enter code 1234, then press BLUE.",
    "Key in 1-2-3-4, then press the blue button.",
    "Type 1234 on the keypad. Then press blue.",
  ],
  'task.backup_yellow': [
    "Enable the BACKUP switch, then press YELLOW.",
    "Flip BACKUP on, then hit the yellow button.",
    "Engage BACKUP. Then press yellow.",
  ],
  'task.aux_dial_backup': [
    "Engage AUX. Set frequency to 7. Enable BACKUP. Press BLUE.",
    "Flip AUX on. Turn frequency dial to 7. Enable BACKUP. Hit blue.",
    "Enable AUX, rotate frequency dial to 7, engage BACKUP, then press the blue button.",
  ],
  'task.lever_code_green': [
    "Set throttle to 3. Enter code 9999. Press GREEN. Press YELLOW.",
    "Move throttle to 3, key in 9999, then press green and yellow.",
    "Pull throttle to 3. Type 9999. Press green, then yellow.",
  ],
  'task.full_sequence': [
    "Engage OVERRIDE. Set frequency to 3. Press BLUE. Enter code 0000.",
    "Flip OVERRIDE on. Rotate frequency dial to 3. Hit blue. Key in 0000.",
    "Enable OVERRIDE switch, turn frequency dial to 3, press blue button, enter 0000.",
  ],
  'task.lever_switches': [
    "Set throttle to 2. Engage AUX. Enable BACKUP. Press YELLOW.",
    "Move throttle to 2. Flip AUX on. Flip BACKUP on. Hit yellow.",
    "Pull throttle to 2, engage AUX and BACKUP, then press yellow.",
  ],
  'task.triple_btn':   [
    "Press GREEN, then BLUE, then YELLOW.",
    "Hit green, blue, yellow. In that order.",
    "Three buttons: press green first, then blue, then yellow.",
  ],
  'task.dial_sequence': [
    "Set frequency to 1, then 4, then 7. Press GREEN, then BLUE.",
    "Rotate frequency dial to 1, 4, 7 in sequence. Then press green and blue.",
    "Turn frequency to 1. Then 4. Then 7. Then press green and blue.",
  ],
  'task.memory_test':  [
    "Engage AUX. Set throttle to 1. Turn frequency to 6. Press YELLOW.",
    "Flip AUX on, move throttle to 1, rotate frequency dial to 6, then press yellow.",
    "Enable AUX. Pull throttle to position 1. Set frequency to 6. Hit yellow.",
  ],
  'task.rapid_switch': [
    "Flip all three switches on. Then press GREEN, BLUE, and YELLOW.",
    "Engage OVERRIDE, AUX, and BACKUP. Then press all three buttons.",
    "Enable all switches. Then press every color button. Go.",
  ],
});
