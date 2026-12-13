// =========================================================================
// PLAYABLE MODULES:
// 1. Scroll-Velocity Kinetic Tech Marquee
// 2. Interactive Morphing Engineering Radar SVG
// 3. Playable 20-Second "Code Sprint" Bug-Squash & Deploy Canvas Arcade
// =========================================================================

import { readCssVar, spawnFloatingBurst } from './interactive.js';
import { svgIcon } from './icons.js';

// -------------------------------------------------------------------------
// 1. SCROLL-VELOCITY KINETIC TECH MARQUEE
// -------------------------------------------------------------------------
const MARQUEE_TECH = [
  'Laravel 10', 'PHP 8.3', 'React 18', 'TypeScript', 'MySQL', 'PostgreSQL',
  'Supabase', 'Python', 'Roboflow', 'YOLO / ONNX', 'Leaflet', 'OSRM',
  'Socket.IO', 'WebRTC', 'Tailwind CSS', 'Chart.js', 'Cloudflare', 'Google OAuth', 'Docker', 'Vercel'
];

export function initKineticMarquee({ onPickTech, sfx }) {
  const track = document.getElementById('kinetic-marquee-track');
  if (!track) return;

  const pillHtml = MARQUEE_TECH.map((tech) => `
    <button type="button" data-marquee-tech="${tech}" data-cursor="FILTER"
            class="marquee-pill shrink-0 px-3.5 py-1.5 rounded-full surface-subtle font-mono text-xs text-[var(--muted-foreground)] cursor-pointer focus-ring inline-flex items-center gap-2">
      <span class="w-1.5 h-1.5 rounded-full" style="background-color: var(--primary);"></span>
      <span>${tech}</span>
    </button>
  `).join('');

  // Duplicate strip for seamless infinite wrapping
  track.innerHTML = pillHtml + pillHtml;

  track.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-marquee-tech]');
    if (!btn) return;
    sfx.play('switch');
    onPickTech(btn.dataset.marqueeTech);
  });

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  let halfWidth = track.scrollWidth / 2 || 1000;
  let offset = 0;
  let hovered = false;
  let visible = true;
  let scrollBoost = 0;
  let lastScrollY = window.scrollY;
  let direction = -1;

  const updateHalfWidth = () => {
    halfWidth = track.scrollWidth / 2 || 1000;
  };
  window.addEventListener('resize', updateHalfWidth, { passive: true });
  if ('IntersectionObserver' in window && track.parentElement) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    }, { rootMargin: '120px 0px' }).observe(track.parentElement);
  }

  track.parentElement.addEventListener('pointerenter', () => { hovered = true; });
  track.parentElement.addEventListener('pointerleave', () => { hovered = false; });

  window.addEventListener('scroll', () => {
    const curY = window.scrollY;
    const dy = curY - lastScrollY;
    lastScrollY = curY;
    if (Math.abs(dy) > 1) {
      direction = dy > 0 ? -1 : 1;
      scrollBoost = Math.min(8, Math.abs(dy) * 0.16);
    }
  }, { passive: true });

  let lastTs = performance.now();
  let curBaseSpeed = 0.68;
  function animate(ts = performance.now()) {
    const dt = Math.min(2.2, Math.max(0.25, (ts - lastTs) / 16.67));
    lastTs = ts;
    if (visible && !document.hidden) {
      const targetSpeed = hovered ? 0.14 : 0.68;
      curBaseSpeed += (targetSpeed - curBaseSpeed) * Math.min(1, 0.14 * dt);
      scrollBoost *= Math.pow(0.92, dt);
      offset += direction * (curBaseSpeed + scrollBoost) * dt;
      if (offset <= -halfWidth) offset += halfWidth;
      if (offset > 0) offset -= halfWidth;
      track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
    }
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

// -------------------------------------------------------------------------
// 2. INTERACTIVE MORPHING CAPABILITY RADAR SVG
// -------------------------------------------------------------------------
const RADAR_AXES = [
  { id: 'frontend', label: 'Frontend / UI', value: 0.94 },
  { id: 'backend', label: 'Laravel / SQL', value: 0.96 },
  { id: 'backend', label: 'Civic / LGU', value: 0.92 },
  { id: 'ai', label: 'AI / Vision', value: 0.86 },
  { id: 'realtime', label: 'Realtime', value: 0.90 },
  { id: 'realtime', label: 'Cloud / Ops', value: 0.88 }
];

export function renderCapabilityRadar(activeCapId) {
  const svg = document.getElementById('capability-radar-svg');
  if (!svg) return;

  const cx = 170;
  const cy = 120;
  const R = 64;
  const n = RADAR_AXES.length;

  const pointAt = (idx, radius) => {
    const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
    return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius };
  };

  let ringsHtml = '';
  [0.35, 0.68, 1.0].forEach((scale) => {
    const pts = RADAR_AXES.map((_, i) => {
      const p = pointAt(i, R * scale);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');
    ringsHtml += `<polygon points="${pts}" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="${scale < 1 ? '2 2' : 'none'}" />`;
  });

  let spokesHtml = '';
  const dataPts = RADAR_AXES.map((ax, i) => {
    const outer = pointAt(i, R);
    spokesHtml += `<line x1="${cx}" y1="${cy}" x2="${outer.x.toFixed(1)}" y2="${outer.y.toFixed(1)}" stroke="var(--border)" stroke-width="1" />`;
    const boost = ax.id === activeCapId ? 1.04 : 0.90;
    const p = pointAt(i, Math.min(R, R * ax.value * boost));
    return { ...p, ax, i };
  });

  const polyStr = dataPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  const nodesHtml = dataPts.map((p) => {
    const active = p.ax.id === activeCapId;
    const lp = pointAt(p.i, R + 16);
    const anchor = Math.abs(lp.x - cx) < 12 ? 'middle' : (lp.x > cx ? 'start' : 'end');
    const dy = p.i === 0 ? -4 : (p.i === 3 ? 11 : 4);
    return `
      <g class="radar-node" data-radar-cap="${p.ax.id}" role="button" tabindex="0" aria-label="Focus ${p.ax.label}">
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="20" fill="transparent" />
        ${active ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="10" fill="var(--primary)" opacity="0.2" />` : ''}
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${active ? 5.5 : 4}"
                fill="${active ? 'var(--primary)' : 'var(--card)'}"
                stroke="var(--primary)" stroke-width="2" />
        <text x="${lp.x.toFixed(1)}" y="${(lp.y + dy).toFixed(1)}" text-anchor="${anchor}"
              font-size="11" font-weight="${active ? '700' : '500'}"
              font-family="JetBrains Mono, ui-monospace, monospace"
              fill="${active ? 'var(--foreground)' : 'var(--muted-foreground)'}">
          ${p.ax.label}
        </text>
      </g>
    `;
  }).join('');

  svg.innerHTML = `
    ${ringsHtml}
    ${spokesHtml}
    <polygon class="radar-poly" points="${polyStr}"
             fill="color-mix(in srgb, var(--primary) 18%, transparent)"
             stroke="var(--primary)" stroke-width="2" stroke-linejoin="round" />
    ${nodesHtml}
  `;
}

// -------------------------------------------------------------------------
// 3. PLAYABLE 20-SECOND "CODE SPRINT" BUG-SQUASH & DEPLOY MINI-GAME
// -------------------------------------------------------------------------
const BUG_LABELS = ['500 ERR', 'N+1 SQL', 'CORS', 'NULL REF', 'RACE COND', '404 API'];
const SHIP_LABELS = ['SHIP OK', 'PR MERGED', 'DEPLOY OK', '200 OK'];

export function initCodeSprintArcade({ sfx, launchConfetti, showToast, onPlay }) {
  const canvas = document.getElementById('arcade-canvas');
  if (!canvas) return { resize() {} };
  const ctx = canvas.getContext('2d');

  const startBtn = document.getElementById('arcade-start-btn');
  const scoreEl = document.getElementById('arcade-score');
  const comboEl = document.getElementById('arcade-combo');
  const timerEl = document.getElementById('arcade-timer');
  const bestEl = document.getElementById('arcade-best');
  const statusEl = document.getElementById('arcade-status');

  let w = 520;
  let h = 250;
  let running = false;
  let score = 0;
  let combo = 0;
  let timeLeft = 20.0;
  let bestScore = 0;
  try { bestScore = parseInt(localStorage.getItem('marlon-arcade-best') || '0', 10) || 0; } catch (_) {}
  if (bestEl) bestEl.textContent = String(bestScore);

  const targets = [];
  const sparks = [];
  let lastTs = 0;
  let spawnAcc = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = Math.max(280, Math.floor(rect.width));
    h = Math.max(220, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnTarget() {
    const isDeploy = Math.random() < 0.28;
    const r = isDeploy ? 28 : 30;
    targets.push({
      id: Math.random(),
      kind: isDeploy ? 'deploy' : 'bug',
      label: isDeploy
        ? SHIP_LABELS[Math.floor(Math.random() * SHIP_LABELS.length)]
        : BUG_LABELS[Math.floor(Math.random() * BUG_LABELS.length)],
      x: r + 14 + Math.random() * Math.max(40, w - (r + 14) * 2),
      y: r + 18 + Math.random() * Math.max(40, h - (r + 18) * 2),
      vx: (Math.random() - 0.5) * (isDeploy ? 2.4 : 1.7),
      vy: (Math.random() - 0.5) * (isDeploy ? 2.1 : 1.5),
      r,
      ttl: isDeploy ? 2.4 : 3.2,
      maxTtl: isDeploy ? 2.4 : 3.2
    });
  }

  function burstSparks(x, y, color, n = 14) {
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
      const sp = 1.8 + Math.random() * 3.8;
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, color, life: 1 });
    }
  }

  function syncHud() {
    if (scoreEl) scoreEl.textContent = String(score);
    if (comboEl) comboEl.textContent = `${Math.max(1, Math.min(5, 1 + Math.floor(combo / 3)))}x`;
    if (timerEl) timerEl.textContent = `${Math.max(0, timeLeft).toFixed(1)}s`;
    if (bestEl) bestEl.textContent = String(bestScore);
  }

  function startSprint() {
    resize();
    running = true;
    score = 0;
    combo = 0;
    timeLeft = 20.0;
    targets.length = 0;
    sparks.length = 0;
    spawnAcc = 0;
    lastTs = performance.now();
    spawnTarget();
    spawnTarget();
    syncHud();
    if (startBtn) startBtn.innerHTML = `${svgIcon('rotateCcw')}<span>Restart Sprint</span>`;
    if (statusEl) statusEl.textContent = 'SPRINT LIVE — Click crimson Bugs (+10) & emerald Deploys (+25) fast for streak multipliers!';
    sfx.play('whoosh');
    if (onPlay) onPlay();
  }

  function finishSprint() {
    running = false;
    targets.length = 0;
    const isRecord = score > bestScore;
    if (isRecord) {
      bestScore = score;
      try { localStorage.setItem('marlon-arcade-best', String(bestScore)); } catch (_) {}
    }
    syncHud();
    if (startBtn) startBtn.innerHTML = `${svgIcon('play')}<span>Play Again</span>`;
    if (statusEl) {
      statusEl.textContent = isRecord && score > 0
        ? `NEW RECORD: ${score} pts! Ready for another 20s production sprint?`
        : `Sprint finished: ${score} pts (Best: ${bestScore}). Beat your score!`;
    }
    if (score >= 120 || (isRecord && score >= 60)) {
      const rect = canvas.getBoundingClientRect();
      launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 70);
      sfx.play('unlock');
      showToast(`Code Sprint complete! Score: ${score} pts`);
    } else {
      sfx.play('success');
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (!running) {
      startSprint();
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    let hitIdx = -1;
    for (let i = targets.length - 1; i >= 0; i--) {
      const t = targets[i];
      if (Math.hypot(mx - t.x, my - t.y) <= t.r + 8) {
        hitIdx = i;
        break;
      }
    }

    if (hitIdx !== -1) {
      const t = targets[hitIdx];
      targets.splice(hitIdx, 1);
      combo += 1;
      const mult = Math.min(5, 1 + Math.floor(combo / 3));
      const pts = (t.kind === 'deploy' ? 25 : 10) * mult;
      score += pts;
      burstSparks(t.x, t.y, t.kind === 'deploy' ? '#34d399' : '#f87171', 16);
      spawnFloatingBurst(e.clientX, e.clientY, `+${pts}${mult > 1 ? ` (${mult}x)` : ''}`, 1);
      sfx.play(t.kind === 'deploy' ? 'rocket' : 'combo', combo);
      syncHud();
    } else {
      combo = 0;
      burstSparks(mx, my, '#94a3b8', 6);
      sfx.play('miss');
      syncHud();
    }
  });

  if (startBtn) startBtn.addEventListener('click', startSprint);

  function frame(ts) {
    const panel = document.getElementById('sandbox-panel-arcade');
    const isVisible = panel && !panel.classList.contains('hidden');

    if (isVisible) {
      const dt = Math.min(0.08, (ts - (lastTs || ts)) / 1000);
      lastTs = ts;

      ctx.fillStyle = '#09110d';
      ctx.fillRect(0, 0, w, h);

      // Subtle terminal grid
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 28; gx < w; gx += 28) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      for (let gy = 28; gy < h; gy += 28) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }

      if (running) {
        timeLeft -= dt;
        spawnAcc += dt;
        if (spawnAcc >= 0.56 && targets.length < 6) {
          spawnAcc = 0;
          spawnTarget();
        }

        for (let i = targets.length - 1; i >= 0; i--) {
          const t = targets[i];
          t.ttl -= dt;
          t.x += t.vx;
          t.y += t.vy;
          if (t.x < t.r + 6 || t.x > w - t.r - 6) t.vx *= -1;
          if (t.y < t.r + 6 || t.y > h - t.r - 6) t.vy *= -1;
          if (t.ttl <= 0) {
            targets.splice(i, 1);
            continue;
          }

          const pct = t.ttl / t.maxTtl;
          const color = t.kind === 'deploy' ? '#34d399' : '#f87171';
          ctx.save();
          // Outer decay ring
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r + 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.4;
          ctx.stroke();

          // Body pill circle
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
          ctx.fillStyle = t.kind === 'deploy' ? 'rgba(52, 211, 153, 0.18)' : 'rgba(248, 113, 113, 0.18)';
          ctx.fill();
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          ctx.fillStyle = '#f2f6f4';
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(t.label, t.x, t.y);
          ctx.restore();
        }

        syncHud();
        if (timeLeft <= 0) finishSprint();
      } else {
        // Standby attract prompt
        const primary = readCssVar('--primary', '#30c48d');
        ctx.save();
        ctx.fillStyle = '#f2f6f4';
        ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('20-Second Production Code Sprint', w / 2, h / 2 - 14);
        ctx.fillStyle = '#96aaa0';
        ctx.font = '500 12px "JetBrains Mono", monospace';
        ctx.fillText('Click anywhere here or hit Start Sprint to squash Bugs & ship Deploys!', w / 2, h / 2 + 12);
        ctx.fillStyle = primary;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText(`Personal Best: ${bestScore} pts`, w / 2, h / 2 + 38);
        ctx.restore();
      }

      // Render hit sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.life -= 0.04;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else {
      lastTs = ts;
    }

    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(frame);

  return { resize, startSprint };
}
