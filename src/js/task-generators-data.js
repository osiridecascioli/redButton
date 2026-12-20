// ACTION_GENERATORS — one entry per control type.
// Each generate() returns { action, match, text } for one valid action
// that CHANGES the current state (never trivial).

const ACTION_GENERATORS = [
  {
    type: 'color-buttons',
    generate() {
      const color = _randomFrom(['green', 'blue', 'yellow']);
      return { action: { type: 'btn', target: color },
               match: 'btn:' + color,
               text: 'Press ' + color.toUpperCase() + '.' };
    },
  },
  {
    type: 'switches',
    generate() {
      const names = ['aux', 'backup', 'override'];
      const name = _randomFrom(names);
      const targetValue = G.switches[name] ? 'off' : 'on';
      const verb = targetValue === 'on' ? 'Engage' : 'Disable';
      return { action: { type: 'switch', target: name, value: targetValue },
               match: 'switch:' + name + ':' + targetValue,
               text: verb + ' ' + name.toUpperCase() + '.' };
    },
  },
  {
    type: 'keypad',
    generate() {
      const code = String(Math.floor(1000 + Math.random() * 9000));
      return { action: { type: 'key', code },
               match: 'keypad:' + code,
               text: 'Enter code ' + code + '.' };
    },
  },
  {
    type: 'lever',
    generate() {
      const positions = [0, 1, 2, 3].filter(p => p !== G.lever);
      const val = _randomFrom(positions);
      return { action: { type: 'lever', target: null, value: val },
               match: 'lever:' + val,
               text: 'Set throttle to ' + val + '.' };
    },
  },
  {
    type: 'dial',
    generate() {
      const values = [0,1,2,3,4,5,6,7,8,9].filter(v => v !== G.dial);
      const val = _randomFrom(values);
      return { action: { type: 'dial', target: null, value: val },
               match: 'dial:' + val,
               text: 'Set frequency to ' + val + '.' };
    },
  },
  {
    type: 'flip-switches',
    generate() {
      const names = ['alpha', 'omega'];
      const name = _randomFrom(names);
      const targetValue = (G.flipSwitches && G.flipSwitches[name]) ? 'off' : 'on';
      const verb = targetValue === 'on' ? 'Engage' : 'Disable';
      return { action: { type: 'flip', target: name, value: targetValue },
               match: 'flip:' + name + ':' + targetValue,
               text: verb + ' ' + name.toUpperCase() + '.' };
    },
  },
  {
    type: 'throttle',
    generate() {
      const current = G.throttle || 0;
      const values = [0,10,20,30,40,50,60,70,80,90,100].filter(v => v !== current);
      const val = _randomFrom(values);
      return { action: { type: 'throttle', target: null, value: val },
               match: 'throttle:' + val,
               text: 'Set thrust to ' + val + '.' };
    },
  },
  {
    type: 'freq',
    generate() {
      const current = G.freq || 100.0;
      const currentFine = Math.round(current * 10) % 10; // tenths digit
      let val;
      // Target must differ by ≥10 (needs coarse) AND differ in tenths (needs fine)
      do {
        val = Math.round((100 + Math.random() * 899.9) * 10) / 10;
        const targetFine = Math.round(val * 10) % 10;
        if (Math.abs(val - current) >= 10 && targetFine !== currentFine) break;
      } while (true);  // eslint-disable-line no-constant-condition
      return { action: { type: 'freq', target: null, value: val },
               match: 'freq:' + val.toFixed(1),
               text: 'Tune frequency to ' + val.toFixed(1) + '.' };
    },
  },
  {
    type: 'leds',
    generate() {
      const current = G.leds || '000000';
      let pattern;
      do { pattern = Array.from({length: 6}, () => Math.random() > 0.5 ? '1' : '0').join(''); }
      while (pattern === current);
      return { action: { type: 'led', target: null, value: pattern },
               match: 'led:' + pattern,
               text: 'Set status lights to ' + pattern + '.' };
    },
  },
  {
    type: 'rotary',
    generate() {
      const positions = ['A', 'B', 'C', 'D'];
      const current = G.rotary || 'A';
      const val = _randomFrom(positions.filter(p => p !== current));
      return { action: { type: 'mode', target: null, value: val },
               match: 'mode:' + val,
               text: 'Set mode to ' + val + '.' };
    },
  },
];
