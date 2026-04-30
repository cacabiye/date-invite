// =====================
// REACTIONS LIST
// =====================
const REACTIONS = [
  'woi?',
  'yg bnr aja',
  'sayang ih',
  'masa ga mau anjir',
  'WOI YG BENER',
  'by km dh g syg ak yh',
  'ckup tw',
  'BY IH',
  'SAYANGGG',
  'dah lah km g syg ak lg',
];

// =====================
// STATE
// =====================
let noCount  = 0;
let isFixed  = false;
let isMoving = false;

// =====================
// ELEMENTS
// =====================
const btnNo       = document.getElementById('btn-no');
const btnYes      = document.getElementById('btn-yes');
const reactionEl  = document.getElementById('reaction');
const heartsWrap  = document.getElementById('hearts-container');
const gifWrap     = document.getElementById('gif-container');

// =====================
// PAGE NAVIGATION
// =====================
function goToPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(id);
  target.classList.add('active');
  if (id === 'page-itinerary') animateTimeline();
}

function animateTimeline() {
  const cards = document.querySelectorAll('.tl-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px) scale(0.9)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
      card.style.opacity = '1';
      card.style.transform = '';
    }, 80 + i * 90);
  });
}

// Go to individual step page
function goStep(n, el) {
  spawnHearts(el);
  playBlup(true);
  setTimeout(() => goToPage('step-' + n), 300);
}

// Last step → full rundown
function goFullRundown(el) {
  spawnHearts(el);
  playBlup(true);
  setTimeout(() => goToPage('page-itinerary'), 300);
}

// Itinerary → final page
function goFinal(el) {
  spawnHearts(el);
  playTrumpet();
  setTimeout(() => goToPage('page-final'), 700);
}

// =====================
// SPAWN FLYING HEARTS
// =====================
function spawnHearts(el) {
  playBlup(false);
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  const emojis = ['❤️','💕','💖','💗','💓','💝','🩷'];
  const count = 6 + Math.floor(Math.random() * 4);

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const h = document.createElement('span');
      h.className = 'flying-heart';
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const offsetX = (Math.random() - 0.5) * 60;
      const offsetY = (Math.random() - 0.5) * 20;
      h.style.left = (cx + offsetX) + 'px';
      h.style.top  = (cy + offsetY) + 'px';
      h.style.fontSize = (16 + Math.random() * 16) + 'px';
      const drift = (Math.random() - 0.5) * 80;
      h.style.setProperty('--drift', drift + 'px');
      h.style.animation = `flyUp ${0.9 + Math.random() * 0.5}s ease-out forwards`;
      heartsWrap.appendChild(h);
      setTimeout(() => h.remove(), 1600);
    }, i * 60);
  }
}

// =====================
// KURANG AJAR — GIF BARRAGE + CHAOS SOUNDS
// =====================
const NAUGHTY_GIFS = [
  'https://media.giphy.com/media/GEeQQMlLzj00IyApVH/giphy.gif',
  'https://media.giphy.com/media/QhgkkrBCb9cnXJzADa/giphy.gif',
  'https://media.giphy.com/media/bw2PZzySPJ0dWf4mDg/giphy.gif',
];

let naughtyInterval = null;

function kurangAjar(el) {
  // Stop any previous barrage
  if (naughtyInterval) clearInterval(naughtyInterval);

  // Fire gong + fart sounds
  playGong();
  setTimeout(() => playFart(), 200);
  setTimeout(() => playGong(), 500);
  setTimeout(() => playFart(), 700);
  setTimeout(() => playGong(), 950);
  setTimeout(() => playFart(), 1100);

  // Spawn GIFs in rapid succession
  let count = 0;
  const total = 18;
  naughtyInterval = setInterval(() => {
    spawnGif();
    count++;
    if (count >= total) {
      clearInterval(naughtyInterval);
      naughtyInterval = null;
    }
  }, 120);
}

function spawnGif() {
  const gif = document.createElement('img');
  gif.className = 'flying-gif';
  gif.src = NAUGHTY_GIFS[Math.floor(Math.random() * NAUGHTY_GIFS.length)];

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const size = 120 + Math.random() * 100;
  gif.style.width = size + 'px';
  gif.style.height = size + 'px';
  gif.style.left = (Math.random() * (vw - size)) + 'px';
  gif.style.top  = (Math.random() * (vh - size)) + 'px';

  const rot = (Math.random() - 0.5) * 40;
  gif.style.setProperty('--rot', rot + 'deg');
  gif.style.animationDuration = (1.2 + Math.random() * 0.8) + 's';

  gifWrap.appendChild(gif);
  setTimeout(() => gif.remove(), 2200);
}

// =====================
// PAGE 1: NO BUTTON LOGIC
// =====================
function convertToFixed() {
  const rect = btnNo.getBoundingClientRect();
  btnNo.classList.remove('btn-no-inline');
  btnNo.classList.add('btn-no-fixed');
  btnNo.style.left = rect.left + 'px';
  btnNo.style.top  = rect.top  + 'px';
  document.body.appendChild(btnNo);
  isFixed = true;
}

function moveNoButton() {
  if (!isFixed || isMoving) return;
  isMoving = true;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const bw = btnNo.offsetWidth;
  const bh = btnNo.offsetHeight;
  const margin = 20;
  const x = margin + Math.random() * (vw - bw - margin * 2);
  const y = margin + Math.random() * (vh - bh - margin * 2);
  btnNo.style.left = x + 'px';
  btnNo.style.top  = y + 'px';
  setTimeout(() => { isMoving = false; }, 350);
}

function handleNoClick() {
  playBlup(false);
  if (!isFixed) convertToFixed();
  const index = Math.min(noCount, REACTIONS.length - 1);
  reactionEl.textContent = REACTIONS[index];
  reactionEl.classList.remove('pop');
  void reactionEl.offsetWidth;
  reactionEl.classList.add('pop');
  if (noCount < REACTIONS.length) noCount++;
  moveNoButton();
}

btnNo.addEventListener('click', handleNoClick);

btnYes.addEventListener('click', function() {
  spawnHearts(this);
  playBlup(true);
  if (isFixed) btnNo.style.display = 'none';
  setTimeout(() => goToPage('step-1'), 500);
});

// =====================
// SOUND — original blup
// =====================
function playBlup(happy) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx  = new AudioCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    const baseFreq = happy ? 520 : 180 + Math.random() * 100;
    const endFreq  = happy ? 820 : baseFreq * 0.35;
    osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + 0.22);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch (e) {}
}

// =====================
// SOUND — GONG
// =====================
function playGong() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    // Low boom
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.connect(gain1); gain1.connect(ctx.destination);
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(80, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 1.5);
    gain1.gain.setValueAtTime(0.9, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);
    osc1.start(); osc1.stop(ctx.currentTime + 2.0);

    // Mid resonance ring
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.connect(gain2); gain2.connect(ctx.destination);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(320, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(260, ctx.currentTime + 1.2);
    gain2.gain.setValueAtTime(0.5, ctx.currentTime);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);
    osc2.start(); osc2.stop(ctx.currentTime + 1.8);

    // High shimmer
    const osc3 = ctx.createOscillator();
    const gain3 = ctx.createGain();
    osc3.connect(gain3); gain3.connect(ctx.destination);
    osc3.type = 'triangle';
    osc3.frequency.setValueAtTime(640, ctx.currentTime);
    osc3.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.8);
    gain3.gain.setValueAtTime(0.25, ctx.currentTime);
    gain3.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.0);
    osc3.start(); osc3.stop(ctx.currentTime + 1.0);
  } catch(e) {}
}

// =====================
// SOUND — FART MENGGELEGAR
// =====================
function playFart() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    // Noise source for fart texture
    const bufferSize = ctx.sampleRate * 0.6;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    // Low pass to make it farty
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(350, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.5);
    filter.Q.value = 8;

    // Gain envelope
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(1.2, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);

    // Pitch oscillator for rumble
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(90 + Math.random() * 40, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.5);
    oscGain.gain.setValueAtTime(0.5, ctx.currentTime);
    oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.connect(oscGain); oscGain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.55);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
    noise.stop(ctx.currentTime + 0.6);
  } catch(e) {}
}

// =====================
// SOUND — TEROMPET CONGRATS
// =====================
function playTrumpet() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    // Fanfare notes: C E G C (ascending triumphant)
    const notes = [523, 659, 784, 1047, 784, 1047];
    const times = [0, 0.13, 0.26, 0.39, 0.55, 0.65];
    const durs  = [0.13, 0.13, 0.13, 0.16, 0.10, 0.35];

    notes.forEach((freq, i) => {
      const t = ctx.currentTime + times[i];
      const dur = durs[i];

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      // Sawtooth for brass-like timbre
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);

      // Soft filter for trumpet tone
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq * 1.5;
      filter.Q.value = 1.5;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      gain.gain.setValueAtTime(0.0, t);
      gain.gain.linearRampToValueAtTime(0.35, t + 0.03);
      gain.gain.setValueAtTime(0.35, t + dur - 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

      osc.start(t);
      osc.stop(t + dur + 0.05);
    });
  } catch(e) {}
}
