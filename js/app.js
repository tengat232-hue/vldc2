/* ==========================================================================
   VẬT LÍ ĐẠI CƯƠNG 2 — A+ QUIZ STUDIO APPLICATION ENGINE
   Zero-dependency, file:// compatible, bundled offline KaTeX rendering.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'vldc2_aplus_state_v1';
  const RESUME_KEY = 'vldc2_aplus_resume_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const CHAPTERS = window.CHAPTERS_META || [];
  const ALL_QUESTIONS = window.QUIZ_QUESTIONS || [];
  const FORMULAS = window.FORMULAS_DATA || [];
  const DIAGRAMS = window.PHYSICS_DIAGRAMS || {};

  const QUESTION_MAP = new Map(ALL_QUESTIONS.map(q => [q.id, q]));
  const CHAPTER_MAP = new Map(CHAPTERS.map(c => [c.id, c]));

  // ---------------- SVG Icons ----------------
  const ICONS = {
    bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    cube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    magnet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"/><path d="m5 8 4 4"/><path d="m12 15 4 4"/></svg>`,
    loop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    wave: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c2.5-6 5-6 7.5 0S14.5 18 17 12s4.5-6 5-1"/><path d="M2 17c2.5-4 5-4 7.5 0S14.5 21 17 17" opacity="0.45"/></svg>`,
    pulse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><polyline points="8.5 12.2 11 14.7 16 9.5"/></svg>`,
    xCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>`,
    starOutline: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    starFilled: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    emptyBox: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01"/><path d="M9.5 15a3.5 3.5 0 0 1 5 0"/></svg>`
  };

  // ---------------- Persistent State ----------------
  function defaultState() {
    return {
      masteredIds: [],
      wrongIds: [],
      bookmarks: [],
      totalCorrect: 0,
      totalAnswered: 0,
      history: [],
      soundOn: true,
      fontScale: 1
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (_) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (_) { /* ignore quota errors */ }
  }

  function saveResumeSession() {
    if (!session || session.finished) {
      localStorage.removeItem(RESUME_KEY);
      return;
    }
    try {
      const payload = {
        title: session.title,
        mode: session.mode,
        items: session.items,
        currentIndex: session.currentIndex,
        answers: session.answers,
        streak: session.streak,
        bestStreak: session.bestStreak,
        elapsedSec: session.elapsedSec,
        limitSec: session.limitSec,
        timed: session.timed,
        savedAt: Date.now()
      };
      localStorage.setItem(RESUME_KEY, JSON.stringify(payload));
    } catch (_) { /* ignore */ }
  }

  function loadResumeSession() {
    try {
      const raw = localStorage.getItem(RESUME_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.items) || !parsed.items.length) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  let appState = loadState();

  // ---------------- Builder Config ----------------
  const builderCfg = {
    mode: 'practice', // 'practice' | 'exam'
    count: 20,        // 10 | 20 | 40 | 'all'
    scope: 'all',     // 'all' | 'pdf' | 'custom'
    selectedChapters: [1, 2, 3, 4]
  };

  // ---------------- Active Quiz Session ----------------
  let session = null;
  let timerHandle = null;
  let isAnimatingCard = false;
  let confirmCallback = null;
  let activeFormulaChapter = 1;
  let activeReviewFilter = 'all';

  // ---------------- DOM Helpers ----------------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Escape HTML before markdown/math assembly
  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Safely render KaTeX + light markdown (**bold**, *italic*, line breaks)
  // Extracts $$...$$ and $...$ FIRST so math symbols like E^* never break markdown!
  function renderTexBlock(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: 'ignore',
          trust: false
        });
      } catch (_) {
        return `<code>${escHtml(tex)}</code>`;
      }
    }
    return `<code>${escHtml(tex)}</code>`;
  }

  function formatRichText(raw) {
    if (!raw) return '';
    const tokens = [];
    // Step 1: stash display and inline math
    let s = String(raw).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (_, disp, inl) => {
      const idx = tokens.length;
      if (disp !== undefined) {
        tokens.push(`<div class="math-display">${renderTexBlock(disp, true)}</div>`);
      } else {
        tokens.push(`<span class="math-inline">${renderTexBlock(inl, false)}</span>`);
      }
      return `\u0000M${idx}\u0000`;
    });

    // Step 2: escape remaining plain text
    s = escHtml(s);

    // Step 3: simple markdown (**bold**, *italic*, newlines)
    s = s.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
    s = s.replace(/\n/g, '<br/>');

    // Step 4: restore rendered KaTeX HTML tokens
    s = s.replace(/\u0000M(\d+)\u0000/g, (_, idx) => tokens[Number(idx)] || '');
    return s;
  }

  function formatTime(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ---------------- Web Audio Feedback Synth ----------------
  let audioCtx = null;
  function getAudioCtx() {
    if (!appState.soundOn) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playTone(freq, duration, delay = 0, type = 'sine', gainPeak = 0.08) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function sfxCorrect() {
    playTone(587.33, 0.14, 0, 'triangle', 0.075);   // D5
    playTone(880.0, 0.22, 0.075, 'triangle', 0.07); // A5
  }
  function sfxWrong() {
    playTone(260, 0.13, 0, 'sine', 0.07);
    playTone(215, 0.22, 0.08, 'sine', 0.06);
  }
  function sfxClick() {
    playTone(520, 0.05, 0, 'sine', 0.028);
  }
  function sfxFanfare() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playTone(f, 0.28, i * 0.09, 'triangle', 0.07);
    });
  }

  // ---------------- Ocean-Blue Confetti Burst ----------------
  function launchConfetti(intensity = 90) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = $('#confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const palette = ['#0284c7', '#0ea5e9', '#38bdf8', '#7dd3fc', '#10b981', '#ffffff', '#fbbf24'];
    const parts = Array.from({ length: intensity }, () => ({
      x: w * (0.2 + Math.random() * 0.6),
      y: h * 0.18 + Math.random() * 40,
      vx: (Math.random() - 0.5) * 11,
      vy: -6 - Math.random() * 8,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.22,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 1,
      decay: 0.008 + Math.random() * 0.007
    }));
    let rafId = null;
    function frame() {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of parts) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.26;
        p.vx *= 0.992;
        p.rot += p.vr;
        p.life -= p.decay;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
        ctx.restore();
      }
      if (alive) rafId = requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    }
    if (rafId) cancelAnimationFrame(rafId);
    frame();
  }

  // ---------------- Toast Notification ----------------
  function showToast(msg) {
    const box = $('#toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity 0.25s, transform 0.25s';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  // ---------------- View Switcher ----------------
  function showView(viewId) {
    ['#homeView', '#quizView', '#resultsView'].forEach(id => {
      const el = $(id);
      if (id === `#${viewId}`) {
        el.classList.remove('hidden');
        // re-trigger fade animation
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
      } else {
        el.classList.add('hidden');
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------------- Backdrops / Drawers / Modals ----------------
  function closeAllOverlays() {
    $('#backdrop').classList.remove('open');
    $('#formulaDrawer').classList.remove('open');
    $('#historyModal').classList.remove('open');
    $('#mobilePaletteModal').classList.remove('open');
    $('#confirmModal').classList.remove('open');
  }

  function openFormulaDrawer(chapterId) {
    closeAllOverlays();
    if (chapterId) activeFormulaChapter = chapterId;
    else if (session && session.items && session.items[session.currentIndex]) {
      const q = QUESTION_MAP.get(session.items[session.currentIndex].qid);
      if (q) activeFormulaChapter = q.chapterId;
    }
    renderFormulaDrawer();
    $('#backdrop').classList.add('open');
    $('#formulaDrawer').classList.add('open');
  }

  function renderFormulaDrawer() {
    const tabsEl = $('#formulaTabs');
    tabsEl.innerHTML = FORMULAS.map(ch => `
      <button class="drawer-tab ${ch.chapterId === activeFormulaChapter ? 'active' : ''}" type="button" data-fch="${ch.chapterId}">
        ${escHtml(ch.shortTitle)}
      </button>
    `).join('');
    tabsEl.querySelectorAll('.drawer-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeFormulaChapter = Number(btn.dataset.fch);
        renderFormulaDrawer();
      });
    });

    const active = FORMULAS.find(c => c.chapterId === activeFormulaChapter) || FORMULAS[0];
    const bodyEl = $('#formulaBody');
    bodyEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <h3 style="margin:0;font-size:1.05rem;color:var(--ink-900)">${escHtml(active.title)}</h3>
        <span class="ch-code">${escHtml(active.sourcePages)}</span>
      </div>
      ${active.items.map(it => `
        <div class="formula-card">
          <div class="formula-name">${formatRichText(it.name)}</div>
          <div class="formula-math">${renderTexBlock(it.tex, true)}</div>
          ${it.note ? `<div class="formula-note">${formatRichText(it.note)}</div>` : ''}
        </div>
      `).join('')}
    `;
    // Scroll active tab into view
    const curTab = tabsEl.querySelector('.drawer-tab.active');
    if (curTab) curTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function openHistoryModal() {
    closeAllOverlays();
    const body = $('#historyBody');
    if (!appState.history.length) {
      body.innerHTML = `
        <div class="empty-state">
          ${ICONS.emptyBox}
          <p style="margin:0;font-weight:600">Chưa có bài thi nào được lưu</p>
          <p style="margin:4px 0 0;font-size:0.84rem">Hãy bắt đầu một bài luyện tập hoặc thi thử để xem lịch sử tiến bộ của bạn!</p>
        </div>
      `;
    } else {
      body.innerHTML = appState.history.map(h => {
        const cls = h.pct >= 80 ? 'ok' : h.pct < 50 ? 'err' : '';
        const dateStr = new Date(h.ts).toLocaleString('vi-VN', {
          day: '2-digit', month: '2-digit', year: 'numeric',
          hour: '2-digit', minute: '2-digit'
        });
        return `
          <div class="history-row">
            <div>
              <div style="font-weight:700;font-size:0.92rem;color:var(--ink-900)">${escHtml(h.title)}</div>
              <div style="font-size:0.78rem;color:var(--ink-500)">${h.mode === 'exam' ? 'Thi thử' : 'Luyện tập'} · ${formatTime(h.elapsedSec)} · ${dateStr}</div>
            </div>
            <div style="text-align:right">
              <div class="hist-score ${cls}">${h.correct}/${h.total}</div>
              <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--ink-500)">${h.pct}%</div>
            </div>
          </div>
        `;
      }).join('');
    }
    $('#backdrop').classList.add('open');
    $('#historyModal').classList.add('open');
  }

  function openConfirm(title, bodyHtml, okText, onOk) {
    closeAllOverlays();
    $('#confirmTitle').textContent = title;
    $('#confirmBody').innerHTML = bodyHtml;
    $('#btnConfirmOk').textContent = okText || 'Đồng ý';
    confirmCallback = onOk;
    $('#backdrop').classList.add('open');
    $('#confirmModal').classList.add('open');
  }

  function openMobilePalette() {
    closeAllOverlays();
    renderPaletteInto($('#mobPaletteGrid'), $('#mobPaletteLegend'), true);
    $('#backdrop').classList.add('open');
    $('#mobilePaletteModal').classList.add('open');
  }

  // ---------------- Sound & Font Scale ----------------
  function applySoundUI() {
    $('#iconSoundOn').classList.toggle('hidden', !appState.soundOn);
    $('#iconSoundOff').classList.toggle('hidden', appState.soundOn);
    $('#btnToggleSound').classList.toggle('active', appState.soundOn);
  }
  function applyFontScale() {
    document.documentElement.style.setProperty('--quiz-scale', String(appState.fontScale));
  }

  // ---------------- Home Rendering ----------------
  function renderHome() {
    const total = ALL_QUESTIONS.length;
    const masteredSet = new Set(appState.masteredIds);
    const mastered = ALL_QUESTIONS.filter(q => masteredSet.has(q.id)).length;
    const masteredPct = Math.round((mastered / total) * 100);

    $('#statTotal').textContent = total;
    $('#statMastered').textContent = mastered;
    $('#statMasteredPct').textContent = `${masteredPct}%`;
    $('#statMasteredBar').style.width = `${masteredPct}%`;
    $('#statWrongCount').textContent = appState.wrongIds.length;
    $('#badgeWrongCount').textContent = appState.wrongIds.length;
    $('#badgeBookmarkCount').textContent = appState.bookmarks.length;

    if (appState.totalAnswered > 0) {
      const acc = Math.round((appState.totalCorrect / appState.totalAnswered) * 100);
      $('#statAccuracy').textContent = `${acc}%`;
      $('#statAttemptsSub').textContent = `${appState.totalCorrect}/${appState.totalAnswered} lượt đúng`;
    } else {
      $('#statAccuracy').textContent = '—';
      $('#statAttemptsSub').textContent = 'Chưa có lượt làm';
    }

    // Resume banner
    const saved = loadResumeSession();
    const banner = $('#resumeBanner');
    if (saved) {
      const answeredCount = Object.keys(saved.answers || {}).length;
      $('#resumeTitle').textContent = `Đang làm dở: ${saved.title}`;
      $('#resumeMeta').textContent = `${saved.mode === 'exam' ? 'Thi thử' : 'Luyện tập'} · Đã trả lời ${answeredCount}/${saved.items.length} câu · Đã dùng ${formatTime(saved.elapsedSec || 0)}`;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }

    // Chapters grid
    const grid = $('#chaptersGrid');
    grid.innerHTML = CHAPTERS.map(ch => {
      const qs = ALL_QUESTIONS.filter(q => q.chapterId === ch.id);
      const done = qs.filter(q => masteredSet.has(q.id)).length;
      const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
      const isTheory = ch.sourceType === 'theory';
      return `
        <article class="chapter-card" style="--ch-color:${ch.color};--ch-soft:${ch.soft}">
          <div class="ch-top">
            <div class="ch-icon">${ICONS[ch.icon] || ICONS.bolt}</div>
            <div class="ch-badges">
              <span class="ch-code">${ch.code}</span>
              <span class="ch-source-tag ${isTheory ? 'theory' : ''}">${isTheory ? 'Tổng hợp lý thuyết PDF' : 'Trắc nghiệm PDF gốc'}</span>
            </div>
          </div>
          <div>
            <h3 class="ch-title">${escHtml(ch.title)}</h3>
            <p class="ch-sub">${escHtml(ch.subtitle)}</p>
          </div>
          <div>
            <div class="ch-stats">
              <span>${qs.length} câu · ${ch.pages}</span>
              <strong>${done}/${qs.length} (${pct}%)</strong>
            </div>
            <div class="progress-track" style="margin-top:6px;height:7px">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
          <div class="ch-actions">
            <button class="btn btn-primary btn-sm" type="button" data-start-ch="${ch.id}">Làm bài</button>
            <button class="btn btn-secondary btn-sm" type="button" data-formula-ch="${ch.id}" title="Xem công thức chương">Công thức</button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-start-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = Number(btn.dataset.startCh);
        const ch = CHAPTER_MAP.get(cid);
        const qs = ALL_QUESTIONS.filter(q => q.chapterId === cid);
        startSession({
          title: `${ch.code} — ${ch.title}`,
          mode: builderCfg.mode,
          questions: qs,
          shuffleQ: $('#optShuffleQ').checked,
          shuffleA: $('#optShuffleA').checked,
          timed: $('#optTimer').checked
        });
      });
    });
    grid.querySelectorAll('[data-formula-ch]').forEach(btn => {
      btn.addEventListener('click', () => openFormulaDrawer(Number(btn.dataset.formulaCh)));
    });

    renderCustomChaptersPicker();
  }

  function renderCustomChaptersPicker() {
    const picker = $('#customChaptersPicker');
    picker.classList.toggle('hidden', builderCfg.scope !== 'custom');
    picker.innerHTML = CHAPTERS.map(ch => {
      const checked = builderCfg.selectedChapters.includes(ch.id);
      const count = ALL_QUESTIONS.filter(q => q.chapterId === ch.id).length;
      return `
        <label class="ch-select-chip ${checked ? 'checked' : ''}">
          <input type="checkbox" value="${ch.id}" ${checked ? 'checked' : ''} />
          <span>${ch.code}: ${escHtml(ch.title)} (${count})</span>
        </label>
      `;
    }).join('');
    picker.querySelectorAll('input').forEach(inp => {
      inp.addEventListener('change', () => {
        const cid = Number(inp.value);
        if (inp.checked) {
          if (!builderCfg.selectedChapters.includes(cid)) builderCfg.selectedChapters.push(cid);
        } else {
          builderCfg.selectedChapters = builderCfg.selectedChapters.filter(x => x !== cid);
        }
        inp.closest('.ch-select-chip').classList.toggle('checked', inp.checked);
      });
    });
  }

  // ---------------- Start / Build Quiz Session ----------------
  function startSession({ title, mode, questions, shuffleQ, shuffleA, timed }) {
    if (!questions || !questions.length) {
      showToast('Không có câu hỏi nào phù hợp để bắt đầu!');
      return;
    }
    sfxClick();
    let list = shuffleQ ? shuffle(questions) : questions.slice();
    const items = list.map(q => {
      const order = shuffleA ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3];
      return { qid: q.id, optionOrder: order };
    });

    // Suggested exam time: ~1.1 min/question in exam mode (min 5 min)
    const limitSec = mode === 'exam' && timed ? Math.max(300, items.length * 60) : 0;

    session = {
      title,
      mode,
      items,
      currentIndex: 0,
      answers: {}, // index -> picked visual option index (0..3)
      streak: 0,
      bestStreak: 0,
      elapsedSec: 0,
      limitSec,
      timed: !!timed,
      finished: false
    };

    setupQuizChrome();
    showView('quizView');
    renderCurrentQuestion('none');
    renderPalette();
    startTimer();
    saveResumeSession();
  }

  function resumeSavedSession() {
    const saved = loadResumeSession();
    if (!saved) return;
    session = Object.assign({ finished: false }, saved);
    setupQuizChrome();
    showView('quizView');
    renderCurrentQuestion('none');
    renderPalette();
    startTimer();
    showToast('Đã khôi phục bài làm trước đó!');
  }

  function setupQuizChrome() {
    $('#quizTitle').textContent = session.title;
    $('#quizSubtitle').textContent = session.mode === 'exam'
      ? (session.limitSec > 0 ? 'Chế độ thi thử · Chấm điểm cuối bài (có giới hạn thời gian)' : 'Chế độ thi thử · Chấm điểm cuối bài')
      : 'Chế độ luyện tập · Hiện đáp án & giải thích tức thì';
    $('#streakPill').classList.toggle('hidden', session.mode === 'exam');
    $('#streakVal').textContent = String(session.streak || 0);
    $('#btnSubmitExam').textContent = session.mode === 'exam' ? 'Nộp bài' : 'Kết thúc';
    $('#btnPaletteSubmit').textContent = session.mode === 'exam' ? 'Nộp bài & Xem điểm' : 'Kết thúc & Xem tổng kết';
    updateTimerDisplay();
  }

  // ---------------- Timer ----------------
  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }
  function startTimer() {
    stopTimer();
    if (!session) return;
    $('#timerPill').classList.toggle('hidden', !session.timed && session.mode !== 'exam');
    updateTimerDisplay();
    timerHandle = setInterval(() => {
      if (!session || session.finished) { stopTimer(); return; }
      session.elapsedSec += 1;
      updateTimerDisplay();
      if (session.elapsedSec % 10 === 0) saveResumeSession();
      if (session.limitSec > 0 && session.elapsedSec >= session.limitSec) {
        stopTimer();
        showToast('Hết giờ làm bài! Hệ thống đang chấm điểm…');
        finishSession();
      }
    }, 1000);
  }
  function updateTimerDisplay() {
    if (!session) return;
    const pill = $('#timerPill');
    const val = $('#timerVal');
    pill.classList.remove('warn', 'danger');
    if (session.limitSec > 0) {
      const rem = Math.max(0, session.limitSec - session.elapsedSec);
      val.textContent = formatTime(rem);
      if (rem <= 30) pill.classList.add('danger');
      else if (rem <= 120) pill.classList.add('warn');
    } else {
      val.textContent = formatTime(session.elapsedSec);
    }
  }

  // ---------------- Question Rendering & Smooth Transitions ----------------
  function getCorrectVisualIndex(item, q) {
    return item.optionOrder.indexOf(q.answer);
  }

  function buildQuestionCardHtml(idx) {
    const item = session.items[idx];
    const q = QUESTION_MAP.get(item.qid);
    const ch = CHAPTER_MAP.get(q.chapterId);
    const picked = session.answers[idx];
    const isAnswered = picked !== undefined;
    const isGraded = session.mode === 'practice' && isAnswered;
    const correctVis = getCorrectVisualIndex(item, q);
    const isCorrect = isAnswered && picked === correctVis;
    const isBookmarked = appState.bookmarks.includes(q.id);
    const isTheory = q.source === 'theory';

    const optionsHtml = item.optionOrder.map((origIdx, visIdx) => {
      const classes = ['option-btn'];
      let statusIcon = '';
      if (isGraded) {
        if (visIdx === correctVis) {
          classes.push('correct');
          statusIcon = ICONS.checkCircle;
        } else if (visIdx === picked) {
          classes.push('wrong');
          statusIcon = ICONS.xCircle;
        } else {
          classes.push('dimmed');
        }
      } else if (isAnswered && visIdx === picked) {
        classes.push('selected');
      }
      return `
        <button class="${classes.join(' ')}" type="button" data-opt="${visIdx}" ${isGraded ? 'disabled' : ''}>
          <span class="opt-key">${LETTERS[visIdx]}</span>
          <span class="opt-content">${formatRichText(q.options[origIdx])}</span>
          <span class="opt-status-icon">${statusIcon}</span>
        </button>
      `;
    }).join('');

    const diagramHtml = q.diagram && DIAGRAMS[q.diagram]
      ? `<div class="q-diagram-box">${DIAGRAMS[q.diagram]}</div>`
      : '';

    const expHtml = buildExplanationInnerHtml(q, correctVis, isCorrect);

    const isLast = idx === session.items.length - 1;
    const nextLabel = isLast
      ? (session.mode === 'exam' ? 'Nộp bài & Xem điểm' : 'Xem tổng kết')
      : 'Câu tiếp theo';

    return `
      <div class="q-header">
        <div class="q-tags">
          <span class="q-num-badge">Câu ${idx + 1} / ${session.items.length}</span>
          <span class="q-chapter-badge">${ch.code} · ${escHtml(ch.title)}</span>
          <span class="q-source-badge ${isTheory ? 'theory' : ''}">${isTheory ? 'Tổng hợp lý thuyết PDF' : `PDF gốc · Câu ${q.id}`}</span>
        </div>
        <button class="bookmark-btn ${isBookmarked ? 'active' : ''}" type="button" id="btnBookmarkCurrent" title="Đánh dấu để ôn lại (phím M)">
          ${isBookmarked ? ICONS.starFilled : ICONS.starOutline}
          <span>${isBookmarked ? 'Đã lưu' : 'Đánh dấu'}</span>
        </button>
      </div>

      <h2 class="q-text">${formatRichText(q.question)}</h2>
      ${diagramHtml}

      <div class="options-list" role="group" aria-label="Các phương án trả lời">
        ${optionsHtml}
      </div>

      <div class="explanation-wrap ${isGraded ? 'open' : ''}" id="explanationWrap">
        <div class="explanation-inner">
          ${isGraded ? expHtml : ''}
        </div>
      </div>

      <div class="q-nav">
        <button class="btn btn-secondary" type="button" id="btnPrevQ" ${idx === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed"' : ''}>
          ${ICONS.arrowLeft}
          <span>Câu trước</span>
        </button>

        <div class="q-shortcuts-hint">
          <span><kbd>A</kbd>–<kbd>D</kbd> Chọn</span>
          <span><kbd>←</kbd> <kbd>→</kbd> Chuyển câu</span>
          <span><kbd>M</kbd> Đánh dấu</span>
          <span><kbd>F</kbd> Công thức</span>
        </div>

        <button class="btn btn-primary" type="button" id="btnNextQ">
          <span>${nextLabel}</span>
          ${ICONS.arrowRight}
        </button>
      </div>
    `;
  }

  function buildExplanationInnerHtml(q, correctVis, isCorrect, isSkipped = false) {
    const boxCls = isCorrect ? 'is-correct' : 'is-wrong';
    const verdictText = isCorrect
      ? `Chính xác! Đáp án đúng là ${LETTERS[correctVis]}.`
      : isSkipped
        ? `Bạn chưa trả lời câu này — Đáp án đúng là ${LETTERS[correctVis]}.`
        : `Chưa chính xác — Đáp án đúng là ${LETTERS[correctVis]}.`;

    const wrongNotesHtml = q.wrongNotes && q.wrongNotes.length
      ? `
        <div class="exp-wrong-list">
          <div class="exp-wrong-title">Phân tích thêm các phương án khác:</div>
          <ul>${q.wrongNotes.map(n => `<li>${formatRichText(n)}</li>`).join('')}</ul>
        </div>
      `
      : '';

    const solDiag = q.solutionDiagram && DIAGRAMS[q.solutionDiagram]
      ? `<div class="exp-diagram">${DIAGRAMS[q.solutionDiagram]}</div>`
      : '';

    const pdfNoteHtml = q.pdfNote
      ? `<div class="exp-pdf-note"><strong>Lưu ý đối chiếu PDF gốc:</strong> ${formatRichText(q.pdfNote)}</div>`
      : '';

    return `
      <div class="explanation-box ${boxCls}">
        <div class="exp-verdict">
          ${isCorrect ? ICONS.checkCircle : ICONS.xCircle}
          <span>${verdictText}</span>
        </div>
        ${q.formula ? `
          <div class="exp-formula-box">
            <div class="exp-formula-label">Công thức trọng tâm</div>
            ${renderTexBlock(q.formula, true)}
          </div>
        ` : ''}
        <div class="exp-body">${formatRichText(q.explanation)}</div>
        ${solDiag}
        ${wrongNotesHtml}
        ${pdfNoteHtml}
      </div>
    `;
  }

  function renderCurrentQuestion(dir = 'none') {
    const card = $('#questionCard');
    const idx = session.currentIndex;

    const mount = () => {
      card.innerHTML = buildQuestionCardHtml(idx);
      bindQuestionCardEvents();
      updateQuizProgress();
      renderPalette();
      card.classList.remove('exit-left', 'exit-right', 'enter-left', 'enter-right');
      if (dir === 'next') {
        void card.offsetWidth;
        card.classList.add('enter-right');
      } else if (dir === 'prev') {
        void card.offsetWidth;
        card.classList.add('enter-left');
      }
      isAnimatingCard = false;
    };

    if (dir === 'none') {
      mount();
      return;
    }
    if (isAnimatingCard) return;
    isAnimatingCard = true;
    card.classList.remove('enter-left', 'enter-right', 'exit-left', 'exit-right');
    card.classList.add(dir === 'next' ? 'exit-left' : 'exit-right');
    setTimeout(mount, 175);
  }

  function bindQuestionCardEvents() {
    $('#questionCard').querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => handleSelectOption(Number(btn.dataset.opt)));
    });
    const prevBtn = $('#btnPrevQ');
    if (prevBtn) prevBtn.addEventListener('click', () => goToQuestion(session.currentIndex - 1));
    const nextBtn = $('#btnNextQ');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (session.currentIndex === session.items.length - 1) {
          requestFinishSession();
        } else {
          goToQuestion(session.currentIndex + 1);
        }
      });
    }
    const bmBtn = $('#btnBookmarkCurrent');
    if (bmBtn) bmBtn.addEventListener('click', toggleBookmarkCurrent);
  }

  function handleSelectOption(visIdx) {
    if (!session || session.finished) return;
    const idx = session.currentIndex;
    const item = session.items[idx];
    const q = QUESTION_MAP.get(item.qid);
    const correctVis = getCorrectVisualIndex(item, q);

    if (session.mode === 'practice') {
      if (session.answers[idx] !== undefined) return; // already graded
      session.answers[idx] = visIdx;
      const isCorrect = visIdx === correctVis;

      // Update global stats immediately in practice mode
      appState.totalAnswered += 1;
      if (isCorrect) {
        appState.totalCorrect += 1;
        session.streak += 1;
        session.bestStreak = Math.max(session.bestStreak, session.streak);
        if (!appState.masteredIds.includes(q.id)) appState.masteredIds.push(q.id);
        appState.wrongIds = appState.wrongIds.filter(id => id !== q.id);
        sfxCorrect();
        if (session.streak > 0 && session.streak % 5 === 0) {
          showToast(`Tuyệt vời! Chuỗi ${session.streak} câu đúng liên tiếp!`);
          launchConfetti(55);
        }
      } else {
        session.streak = 0;
        if (!appState.wrongIds.includes(q.id)) appState.wrongIds.push(q.id);
        sfxWrong();
      }
      saveState();
      $('#streakVal').textContent = String(session.streak);

      // Update buttons & open explanation smoothly WITHOUT re-mounting card
      const card = $('#questionCard');
      card.querySelectorAll('[data-opt]').forEach(btn => {
        const i = Number(btn.dataset.opt);
        btn.disabled = true;
        btn.classList.remove('selected', 'correct', 'wrong', 'dimmed');
        const iconSlot = btn.querySelector('.opt-status-icon');
        if (i === correctVis) {
          btn.classList.add('correct');
          iconSlot.innerHTML = ICONS.checkCircle;
        } else if (i === visIdx) {
          btn.classList.add('wrong');
          iconSlot.innerHTML = ICONS.xCircle;
        } else {
          btn.classList.add('dimmed');
        }
      });

      const expWrap = $('#explanationWrap');
      expWrap.querySelector('.explanation-inner').innerHTML = buildExplanationInnerHtml(q, correctVis, isCorrect);
      requestAnimationFrame(() => expWrap.classList.add('open'));

      updateQuizProgress();
      renderPalette();
      saveResumeSession();
    } else {
      // Exam mode: allow changing choice freely before submitting
      session.answers[idx] = visIdx;
      sfxClick();
      const card = $('#questionCard');
      card.querySelectorAll('[data-opt]').forEach(btn => {
        const i = Number(btn.dataset.opt);
        btn.classList.toggle('selected', i === visIdx);
      });
      updateQuizProgress();
      renderPalette();
      saveResumeSession();
    }
  }

  function toggleBookmarkCurrent() {
    if (!session) return;
    const q = QUESTION_MAP.get(session.items[session.currentIndex].qid);
    const exists = appState.bookmarks.includes(q.id);
    if (exists) {
      appState.bookmarks = appState.bookmarks.filter(id => id !== q.id);
      showToast('Đã bỏ đánh dấu câu này.');
    } else {
      appState.bookmarks.push(q.id);
      showToast('Đã đánh dấu câu hỏi để ôn lại!');
    }
    saveState();
    const bmBtn = $('#btnBookmarkCurrent');
    if (bmBtn) {
      bmBtn.classList.toggle('active', !exists);
      bmBtn.innerHTML = `${!exists ? ICONS.starFilled : ICONS.starOutline}<span>${!exists ? 'Đã lưu' : 'Đánh dấu'}</span>`;
    }
    renderPalette();
  }

  function goToQuestion(targetIdx) {
    if (!session || isAnimatingCard) return;
    if (targetIdx < 0 || targetIdx >= session.items.length || targetIdx === session.currentIndex) return;
    const dir = targetIdx > session.currentIndex ? 'next' : 'prev';
    sfxClick();
    session.currentIndex = targetIdx;
    saveResumeSession();
    renderCurrentQuestion(dir);
    // Keep question card visible if scrolled down past explanation
    const bar = $('.quiz-bar');
    if (bar && window.scrollY > 140) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function updateQuizProgress() {
    const total = session.items.length;
    const answered = Object.keys(session.answers).length;
    const pct = Math.round((answered / total) * 100);
    $('#quizProgressFill').style.width = `${pct}%`;
    $('#quizProgressLabel').textContent = `${answered} / ${total} câu`;
    $('#paletteCount').textContent = `${answered}/${total}`;
    $('#mobilePalLabel').textContent = `Câu ${session.currentIndex + 1}/${total}`;
  }

  function renderPalette() {
    renderPaletteInto($('#paletteGrid'), $('#paletteLegend'), false);
  }

  function renderPaletteInto(gridEl, legendEl, closeModalOnJump) {
    if (!session) return;
    if (session.mode === 'exam') {
      legendEl.innerHTML = `
        <span class="legend-item"><i class="legend-dot cur"></i>Đang làm</span>
        <span class="legend-item"><i class="legend-dot ans"></i>Đã chọn</span>
        <span class="legend-item"><i class="legend-dot"></i>Chưa chọn</span>
      `;
    } else {
      legendEl.innerHTML = `
        <span class="legend-item"><i class="legend-dot cur"></i>Hiện tại</span>
        <span class="legend-item"><i class="legend-dot ok"></i>Đúng</span>
        <span class="legend-item"><i class="legend-dot err"></i>Sai</span>
      `;
    }

    gridEl.innerHTML = session.items.map((item, idx) => {
      const q = QUESTION_MAP.get(item.qid);
      const picked = session.answers[idx];
      const classes = ['pal-btn'];
      if (idx === session.currentIndex) classes.push('current');
      if (picked !== undefined) {
        if (session.mode === 'practice') {
          classes.push(picked === getCorrectVisualIndex(item, q) ? 'correct' : 'wrong');
        } else {
          classes.push('answered');
        }
      }
      if (appState.bookmarks.includes(q.id)) classes.push('bookmarked');
      return `<button class="${classes.join(' ')}" type="button" data-jump="${idx}">${idx + 1}</button>`;
    }).join('');

    gridEl.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.jump);
        if (closeModalOnJump) closeAllOverlays();
        goToQuestion(target);
      });
    });
  }

  // ---------------- Finish & Results Analytics ----------------
  function requestFinishSession() {
    if (!session) return;
    const total = session.items.length;
    const answered = Object.keys(session.answers).length;
    if (answered < total) {
      openConfirm(
        session.mode === 'exam' ? 'Nộp bài sớm?' : 'Kết thúc bài luyện?',
        `Bạn đã trả lời <strong>${answered}/${total}</strong> câu (còn <strong>${total - answered}</strong> câu chưa chọn). Bạn có muốn chấm điểm và xem toàn bộ lời giải ngay bây giờ không?`,
        session.mode === 'exam' ? 'Nộp bài ngay' : 'Xem tổng kết',
        () => finishSession()
      );
    } else {
      finishSession();
    }
  }

  function finishSession() {
    if (!session || session.finished) return;
    session.finished = true;
    stopTimer();
    localStorage.removeItem(RESUME_KEY);

    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    let examStreak = 0;
    let examBestStreak = session.bestStreak || 0;
    const chStats = {}; // chId -> { correct, total }

    session.items.forEach((item, idx) => {
      const q = QUESTION_MAP.get(item.qid);
      if (!chStats[q.chapterId]) chStats[q.chapterId] = { correct: 0, total: 0 };
      chStats[q.chapterId].total += 1;

      const picked = session.answers[idx];
      if (picked === undefined) {
        skipped += 1;
        examStreak = 0;
        return;
      }
      const isRight = picked === getCorrectVisualIndex(item, q);
      if (isRight) {
        correct += 1;
        chStats[q.chapterId].correct += 1;
        examStreak += 1;
        examBestStreak = Math.max(examBestStreak, examStreak);
        if (session.mode === 'exam') {
          appState.totalAnswered += 1;
          appState.totalCorrect += 1;
          if (!appState.masteredIds.includes(q.id)) appState.masteredIds.push(q.id);
          appState.wrongIds = appState.wrongIds.filter(id => id !== q.id);
        }
      } else {
        wrong += 1;
        examStreak = 0;
        if (session.mode === 'exam') {
          appState.totalAnswered += 1;
          if (!appState.wrongIds.includes(q.id)) appState.wrongIds.push(q.id);
        }
      }
    });

    session.bestStreak = examBestStreak;
    const total = session.items.length;
    const pct = Math.round((correct / total) * 100);

    appState.history.unshift({
      ts: Date.now(),
      title: session.title,
      mode: session.mode,
      correct,
      wrong,
      skipped,
      total,
      pct,
      elapsedSec: session.elapsedSec
    });
    appState.history = appState.history.slice(0, 20);
    saveState();

    // Grade messaging
    let grade = 'Cần ôn thêm';
    let gradeCls = 'warn';
    let subtitle = 'Đừng lo — hãy xem kỹ lại các lời giải chi tiết và thử làm lại các câu sai nhé!';
    if (pct >= 90) {
      grade = 'A+ Xuất sắc!';
      gradeCls = 'ok';
      subtitle = 'Phong độ quá đỉnh! Bạn đã nắm cực chắc kiến thức Vật lí Đại cương 2.';
    } else if (pct >= 80) {
      grade = 'A Rất tốt!';
      gradeCls = 'ok';
      subtitle = 'Kết quả rất ấn tượng — chỉ cần rà soát thêm vài câu nhỏ là chắc chắn A+!';
    } else if (pct >= 65) {
      grade = 'B+ Khá tốt';
      gradeCls = '';
      subtitle = 'Bạn đã hiểu nền tảng rất ổn. Hãy ôn lại các chương có tỉ lệ đúng thấp hơn bên dưới.';
    } else if (pct >= 50) {
      grade = 'C+ Đạt yêu cầu';
      gradeCls = 'warn';
      subtitle = 'Cần củng cố thêm các công thức và bẫy lý thuyết thường gặp trong đề thi.';
    }

    const gradeEl = $('#resGrade');
    gradeEl.textContent = grade;
    gradeEl.className = `grade-pill ${gradeCls}`;
    $('#resTitle').textContent = session.title;
    $('#resSubtitle').textContent = subtitle;
    $('#resPct').textContent = `${pct}%`;
    $('#resFrac').textContent = `${correct} / ${total}`;
    $('#resCorrect').textContent = String(correct);
    $('#resWrong').textContent = String(wrong);
    $('#resSkipped').textContent = String(skipped);
    $('#resTime').textContent = formatTime(session.elapsedSec);
    $('#resBestStreak').textContent = String(examBestStreak);

    // Retry wrong button visibility
    const retryWrongIds = [];
    session.items.forEach((item, idx) => {
      const q = QUESTION_MAP.get(item.qid);
      if (session.answers[idx] !== getCorrectVisualIndex(item, q)) retryWrongIds.push(q);
    });
    const retryBtn = $('#btnRetryWrong');
    retryBtn.classList.toggle('hidden', retryWrongIds.length === 0);
    retryBtn.textContent = `Làm lại ${retryWrongIds.length} câu sai / trống`;
    retryBtn.onclick = () => startSession({
      title: `Ôn lỗi: ${session.title}`,
      mode: 'practice',
      questions: retryWrongIds,
      shuffleQ: false,
      shuffleA: false,
      timed: false
    });

    // Breakdown bars
    $('#breakdownList').innerHTML = Object.keys(chStats)
      .map(Number)
      .sort((a, b) => a - b)
      .map(cid => {
        const ch = CHAPTER_MAP.get(cid);
        const st = chStats[cid];
        const bpct = Math.round((st.correct / st.total) * 100);
        return `
          <div class="bd-row">
            <div class="bd-name">${ch.code} · ${escHtml(ch.title)}</div>
            <div class="progress-track" style="height:10px">
              <div class="progress-fill" style="width:${bpct}%"></div>
            </div>
            <div class="bd-score">${st.correct}/${st.total} (${bpct}%)</div>
          </div>
        `;
      }).join('');

    activeReviewFilter = 'all';
    $$('#reviewFilters .filter-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.filter === 'all');
    });
    renderReviewList();

    showView('resultsView');

    // Animate score ring after view mounts
    const circ = 2 * Math.PI * 72; // 452.39
    const fg = $('#scoreRingFg');
    fg.style.transition = 'none';
    fg.style.strokeDashoffset = String(circ);
    setTimeout(() => {
      fg.style.transition = 'stroke-dashoffset 1.05s cubic-bezier(0.22, 1, 0.36, 1)';
      fg.style.strokeDashoffset = String(circ * (1 - pct / 100));
    }, 80);

    if (pct >= 75) {
      sfxFanfare();
      setTimeout(() => launchConfetti(pct >= 90 ? 130 : 85), 240);
    }
  }

  function renderReviewList() {
    if (!session) return;
    const listEl = $('#reviewList');
    const filtered = session.items.map((item, idx) => {
      const q = QUESTION_MAP.get(item.qid);
      const picked = session.answers[idx];
      const correctVis = getCorrectVisualIndex(item, q);
      const isRight = picked !== undefined && picked === correctVis;
      const isSkip = picked === undefined;
      return { item, q, idx, picked, correctVis, isRight, isSkip };
    }).filter(row => {
      if (activeReviewFilter === 'wrong') return !row.isRight;
      if (activeReviewFilter === 'correct') return row.isRight;
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="empty-state" style="background:#fff;border-radius:18px;border:1px solid var(--border-soft)">
          ${ICONS.checkCircle}
          <p style="margin:0;font-weight:700;color:var(--ok-600)">Không có câu nào trong mục lọc này!</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered.map(({ item, q, idx, picked, correctVis, isRight, isSkip }) => {
      const ch = CHAPTER_MAP.get(q.chapterId);
      const cls = isRight ? 'ok' : isSkip ? 'skip' : 'err';
      const optsHtml = item.optionOrder.map((origIdx, visIdx) => {
        const oc = ['rev-opt'];
        if (visIdx === correctVis) oc.push('is-right');
        else if (visIdx === picked && !isRight) oc.push('is-picked-wrong');
        return `<div class="${oc.join(' ')}"><strong>${LETTERS[visIdx]}.</strong> ${formatRichText(q.options[origIdx])}</div>`;
      }).join('');

      return `
        <article class="review-item ${cls}">
          <div class="q-tags" style="margin-bottom:10px">
            <span class="q-num-badge">Câu ${idx + 1}</span>
            <span class="q-chapter-badge">${ch.code} · ${escHtml(ch.title)}</span>
            <span class="q-source-badge ${q.source === 'theory' ? 'theory' : ''}">${q.source === 'theory' ? 'Tổng hợp lý thuyết' : `PDF gốc · Câu ${q.id}`}</span>
          </div>
          <div style="font-weight:600;line-height:1.8;color:var(--ink-900);margin-bottom:8px">${formatRichText(q.question)}</div>
          ${q.diagram && DIAGRAMS[q.diagram] ? `<div class="q-diagram-box" style="margin:10px 0">${DIAGRAMS[q.diagram]}</div>` : ''}
          <div class="review-opts">${optsHtml}</div>
          ${buildExplanationInnerHtml(q, correctVis, isRight, isSkip)}
        </article>
      `;
    }).join('');
  }

  // ---------------- Build Quiz From Builder ----------------
  function startFromBuilder() {
    let pool;
    let title;
    if (builderCfg.scope === 'pdf') {
      pool = ALL_QUESTIONS.filter(q => q.source === 'pdf');
      title = 'Ngân hàng 110 câu PDF gốc';
    } else if (builderCfg.scope === 'custom') {
      if (!builderCfg.selectedChapters.length) {
        showToast('Vui lòng chọn ít nhất 1 chương!');
        return;
      }
      pool = ALL_QUESTIONS.filter(q => builderCfg.selectedChapters.includes(q.chapterId));
      title = `Đề tự chọn (${builderCfg.selectedChapters.length} chương)`;
    } else {
      pool = ALL_QUESTIONS.slice();
      title = builderCfg.mode === 'exam' ? 'Đề thi thử tổng hợp VLĐC 2' : 'Luyện tập tổng hợp VLĐC 2';
    }

    const doShuffleQ = $('#optShuffleQ').checked;
    if (doShuffleQ) pool = shuffle(pool);
    if (builderCfg.count !== 'all') {
      pool = pool.slice(0, Number(builderCfg.count));
      title += ` (${pool.length} câu)`;
    } else {
      title += ` (${pool.length} câu)`;
    }

    startSession({
      title,
      mode: builderCfg.mode,
      questions: pool,
      shuffleQ: false, // already shuffled if requested
      shuffleA: $('#optShuffleA').checked,
      timed: $('#optTimer').checked
    });
  }

  // ---------------- Bind Global Events ----------------
  function bindEvents() {
    // Brand / Home
    $('#btnHomeBrand').addEventListener('click', () => {
      if (session && !session.finished && !$('#quizView').classList.contains('hidden')) {
        openConfirm(
          'Quay về trang chủ?',
          'Tiến độ bài làm hiện tại vẫn được tự động lưu lại để bạn tiếp tục bất cứ lúc nào.',
          'Về trang chủ',
          () => { stopTimer(); saveResumeSession(); renderHome(); showView('homeView'); }
        );
      } else {
        stopTimer();
        renderHome();
        showView('homeView');
      }
    });

    // Sound toggle
    $('#btnToggleSound').addEventListener('click', () => {
      appState.soundOn = !appState.soundOn;
      saveState();
      applySoundUI();
      showToast(appState.soundOn ? 'Đã bật âm thanh phản hồi' : 'Đã tắt âm thanh');
      if (appState.soundOn) sfxClick();
    });

    // Formula drawer
    $('#btnOpenFormulas').addEventListener('click', () => openFormulaDrawer());
    $('#btnQuizFormulas').addEventListener('click', () => openFormulaDrawer());
    $('#btnCloseFormulas').addEventListener('click', closeAllOverlays);

    // History modal
    $('#btnOpenHistory').addEventListener('click', openHistoryModal);
    $('#btnCloseHistory').addEventListener('click', closeAllOverlays);
    $('#btnHistoryOk').addEventListener('click', closeAllOverlays);
    $('#btnClearProgress').addEventListener('click', () => {
      openConfirm(
        'Xóa toàn bộ tiến độ?',
        'Thao tác này sẽ xóa thống kê, sổ câu sai, câu đã đánh dấu và lịch sử làm bài trên trình duyệt này.',
        'Xóa tất cả',
        () => {
          appState = Object.assign(defaultState(), { soundOn: appState.soundOn, fontScale: appState.fontScale });
          localStorage.removeItem(RESUME_KEY);
          saveState();
          renderHome();
          showToast('Đã đặt lại toàn bộ dữ liệu học tập.');
        }
      );
    });

    // Backdrop & confirm modal
    $('#backdrop').addEventListener('click', closeAllOverlays);
    $('#btnCloseConfirm').addEventListener('click', closeAllOverlays);
    $('#btnConfirmCancel').addEventListener('click', closeAllOverlays);
    $('#btnConfirmOk').addEventListener('click', () => {
      const fn = confirmCallback;
      confirmCallback = null;
      closeAllOverlays();
      if (typeof fn === 'function') fn();
    });

    // Mobile palette modal
    $('#btnMobilePalette').addEventListener('click', openMobilePalette);
    $('#btnCloseMobPal').addEventListener('click', closeAllOverlays);
    $('#btnMobSubmit').addEventListener('click', () => {
      closeAllOverlays();
      requestFinishSession();
    });

    // Hero CTAs
    $('#btnHeroStartExam').addEventListener('click', () => {
      startSession({
        title: 'Đề thi thử nhanh (20 câu)',
        mode: 'exam',
        questions: shuffle(ALL_QUESTIONS).slice(0, 20),
        shuffleQ: false,
        shuffleA: false,
        timed: true
      });
    });
    $('#btnHeroScrollChapters').addEventListener('click', () => {
      $('#chaptersSection').scrollIntoView({ behavior: 'smooth' });
    });

    // Resume banner
    $('#btnResumeQuiz').addEventListener('click', resumeSavedSession);
    $('#btnDiscardResume').addEventListener('click', () => {
      localStorage.removeItem(RESUME_KEY);
      renderHome();
      showToast('Đã bỏ qua bài làm dở.');
    });

    // Builder segmented controls
    $$('[data-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        builderCfg.mode = btn.dataset.mode;
        $$('[data-mode]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });
    $$('[data-count]').forEach(btn => {
      btn.addEventListener('click', () => {
        builderCfg.count = btn.dataset.count === 'all' ? 'all' : Number(btn.dataset.count);
        $$('[data-count]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });
    $$('[data-scope]').forEach(btn => {
      btn.addEventListener('click', () => {
        builderCfg.scope = btn.dataset.scope;
        $$('[data-scope]').forEach(b => b.classList.toggle('active', b === btn));
        renderCustomChaptersPicker();
      });
    });
    $('#btnStartCustom').addEventListener('click', startFromBuilder);

    // Quick banks
    $('#btnStartWrongBank').addEventListener('click', () => {
      const qs = ALL_QUESTIONS.filter(q => appState.wrongIds.includes(q.id));
      if (!qs.length) { showToast('Sổ câu sai đang trống — tuyệt vời!'); return; }
      startSession({
        title: `Ôn tập sổ câu sai (${qs.length} câu)`,
        mode: 'practice',
        questions: qs,
        shuffleQ: true,
        shuffleA: false,
        timed: false
      });
    });
    $('#btnStartBookmarkBank').addEventListener('click', () => {
      const qs = ALL_QUESTIONS.filter(q => appState.bookmarks.includes(q.id));
      if (!qs.length) { showToast('Bạn chưa đánh dấu câu nào!'); return; }
      startSession({
        title: `Câu đã đánh dấu (${qs.length} câu)`,
        mode: 'practice',
        questions: qs,
        shuffleQ: false,
        shuffleA: false,
        timed: false
      });
    });

    // Quiz top bar actions
    $('#btnQuizBack').addEventListener('click', () => {
      openConfirm(
        'Tạm thoát bài làm?',
        'Bài làm sẽ được lưu tự động để bạn quay lại làm tiếp từ câu hiện tại.',
        'Lưu & Thoát',
        () => { stopTimer(); saveResumeSession(); renderHome(); showView('homeView'); }
      );
    });
    $('#btnFontDown').addEventListener('click', () => {
      appState.fontScale = Math.max(0.88, Math.round((appState.fontScale - 0.06) * 100) / 100);
      saveState();
      applyFontScale();
    });
    $('#btnFontUp').addEventListener('click', () => {
      appState.fontScale = Math.min(1.24, Math.round((appState.fontScale + 0.06) * 100) / 100);
      saveState();
      applyFontScale();
    });
    $('#btnSubmitExam').addEventListener('click', requestFinishSession);
    $('#btnPaletteSubmit').addEventListener('click', requestFinishSession);
    $('#btnRestartQuiz').addEventListener('click', () => {
      openConfirm(
        'Làm lại đề này?',
        'Toàn bộ lựa chọn trong bài hiện tại sẽ được xóa để làm lại từ câu 1.',
        'Làm lại',
        () => {
          const qs = session.items.map(it => QUESTION_MAP.get(it.qid));
          startSession({
            title: session.title,
            mode: session.mode,
            questions: qs,
            shuffleQ: false,
            shuffleA: false,
            timed: session.timed
          });
        }
      );
    });

    // Results actions
    $('#btnRetryAll').addEventListener('click', () => {
      if (session) {
        const qs = session.items.map(it => QUESTION_MAP.get(it.qid));
        startSession({
          title: session.title,
          mode: session.mode,
          questions: shuffle(qs),
          shuffleQ: false,
          shuffleA: $('#optShuffleA').checked,
          timed: session.timed
        });
      } else {
        startFromBuilder();
      }
    });
    $('#btnResHome').addEventListener('click', () => {
      renderHome();
      showView('homeView');
    });
    $$('#reviewFilters .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeReviewFilter = btn.dataset.filter;
        $$('#reviewFilters .filter-pill').forEach(p => p.classList.toggle('active', p === btn));
        renderReviewList();
      });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const overlayOpen = $('#formulaDrawer').classList.contains('open')
        || $('#historyModal').classList.contains('open')
        || $('#confirmModal').classList.contains('open')
        || $('#mobilePaletteModal').classList.contains('open');

      if (e.key === 'Escape') {
        if (overlayOpen) closeAllOverlays();
        return;
      }
      if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if ($('#formulaDrawer').classList.contains('open')) closeAllOverlays();
        else openFormulaDrawer();
        return;
      }
      if (overlayOpen || !session || session.finished || $('#quizView').classList.contains('hidden')) return;

      const k = e.key.toLowerCase();
      if (k === 'a' || k === '1') handleSelectOption(0);
      else if (k === 'b' || k === '2') handleSelectOption(1);
      else if (k === 'c' || k === '3') handleSelectOption(2);
      else if (k === 'd' || k === '4') handleSelectOption(3);
      else if (k === 'm') toggleBookmarkCurrent();
      else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        if (session.currentIndex === session.items.length - 1) requestFinishSession();
        else goToQuestion(session.currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToQuestion(session.currentIndex - 1);
      }
    });

    window.addEventListener('beforeunload', () => {
      if (session && !session.finished) saveResumeSession();
    });
  }

  // ---------------- Boot ----------------
  function init() {
    applyFontScale();
    applySoundUI();
    bindEvents();
    renderHome();
  }

  init();
})();
