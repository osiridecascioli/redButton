// Animated cosmetic instruments — radar, oscilloscope, clock
// NO addAction, NO checkAction, NOT in progressive reveal

function buildDecoAnim() {
  _buildRadar(document.getElementById('controls-right'));
  _buildScope(document.getElementById('controls-center'));
  _buildClock(document.getElementById('indicators'));
}

function _buildRadar(parent) {
  if (!parent) return;
  const wrap = document.createElement('div');
  wrap.className = 'deco-radar';
  wrap.innerHTML = '<div class="deco-label">SCAN</div>';
  const c = document.createElement('canvas');
  c.width = 80; c.height = 80;
  wrap.appendChild(c);
  parent.appendChild(wrap);

  const ctx = c.getContext('2d');
  let angle = 0;

  // 2 random blips
  const blips = [
    { a: 1.1, r: 22, life: 0 },
    { a: 2.8, r: 30, life: 0 },
  ];

  function draw() {
    ctx.fillStyle = 'rgba(10, 26, 10, 0.15)';
    ctx.fillRect(0, 0, 80, 80);

    const cx = 40, cy = 40, r = 36;

    // Ring
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#1a3a1a';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Sweep line
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
    ctx.strokeStyle = '#0f0';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Center dot
    ctx.fillStyle = '#0f0';
    ctx.beginPath();
    ctx.arc(cx, cy, 2, 0, Math.PI * 2);
    ctx.fill();

    // Blips
    blips.forEach(b => {
      const diff = ((angle - b.a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      if (diff < 0.08) b.life = 1.0;
      if (b.life > 0) {
        ctx.fillStyle = `rgba(0,255,0,${b.life * 0.8})`;
        ctx.beginPath();
        ctx.arc(cx + b.r * Math.cos(b.a), cy + b.r * Math.sin(b.a), 2, 0, Math.PI * 2);
        ctx.fill();
        b.life -= 0.015;
      }
    });

    angle += 0.025;
    requestAnimationFrame(draw);
  }
  draw();
}

function _buildScope(parent) {
  if (!parent) return;
  const wrap = document.createElement('div');
  wrap.className = 'deco-scope';
  wrap.innerHTML = '<div class="deco-label">WAVE</div>';
  const c = document.createElement('canvas');
  c.width = 120; c.height = 50;
  wrap.appendChild(c);
  parent.appendChild(wrap);

  const ctx = c.getContext('2d');
  let offset = 0;

  function draw() {
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, 120, 50);
    ctx.beginPath();
    ctx.strokeStyle = '#0a0';
    ctx.lineWidth = 1.5;
    for (let x = 0; x < 120; x++) {
      const y = 25 + Math.sin((x + offset) * 0.08) * 15
                    + Math.sin((x + offset) * 0.03) * 5;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    offset += 0.8;
    requestAnimationFrame(draw);
  }
  draw();
}

function _buildClock(parent) {
  if (!parent) return;
  const el = document.createElement('div');
  el.className = 'deco-clock';
  el.innerHTML = '<div class="deco-label">UTC</div><div id="deco-clock-time">00:00:00</div>';
  parent.appendChild(el);

  function tick() {
    const now = new Date();
    const timeEl = el.querySelector('#deco-clock-time');
    if (timeEl) timeEl.textContent = now.toTimeString().slice(0, 8);
  }
  tick();
  setInterval(tick, 1000);
}
