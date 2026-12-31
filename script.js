/* =========================================================
   Our Little World ❤️ — script.js  (vanilla JavaScript)
   Romantic anime New Year surprise for Kunal, from Bhagyashri
   ========================================================= */
'use strict';

/* =========================================================
   ⚙️ EASY SETTINGS + TEXT — edit here
   ========================================================= */
const CONFIG = {
  /* 🎵 MUSIC: put a royalty-free file named  romantic-music.mp3  in the same folder as index.html.
     If the file is missing, the site automatically plays its own original soft guitar + piano melody. */
  musicFile: 'romantic-music.mp3',
  musicVolume: 0.5,
  storyMs: 7000           // how long each story scene stays before moving on
};

const STORY = [
  'On a quiet winter night, a girl looked up at the moon… and thought of someone special.',
  'She picked up her guitar and played a soft melody, the kind that says what words cannot.',
  'A little teddy appeared, holding a tiny heart, to say what shy hearts sometimes can\'t.',
  'Then a wrapped gift began to glow, full of wishes made just for you.',
  'And on a wooden table, a pink diary and a handwritten letter waited… for Kunal.'
];

const CHAPTERS = ['Chapter 1 · The Moon', 'Chapter 2 · The Melody', 'Chapter 3 · The Little Bear', 'Chapter 4 · The Gift', 'Chapter 5 · The Letter'];

const WISHES = [
  'May your dreams become reality.',
  'May success follow you everywhere.',
  'May you always find reasons to smile.',
  'May your hard work bring beautiful results.',
  'May your life be filled with peace and happiness.',
  'May every new day bring new opportunities.',
  'May our journey create many more beautiful memories.'
];

/* Gift popups: art = symbol id in index.html, vb = its viewBox */
const GIFTS = {
  teddy:  { title: 'A Cute Teddy Bear', art: 'teddy', vb: '0 0 160 180', sfx: 'pop',
            text: 'A little teddy to remind you that you are loved.' },
  guitar: { title: 'A Little Guitar', art: 'guitar', vb: '0 0 120 280', sfx: 'strum',
            text: 'If my feelings were a song, they would sound like this: soft, warm and a little shy. Every note is a quiet way of saying you matter to me. 🎶' },
  jewel:  { title: 'A Bracelet & A Necklace', art: 'jewel', vb: '0 0 220 180', sfx: 'sparkle',
            text: 'K and B, side by side, two little beads that look like they belong together. And a tiny heart to keep close, so you always remember someone is thinking of you. 💕' },
  surprise: { title: 'A Surprise Gift Box', special: true,
            text: 'May this New Year bring you everything your heart quietly wishes for, and may I be there to cheer for every single one of them. ✨' }
};

/* 📸 PHOTOS: drop your pictures in a folder called "photos" next to index.html and name them
   us1.jpg, us2.jpg, us3.jpg, us4.jpg. They appear automatically inside the diary frames. */

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const wait = ms => new Promise(r => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const NS = 'http://www.w3.org/2000/svg';
let W = window.innerWidth, H = window.innerHeight;

function svgEl(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

/* =========================================================
   DECOR BUILDERS (stars, snow in windows, fairy lights, city…)
   ========================================================= */
function buildSky() {
  const sky = $('sky');
  const n = window.innerWidth < 600 ? 60 : 120;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    const spark = Math.random() < 0.2;
    s.className = spark ? 'star spark' : 'star';
    const size = spark ? rand(9, 17) : rand(1.2, 3);
    s.style.cssText = `left:${rand(0, 100)}%;top:${rand(0, 80)}%;width:${size}px;height:${size}px;--d:${rand(2, 5)}s;--dl:${rand(0, 4)}s`;
    sky.appendChild(s);
  }
}

function buildSvgDecor() {
  // twinkling stars inside scenes
  $$('g[data-stars]').forEach(g => {
    const n = +g.dataset.stars || 0, x = +g.dataset.x || 0, y = +g.dataset.y || 0, w = +g.dataset.w || 800, h = +g.dataset.h || 300;
    for (let i = 0; i < n; i++) {
      const c = svgEl('circle', { cx: x + rand(0, w), cy: y + rand(0, h), r: rand(0.8, 2.1), fill: pick(['#fff', '#fff6c8', '#ffd9f0']), class: 'tw' }, g);
      c.style.animationDelay = rand(0, 3) + 's';
      c.style.animationDuration = rand(2, 4.5) + 's';
    }
  });
  // falling snow inside scenes / windows
  $$('g.flakes').forEach(g => {
    const n = +g.dataset.n, x = +g.dataset.x, y = +g.dataset.y, w = +g.dataset.w, h = +g.dataset.h;
    for (let i = 0; i < n; i++) {
      const c = svgEl('circle', { cx: x + rand(0, w), cy: y - 8, r: rand(1.4, 3.4), fill: '#fff', class: 'flake' }, g);
      c.style.setProperty('--dy', h + 20 + 'px');
      c.style.setProperty('--dx', rand(-30, 40) + 'px');
      c.style.setProperty('--t', rand(6, 12) + 's');
      c.style.setProperty('--dl', -rand(0, 12) + 's');
    }
  });
  // glowing particles rising around the gift
  $$('g.particles').forEach(g => {
    const n = +g.dataset.n, x = +g.dataset.x, y = +g.dataset.y, w = +g.dataset.w, h = +g.dataset.h;
    for (let i = 0; i < n; i++) {
      const c = svgEl('circle', { cx: x + rand(0, w), cy: y + rand(h * 0.3, h), r: rand(2, 5), fill: pick(['#fff3b0', '#ffc2e0', '#ffd76a', '#ffffff']), class: 'particle' }, g);
      c.style.setProperty('--dy', rand(120, 260) + 'px');
      c.style.setProperty('--t', rand(3, 6) + 's');
      c.style.setProperty('--dl', -rand(0, 6) + 's');
    }
  });
  // fairy lights hanging on a wire path
  $$('g.bulbs').forEach(g => {
    const wire = document.getElementById(g.dataset.wire);
    const n = +g.dataset.n || 14;
    const colors = ['#ff9ec4', '#ffd76a', '#b58cff', '#fff6e3', '#7fe0ff', '#ff7aa8'];
    let total = 0;
    try { total = wire.getTotalLength(); } catch (e) { total = 0; }
    for (let i = 0; i < n; i++) {
      let px, py;
      if (total > 0) { const p = wire.getPointAtLength((i / (n - 1)) * total); px = p.x; py = p.y; }
      else { px = (i / (n - 1)) * 800; py = 34; }
      const col = colors[i % colors.length], dl = -(i % 5) * 0.5 + 's';
      const halo = svgEl('circle', { cx: px, cy: py + 9, r: 11, fill: col, opacity: '.28', class: 'bulb' }, g);
      halo.style.setProperty('--dl', dl);
      const b = svgEl('ellipse', { cx: px, cy: py + 8, rx: 4.5, ry: 6.5, fill: col, class: 'bulb' }, g);
      b.style.setProperty('--dl', dl);
    }
  });
}

/* City skyline for the rooftop scene */
function buildCity() {
  const back = $('cityBack'), front = $('cityFront');
  if (!back || !front) return;
  const makeLayer = (g, hMin, hMax, fill, base) => {
    let x = -430;
    while (x < 1230) {
      const w = rand(38, 72), h = rand(hMin, hMax);
      svgEl('rect', { x, y: base - h, width: w, height: h, fill }, g);
      for (let wy = base - h + 10; wy < base - 12; wy += 13) {
        for (let wx = x + 6; wx < x + w - 8; wx += 11) {
          if (Math.random() < 0.38) {
            const r = svgEl('rect', { x: wx, y: wy, width: 5, height: 7, fill: pick(['#ffd98a', '#ffd98a', '#ff9ec4', '#fff3c8']), opacity: rand(0.55, 1), class: Math.random() < 0.15 ? 'win' : '' }, g);
            if (r.getAttribute('class') === 'win') r.style.setProperty('--dl', -rand(0, 4) + 's');
          }
        }
      }
      x += w + rand(2, 8);
    }
  };
  makeLayer(back, 110, 230, '#201c70', 380);
  makeLayer(front, 50, 120, '#14104a', 380);
  for (let i = 0; i < 9; i++) { // soft bokeh city glow
    svgEl('circle', { cx: rand(-400, 1200), cy: rand(300, 372), r: rand(10, 24), fill: 'url(#pinkGlow)', opacity: '.5' }, back);
  }
}

/* =========================================================
   CANVAS LAYERS: ambient (snow + glowing orbs), fireworks, confetti
   ========================================================= */
const L = {};
['ambient', 'fireworks', 'confetti'].forEach(id => { const c = $(id); L[id] = { c, ctx: c.getContext('2d') }; });

const amb = { flakes: [], orbs: [] };
const ORB_COLORS = ['#ff9ec4', '#b58cff', '#ffd76a', '#ff7aa8'];

function resize() {
  W = window.innerWidth; H = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  for (const k in L) {
    const { c, ctx } = L[k];
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    c.style.width = W + 'px'; c.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const nf = Math.round(Math.min(150, (W * H) / 9000));
  while (amb.flakes.length < nf) amb.flakes.push(newFlake(true));
  amb.flakes.length = nf;
  const no = W < 600 ? 10 : 18;
  while (amb.orbs.length < no) amb.orbs.push({ x: rand(0, W), y: rand(0, H), r: rand(20, 70), vy: -rand(0.08, 0.35), ph: rand(0, 6.28), col: pick(ORB_COLORS) });
  amb.orbs.length = no;
}
function newFlake(anywhere) {
  return { x: rand(0, W), y: anywhere ? rand(0, H) : -10, r: rand(1, 3.4), vy: rand(0.35, 1.3), ph: rand(0, 6.28), sw: rand(0.3, 0.9), col: Math.random() < 0.2 ? '#ffc6df' : '#ffffff' };
}
function drawAmbient(dt) {
  const ctx = L.ambient.ctx;
  ctx.clearRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';
  for (const o of amb.orbs) {
    o.ph += 0.005 * dt; o.y += o.vy * dt; o.x += Math.sin(o.ph) * 0.3 * dt;
    if (o.y < -o.r) { o.y = H + o.r; o.x = rand(0, W); }
    const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
    g.addColorStop(0, o.col + '44'); g.addColorStop(1, o.col + '00');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 6.283); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
  for (const f of amb.flakes) {
    f.ph += 0.01 * dt; f.y += f.vy * (0.5 + f.r / 4) * dt; f.x += (Math.sin(f.ph) * f.sw + 0.12) * dt;
    if (f.y > H + 6) Object.assign(f, newFlake(false));
    if (f.x > W + 6) f.x = -6;
    ctx.globalAlpha = 0.4 + f.r / 6; ctx.fillStyle = f.col;
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/* ---------- confetti, sparkles, heart bursts ---------- */
const conf = [];
let confDirty = false;
const CONF_COLORS = ['#ff9ec4', '#ff5d8f', '#b58cff', '#ffd76a', '#fff1b8', '#ffffff', '#9fd0ff'];
function confettiBurst(x, y, n = 90) {
  for (let i = 0; i < n; i++) {
    const a = rand(-Math.PI * 0.95, -Math.PI * 0.05), s = rand(4, 13);
    conf.push({ t: 'c', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, w: rand(6, 11), h: rand(4, 7), rot: rand(0, 6.28), vr: rand(-0.3, 0.3), col: pick(CONF_COLORS), life: 1, decay: rand(0.003, 0.006) });
  }
}
function confettiRain(ms) {
  const end = performance.now() + ms;
  const id = setInterval(() => {
    if (performance.now() > end) return clearInterval(id);
    for (let i = 0; i < 6; i++) conf.push({ t: 'c', x: rand(0, W), y: -12, vx: rand(-1, 1), vy: rand(1.5, 4), w: rand(6, 11), h: rand(4, 7), rot: rand(0, 6.28), vr: rand(-0.2, 0.2), col: pick(CONF_COLORS), life: 1, decay: 0.002 });
  }, 60);
}
function sparkleBurst(x, y, n = 100) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, 6.283), s = rand(1, 8);
    conf.push({ t: 's', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, size: rand(1.2, 3.6), col: pick(['#fff3b0', '#ffe08a', '#ffc2e0', '#ffffff']), life: 1, decay: rand(0.008, 0.02) });
  }
}
function heartBurst(x, y, n = 18) {
  for (let i = 0; i < n; i++) {
    const a = rand(-Math.PI, 0), s = rand(2, 7);
    conf.push({ t: 'h', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, size: rand(10, 20), ch: pick(['❤️', '💖', '💗', '💕']), life: 1, decay: rand(0.008, 0.014) });
  }
}
function drawConfetti(dt) {
  const ctx = L.confetti.ctx;
  if (!conf.length) { if (confDirty) { ctx.clearRect(0, 0, W, H); confDirty = false; } return; }
  confDirty = true;
  ctx.clearRect(0, 0, W, H);
  for (let i = conf.length - 1; i >= 0; i--) {
    const p = conf[i];
    p.life -= p.decay * dt;
    if (p.life <= 0) { conf.splice(i, 1); continue; }
    if (p.t === 'c') {
      p.vx *= 0.97; p.vy = p.vy * 0.96 + 0.16 * dt;
      p.x += (p.vx + Math.sin(p.rot) * 0.6) * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      if (p.y > H + 20) { conf.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.min(1, p.life * 2);
      ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.rot * 1.7));
      ctx.fillStyle = p.col; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    } else if (p.t === 's') {
      p.vx *= 0.98; p.vy = p.vy * 0.98 + 0.05 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.max(0, p.life);
      ctx.shadowColor = p.col; ctx.shadowBlur = 8; ctx.fillStyle = p.col;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.283); ctx.fill(); ctx.restore();
    } else {
      p.vx *= 0.98; p.vy = p.vy * 0.98 + 0.03 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      ctx.save(); ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = '#ff5d8f'; ctx.font = p.size + 'px serif'; ctx.textAlign = 'center';
      ctx.fillText(p.ch, p.x, p.y); ctx.restore();
    }
  }
}

/* ---------- fireworks (gold, pink, lavender) ---------- */
const FW = { rockets: [], sparks: [], auto: false, timer: null, dirty: false };
const FW_COLORS = ['#ffd76a', '#ffbf3f', '#fff1b8', '#ff9ec4', '#ff7aa8', '#c9a8ff', '#ffffff', '#9fd0ff'];
function launchRocket(x, ty) {
  FW.rockets.push({ x: x !== undefined ? x : rand(W * 0.1, W * 0.9), y: H + 10, vx: rand(-0.6, 0.6), vy: -rand(9, 12.5), ty: ty !== undefined ? ty : H * rand(0.12, 0.5), col: pick(FW_COLORS) });
}
function explode(x, y, col) {
  Sound.boom();
  const n = W < 600 ? 56 : 88, ring = Math.random() < 0.4;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + rand(-0.05, 0.05), s = ring ? 4.2 : rand(1.2, 5.2);
    FW.sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, decay: rand(0.008, 0.016), col, size: rand(1.3, 2.5), g: 0.045 });
  }
  for (let i = 0; i < 24; i++) {
    const a = rand(0, 6.283), s = rand(0.4, 2.6);
    FW.sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, decay: rand(0.006, 0.011), col: '#fff1b8', size: rand(0.9, 1.6), g: 0.07, tw: true });
  }
  setTimeout(() => Sound.crackle(), 350);
}
function drawFireworks(dt) {
  const ctx = L.fireworks.ctx;
  if (!FW.rockets.length && !FW.sparks.length) { if (FW.dirty) { ctx.clearRect(0, 0, W, H); FW.dirty = false; } return; }
  FW.dirty = true;
  ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = FW.rockets.length - 1; i >= 0; i--) {
    const r = FW.rockets[i];
    r.x += r.vx * dt; r.y += r.vy * dt; r.vy *= Math.pow(0.985, dt);
    ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(r.x, r.y, 2.2, 0, 6.283); ctx.fill();
    if (r.y <= r.ty || r.vy > -1.2) { explode(r.x, r.y, r.col); FW.rockets.splice(i, 1); }
  }
  for (let i = FW.sparks.length - 1; i >= 0; i--) {
    const p = FW.sparks[i];
    p.vx *= Math.pow(0.985, dt); p.vy = p.vy * Math.pow(0.985, dt) + p.g * dt;
    p.x += p.vx * dt; p.y += p.vy * dt; p.life -= p.decay * dt;
    if (p.life <= 0) { FW.sparks.splice(i, 1); continue; }
    ctx.globalAlpha = p.tw ? p.life * (0.5 + Math.random() * 0.5) : p.life;
    ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.283); ctx.fill();
  }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}
function fireworkFinale(count = 7) { for (let i = 0; i < count; i++) setTimeout(() => launchRocket(), i * 380); }
function startAutoFireworks() {
  FW.auto = true; clearTimeout(FW.timer);
  const loop = () => {
    if (!FW.auto) return;
    launchRocket();
    if (Math.random() < 0.45) setTimeout(() => FW.auto && launchRocket(), 250);
    FW.timer = setTimeout(loop, rand(900, 1700));
  };
  loop();
}
function stopAutoFireworks() { FW.auto = false; clearTimeout(FW.timer); }

let lastT = performance.now();
function frame(t) {
  const dt = Math.min((t - lastT) / 16.667, 3); lastT = t;
  drawAmbient(dt); drawConfetti(dt); drawFireworks(dt);
  requestAnimationFrame(frame);
}

/* ---------- floating hearts (DOM) ---------- */
const Hearts = (() => {
  let timer = null;
  function spawn() {
    const h = document.createElement('div');
    h.className = 'heart'; h.textContent = pick(['❤️', '💖', '💗', '✨', '💕']);
    h.style.cssText = `left:${rand(2, 96)}%;font-size:${rand(16, 30)}px;--t:${rand(7, 12)}s;--x:${rand(-60, 60)}px`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 12500);
  }
  return {
    start(ms = 800) { clearInterval(timer); timer = setInterval(spawn, ms); },
    stop() { clearInterval(timer); timer = null; },
    clear() { $$('.heart').forEach(h => h.remove()); }
  };
})();

/* =========================================================
   SOUND ENGINE
   • Plays romantic-music.mp3 if the file exists
   • Otherwise plays an original soft guitar + piano melody (Web Audio)
   • Play/Pause stops the music · Mute silences music AND sound effects
   ========================================================= */
const Sound = (() => {
  let ctx = null, master, musicBus, sfxBus, echoM, echoS, noiseBuf;
  let started = false, wantPlay = false, muted = false, mode = null, timer = null, nextT = 0, step = 0;
  const audioEl = $('bgAudio');
  const STEP = 60 / 68 / 2;                       // one eighth note at 68 bpm
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  // 8 bars (Am F C G | Am F G C). tones = guitar arpeggio notes, mel = piano melody (0 = rest)
  const BARS = [
    { bass: 45, tones: [57, 60, 64, 69], mel: [76, 0, 0, 0, 72, 0, 74, 0] },
    { bass: 41, tones: [53, 57, 60, 65], mel: [72, 0, 0, 0, 69, 0, 72, 0] },
    { bass: 48, tones: [55, 60, 64, 67], mel: [76, 0, 79, 0, 76, 0, 72, 0] },
    { bass: 43, tones: [55, 59, 62, 67], mel: [74, 0, 0, 0, 71, 0, 67, 0] },
    { bass: 45, tones: [57, 60, 64, 69], mel: [81, 0, 0, 0, 79, 0, 76, 0] },
    { bass: 41, tones: [53, 57, 60, 65], mel: [77, 0, 0, 0, 76, 0, 72, 0] },
    { bass: 43, tones: [55, 59, 62, 67], mel: [74, 0, 76, 0, 79, 0, 0, 0] },
    { bass: 48, tones: [55, 60, 64, 67], mel: [76, 0, 0, 0, 0, 0, 0, 0] }
  ];
  const ARP = [0, 1, 2, 3, 2, 1, 3, 2];

  function makeEcho(dest, time) {
    const input = ctx.createGain(), delay = ctx.createDelay(1); delay.delayTime.value = time;
    const fb = ctx.createGain(); fb.gain.value = 0.36;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
    const out = ctx.createGain(); out.gain.value = 0.38;
    input.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(out); out.connect(dest);
    return input;
  }
  function ensure() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.9; sfxBus.connect(master);
    echoM = makeEcho(musicBus, 0.44); echoS = makeEcho(sfxBus, 0.3);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  function applyLevels() {
    if (ctx) {
      const t = ctx.currentTime;
      musicBus.gain.setTargetAtTime(mode === 'synth' && wantPlay ? CONFIG.musicVolume : 0, t, 0.2);
      master.gain.setTargetAtTime(muted ? 0 : 1, t, 0.05);
    }
    audioEl.muted = muted; audioEl.volume = CONFIG.musicVolume;
  }

  /* instruments */
  function piano(f, t, vol, dur = 2.4) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f; o2.type = 'triangle'; o2.frequency.value = f * 2; g2.gain.value = 0.18;
    o.connect(g); o2.connect(g2); g2.connect(g);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(musicBus); g.connect(echoM);
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  function guitar(f, t, vol, bus = 'm') {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = f; o2.type = 'sawtooth'; o2.frequency.value = f; o2.detune.value = 4;
    const g2 = ctx.createGain(); g2.gain.value = 0.22; o2.connect(g2);
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(3200, t); lp.frequency.exponentialRampToValueAtTime(700, t + 0.5);
    o.connect(lp); g2.connect(lp); lp.connect(g);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
    g.connect(bus === 'm' ? musicBus : sfxBus); g.connect(bus === 'm' ? echoM : echoS);
    o.start(t); o2.start(t); o.stop(t + 1.6); o2.stop(t + 1.6);
  }
  function pad(notes, t, dur) {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.035, t + 1.3); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    lp.connect(g); g.connect(musicBus);
    notes.forEach((n, i) => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(n - 12); o.detune.value = (i - 1) * 5; o.connect(lp); o.start(t); o.stop(t + dur + 0.1); });
  }
  function bell(f, t, vol = 0.18, dur = 2.4) {
    [[1, 1], [2.76, 0.45], [5.4, 0.2]].forEach(([r, a]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f * r;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * a, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur / Math.pow(r, 0.35));
      o.connect(g); g.connect(sfxBus); g.connect(echoS); o.start(t); o.stop(t + dur + 0.1);
    });
  }
  function noise(t, dur, freq, q, vol, type = 'bandpass') {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(sfxBus); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }

  /* music scheduler */
  function playStep(i, t) {
    const bar = BARS[Math.floor(i / 8) % BARS.length], s = i % 8;
    guitar(mtof(bar.tones[ARP[s]]), t, 0.07);
    if (s === 0) { guitar(mtof(bar.bass), t, 0.12); pad(bar.tones, t, STEP * 8 + 0.8); }
    const m = bar.mel[s];
    if (m) piano(mtof(m), t, 0.085);
  }
  function schedule() {
    if (!ctx) return;
    while (nextT < ctx.currentTime + 1.2) { playStep(step, nextT); nextT += STEP; step = (step + 1) % (BARS.length * 8); }
  }
  function startLoop() {
    if (!ctx || timer) return;
    nextT = ctx.currentTime + 0.12; step = 0; schedule(); timer = setInterval(schedule, 200);
  }
  function stopLoop() { clearInterval(timer); timer = null; }
  function useSynth() {
    if (mode === 'synth') return;
    mode = 'synth';
    if (wantPlay && ensure()) startLoop();
    applyLevels(); ui();
  }
  function tryFile() {
    if (!CONFIG.musicFile) return useSynth();
    audioEl.src = CONFIG.musicFile; audioEl.loop = true;
    audioEl.addEventListener('error', () => { if (mode !== 'file') useSynth(); }, { once: true });
    const p = audioEl.play();
    if (p && p.then) p.then(() => { if (mode !== 'synth') { mode = 'file'; applyLevels(); } }).catch(() => { if (mode !== 'file') useSynth(); });
  }

  function ui() {
    const bar = $('musicBar');
    bar.classList.toggle('playing', wantPlay);
    $('playBtn').textContent = wantPlay ? '❚❚' : '▶';
    $('playBtn').setAttribute('aria-label', wantPlay ? 'Pause music' : 'Play music');
    $('muteBtn').textContent = muted ? '🔇' : '🔊';
    $('muteBtn').setAttribute('aria-pressed', String(muted));
  }

  const api = {
    isStarted: () => started,
    start() {
      started = true; wantPlay = true;
      const ok = ensure();
      if (ok && ctx.state === 'suspended') ctx.resume();
      if (mode === 'synth') startLoop();
      else if (mode === 'file') audioEl.play().catch(() => {});
      else tryFile();
      applyLevels(); ui();
    },
    pause() {
      wantPlay = false;
      if (mode === 'file') audioEl.pause();
      stopLoop(); applyLevels(); ui();
    },
    togglePlay() { wantPlay ? api.pause() : api.start(); },
    toggleMute() { muted = !muted; ensure(); applyLevels(); ui(); },
    ready() { ensure(); if (ctx && ctx.state === 'suspended') ctx.resume(); },

    /* sound effects (silenced by Mute) */
    chime() { if (!ctx) return; [784, 988, 1175, 1568].forEach((f, i) => bell(f, ctx.currentTime + 0.04 + i * 0.15, 0.15, 2.6)); },
    sparkle() { if (!ctx) return; const t = ctx.currentTime; [1760, 2093, 2637].forEach((f, i) => bell(f, t + i * 0.07, 0.08, 1.4)); },
    pop() { if (!ctx) return; bell(1047, ctx.currentTime + 0.02, 0.16, 1.6); bell(1568, ctx.currentTime + 0.12, 0.1, 1.6); },
    strum() { if (!ctx) return; const t = ctx.currentTime; [57, 64, 69, 72, 76].forEach((n, i) => guitar(mtof(n), t + i * 0.06, 0.11, 's')); },
    tick(n) { if (!ctx) return; bell(n <= 3 ? 1319 : 880, ctx.currentTime + 0.01, n <= 3 ? 0.16 : 0.09, 0.7); },
    page() { if (!ctx) return; noise(ctx.currentTime, 0.35, 1800, 0.8, 0.1); },
    whoosh() { if (!ctx) return; noise(ctx.currentTime, 0.7, 900, 0.5, 0.12); },
    boom() {
      if (!ctx) return;
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(35, t + 0.4);
      g.gain.setValueAtTime(0.3, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + 0.55);
      noise(t, 0.35, 900, 0.7, 0.18, 'lowpass');
    },
    crackle() { if (!ctx) return; const t = ctx.currentTime; for (let i = 0; i < 6; i++) noise(t + Math.random() * 0.6, 0.03, 4000 + Math.random() * 3000, 1, 0.07, 'highpass'); }
  };
  return api;
})();

/* Music player buttons */
$('playBtn').addEventListener('click', () => Sound.togglePlay());
$('muteBtn').addEventListener('click', () => Sound.toggleMute());

/* =========================================================
   SCREENS + TRANSITIONS
   ========================================================= */
function showScreen(id) {
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  document.body.dataset.scene = id;
  const s = $(id); if (s) s.scrollTop = 0;
}
async function transition(toId, before) {
  const curtain = $('curtain');
  curtain.classList.add('on');
  Sound.whoosh();
  await wait(750);
  if (before) before();
  showScreen(toId);
  await wait(250);
  curtain.classList.remove('on');
}

/* =========================================================
   1. WELCOME → STORY
   ========================================================= */
const TS = (() => {
  const stage = $('ts'), sb = $('starB'), sk = $('starK');
  const HOME = { B: [.2, .6], K: [.8, .4] };
  let W = 0, H = 0, Bn = [...HOME.B], Kn = [...HOME.K];
  let dragging = false, done = false, grab = [0, 0], lastDust = 0, timers = [];
  const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
  const place = (el, n) => { el.style.transform = 'translate(' + (n[0] * W).toFixed(1) + 'px,' + (n[1] * H).toFixed(1) + 'px)'; };
  const pos = n => [n[0] * W, n[1] * H];
  const size = () => Math.min(W, H);
  function layout() {
    const r = stage.getBoundingClientRect(); W = r.width; H = r.height;
    place(sb, Bn); place(sk, Kn);
  }
  function near() {
    const [bx, by] = pos(Bn), [kx, ky] = pos(Kn);
    const d = Math.hypot(bx - kx, by - ky);
    stage.style.setProperty('--near', Math.max(0, Math.min(1, 1 - d / (Math.hypot(W, H) * .42))).toFixed(3));
    return d;
  }
  function dust(x, y) {
    const now = performance.now(); if (now - lastDust < 45) return; lastDust = now;
    const d = document.createElement('i'); d.className = 'ts-dust';
    d.style.left = (x + (Math.random() - .5) * 26) + 'px'; d.style.top = (y + (Math.random() - .5) * 26) + 'px';
    d.style.setProperty('--dx', ((Math.random() - .5) * 40).toFixed(0) + 'px'); d.style.setProperty('--dy', (10 + Math.random() * 30).toFixed(0) + 'px');
    d.style.setProperty('--dc', Math.random() < .5 ? '#cfe4ff' : '#ffc6e0');
    d.addEventListener('animationend', () => d.remove()); stage.appendChild(d);
  }
  function wake() {
    Sound.ready(); if (!Sound.isStarted()) Sound.start();
    stage.classList.add('dragged');
  }
  function moveTo(px, py) {
    const m = parseFloat(getComputedStyle(stage).getPropertyValue('--S')) || 80;
    const x = Math.max(m / 2, Math.min(W - m / 2, px)), y = Math.max(m / 2, Math.min(H - m / 2, py));
    Kn = [x / W, y / H]; place(sk, Kn); dust(x, y);
    if (near() < Math.max(62, size() * .11)) merge();
  }
  function merge() {
    if (done) return; done = true; dragging = false; sk.classList.remove('drag');
    stage.classList.add('fly'); stage.style.setProperty('--near', 1);
    Bn = [.5, .5]; Kn = [.5, .5]; place(sb, Bn); place(sk, Kn);
    later(() => {
      const r = stage.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      stage.classList.add('merged');
      Sound.chime(); sparkleBurst(cx, cy, 130); heartBurst(cx, cy, 26);
      later(() => heartBurst(cx, cy, 14), 450);
      later(() => stage.classList.add('say'), 900);
      later(() => transition('story', () => { Hearts.start(1100); showStory(0); startStoryTimer(); }), 900 + 2000);
    }, 980);
  }
  function reset() {
    timers.forEach(clearTimeout); timers = [];
    done = false; dragging = false; Bn = [...HOME.B]; Kn = [...HOME.K];
    stage.classList.remove('fly', 'merged', 'say', 'dragged'); stage.style.setProperty('--near', 0);
    sk.classList.remove('drag'); stage.querySelectorAll('.ts-dust').forEach(d => d.remove());
    layout();
  }
  sk.addEventListener('pointerdown', e => {
    if (done) return; e.preventDefault();
    dragging = true; wake(); sk.classList.add('drag'); try { sk.setPointerCapture(e.pointerId); } catch (_) {}
    const r = stage.getBoundingClientRect(), [kx, ky] = pos(Kn);
    grab = [e.clientX - r.left - kx, e.clientY - r.top - ky];
  });
  sk.addEventListener('pointermove', e => {
    if (!dragging || done) return; e.preventDefault();
    const r = stage.getBoundingClientRect();
    moveTo(e.clientX - r.left - grab[0], e.clientY - r.top - grab[1]);
  });
  const release = () => { dragging = false; sk.classList.remove('drag'); };
  sk.addEventListener('pointerup', release); sk.addEventListener('pointercancel', release);
  sk.addEventListener('keydown', e => {
    if (done) return;
    const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (k) { e.preventDefault(); wake(); const [x, y] = pos(Kn); moveTo(x + k[0] * 28, y + k[1] * 28); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); wake(); merge(); }
  });
  window.addEventListener('resize', () => { if (!done) layout(); });
  layout(); requestAnimationFrame(layout);
  return { reset };
})();

/* =========================================================
   2. STORY (5 animated scenes)
   ========================================================= */
const scenes = $$('#storyStage .scene');
const storyDots = $$('#storyDots i');
let si = 0, storyTimer = null;

function showStory(i) {
  si = i;
  scenes.forEach((s, k) => s.classList.toggle('active', k === i));
  storyDots.forEach((d, k) => d.classList.toggle('on', k === i));
  const cap = $('storyCap');
  cap.classList.add('swap');
  setTimeout(() => { cap.textContent = STORY[i]; cap.classList.remove('swap'); }, 280);
  const ch = $('chapter'); ch.textContent = CHAPTERS[i];
  ch.classList.remove('show'); void ch.offsetWidth; ch.classList.add('show');
  $('storyPrev').disabled = i === 0;
  $('storyNext').textContent = i === scenes.length - 1 ? 'Open the Gifts 🎁' : 'Next ›';
  if (i > 0) Sound.sparkle();
  if (i === 1) setTimeout(() => Sound.strum(), 600);
  if (i === 2) setTimeout(() => Sound.pop(), 600);
  if (i === 3) setTimeout(() => Sound.chime(), 500);
}
function startStoryTimer() {
  clearTimeout(storyTimer);
  if (si < scenes.length - 1) storyTimer = setTimeout(() => { showStory(si + 1); startStoryTimer(); }, CONFIG.storyMs);
}
$('storyNext').addEventListener('click', () => {
  if (si < scenes.length - 1) { showStory(si + 1); startStoryTimer(); }
  else { clearTimeout(storyTimer); transition('gifts', () => {}); }
});
$('storyStage').addEventListener('click', () => $('storyNext').click());   // tap the picture = next scene
$('storyPrev').addEventListener('click', () => { if (si > 0) { showStory(si - 1); startStoryTimer(); } });

/* =========================================================
   OVERLAYS (modal, diary, letter)
   ========================================================= */
const overlayStack = [];
function openOverlay(el) {
  el.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  overlayStack.push(el);
}
function closeOverlay(el, after) {
  el.classList.remove('show');
  const i = overlayStack.indexOf(el); if (i > -1) overlayStack.splice(i, 1);
  setTimeout(() => { el.hidden = true; if (after) after(); }, 520);
}
$$('.overlay').forEach(ov => {
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-close]')) closeAny(ov); });
});
function closeAny(ov) {
  if (ov.id === 'diary') closeOverlay(ov, () => { cur = 0; renderBook(); });
  else if (ov.id === 'letterOv') closeOverlay(ov, resetLetter);
  else closeOverlay(ov, () => { $('modalArt').innerHTML = ''; });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && overlayStack.length) closeAny(overlayStack[overlayStack.length - 1]);
});

/* =========================================================
   3. GIFTS
   ========================================================= */
const opened = new Set();
function markOpened(name) {
  opened.add(name);
  const card = document.querySelector(`.gift[data-gift="${name}"]`);
  if (card) card.classList.add('opened');
  $('giftCount').textContent = opened.size === 6 ? '6 / 6 💖' : `${opened.size} / 6`;
}

$$('.gift').forEach(btn => btn.addEventListener('click', e => {
  const name = btn.dataset.gift;
  const r = btn.getBoundingClientRect();
  sparkleBurst(r.left + r.width / 2, r.top + r.height / 2, 50);
  markOpened(name);
  if (name === 'diary') return openDiary();
  if (name === 'letter') return openLetter();
  openGiftModal(name);
}));

async function openGiftModal(name) {
  const g = GIFTS[name];
  $('modalTitle').textContent = g.title;
  const text = $('modalText');
  if (g.special) {
    text.textContent = g.text; text.classList.add('hide');
    $('modalArt').innerHTML = `
      <svg id="surpriseSvg" viewBox="0 0 160 190" aria-label="A pink surprise gift box">
        <rect x="20" y="92" width="120" height="90" rx="9" fill="#ff8fb3" stroke="#e0457a" stroke-width="3"/>
        <rect x="68" y="92" width="24" height="90" fill="url(#satin)"/>
        <text class="pop-heart" x="64" y="92" font-size="34">💖</text>
        <g class="lid">
          <rect x="12" y="68" width="136" height="32" rx="9" fill="#ff7aa2" stroke="#e0457a" stroke-width="3"/>
          <rect x="68" y="68" width="24" height="32" fill="url(#satin)"/>
          <path d="M80 64 Q50 26 36 48 Q32 66 80 64" fill="#fff0f6" stroke="#ffc2d6" stroke-width="2"/>
          <path d="M80 64 Q110 26 124 48 Q128 66 80 64" fill="#fff0f6" stroke="#ffc2d6" stroke-width="2"/>
          <circle cx="80" cy="62" r="9" fill="#ffd6e6" stroke="#ffc2d6" stroke-width="2"/>
        </g>
      </svg>`;
    openOverlay($('modal'));
    await wait(700);
    const svg = $('surpriseSvg'); if (!svg) return;
    svg.classList.add('shake'); Sound.pop();
    await wait(1100);
    svg.classList.remove('shake'); svg.classList.add('open'); Sound.chime();
    const r = $('modalArt').getBoundingClientRect();
    sparkleBurst(r.left + r.width / 2, r.top + r.height * 0.4, 120);
    confettiBurst(r.left + r.width / 2, r.top + r.height * 0.4, 100);
    heartBurst(r.left + r.width / 2, r.top + r.height * 0.4, 20);
    await wait(900);
    text.classList.remove('hide');
    return;
  }
  text.classList.remove('hide'); text.textContent = g.text;
  $('modalArt').innerHTML = `<svg viewBox="${g.vb}" aria-hidden="true"><use href="#${g.art}"/></svg>`;
  openOverlay($('modal'));
  setTimeout(() => {
    Sound[g.sfx] && Sound[g.sfx]();
    const r = $('modalArt').getBoundingClientRect();
    sparkleBurst(r.left + r.width / 2, r.top + r.height / 2, 70);
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 12);
  }, 350);
}

$('toCountdown').addEventListener('click', () => {
  transition('countdown', () => { resetCountdown(); Hearts.start(1200); });
});

/* =========================================================
   DIARY (page-turn animation)
   ========================================================= */
const leaves = $$('#book .leaf');
let cur = 0;
function renderBook() {
  leaves.forEach((l, i) => {
    const turned = i < cur;
    l.classList.toggle('turned', turned);
    l.style.zIndex = turned ? i : leaves.length - i;
  });
  const last = leaves.length - 1;
  $('bookNum').textContent = cur === 0 ? 'Cover' : cur === last ? 'The End' : `Page ${cur} / ${last - 1}`;
  $('bookPrev').disabled = cur === 0;
  $('bookNext').disabled = cur === last;
}
function turn(dir) {
  const n = cur + dir;
  if (n < 0 || n > leaves.length - 1) return;
  cur = n; renderBook(); Sound.page();
  if (dir > 0) setTimeout(() => sparkleBurst(W / 2, H / 2, 14), 300);
}
function openDiary() { cur = 0; renderBook(); openOverlay($('diary')); Sound.sparkle(); }
$('bookNext').addEventListener('click', () => turn(1));
$('bookPrev').addEventListener('click', () => turn(-1));
$('leafCover').addEventListener('click', () => turn(1));
let touchX = null;
$('book').addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
$('book').addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX; touchX = null;
  if (Math.abs(dx) > 50) turn(dx < 0 ? 1 : -1);
}, { passive: true });
renderBook();

/* Photo frames: show real pictures automatically if the files exist */
$$('.photo[data-src]').forEach(fig => {
  const img = new Image();
  img.onload = () => {
    fig.querySelector('.frame').style.backgroundImage = `url("${fig.dataset.src}")`;
    fig.classList.add('filled');
  };
  img.src = fig.dataset.src;
});

/* =========================================================
   LETTER (envelope opens, letter unfolds)
   ========================================================= */
function resetLetter() {
  const env = $('envelope');
  env.classList.remove('open', 'gone');
  $('letterCard').hidden = true;
  $('envHint').hidden = false;
  env.hidden = false;
}
function openLetter() { resetLetter(); openOverlay($('letterOv')); Sound.sparkle(); }
async function unfoldLetter() {
  const env = $('envelope');
  if (env.classList.contains('open')) return;
  env.classList.add('open');
  $('envHint').hidden = true;
  Sound.whoosh();
  await wait(1900);
  env.classList.add('gone');
  const card = $('letterCard');
  $$('.l', card).forEach((p, i) => p.style.setProperty('--i', i));
  card.hidden = false;
  card.scrollTop = 0;
  Sound.chime();
  heartBurst(W / 2, H * 0.55, 22);
  sparkleBurst(W / 2, H * 0.5, 80);
  await wait(400);
  env.hidden = true;
}
$('envelope').addEventListener('click', unfoldLetter);
$('envelope').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); unfoldLetter(); } });

/* =========================================================
   4. COUNTDOWN (only starts when the button is clicked)
   ========================================================= */
let cdRunning = false;
function resetCountdown() {
  cdRunning = false;
  stopAutoFireworks();
  $('cdIntro').hidden = false; $('cdNumber').hidden = true; $('cdFinal').hidden = true;
  $('startCd').disabled = false;
}
$('startCd').addEventListener('click', async () => {
  if (cdRunning) return;
  cdRunning = true;
  $('startCd').disabled = true;
  $('cdIntro').hidden = true;
  const num = $('cdNumber'); num.hidden = false;
  for (let n = 10; n >= 1; n--) {
    num.textContent = n;
    num.classList.remove('pop'); void num.offsetWidth; num.classList.add('pop');
    Sound.tick(n);
    if (n <= 3) launchRocket(W * (0.3 + (3 - n) * 0.2), H * 0.3);
    await wait(1000);
    if (!cdRunning) return;
  }
  num.hidden = true;
  const fin = $('cdFinal'); fin.hidden = false;
  // restart the little entrance animations
  [$('cdThree'), $('nyTitle'), $('toWishes')].forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; });
  Sound.chime();
  fireworkFinale(8); startAutoFireworks();
  confettiRain(4500);
  setTimeout(() => confettiBurst(W / 2, H * 0.4, 140), 900);
  Hearts.start(500);
});
$('toWishes').addEventListener('click', () => {
  transition('wishes', () => { stopAutoFireworks(); Hearts.start(1400); wi = 0; renderWish(true); });
});

/* =========================================================
   5. WISHES (one at a time)
   ========================================================= */
let wi = 0;
const wishDots = $('wishDots');
WISHES.forEach(() => wishDots.appendChild(document.createElement('i')));
function renderWish(instant) {
  const card = $('wishCard');
  const apply = () => {
    $('wishText').textContent = WISHES[wi];
    $('wishNum').textContent = `${wi + 1} / ${WISHES.length}`;
    $$('i', wishDots).forEach((d, k) => d.classList.toggle('on', k === wi));
    $('wishPrev').disabled = wi === 0;
    $('wishNext').textContent = wi === WISHES.length - 1 ? 'My Final Surprise 💫' : 'Next wish ›';
    card.classList.remove('out'); card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
  };
  if (instant) return apply();
  card.classList.add('out');
  setTimeout(apply, 380);
}
function wishFx() { Sound.sparkle(); sparkleBurst(W / 2, H * 0.42, 40); }
$('wishNext').addEventListener('click', () => {
  if (wi < WISHES.length - 1) { wi++; renderWish(); wishFx(); }
  else transition('final', () => { Hearts.start(500); startAutoFireworks(); confettiRain(3000); });
});
$('wishPrev').addEventListener('click', () => { if (wi > 0) { wi--; renderWish(); wishFx(); } });

/* =========================================================
   6. FINAL + REPLAY
   ========================================================= */
$('replayBtn').addEventListener('click', () => {
  transition('welcome', () => {
    stopAutoFireworks(); Hearts.stop(); Hearts.clear();
    clearTimeout(storyTimer);
    opened.clear(); $$('.gift').forEach(g => g.classList.remove('opened')); $('giftCount').textContent = '0 / 6';
    resetCountdown(); wi = 0; si = 0;
    TS.reset();
    showStory(0);
  });
});

/* =========================================================
   🎬 TITLE CARD + CLICKABLE EXTRAS
   ========================================================= */


// tap the bedroom: little hearts pop out where you touch
$$('.room-svg').forEach(r => r.addEventListener('click', e => { heartBurst(e.clientX, e.clientY, 10); sparkleBurst(e.clientX, e.clientY, 20); Sound.pop(); }));
/* ---- Kunal and Bhagyashri: each is ONE whole image; the whole figure bobs, sways and tilts ---- */
function buildCasts() {
  const ACT = {
    boy:  { src: 'img/boy.webp',  ar: '391/923', alt: 'Kunal, in a black jacket and glasses' },
    girl: { src: 'img/girl.webp', ar: '366/813', alt: 'Bhagyashri, in a black dress and glasses' }
  };
  const actor = id => '<div class="actor ' + id + '" style="--ar:' + ACT[id].ar + '"><div class="a-bob"><div class="a-sway"><img src="' + ACT[id].src + '" alt="' + ACT[id].alt + '" draggable="false"></div></div></div>';
  let fx = '<div class="fxh" aria-hidden="true">';
  [[12, 1.0, 0, 5.4], [26, 1.3, 1.1, 6.2], [40, .9, 2.2, 5.6], [54, 1.4, 3.1, 6.4], [68, 1.0, .6, 5.8], [82, 1.2, 2.7, 6.0], [47, .8, 4.2, 5.2]]
    .forEach(([x, s, d, du]) => { fx += '<i class="h" style="--x:' + x + '%;--s:' + s + 'rem;--dl:' + d + 's;--du:' + du + 's">♥</i>'; });
  [[20, 62, 0, 3.2], [36, 80, 1.3, 3.8], [60, 78, .7, 3.4], [76, 60, 2.1, 3.6], [50, 88, 2.8, 3.0]]
    .forEach(([x, y, d, du]) => { fx += '<i class="sp" style="--x:' + x + '%;--y:' + y + '%;--s:1.1rem;--dl:' + d + 's;--du:' + du + 's">✦</i>'; });
  fx += '</div>';
  $$('[data-cast]').forEach(el => {
    const who = el.dataset.cast;
    el.innerHTML = fx + (who === 'girl' ? actor('girl') : who === 'boy' ? actor('boy') : actor('boy') + actor('girl'));
  });
}
buildCasts();
// tap the couple on the opening, rooftop and final scenes
$$('.cast-sides .actor, .cast-roof .actor').forEach(h => h.addEventListener('click', e => { heartBurst(e.clientX, e.clientY, 14); sparkleBurst(e.clientX, e.clientY, 30); Sound.sparkle(); }));
// tap the couple / teddy on the rooftop and final scene
$$('.scene-bottom .sway').forEach(g => g.addEventListener('click', e => { heartBurst(e.clientX, e.clientY, 14); sparkleBurst(e.clientX, e.clientY, 30); Sound.sparkle(); }));

/* =========================================================
   START
   ========================================================= */
document.body.dataset.scene = 'welcome';
buildSky();
buildSvgDecor();
buildCity();
resize();
window.addEventListener('resize', resize);
requestAnimationFrame(frame);
renderWish(true);
showStory(0);
