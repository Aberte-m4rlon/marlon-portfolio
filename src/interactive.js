// =========================================================================
// HYPER-INTERACTIVE ENGINE:
// Web Audio SFX · 3-Mode Particle Physics (Magnetic / Repel / Vortex) & Confetti
// Floating Burst FX · Magnetic Cursor & 3D Tilt · Theme/Accent Controller
// Live PHT Clock & Counters · 8-Milestone Explorer Quest
// =========================================================================

import { svgIcon } from './icons.js';

export const ACCENTS = ['emerald', 'cobalt', 'amber', 'plum', 'ink'];
export const PARTICLE_MODES = ['magnetic', 'repel', 'vortex'];

export function readCssVar(name, fallback) {
  const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return val || fallback;
}

// -------------------------------------------------------------------------
// 0. FLOATING EMOJI / TEXT SPARKLE BURST (Say Hi, Reactions, Arcade Combos)
// -------------------------------------------------------------------------
export function spawnFloatingBurst(x, y, label, count = 1) {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'float-burst';
    el.textContent = label;
    const jitterX = (Math.random() - 0.5) * (count > 1 ? 42 : 10);
    const drift = (Math.random() - 0.5) * 48;
    el.style.left = `${x + jitterX}px`;
    el.style.top = `${y - 8}px`;
    el.style.setProperty('--drift', `${drift.toFixed(0)}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 960);
  }
}

// -------------------------------------------------------------------------
// 1. SYNTHESIZED WEB AUDIO TACTILE SFX ENGINE (Zero external audio files)
// -------------------------------------------------------------------------
export function createSfxEngine() {
  let enabled = false;
  let audioCtx = null;

  function getCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(freqStart, freqEnd, duration, type = 'sine', gainPeak = 0.045, delay = 0) {
    if (!enabled) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  function play(kind, param = 1) {
    if (!enabled) return;
    if (kind === 'click') {
      tone(540, 290, 0.036, 'triangle', 0.04);
    } else if (kind === 'switch') {
      tone(680, 920, 0.045, 'sine', 0.035);
    } else if (kind === 'flip') {
      tone(340, 620, 0.09, 'sine', 0.038, 0);
      tone(620, 480, 0.07, 'triangle', 0.025, 0.06);
    } else if (kind === 'whoosh') {
      tone(220, 560, 0.12, 'sine', 0.035);
    } else if (kind === 'combo') {
      const base = Math.min(1200, 440 + param * 65);
      tone(base, base * 1.25, 0.075, 'triangle', 0.048);
    } else if (kind === 'rocket') {
      tone(587, 880, 0.09, 'sine', 0.045, 0);
      tone(880, 1175, 0.13, 'triangle', 0.045, 0.06);
    } else if (kind === 'miss') {
      tone(210, 130, 0.11, 'sawtooth', 0.03);
    } else if (kind === 'success') {
      tone(523.25, 523.25, 0.11, 'sine', 0.04, 0);
      tone(659.25, 659.25, 0.14, 'sine', 0.04, 0.06);
    } else if (kind === 'unlock') {
      tone(523.25, 523.25, 0.09, 'triangle', 0.045, 0);
      tone(659.25, 659.25, 0.09, 'triangle', 0.045, 0.07);
      tone(783.99, 1046.5, 0.18, 'sine', 0.05, 0.14);
    } else if (kind === 'siren') {
      tone(740, 980, 0.18, 'sawtooth', 0.028, 0);
      tone(980, 740, 0.18, 'sawtooth', 0.028, 0.2);
    }
  }

  function syncUi() {
    const headerBtn = document.getElementById('sound-toggle-btn');
    const iconOff = document.getElementById('sound-icon-off');
    const iconOn = document.getElementById('sound-icon-on');
    const labBtn = document.getElementById('lab-sound-toggle');
    const labToken = document.getElementById('lab-token-sfx');

    if (headerBtn) {
      headerBtn.setAttribute('aria-pressed', String(enabled));
      headerBtn.setAttribute('aria-label', enabled ? 'Mute tactile sound effects' : 'Enable tactile sound effects');
    }
    if (iconOff) iconOff.classList.toggle('hidden', enabled);
    if (iconOn) iconOn.classList.toggle('hidden', !enabled);
    if (labBtn) {
      labBtn.setAttribute('aria-pressed', String(enabled));
      labBtn.innerHTML = `${svgIcon(enabled ? 'volume2' : 'volumeX')}<span>Tactile Audio FX: ${enabled ? 'ON' : 'OFF'}</span>`;
    }
    if (labToken) labToken.textContent = enabled ? 'active' : 'muted';
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    syncUi();
    if (enabled) play('switch');
  }

  function toggle() {
    setEnabled(!enabled);
    return enabled;
  }

  syncUi();

  return { play, toggle, setEnabled, isEnabled: () => enabled };
}

// -------------------------------------------------------------------------
// 2. 3-MODE INTERACTIVE CONSTELLATION FIELD (Magnetic / Repel / Vortex) + CONFETTI
// -------------------------------------------------------------------------
export function initAmbientAndFx() {
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ambientCanvas = document.getElementById('ambient-canvas');
  const fxCanvas = document.getElementById('fx-canvas');
  const actx = ambientCanvas ? ambientCanvas.getContext('2d') : null;
  const fctx = fxCanvas ? fxCanvas.getContext('2d') : null;

  let w = window.innerWidth;
  let h = window.innerHeight;
  let particlesEnabled = !prefersReducedMotion;
  let particleMode = 'magnetic'; // 'magnetic' | 'repel' | 'vortex'
  const pointer = { x: -999, y: -999, active: false };
  const ripples = [];
  const confetti = [];

  const nodes = [];
  const NODE_COUNT = 30;
  const LINK_DIST = 135;
  const LINK_DIST_SQ = LINK_DIST * LINK_DIST;

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    const rawDpr = window.devicePixelRatio || 1;
    const ambientDpr = Math.min(rawDpr, 1.5);
    const fxDpr = Math.min(rawDpr, 2);
    if (ambientCanvas && actx) {
      ambientCanvas.width = Math.floor(w * ambientDpr);
      ambientCanvas.height = Math.floor(h * ambientDpr);
      actx.setTransform(ambientDpr, 0, 0, ambientDpr, 0, 0);
    }
    if (fxCanvas && fctx) {
      fxCanvas.width = Math.floor(w * fxDpr);
      fxCanvas.height = Math.floor(h * fxDpr);
      fctx.setTransform(fxDpr, 0, 0, fxDpr, 0, 0);
    }
  }

  function seedNodes() {
    nodes.length = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: 1.5 + Math.random() * 1.5
      });
    }
  }

  resize();
  seedNodes();
  window.addEventListener('resize', resize, { passive: true });

  let loopRunning = false;
  let lastFrameTs = performance.now();

  function ensureLoop() {
    if (loopRunning || document.hidden) return;
    if (!particlesEnabled && !confetti.length && !ripples.length) return;
    loopRunning = true;
    lastFrameTs = performance.now();
    requestAnimationFrame(frame);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) ensureLoop();
  });

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  document.addEventListener('pointerdown', (e) => {
    if (!particlesEnabled || prefersReducedMotion) return;
    ripples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.42 });
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const dx = n.x - e.clientX;
      const dy = n.y - e.clientY;
      const dSq = dx * dx + dy * dy;
      if (dSq < 28900 && dSq > 1) {
        const dist = Math.sqrt(dSq);
        const push = (1 - dist / 170) * 2.2;
        n.vx += (dx / dist) * push;
        n.vy += (dy / dist) * push;
      }
    }
    ensureLoop();
  }, { passive: true });

  let cachedColors = null;
  function refreshColors() {
    cachedColors = {
      primary: readCssVar('--primary', '#115e42'),
      chart2: readCssVar('--chart-2', '#0e7490'),
      chart3: readCssVar('--chart-3', '#b45309'),
      border: readCssVar('--border', '#e2dfd7'),
      success: readCssVar('--success', '#34d399'),
      foreground: readCssVar('--foreground', '#121715')
    };
  }
  refreshColors();
  window.addEventListener('themechange', refreshColors);

  function launchConfetti(originX = w * 0.5, originY = h * 0.35, count = 72) {
    if (prefersReducedMotion || !fctx) return;
    const palette = [
      cachedColors.primary,
      cachedColors.chart2,
      cachedColors.chart3,
      cachedColors.success,
      cachedColors.foreground
    ];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.42;
      const speed = 3.2 + Math.random() * 8.2;
      confetti.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.8,
        size: 4 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.28,
        color: palette[i % palette.length],
        life: 1
      });
    }
    ensureLoop();
  }

  function syncModeUi() {
    document.querySelectorAll('[data-particle-mode]').forEach((b) => {
      const active = b.dataset.particleMode === particleMode;
      b.setAttribute('aria-pressed', String(active));
    });
  }

  function setParticleMode(next) {
    particleMode = PARTICLE_MODES.includes(next) ? next : 'magnetic';
    syncModeUi();
    return particleMode;
  }

  function cycleParticleMode() {
    const next = PARTICLE_MODES[(PARTICLE_MODES.indexOf(particleMode) + 1) % PARTICLE_MODES.length];
    return setParticleMode(next);
  }

  function frame(ts = performance.now()) {
    if (document.hidden) {
      loopRunning = false;
      return;
    }

    const dt = Math.min(2.2, Math.max(0.25, (ts - lastFrameTs) / 16.67));
    lastFrameTs = ts;

    if (actx) {
      actx.clearRect(0, 0, w, h);
      if (particlesEnabled && !prefersReducedMotion) {
        const { primary, chart2, border } = cachedColors;
        const nodeColor = particleMode === 'vortex' ? chart2 : primary;

        if (ripples.length) {
          actx.strokeStyle = primary;
          actx.lineWidth = 1.5;
          for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.r += 3.2 * dt;
            rp.alpha *= Math.pow(0.92, dt);
            if (rp.alpha < 0.015) {
              ripples.splice(i, 1);
              continue;
            }
            actx.beginPath();
            actx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
            actx.globalAlpha = rp.alpha;
            actx.stroke();
          }
        }

        const ptrActive = pointer.active;
        const ptrX = pointer.x;
        const ptrY = pointer.y;

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];

          if (ptrActive) {
            const dx = ptrX - n.x;
            const dy = ptrY - n.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < 30625 && dSq > 1) {
              const dist = Math.sqrt(dSq);
              const factor = 1 - dist / 175;
              actx.beginPath();
              actx.moveTo(n.x, n.y);
              actx.lineTo(ptrX, ptrY);
              actx.strokeStyle = nodeColor;
              actx.globalAlpha = factor * 0.28;
              actx.lineWidth = 1.1;
              actx.stroke();

              if (particleMode === 'magnetic') {
                n.vx += (dx / dist) * factor * 0.085 * dt;
                n.vy += (dy / dist) * factor * 0.085 * dt;
              } else if (particleMode === 'repel') {
                n.vx -= (dx / dist) * factor * 0.34 * dt;
                n.vy -= (dy / dist) * factor * 0.34 * dt;
              } else if (particleMode === 'vortex') {
                n.vx += ((-dy / dist) * factor * 0.21 + (dx / dist) * factor * 0.04) * dt;
                n.vy += ((dx / dist) * factor * 0.21 + (dy / dist) * factor * 0.04) * dt;
              }
            }
          }

          n.vx *= Math.pow(0.986, dt);
          n.vy *= Math.pow(0.986, dt);
          const spSq = n.vx * n.vx + n.vy * n.vy;
          if (spSq < 0.0256) {
            n.vx += (Math.random() - 0.5) * 0.032 * dt;
            n.vy += (Math.random() - 0.5) * 0.032 * dt;
          } else if (spSq > 17.64) {
            const speed = Math.sqrt(spSq);
            n.vx = (n.vx / speed) * 4.2;
            n.vy = (n.vy / speed) * 4.2;
          }

          n.x += n.vx * dt;
          n.y += n.vy * dt;
          if (n.x < -12) n.x = w + 12;
          else if (n.x > w + 12) n.x = -12;
          if (n.y < -12) n.y = h + 12;
          else if (n.y > h + 12) n.y = -12;

          actx.strokeStyle = border;
          actx.lineWidth = 0.85;
          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dx = n.x - m.x;
            const dy = n.y - m.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < LINK_DIST_SQ) {
              const d = Math.sqrt(dSq);
              actx.beginPath();
              actx.moveTo(n.x, n.y);
              actx.lineTo(m.x, m.y);
              actx.globalAlpha = (1 - d / LINK_DIST) * 0.36;
              actx.stroke();
            }
          }

          actx.beginPath();
          actx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          actx.fillStyle = nodeColor;
          actx.globalAlpha = 0.34;
          actx.fill();
        }
        actx.globalAlpha = 1;
      }
    }

    if (fctx && confetti.length) {
      fctx.clearRect(0, 0, w, h);
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.vx *= Math.pow(0.985, dt);
        c.vy += 0.22 * dt;
        c.rot += c.vrot * dt;
        c.life -= 0.014 * dt;
        if (c.life <= 0 || c.y > h + 30) {
          confetti.splice(i, 1);
          continue;
        }
        fctx.save();
        fctx.translate(c.x, c.y);
        fctx.rotate(c.rot);
        fctx.globalAlpha = Math.min(1, c.life * 1.4);
        fctx.fillStyle = c.color;
        fctx.fillRect(-c.size / 2, -c.size * 0.32, c.size, c.size * 0.64);
        fctx.restore();
      }
      if (!confetti.length) fctx.clearRect(0, 0, w, h);
    }

    if (!particlesEnabled && !confetti.length && !ripples.length) {
      loopRunning = false;
      return;
    }

    requestAnimationFrame(frame);
  }

  syncModeUi();
  ensureLoop();

  return {
    launchConfetti,
    setParticleMode,
    cycleParticleMode,
    getParticleMode: () => particleMode,
    setParticlesEnabled(next) {
      particlesEnabled = Boolean(next);
      const btn = document.getElementById('lab-particles-toggle');
      if (btn) {
        btn.setAttribute('aria-pressed', String(particlesEnabled));
        btn.innerHTML = `${svgIcon('sparkles')}<span>Constellation Field: ${particlesEnabled ? 'ON' : 'OFF'}</span>`;
      }
      if (particlesEnabled) ensureLoop();
    },
    isParticlesEnabled: () => particlesEnabled
  };
}

// -------------------------------------------------------------------------
// 3. 3D PERSPECTIVE TILT + HOLO FOIL + MAGNETIC BTNS (RAF-COALESCED)
// -------------------------------------------------------------------------
export function initTactilePhysics() {
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (prefersReducedMotion || !finePointer) {
    return { setTiltScale() {} };
  }

  let tiltScale = 1.0;
  let activeTiltEl = null;
  let pointerRaf = 0;
  let pendingEvt = null;

  function flushPointerFx() {
    pointerRaf = 0;
    const evt = pendingEvt;
    if (!evt || !evt.target || typeof evt.target.closest !== 'function') return;

    const { target, x, y } = evt;
    const spot = target.closest('.spotlight-card, .holo-foil');
    if (spot) {
      const rect = spot.getBoundingClientRect();
      spot.style.setProperty('--mx', `${(x - rect.left).toFixed(1)}px`);
      spot.style.setProperty('--my', `${(y - rect.top).toFixed(1)}px`);
    }

    const tiltEl = target.closest('.tilt-card');
    if (activeTiltEl && activeTiltEl !== tiltEl) {
      activeTiltEl.style.transform = '';
      activeTiltEl = null;
    }
    if (tiltEl && tiltScale > 0) {
      activeTiltEl = tiltEl;
      const rect = tiltEl.getBoundingClientRect();
      const px = (x - rect.left) / Math.max(1, rect.width) - 0.5;
      const py = (y - rect.top) / Math.max(1, rect.height) - 0.5;
      const maxDeg = 5.5 * tiltScale;
      const rxDeg = (-py * maxDeg).toFixed(2);
      const ryDeg = (px * maxDeg).toFixed(2);
      tiltEl.style.transform = `perspective(1000px) rotateX(${rxDeg}deg) rotateY(${ryDeg}deg) translate3d(0, -2px, 0)`;
    }

    const mag = target.closest('.magnetic-btn');
    if (mag) {
      const rect = mag.getBoundingClientRect();
      const dx = ((x - (rect.left + rect.width * 0.5)) / Math.max(1, rect.width * 0.5)) * 6;
      const dy = ((y - (rect.top + rect.height * 0.5)) / Math.max(1, rect.height * 0.5)) * 4;
      mag.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 1).toFixed(1)}px, 0)`;
    }
  }

  document.addEventListener('pointermove', (e) => {
    pendingEvt = { target: e.target, x: e.clientX, y: e.clientY };
    if (!pointerRaf) pointerRaf = requestAnimationFrame(flushPointerFx);
  }, { passive: true });

  document.addEventListener('pointerout', (e) => {
    const tiltEl = e.target.closest('.tilt-card');
    if (tiltEl && !tiltEl.contains(e.relatedTarget)) {
      tiltEl.style.transform = '';
      if (activeTiltEl === tiltEl) activeTiltEl = null;
    }
    const mag = e.target.closest('.magnetic-btn');
    if (mag && !mag.contains(e.relatedTarget)) {
      mag.style.transform = '';
    }
  });

  return {
    setTiltScale(val) {
      tiltScale = Math.max(0, Math.min(1.5, val));
      document.documentElement.style.setProperty('--tilt-scale', String(tiltScale));
    }
  };
}

// -------------------------------------------------------------------------
// 4. LIVE PHT CLOCK + ROLLING HERO COUNTERS
// -------------------------------------------------------------------------
export function initClockAndCounters() {
  const clockEl = document.getElementById('pht-clock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
      clockEl.textContent = `${fmt.format(new Date())} PHT`;
    } catch (_) {
      clockEl.textContent = 'UTC+8 PHT';
    }
  }
  updateClock();
  setInterval(updateClock, 15000);

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = document.querySelectorAll('.count-up');
  if (prefersReducedMotion || !counters.length) return;

  counters.forEach((el) => {
    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const start = performance.now();
    const duration = 900;
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(step);
  });
}

// -------------------------------------------------------------------------
// 5. LIVE THEME & ACCENT CONTROLLER
// -------------------------------------------------------------------------
export function createThemeController(sfx, onCustomize) {
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function getAccent() {
    return document.documentElement.getAttribute('data-accent') || 'emerald';
  }

  function syncUi() {
    const isDark = getTheme() === 'dark';
    const accent = getAccent();

    const sun = document.getElementById('theme-icon-sun');
    const moon = document.getElementById('theme-icon-moon');
    const btn = document.getElementById('theme-toggle-btn');
    if (sun) sun.classList.toggle('hidden', !isDark);
    if (moon) moon.classList.toggle('hidden', isDark);
    if (btn) btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');

    const lightBtn = document.getElementById('lab-theme-light');
    const darkBtn = document.getElementById('lab-theme-dark');
    if (lightBtn) lightBtn.setAttribute('aria-pressed', String(!isDark));
    if (darkBtn) darkBtn.setAttribute('aria-pressed', String(isDark));

    document.querySelectorAll('[data-accent-pick]').forEach((sw) => {
      const active = sw.dataset.accentPick === accent;
      sw.setAttribute('aria-pressed', String(active));
      sw.style.borderColor = active ? 'var(--primary)' : 'var(--border)';
    });

    const tokAccent = document.getElementById('lab-token-accent');
    const tokTheme = document.getElementById('lab-token-theme');
    if (tokAccent) tokAccent.textContent = accent;
    if (tokTheme) tokTheme.textContent = isDark ? 'dark' : 'light';
  }

  function setTheme(next, notify = true) {
    const clean = next === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', clean);
    try { localStorage.setItem('portfolio-theme', clean); } catch (_) {}
    syncUi();
    window.dispatchEvent(new Event('themechange'));
    if (notify) {
      sfx.play('switch');
      if (onCustomize) onCustomize();
    }
  }

  function setAccent(next, notify = true) {
    const clean = ACCENTS.includes(next) ? next : 'emerald';
    if (clean === 'emerald') {
      document.documentElement.removeAttribute('data-accent');
    } else {
      document.documentElement.setAttribute('data-accent', clean);
    }
    try { localStorage.setItem('portfolio-accent', clean); } catch (_) {}
    syncUi();
    window.dispatchEvent(new Event('themechange'));
    if (notify) {
      sfx.play('switch');
      if (onCustomize) onCustomize();
    }
  }

  function toggleTheme() {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark', true);
  }

  function cycleAccent() {
    const cur = getAccent();
    const next = ACCENTS[(ACCENTS.indexOf(cur) + 1) % ACCENTS.length];
    setAccent(next, true);
    return next;
  }

  const headerBtn = document.getElementById('theme-toggle-btn');
  if (headerBtn) headerBtn.addEventListener('click', toggleTheme);

  syncUi();

  return { getTheme, getAccent, setTheme, setAccent, toggleTheme, cycleAccent, syncUi };
}

// -------------------------------------------------------------------------
// 6. EXPLORER GAMIFICATION TRACKER (8 Interactive Milestones)
// -------------------------------------------------------------------------
const MILESTONES = [
  { id: 'flip', label: 'Flip the 3D Holographic Dev Pass' },
  { id: 'topology', label: 'Drag, shake, or filter the Physics Map' },
  { id: 'preview', label: 'Inspect a Case Study or Compare 2 Systems' },
  { id: 'sandbox', label: 'Run a Live Commute or AI Gate Simulation' },
  { id: 'arcade', label: 'Play Code Sprint Mini-Game or Drop a Reaction' },
  { id: 'cert', label: 'Inspect a Real Named Certificate / 3D Stack' },
  { id: 'cli', label: 'Run a command in the Interactive CLI' },
  { id: 'customize', label: 'Customize Theme, Accent, or Particle Physics' }
];

export function createExplorerTracker({ sfx, launchConfetti, showToast }) {
  const unlocked = new Set();
  let celebrated = false;

  function render() {
    const badge = document.getElementById('explorer-badge');
    const countEl = document.getElementById('explorer-popover-count');
    const listEl = document.getElementById('explorer-list');
    const n = unlocked.size;
    if (badge) badge.textContent = `${n}/${MILESTONES.length}`;
    if (countEl) countEl.textContent = `${n} / ${MILESTONES.length}`;
    if (listEl) {
      listEl.innerHTML = MILESTONES.map((m) => {
        const done = unlocked.has(m.id);
        return `
          <li class="flex items-start gap-2 ${done ? 'text-[var(--foreground)] font-medium' : 'text-[var(--muted-foreground)]'}">
            <span class="shrink-0 mt-0.5" style="color: ${done ? 'var(--primary)' : 'var(--muted-foreground)'};">${svgIcon(done ? 'check' : 'circle', 'w-3.5 h-3.5')}</span>
            <span>${m.label}</span>
          </li>
        `;
      }).join('');
    }
  }

  function unlock(id) {
    if (unlocked.has(id)) return;
    const item = MILESTONES.find((m) => m.id === id);
    if (!item) return;
    unlocked.add(id);
    render();
    sfx.play('unlock');

    if (unlocked.size === MILESTONES.length && !celebrated) {
      celebrated = true;
      launchConfetti(window.innerWidth * 0.5, window.innerHeight * 0.45, 110);
      showToast('Master Explorer Complete (8/8)! You unlocked every interactive layer.');
    }
  }

  render();
  return { unlock, getCount: () => unlocked.size, total: MILESTONES.length };
}
