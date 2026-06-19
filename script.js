/* ══════════════════════════════════════════════
   AASTHA'S BIRTHDAY · script.js
   ── Stars · Sparkles · Scroll Reveals
   ── Handwriting Animation · Music · Confetti
   ══════════════════════════════════════════════ */

'use strict';

/* ────────────────────────────────────────────
   1. STAR CANVAS
   ──────────────────────────────────────────── */
(function Stars() {
  const canvas = document.getElementById('starCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H, stars = [];

  const COUNT  = 220;
  const COLORS = ['255,245,220', '220,210,255', '255,255,255', '200,180,255'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function seed() {
    stars = Array.from({ length: COUNT }, () => ({
      x:     Math.random() * W,
      y:     Math.random() * H,
      r:     Math.random() * 1.5 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.6 + 0.2,
      col:   COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
  }

  function draw(ts) {
    ctx.clearRect(0, 0, W, H);
    const t = ts * 0.001;
    stars.forEach(s => {
      const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase + t * s.speed));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.col},${a.toFixed(2)})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize(); seed();
  requestAnimationFrame(draw);
  window.addEventListener('resize', () => { resize(); seed(); });
})();


/* ────────────────────────────────────────────
   2. HERO SPARKLES
   ──────────────────────────────────────────── */
(function HeroSparkles() {
  const field   = document.getElementById('sparkleField');
  const glyphs  = ['✦', '✧', '⋆', '·', '✺', '✹'];
  const COUNT   = 28;

  for (let i = 0; i < COUNT; i++) {
    const el  = document.createElement('span');
    el.className = 'sparkle';
    el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    el.style.cssText = `
      left:  ${5 + Math.random() * 90}%;
      top:   ${5 + Math.random() * 90}%;
      --sz:  ${0.5 + Math.random() * 0.9}rem;
      --dur: ${2.5 + Math.random() * 4}s;
      --dly: ${Math.random() * 5}s;
    `;
    field.appendChild(el);
  }
})();


/* ────────────────────────────────────────────
   3. SCROLL REVEAL (polaroids + sections)
   ──────────────────────────────────────────── */
(function ScrollReveal() {
  const THRESHOLD = 0.82; // % of viewport height before trigger

  function check() {
    const vh = window.innerHeight;

    // Generic scroll-reveal elements
    document.querySelectorAll('.scroll-reveal:not(.visible)').forEach(el => {
      if (el.getBoundingClientRect().top < vh * THRESHOLD) {
        el.classList.add('visible');
      }
    });

    // Polaroids (also use .scroll-reveal but opacity starts at 0 via CSS rotation)
    document.querySelectorAll('.polaroid:not(.visible)').forEach(el => {
      if (el.getBoundingClientRect().top < vh * THRESHOLD) {
        el.classList.add('visible');
      }
    });

    // Letter paper
    const paper = document.querySelector('.letter-paper');
    if (paper && !paper.classList.contains('visible')) {
      if (paper.getBoundingClientRect().top < vh * 0.88) {
        paper.classList.add('visible');
        startHandwriting();
      }
    }

    // Finale confetti
    const finale = document.getElementById('finale');
    if (finale && !finale.dataset.burst) {
      if (finale.getBoundingClientRect().top < vh * 0.9) {
        finale.dataset.burst = '1';
        launchConfetti();
      }
    }
  }

  window.addEventListener('scroll', check, { passive: true });
  check();
})();


/* ────────────────────────────────────────────
   4. HANDWRITING ANIMATION
   ──────────────────────────────────────────── */
let handwritingStarted = false;

function startHandwriting() {
  if (handwritingStarted) return;
  handwritingStarted = true;

  document.querySelectorAll('.letter-line').forEach(line => {
    const delay = parseInt(line.dataset.delay || 0, 10);
    setTimeout(() => {
      line.classList.add('visible');
    }, delay);
  });
}


/* ────────────────────────────────────────────
   5. CONFETTI BURST (finale)
   ──────────────────────────────────────────── */
(function ConfettiSetup() {
  // Inject keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes conf-fall {
      0%   { transform: translate(0,0) rotate(0deg);   opacity: 1; }
      100% { transform: translate(var(--dx), 90vh) rotate(var(--dr)); opacity: 0; }
    }
    .conf-piece {
      position: absolute;
      top: -10px;
      left: var(--x);
      width: var(--w);
      height: var(--h);
      background: var(--c);
      border-radius: var(--br);
      opacity: 0;
      animation: conf-fall var(--dur) ease-in var(--dly) forwards;
    }
  `;
  document.head.appendChild(style);
})();

function launchConfetti() {
  const container = document.getElementById('confettiBurst');
  const COLORS = [
    '#a78bfa','#7c3aed','#f4c97a','#ddd6fe',
    '#c4b5fd','#fbbf24','#ede9fe','#8b5cf6'
  ];
  const COUNT = 80;

  for (let i = 0; i < COUNT; i++) {
    const el  = document.createElement('div');
    el.className = 'conf-piece';
    const isCircle = Math.random() > 0.5;
    const w = (Math.random() * 10 + 5) + 'px';
    const h = isCircle ? w : (Math.random() * 14 + 4) + 'px';
    el.style.cssText = `
      --x:   ${Math.random() * 100}%;
      --w:   ${w};
      --h:   ${h};
      --c:   ${COLORS[Math.floor(Math.random() * COLORS.length)]};
      --br:  ${isCircle ? '50%' : '2px'};
      --dx:  ${(Math.random() - 0.5) * 180}px;
      --dr:  ${(Math.random() - 0.5) * 720}deg;
      --dur: ${1.8 + Math.random() * 2.4}s;
      --dly: ${Math.random() * 0.8}s;
    `;
    container.appendChild(el);
  }
  // Clean up after animation
  setTimeout(() => container.innerHTML = '', 6000);
}


/* ────────────────────────────────────────────
   6. HAPPY BIRTHDAY MUSIC (Web Audio API)
      Plays the classic "Happy Birthday to You"
      melody using oscillators — no file needed.
   ──────────────────────────────────────────── */
/* ────────────────────────────────────────────
   6. HAPPY BIRTHDAY MUSIC (Web Audio API)
   ──────────────────────────────────────────── */
(function Music() {
  const btn     = document.getElementById('musicBtn');
  const iconEl  = document.getElementById('musicIcon');
  const labelEl = document.getElementById('musicLabel');

  let ctx = null, masterGain = null;
  let playing = false;
  let loopTimer = null;
  let activeNodes = [];

  const BPM      = 88;
  const BEAT     = 60 / BPM;

  const notes = [
    [261.63, 0.5], [261.63, 0.5], [293.66, 1], [261.63, 1], [349.23, 1], [329.63, 2],
    [261.63, 0.5], [261.63, 0.5], [293.66, 1], [261.63, 1], [392.00, 1], [349.23, 2],
    [261.63, 0.5], [261.63, 0.5], [523.25, 1], [440.00, 1], [349.23, 1], [329.63, 1], [293.66, 2],
    [466.16, 0.5], [466.16, 0.5], [440.00, 1], [349.23, 1], [392.00, 1], [349.23, 2.5],
  ];

  const totalBeats = notes.reduce((acc, [, d]) => acc + d, 0);
  const totalMs    = totalBeats * BEAT * 1000;

  function initCtx() {
    if (ctx) return;
    ctx        = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.22, ctx.currentTime);
    masterGain.connect(ctx.destination);
  }

  function playMelody() {
    initCtx();
    if (ctx.state === 'suspended') ctx.resume();

    let t = ctx.currentTime + 0.06;

    notes.forEach(([freq, dur]) => {
      const osc  = ctx.createOscillator();
      const env  = ctx.createGain();

      osc.type            = 'sine';
      osc.frequency.value = freq;

      const osc2  = ctx.createOscillator();
      const env2  = ctx.createGain();
      osc2.type            = 'triangle';
      osc2.frequency.value = freq * 2;
      env2.gain.setValueAtTime(0, t);
      env2.gain.linearRampToValueAtTime(0.08, t + 0.04);
      env2.gain.exponentialRampToValueAtTime(0.001, t + dur * BEAT - 0.04);
      osc2.connect(env2); env2.connect(masterGain);
      osc2.start(t); osc2.stop(t + dur * BEAT);
      activeNodes.push(osc2);

      const noteDur = dur * BEAT;
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(0.6, t + 0.05);
      env.gain.setValueAtTime(0.6, t + noteDur - 0.12);
      env.gain.exponentialRampToValueAtTime(0.001, t + noteDur);

      osc.connect(env); env.connect(masterGain);
      osc.start(t); osc.stop(t + noteDur);
      activeNodes.push(osc);

      t += noteDur;
    });

    loopTimer = setTimeout(() => {
      if (playing) { activeNodes = []; playMelody(); }
    }, totalMs + 1200);
  }

  function stopMelody() {
    clearTimeout(loopTimer);
    activeNodes.forEach(n => { try { n.stop(); } catch(_) {} });
    activeNodes = [];
    if (masterGain) {
      masterGain.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
      setTimeout(() => {
        if (masterGain) masterGain.gain.setValueAtTime(0.22, ctx.currentTime);
      }, 400);
    }
  }

  function toggleMusic(forcePlay = false) {
    if (forcePlay) playing = true;
    else playing = !playing;

    if (playing) {
      playMelody();
      btn.classList.add('playing');
      iconEl.textContent  = '♬';
      labelEl.textContent = 'pause music';
    } else {
      stopMelody();
      btn.classList.remove('playing');
      iconEl.textContent  = '♪';
      labelEl.textContent = 'play music';
    }
  }

  // Manual button click toggle
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // Stops it from double-firing on the document click event
    toggleMusic();
  });

  // AUTOPLAY TRIGGER: Fires as soon as user clicks anywhere or scrolls
  function autoPlayHandler() {
    if (!playing) {
      toggleMusic(true);
    }
    // Remove listeners immediately so it doesn't keep trying to play
    document.removeEventListener('click', autoPlayHandler);
    window.removeEventListener('scroll', autoPlayHandler);
  }

  document.addEventListener('click', autoPlayHandler);
  window.addEventListener('scroll', autoPlayHandler);
})();


/* ────────────────────────────────────────────
   7. CURSOR SPARKLE TRAIL
   ──────────────────────────────────────────── */
(function CursorTrail() {
  const GLYPHS = ['✦', '✧', '·', '⋆', '✺'];
  const COLORS = ['#a78bfa', '#f4c97a', '#ddd6fe', '#c4b5fd', '#ffffff'];
  let last = 0;

  document.addEventListener('mousemove', e => {
    const now = Date.now();
    if (now - last < 40) return; // throttle ~25fps
    last = now;

    const el = document.createElement('span');
    el.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    const size = 10 + Math.random() * 8;
    Object.assign(el.style, {
      position:    'fixed',
      pointerEvents: 'none',
      zIndex:      9999,
      left:        e.clientX + 'px',
      top:         e.clientY + 'px',
      fontSize:    size + 'px',
      color:       COLORS[Math.floor(Math.random() * COLORS.length)],
      transform:   'translate(-50%, -50%) scale(1)',
      opacity:     '0.9',
      transition:  'transform 0.7s ease, opacity 0.7s ease',
      willChange:  'transform, opacity',
    });
    document.body.appendChild(el);

    requestAnimationFrame(() => {
      el.style.transform = `translate(-50%, -${size * 3}px) scale(0.3) rotate(${(Math.random()-0.5)*60}deg)`;
      el.style.opacity   = '0';
    });

    setTimeout(() => el.remove(), 750);
  });
})();