import { getQuestionTypeMeta, getBankCapacity, pickQuestionFromBank } from './questions-bank.js';
import { getSceneById, renderSceneMedia } from './scenes.js';
import { mountQuestionRenderer, gradeAnyItem, renderFeedbackCard, renderScoringGuideHtml, escapeHtml } from './renderers.js';
import {
  computeSubscores,
  nextAdaptiveDifficulty,
  scoreToIelts,
  scoreToCefr,
  scoreToBandLabel,
  scoreToIeltsRange,
  scoreToToeflRange,
  countWords
} from './scoring.js';
import { speakText, stopSpeaking, unlockSpeech, AudioRecorder, WebcamMonitor } from './speech.js';
import { generateQuestion } from './gemini.js';
import {
  recordExamReport,
  addMistake,
  getSeenIds,
  markSeenIds,
  getRecentReadSelectWords,
  recordRecentReadSelectWords
} from './storage.js';
import { t } from './i18n.js';

export const FULL_SECTIONS = [
  {
    sectionNum: 1,
    title: 'Read and Select',
    subtitle: '',
    stat1Label: 'NUMBER OF QUESTIONS',
    stat1Value: '15 to 18',
    stat2Label: 'TIME PER QUESTION',
    stat2Value: '0:05',
    tasks: new Array(16).fill('read_select')
  },
  {
    sectionNum: 2,
    title: 'Fill in the Blanks',
    subtitle: '',
    stat1Label: 'NUMBER OF QUESTIONS',
    stat1Value: '6 to 9',
    stat2Label: 'TIME PER QUESTION',
    stat2Value: '0:20',
    tasks: new Array(7).fill('fill_blanks')
  },
  {
    sectionNum: 3,
    title: 'Mixed Language Skills',
    subtitle: '',
    stat1Label: 'NUMBER OF QUESTIONS',
    stat1Value: '9 to 15',
    stat2Label: 'TOTAL TIME',
    stat2Value: '24:00',
    tasks: [
      'listen_type',
      'read_complete',
      'listen_type',
      'listen_type',
      'listen_type',
      'read_complete',
      'listen_type',
      'listen_type',
      'listen_type',
      'read_complete',
      'listen_type'
    ]
  },
  {
    sectionNum: 4,
    title: 'Interactive Reading',
    subtitle: '',
    stat1Label: 'NUMBER OF PASSAGES',
    stat1Value: '2',
    stat2Label: 'TIME PER PASSAGE',
    stat2Value: '7:00 or 8:00',
    tasks: ['interactive_reading', 'interactive_reading']
  },
  {
    sectionNum: 5,
    title: 'Interactive Listening',
    subtitle: '',
    stat1Label: 'NUMBER OF SCENARIOS',
    stat1Value: '2',
    stat2Label: 'TOTAL TIME',
    stat2Value: '15:30',
    tasks: ['interactive_listening', 'interactive_listening']
  },
  {
    sectionNum: 6,
    title: 'Writing',
    subtitle: '',
    stat1Label: 'NUMBER OF TASKS',
    stat1Value: '4',
    stat2Label: 'TOTAL TIME',
    stat2Value: '11:00',
    tasks: ['write_photo', 'write_photo', 'write_photo', 'interactive_writing']
  },
  {
    sectionNum: 7,
    title: 'Speaking',
    subtitle: '',
    stat1Label: 'NUMBER OF TASKS',
    stat1Value: '3',
    stat2Label: 'TOTAL TIME',
    stat2Value: '6:30',
    tasks: ['speak_photo', 'read_then_speak', 'interactive_speaking']
  },
  {
    sectionNum: 8,
    title: 'Writing & Speaking Sample',
    subtitle: 'On the certified test, these will be available to institutions that receive your results',
    stat1Label: 'NUMBER OF TASKS',
    stat1Value: '2',
    stat2Label: 'TOTAL TIME',
    stat2Value: '8:00',
    tasks: ['writing_sample', 'speaking_sample']
  }
];

export const EXPRESS_SECTIONS = [
  {
    sectionNum: 1,
    title: 'Read and Select',
    subtitle: '',
    stat1Label: 'NUMBER OF QUESTIONS',
    stat1Value: '5',
    stat2Label: 'TIME PER QUESTION',
    stat2Value: '0:05',
    tasks: new Array(5).fill('read_select')
  },
  {
    sectionNum: 2,
    title: 'Fill in the Blanks',
    subtitle: '',
    stat1Label: 'NUMBER OF QUESTIONS',
    stat1Value: '3',
    stat2Label: 'TIME PER QUESTION',
    stat2Value: '0:20',
    tasks: new Array(3).fill('fill_blanks')
  },
  {
    sectionNum: 3,
    title: 'Mixed Language Skills',
    subtitle: '',
    stat1Label: 'NUMBER OF QUESTIONS',
    stat1Value: '4',
    stat2Label: 'TOTAL TIME',
    stat2Value: '8:00',
    tasks: ['listen_type', 'read_complete', 'listen_type', 'read_complete']
  },
  {
    sectionNum: 4,
    title: 'Interactive Reading',
    subtitle: '',
    stat1Label: 'NUMBER OF PASSAGES',
    stat1Value: '1',
    stat2Label: 'TIME PER PASSAGE',
    stat2Value: '8:00',
    tasks: ['interactive_reading']
  },
  {
    sectionNum: 5,
    title: 'Interactive Listening',
    subtitle: '',
    stat1Label: 'NUMBER OF SCENARIOS',
    stat1Value: '1',
    stat2Label: 'TOTAL TIME',
    stat2Value: '7:45',
    tasks: ['interactive_listening']
  },
  {
    sectionNum: 6,
    title: 'Writing',
    subtitle: '',
    stat1Label: 'NUMBER OF TASKS',
    stat1Value: '2',
    stat2Label: 'TOTAL TIME',
    stat2Value: '6:00',
    tasks: ['write_photo', 'interactive_writing']
  },
  {
    sectionNum: 7,
    title: 'Speaking',
    subtitle: '',
    stat1Label: 'NUMBER OF TASKS',
    stat1Value: '3',
    stat2Label: 'TOTAL TIME',
    stat2Value: '4:00',
    tasks: ['speak_photo', 'read_then_speak', 'interactive_speaking']
  },
  {
    sectionNum: 8,
    title: 'Writing & Speaking Sample',
    subtitle: 'On the certified test, these will be available to institutions that receive your results',
    stat1Label: 'NUMBER OF TASKS',
    stat1Value: '2',
    stat2Label: 'TOTAL TIME',
    stat2Value: '4:30',
    tasks: ['writing_sample', 'speaking_sample']
  }
];

export const FULL_BLUEPRINT = FULL_SECTIONS.flatMap((s) => s.tasks);
export const EXPRESS_BLUEPRINT = EXPRESS_SECTIONS.flatMap((s) => s.tasks);

const DOTS_HTML = '<span class="det-loading-dots"><span></span><span></span><span></span></span>';
const CLOSE_X_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
const CLOCK_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.1"/><path d="M12 7.5V12.5L15 14.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MIC_BTN_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5C5.5 15.09 8.41 18 12 18C15.59 18 18.5 15.09 18.5 11.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M12 18V21.5M9 21.5H15" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

function formatShortClock(sec) {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function formatDurationBadge(totalSec) {
  const sec = Math.max(0, Math.round(Number(totalSec) || 0));
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const rem = sec % 60;
  return rem > 0 ? `${m}m ${rem}s` : `${m} min`;
}

function getHeroLaptopSvg() {
  return `
    <svg width="144" height="96" viewBox="0 0 116 72" fill="none" aria-hidden="true">
      <rect x="20" y="8" width="76" height="48" rx="6" fill="#E5E9F0" stroke="#B8C4D4" stroke-width="2"/>
      <rect x="25" y="13" width="66" height="38" rx="3" fill="#FFFFFF"/>
      <rect x="33" y="21" width="34" height="14" rx="4" fill="#1CB0F6"/>
      <path d="M40 35L35 41V35H40Z" fill="#1CB0F6"/>
      <rect x="38" y="26" width="22" height="4" rx="2" fill="#FFFFFF"/>
      <circle cx="77" cy="31" r="8" fill="#FFF0E0" stroke="#FF9600" stroke-width="2.2"/>
      <path d="M77 27V31.5L80 33.5" stroke="#FF9600" stroke-width="2" stroke-linecap="round"/>
      <path d="M10 56H106L110 62C110 63.6569 108.657 65 107 65H9C7.34315 65 6 63.6569 6 62L10 56Z" fill="#D5DCE6"/>
      <rect x="46" y="58" width="24" height="3" rx="1.5" fill="#B0BAC8"/>
    </svg>
  `;
}

function getOwlLoaderHtml(label = 'CALCULATING YOUR SCORE...') {
  return `
    <div class="det-rs-loader">
      <div class="det-rs-owl-stage">
        <svg class="det-rs-owl" width="84" height="76" viewBox="0 0 84 76" fill="none" aria-hidden="true">
          <path d="M18 24C14 14 22 10 29 15C34 12 49 12 55 15C62 10 70 14 66 24C72 31 73 45 67 56C61 65 49 69 42 69C35 69 23 65 17 56C11 45 12 31 18 24Z" fill="#58CC02"/>
          <ellipse cx="42" cy="52" rx="17" ry="13" fill="#89E219"/>
          <circle cx="31" cy="33" r="10.5" fill="#FFFFFF"/>
          <circle cx="53" cy="33" r="10.5" fill="#FFFFFF"/>
          <circle cx="32.5" cy="33" r="5" fill="#3C3C3C"/>
          <circle cx="51.5" cy="33" r="5" fill="#3C3C3C"/>
          <circle cx="34" cy="31" r="1.8" fill="#FFFFFF"/>
          <circle cx="53" cy="31" r="1.8" fill="#FFFFFF"/>
          <path d="M37 40C37 37.5 47 37.5 47 40C47 43 43.5 46 42 46C40.5 46 37 43 37 40Z" fill="#FFC800"/>
          <rect x="27" y="66" width="11" height="5" rx="2.5" fill="#FF9600"/>
          <rect x="46" y="66" width="11" height="5" rx="2.5" fill="#FF9600"/>
        </svg>
        <svg class="det-rs-note-1" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M7 13V4L15 2.5V11" stroke="#1CB0F6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="5" cy="13.5" r="2.5" fill="#1CB0F6"/>
          <circle cx="13" cy="11.5" r="2.5" fill="#1CB0F6"/>
        </svg>
        <svg class="det-rs-note-2" width="13" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M6 10.5V3L11 2" stroke="#1CB0F6" stroke-width="2" stroke-linecap="round"/>
          <circle cx="4.5" cy="11" r="2.2" fill="#1CB0F6"/>
        </svg>
      </div>
      <div class="det-rs-loader-text">${escapeHtml(label)}</div>
      <div id="gr-label" style="font-size:13px;font-weight:700;color:#777777;margin-top:6px;"></div>
    </div>
  `;
}

function getWaveformSvg(count = 20) {
  const heights = [6, 10, 16, 12, 22, 14, 8, 18, 24, 15, 10, 20, 14, 9, 17, 22, 13, 8, 15, 9];
  return `
    <span class="det-mock-wave" aria-hidden="true">
      ${Array.from({ length: count }, (_, i) => `<span class="det-mock-wbar" style="height:${heights[i % heights.length]}px"></span>`).join('')}
    </span>
  `;
}

function getDotWaveHtml(count = 11) {
  return `
    <div class="det-dot-wave" id="det-dot-wave" aria-hidden="true">
      ${Array.from({ length: count }, () => '<span class="det-dot-bar"></span>').join('')}
    </div>
  `;
}

function updateDotWave(waveEl, levelPct = 0) {
  if (!waveEl) return;
  const bars = waveEl.querySelectorAll('.det-dot-bar');
  const n = bars.length;
  const mid = (n - 1) / 2;
  const norm = Math.max(0, Math.min(1, levelPct / 100));
  bars.forEach((bar, i) => {
    const dist = Math.abs(i - mid) / Math.max(1, mid);
    const bell = Math.max(0.22, 1 - dist * 0.72);
    const jitter = 0.75 + ((Math.sin(performance.now() * 0.015 + i * 1.4) + 1) * 0.25);
    const h = Math.round(6 + norm * 24 * bell * jitter);
    bar.style.height = `${Math.max(6, Math.min(30, h))}px`;
  });
}

function getAvatarSvg(variant = 0) {
  const hair = variant % 2 === 0 ? '#2F2520' : '#4E3122';
  const shirt = variant % 2 === 0 ? '#1CB0F6' : '#58CC02';
  const band = variant % 2 === 0 ? '#FFC800' : '#FF9600';
  return `
    <svg width="76" height="122" viewBox="0 0 88 140" fill="none" aria-hidden="true">
      <circle cx="23" cy="36" r="10" fill="${hair}"/>
      <circle cx="65" cy="36" r="10" fill="${hair}"/>
      <circle cx="44" cy="40" r="22" fill="#8D5524"/>
      <path d="M22 36C22 22 32 14 44 14C56 14 66 22 66 36Z" fill="${hair}"/>
      <rect x="23" y="29" width="42" height="7" rx="3.5" fill="${band}"/>
      <circle cx="35" cy="43" r="2.8" fill="#1F1A17"/>
      <circle cx="53" cy="43" r="2.8" fill="#1F1A17"/>
      <path d="M38 52C41 55.5 47 55.5 50 52" stroke="#1F1A17" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M27 72C27 65 34 62 44 62C54 62 61 65 61 72L63 102H25L27 72Z" fill="${shirt}"/>
      <rect x="29" y="102" width="12" height="28" rx="5" fill="#2A6EA6"/>
      <rect x="47" y="102" width="12" height="28" rx="5" fill="#2A6EA6"/>
      <rect x="27" y="128" width="15" height="7" rx="3.5" fill="#3C3C3C"/>
      <rect x="46" y="128" width="15" height="7" rx="3.5" fill="#3C3C3C"/>
    </svg>
  `;
}

/** Smooth 60fps drift-free countdown timer supporting pause, resume, reset, and background-tab expiration. */
function createMockTimer({ totalSec, urgentSec = 3, onTick, onExpire }) {
  let totalMs = Math.max(1000, Number(totalSec) * 1000);
  let remainingMs = totalMs;
  let lastTs = performance.now();
  let paused = false;
  let stopped = false;
  let rafId = 0;
  let fallbackId = 0;

  const clearScheduled = () => {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    if (fallbackId) { clearTimeout(fallbackId); fallbackId = 0; }
  };

  const emit = () => {
    const displaySec = Math.ceil(remainingMs / 1000);
    const pct = Math.max(0, Math.min(100, (remainingMs / totalMs) * 100));
    onTick?.({
      displaySec,
      elapsedMs: totalMs - remainingMs,
      remainingMs,
      pct,
      isWarn: pct <= 25 && displaySec > urgentSec,
      isUrgent: displaySec <= urgentSec
    });
  };

  const scheduleNext = () => {
    clearScheduled();
    if (stopped || paused) return;
    if (typeof document !== 'undefined' && document.hidden) {
      fallbackId = setTimeout(step, Math.max(20, Math.min(250, remainingMs)));
    } else {
      rafId = requestAnimationFrame(step);
      fallbackId = setTimeout(step, Math.max(250, Math.min(remainingMs + 20, 1000)));
    }
  };

  const step = () => {
    if (stopped || paused) return;
    const now = performance.now();
    remainingMs = Math.max(0, remainingMs - (now - lastTs));
    lastTs = now;
    emit();
    if (remainingMs <= 0) {
      stopped = true;
      clearScheduled();
      onExpire?.();
      return;
    }
    scheduleNext();
  };

  emit();
  scheduleNext();

  return {
    pause() {
      if (!stopped && !paused) {
        remainingMs = Math.max(0, remainingMs - (performance.now() - lastTs));
        paused = true;
        clearScheduled();
      }
    },
    resume() {
      if (!stopped && paused) {
        lastTs = performance.now();
        paused = false;
        emit();
        scheduleNext();
      }
    },
    reset(newTotalSec, { startPaused = false } = {}) {
      if (stopped) return;
      totalMs = Math.max(1000, Number(newTotalSec) * 1000);
      remainingMs = totalMs;
      lastTs = performance.now();
      paused = Boolean(startPaused);
      clearScheduled();
      emit();
      if (!paused) scheduleNext();
    },
    stop() {
      stopped = true;
      clearScheduled();
    },
    getRemainingMs() {
      if (!paused && !stopped) {
        return Math.max(0, remainingMs - (performance.now() - lastTs));
      }
      return remainingMs;
    }
  };
}

function buildMistakePrompt(item) {
  if (!item) return 'Mock Question';
  if (item.type === 'fill_blanks') {
    const gap = '_'.repeat(Math.max(1, String(item.missing || '').length));
    return `${item.before || ''}${item.prefix || ''}${gap}${item.after || ''}`.trim();
  }
  return item.word || item.sentence || item.title || item.prompt || 'Mock Question';
}

export function renderScoreReport(container, report, { lang = 'uz', onDone }) {
  const proctorDisabled = report.proctorEnabled === false;
  const isClean = (report.proctorFlags || 0) === 0;
  const bannerClass = proctorDisabled ? 'banner-info' : (isClean ? 'banner-success' : 'banner-warn');
  const integrityText = proctorDisabled
    ? t(lang, 'reportIntegrityOff')
    : (isClean ? t(lang, 'reportIntegrityClean') : t(lang, 'reportIntegrityWarn'));
  const sub = report.subscores || { reading: 10, writing: 10, listening: 10, speaking: 10 };
  const integ = report.integrated || { literacy: 10, comprehension: 10, conversation: 10, production: 10 };

  const renderBar = (label, val, colorClass = '') => `
    <div class="subscore-row">
      <div class="subscore-name">${escapeHtml(label)}</div>
      <div class="progress-track">
        <div class="progress-fill ${colorClass}" style="width:${Math.round(((val - 10) / 150) * 100)}%"></div>
      </div>
      <div class="subscore-num">${val}</div>
    </div>
  `;

  container.innerHTML = `
    <div style="max-width:980px;margin:0 auto;">
      <div class="report-card">
        <div class="report-header">
          <div>
            <span class="tag tag-ai">${report.mode === 'full' ? 'Full Mock Exam' : 'Express Mock Exam'}</span>
            <h1 style="margin:8px 0 4px;font-size:24px;font-weight:800;">${escapeHtml(t(lang, 'reportTitle'))}</h1>
            <div style="color:var(--ink-muted);font-size:13px;">
              ${new Date(report.date).toLocaleString()} · IELTS ≈ <strong>${scoreToIelts(report.overall)}</strong> · CEFR <strong>${scoreToCefr(report.overall)}</strong>
            </div>
          </div>
          <div class="report-overall-box">
            <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--accent-hover);">Overall</div>
            <div class="report-overall-num">${report.overall}</div>
            <div style="font-size:12px;color:var(--ink-muted);font-weight:700;">out of 160</div>
          </div>
        </div>

        <div class="banner ${bannerClass}" style="margin-bottom:22px;">
          <div>
            <strong>${escapeHtml(integrityText)}</strong>
            ${!proctorDisabled && !isClean ? ` (${report.proctorFlags} ${escapeHtml(t(lang, 'proctorFlagCount'))})` : ''}
          </div>
          <span class="tag">${formatDurationBadge(report.totalDurationSec)}</span>
        </div>

        <div class="grid-2" style="margin-bottom:24px;">
          <div class="card" style="background:var(--bg);box-shadow:none;">
            <h3 class="card-title" style="margin-bottom:14px;">${escapeHtml(t(lang, 'coreSkills'))}</h3>
            <div class="subscore-list">
              ${renderBar('Reading', sub.reading, 'blue')}
              ${renderBar('Writing', sub.writing, 'amber')}
              ${renderBar('Listening', sub.listening, '')}
              ${renderBar('Speaking', sub.speaking, 'green')}
            </div>
          </div>
          <div class="card" style="background:var(--bg);box-shadow:none;">
            <h3 class="card-title" style="margin-bottom:14px;">${escapeHtml(t(lang, 'integratedSkills'))}</h3>
            <div class="subscore-list">
              ${renderBar('Production (W+S)', integ.production, 'amber')}
              ${renderBar('Literacy (R+W)', integ.literacy, 'blue')}
              ${renderBar('Comprehension (L+R)', integ.comprehension, '')}
              ${renderBar('Conversation (S+L)', integ.conversation, 'green')}
            </div>
          </div>
        </div>

        <details class="det-guide-details no-print" style="margin-bottom:22px;">
          <summary style="cursor:pointer;font-weight:800;font-size:14px;">ℹ️ ${escapeHtml(lang === 'uz' ? 'Baholash tizimi va rasmiy DET mezonlari' : 'Understand scoring & official DET rules')}</summary>
          <div style="margin-top:14px;">
            ${renderScoringGuideHtml(lang, { showFrequency: false })}
          </div>
        </details>

        <div class="no-print" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:26px;">
          <button type="button" id="rep-back" class="btn btn-primary">${escapeHtml(t(lang, 'backToDash'))}</button>
          <button type="button" id="rep-print" class="btn btn-secondary">🖨️ ${escapeHtml(t(lang, 'printReport'))}</button>
        </div>

        <h3 style="margin:0 0 14px;font-size:18px;font-weight:800;">${escapeHtml(t(lang, 'itemBreakdown'))}</h3>
        <div id="rep-items"></div>
      </div>
    </div>
  `;

  container.querySelector('#rep-print')?.addEventListener('click', () => window.print());
  container.querySelector('#rep-back')?.addEventListener('click', () => onDone?.());

  const itemsHost = container.querySelector('#rep-items');
  (report.items || []).forEach((entry, idx) => {
    const meta = getQuestionTypeMeta(entry.item.type);
    const detailsEl = document.createElement('details');
    detailsEl.style.cssText = 'border:1px solid var(--border);border-radius:14px;padding:14px 16px;margin-bottom:10px;background:var(--bg);';
    if (entry.result.aiFeedback || !entry.result.correct) {
      detailsEl.open = idx < 3;
    }
    detailsEl.innerHTML = `
      <summary style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:700;">
        <span>#${idx + 1} ${meta.icon} ${escapeHtml(meta.name)}</span>
        <span class="tag ${entry.result.detScore >= 120 ? 'tag-speaking' : entry.result.detScore >= 90 ? 'tag-writing' : 'tag-danger'}">${entry.result.detScore} / 160</span>
      </summary>
      <div class="det-item-fb-slot" style="margin-top:10px;"></div>
    `;
    const slot = detailsEl.querySelector('.det-item-fb-slot');
    slot.appendChild(renderFeedbackCard({ item: entry.item, result: entry.result, lang }));
    itemsHost.appendChild(detailsEl);
  });
}

export function launchMockExamFlow({ container, mainEl, topNavEl, mode = 'express', settings, onExit }) {
  const lang = settings.uiLang || 'uz';
  const sections = mode === 'full' ? FULL_SECTIONS : EXPRESS_SECTIONS;
  const blueprint = sections.flatMap((s) => s.tasks);
  const webcam = new WebcamMonitor();

  let testMicRec = null;
  let enableCam = Boolean(settings.enableWebcam);
  let enableProctor = Boolean(settings.enableProctor);
  let enteredFullscreen = Boolean(document.fullscreenElement);

  const cleanupSetupHardware = () => {
    stopSpeaking();
    if (testMicRec?.isRecording) {
      testMicRec.abort();
      testMicRec = null;
    }
    webcam.stop();
  };
  let activeCleanup = () => {
    cleanupSetupHardware();
    topNavEl?.classList.remove('hidden');
    mainEl?.classList.remove('arena-mode');
  };

  // Show clean authentic Welcome Screen immediately inside full-screen shell
  topNavEl?.classList.add('hidden');
  mainEl?.classList.add('arena-mode');

  const welcomeTitle = mode === 'full'
    ? 'Get a free unofficial score estimate in 45 minutes'
    : 'Get a quick unofficial score estimate in 15 minutes';

  container.innerHTML = `
    <div class="det-rs-shell">
      <header class="det-rs-header det-mock-header-plain">
        <div class="det-rs-header-inner">
          <div></div>
          <div class="det-rs-header-actions">
            <button type="button" id="chk-cancel" class="det-rs-icon-btn" title="${escapeHtml(t(lang, 'cancel'))}" aria-label="Exit">${CLOSE_X_SVG}</button>
          </div>
        </div>
      </header>
      <main class="det-mock-welcome-stage">
        <div class="det-mock-welcome-inner">
          <div style="margin-bottom:24px;">${getHeroLaptopSvg()}</div>
          <h1 class="det-mock-welcome-title">${escapeHtml(welcomeTitle)}</h1>
          <details class="det-mock-hw-details">
            <summary>${lang === 'uz' ? '🔊 Dinamik, mikrofon, kamera va proctor tekshiruvi' : '🔊 Audio, Mic, Camera & Proctor Setup'}</summary>
            <div class="det-mock-hw-body">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" id="chk-speaker" class="btn btn-secondary btn-sm">🔊 ${escapeHtml(t(lang, 'testSpeaker'))}</button>
                <button type="button" id="chk-mic" class="btn btn-secondary btn-sm">🎙️ ${escapeHtml(t(lang, 'testMic'))}</button>
              </div>
              <div id="chk-speaker-msg" style="font-size:12px;color:#777;"></div>
              <div class="mic-meter-wrap" style="margin:4px 0;"><div id="chk-mic-fill" class="mic-meter-fill"></div></div>
              <div id="chk-mic-msg" style="font-size:12px;color:#777;"></div>
              <video id="chk-video" muted playsinline class="det-mock-hw-video ${enableCam ? '' : 'hidden'}"></video>
              <label class="det-mock-hw-check">
                <input type="checkbox" id="chk-cam-toggle" ${enableCam ? 'checked' : ''} />
                <span>${escapeHtml(t(lang, 'enableWebcamMock'))}</span>
              </label>
              <label class="det-mock-hw-check">
                <input type="checkbox" id="chk-proctor-toggle" ${enableProctor ? 'checked' : ''} />
                <span>${escapeHtml(t(lang, 'enableProctorMock'))}</span>
              </label>
            </div>
          </details>
        </div>
      </main>
      <div class="det-fb-submit-bar">
        <div class="det-fb-submit-inner">
          <button type="button" id="chk-start" class="det-btn-blue">CONTINUE</button>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#chk-speaker').addEventListener('click', () => {
    const spkMsg = container.querySelector('#chk-speaker-msg');
    unlockSpeech();
    if (spkMsg) {
      spkMsg.style.color = '#777777';
      spkMsg.textContent = lang === 'uz' ? '⏳ Ovoz tekshirilmoqda...' : '⏳ Playing test clip...';
    }
    speakText('Audio check complete. Good luck on your Duolingo English Test simulation.', {
      rate: settings.ttsRate || 1.0,
      voiceName: settings.ttsVoice || '',
      onStart: () => {
        if (spkMsg) {
          spkMsg.style.color = '#187A38';
          spkMsg.textContent = lang === 'uz' ? '🔊 Ovoz eshitilmoqda...' : '🔊 Playing...';
        }
      },
      onEnd: () => {
        if (spkMsg) {
          spkMsg.style.color = '#187A38';
          spkMsg.textContent = lang === 'uz' ? '✓ Dinamik ishlayapti!' : '✓ Speaker OK!';
        }
      },
      onError: () => {
        if (spkMsg) {
          spkMsg.style.color = '#EA2B2B';
          spkMsg.textContent = lang === 'uz' ? '✕ Brauzer ovozini yoqib bo‘lmadi.' : '✕ Browser audio blocked/unavailable.';
        }
      }
    });
  });

  container.querySelector('#chk-mic').addEventListener('click', async () => {
    const msgEl = container.querySelector('#chk-mic-msg');
    const fillEl = container.querySelector('#chk-mic-fill');
    if (testMicRec?.isRecording) {
      testMicRec.abort();
      testMicRec = null;
      fillEl.style.width = '0%';
      return;
    }
    try {
      testMicRec = new AudioRecorder();
      await testMicRec.start({
        onLevel: (lvl) => { fillEl.style.width = `${lvl}%`; }
      });
      msgEl.style.color = '#187A38';
      msgEl.textContent = t(lang, 'micWorking');
    } catch (err) {
      msgEl.style.color = '#EA2B2B';
      msgEl.textContent = `${t(lang, 'micBlocked')} (${err?.message || ''})`;
    }
  });

  const videoEl = container.querySelector('#chk-video');
  const camToggle = container.querySelector('#chk-cam-toggle');
  const syncCam = async () => {
    enableCam = camToggle.checked;
    if (enableCam) {
      try {
        videoEl?.classList.remove('hidden');
        await webcam.attach(videoEl);
      } catch {
        enableCam = false;
        camToggle.checked = false;
        videoEl?.classList.add('hidden');
      }
    } else {
      webcam.stop();
      if (videoEl) {
        videoEl.srcObject = null;
        videoEl.classList.add('hidden');
      }
    }
  };
  camToggle.addEventListener('change', syncCam);
  if (enableCam) syncCam();

  container.querySelector('#chk-proctor-toggle').addEventListener('change', (e) => {
    enableProctor = e.target.checked;
  });

  container.querySelector('#chk-cancel').addEventListener('click', () => {
    activeCleanup();
    onExit?.();
  });

  const startBtn = container.querySelector('#chk-start');
  let welcomeStarting = false;
  startBtn.addEventListener('click', () => {
    if (welcomeStarting) return;
    welcomeStarting = true;
    stopSpeaking();
    unlockSpeech();
    if (testMicRec?.isRecording) {
      testMicRec.abort();
      testMicRec = null;
    }
    enableProctor = container.querySelector('#chk-proctor-toggle').checked;
    startBtn.disabled = true;
    startBtn.innerHTML = DOTS_HTML;
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().then(() => {
        enteredFullscreen = true;
      }).catch(() => {});
    }
    setTimeout(() => startExamSession(), 220);
  });

  // ==========================================================
  // ACTIVE 8-SECTION EXAM SESSION
  // ==========================================================
  function startExamSession() {
    const examStartedAt = Date.now();
    const usedIds = new Set();
    const collectedResponses = [];
    const flatTasks = [];
    sections.forEach((sec, sIdx) => {
      sec.tasks.forEach((qType, idxInSec) => {
        flatTasks.push({ secIdx: sIdx, idxInSec, qType });
      });
    });

    const rsCount = blueprint.filter((typeId) => typeId === 'read_select').length;
    const realTarget = Math.random() < 0.5 ? Math.floor(rsCount / 2) : Math.ceil(rsCount / 2);
    const readSelectPolarities = [
      ...new Array(realTarget).fill(true),
      ...new Array(Math.max(0, rsCount - realTarget)).fill(false)
    ];
    for (let i = readSelectPolarities.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [readSelectPolarities[i], readSelectPolarities[j]] = [readSelectPolarities[j], readSelectPolarities[i]];
    }
    let rsCursor = 0;

    let currentSecIdx = 0;
    let currentTaskIdx = 0;
    let currentDifficulty = 3;
    let proctorFlags = 0;
    let lastFlagAt = 0;
    let sessionEnded = false;
    let tornDown = false;
    let prefetchedNext = null;
    let activeTaskTimer = null;
    let activeTaskCleanup = () => {};
    let transitionTimer = null;

    container.innerHTML = `
      <div class="det-rs-shell">
        <header class="det-rs-header">
          <div class="det-rs-header-inner">
            <div class="det-rs-timer-group">
              <span class="det-rs-timer-clock" aria-hidden="true">${CLOCK_SVG}</span>
              <span id="mock-timer-val" class="det-rs-timer-val">0:15</span>
              <span id="mock-timer-sub" class="det-rs-timer-sub"></span>
            </div>
            <div class="det-rs-header-actions">
              <button type="button" id="mock-quit" class="det-rs-icon-btn" title="${escapeHtml(t(lang, 'cancel'))}" aria-label="Exit">${CLOSE_X_SVG}</button>
            </div>
          </div>
          <div class="det-timer-bar-track"><div id="mock-timer-bar" class="det-timer-bar-fill"></div></div>
        </header>
        <div id="mock-stage" class="det-mock-stage"></div>
        <div id="mock-foot" class="det-fb-submit-bar hidden">
          <div class="det-fb-submit-inner" id="mock-foot-inner"></div>
        </div>
        <div id="mock-modal-wrap" class="det-ir-modal-backdrop hidden"></div>
      </div>
      ${enableCam ? `
        <div class="webcam-pip">
          <video id="ar-webcam" muted playsinline></video>
          <div class="webcam-pip-label"><span>PROCTOR</span><span>● REC</span></div>
        </div>
      ` : ''}
    `;

    if (enableCam) {
      const arVid = container.querySelector('#ar-webcam');
      if (arVid && webcam.stream) {
        arVid.srcObject = webcam.stream;
        arVid.play().catch(() => {});
      }
    }

    const timerValEl = container.querySelector('#mock-timer-val');
    const timerSubEl = container.querySelector('#mock-timer-sub');
    const timerBarEl = container.querySelector('#mock-timer-bar');
    const stageEl = container.querySelector('#mock-stage');
    const footEl = container.querySelector('#mock-foot');
    const footInnerEl = container.querySelector('#mock-foot-inner');
    const modalWrapEl = container.querySelector('#mock-modal-wrap');

    const setHeaderTimerUi = ({ displaySec, pct, isWarn, isUrgent }) => {
      if (timerValEl) {
        const nextText = formatShortClock(displaySec);
        if (timerValEl.textContent !== nextText) timerValEl.textContent = nextText;
        timerValEl.classList.toggle('urgent', Boolean(isUrgent));
      }
      if (timerBarEl) {
        timerBarEl.style.width = `${Math.max(0, Math.min(100, pct)).toFixed(2)}%`;
        timerBarEl.classList.toggle('warn', Boolean(isWarn));
        timerBarEl.classList.toggle('urgent', Boolean(isUrgent));
      }
    };

    const setHeaderSubLabel = (line1 = '', line2 = '') => {
      if (!timerSubEl) return;
      if (!line1) {
        timerSubEl.innerHTML = '';
        return;
      }
      if (line2) {
        timerSubEl.innerHTML = `<span>${escapeHtml(line1)}</span><span>${escapeHtml(line2)}</span>`;
      } else {
        timerSubEl.innerHTML = `<span class="det-mock-sub-single">${escapeHtml(line1)}</span>`;
      }
    };

    const stopCurrentTask = () => {
      if (transitionTimer) { clearTimeout(transitionTimer); transitionTimer = null; }
      if (activeTaskTimer) { activeTaskTimer.stop?.(); activeTaskTimer = null; }
      try { activeTaskCleanup(); } catch {}
      activeTaskCleanup = () => {};
      stopSpeaking();
      modalWrapEl.classList.add('hidden');
      modalWrapEl.innerHTML = '';
    };

    const recordProctorFlag = () => {
      if (sessionEnded || !enableProctor) return;
      const now = Date.now();
      if (now - lastFlagAt < 1500) return;
      lastFlagAt = now;
      proctorFlags += 1;
    };
    const onVisibilityChange = () => { if (document.hidden) recordProctorFlag(); };
    const onWindowBlur = () => { recordProctorFlag(); };
    const onFullscreenChange = () => {
      if (document.fullscreenElement) enteredFullscreen = true;
      else if (enteredFullscreen) recordProctorFlag();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);

    const tearDownArena = () => {
      if (tornDown) return;
      tornDown = true;
      sessionEnded = true;
      stopCurrentTask();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      webcam.stop();
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    };

    activeCleanup = () => {
      tearDownArena();
      topNavEl?.classList.remove('hidden');
      mainEl?.classList.remove('arena-mode');
    };

    container.querySelector('#mock-quit').addEventListener('click', () => {
      activeCleanup();
      onExit?.();
    });

    const prefetchTaskItem = (taskIdx, diff) => {
      if (taskIdx >= flatTasks.length) {
        prefetchedNext = null;
        return;
      }
      const qType = flatTasks[taskIdx].qType;
      const meta = getQuestionTypeMeta(qType);
      if (settings.apiKey && settings.useAiGeneration && meta.aiGeneratable) {
        prefetchedNext = {
          index: taskIdx,
          difficulty: diff,
          promise: generateQuestion({
            apiKey: settings.apiKey,
            model: settings.model,
            type: qType,
            difficulty: diff,
            recentPrompts: qType === 'read_select' ? getRecentReadSelectWords().slice(-30) : []
          }).catch(() => null)
        };
      } else {
        prefetchedNext = null;
      }
    };

    const pickItemForTask = async (taskIdx, qType) => {
      let item = null;
      if (prefetchedNext && prefetchedNext.index === taskIdx && prefetchedNext.difficulty === currentDifficulty) {
        item = await prefetchedNext.promise;
      }
      if (!item) {
        const seenIds = getSeenIds(qType);
        const pickOpts = qType === 'read_select'
          ? { seenIds, preferReal: readSelectPolarities[rsCursor] }
          : { seenIds };
        item = pickQuestionFromBank(qType, currentDifficulty, usedIds, pickOpts);
      }
      if (qType === 'read_select') rsCursor += 1;
      usedIds.add(item.id);
      if (!item.isAiGenerated) {
        const maxKeep = Math.max(1, getBankCapacity(qType) - 1);
        markSeenIds(qType, [item.id], maxKeep);
      }
      if (qType === 'read_select' && item.word) {
        recordRecentReadSelectWords([item.word]);
      }
      prefetchTaskItem(taskIdx + 1, currentDifficulty);
      return item;
    };

    const showButtonDots = (btn) => {
      if (!btn) return;
      btn.disabled = true;
      btn.innerHTML = DOTS_HTML;
    };

    const showTimesUpOverlay = () => {
      const existing = stageEl.querySelector('.det-timesup-pill');
      if (existing) existing.remove();
      const pill = document.createElement('div');
      pill.className = 'det-timesup-pill';
      pill.innerHTML = '<span class="det-timesup-icon">✓</span><span>Time’s up. Saved!</span>';
      stageEl.appendChild(pill);
    };

    const recordAndAdvance = async (item, answer, { delayMs = 0, showTimesUp = false } = {}) => {
      if (sessionEnded) return;
      stopCurrentTask();

      if (showTimesUp) {
        showTimesUpOverlay();
      }

      if (['read_select', 'fill_blanks', 'read_complete', 'listen_type', 'interactive_reading'].includes(item.type)) {
        const quickRes = await gradeAnyItem({ item, answer, settings });
        currentDifficulty = nextAdaptiveDifficulty(currentDifficulty, quickRes.pctScore);
        collectedResponses.push({ item, answer, preGraded: quickRes });
      } else {
        collectedResponses.push({ item, answer, preGraded: null });
      }

      const proceed = () => {
        if (sessionEnded) return;
        currentTaskIdx += 1;
        if (currentTaskIdx >= flatTasks.length) {
          finishAndGradeExam();
          return;
        }
        const nextTask = flatTasks[currentTaskIdx];
        if (nextTask.secIdx !== currentSecIdx) {
          currentSecIdx = nextTask.secIdx;
          renderSectionIntro(currentSecIdx);
        } else {
          loadTask(currentTaskIdx);
        }
      };

      if (delayMs > 0) {
        transitionTimer = setTimeout(proceed, delayMs);
      } else {
        proceed();
      }
    };

    // ----------------------------------------------------------
    // SECTION INTRO SCREEN (SECTION 1..8)
    // ----------------------------------------------------------
    const renderSectionIntro = (secIdx) => {
      if (sessionEnded) return;
      stopCurrentTask();
      const sec = sections[secIdx];
      setHeaderSubLabel('');
      footEl.classList.remove('hidden');
      footInnerEl.innerHTML = '<button type="button" id="sec-continue" class="det-btn-blue">CONTINUE</button>';

      const segWidthPct = 100 / sections.length;
      const pointerLeftPct = segWidthPct * secIdx + segWidthPct / 2;

      stageEl.className = 'det-mock-stage centered';
      stageEl.innerHTML = `
        <div class="det-sec-intro">
          <div class="det-sec-progress-wrap">
            <div class="det-sec-badge-anchor" style="left:${pointerLeftPct.toFixed(2)}%;">
              <span class="det-sec-badge">SECTION ${sec.sectionNum}</span>
            </div>
            <div class="det-sec-segments">
              ${sections.map((_, i) => `
                <div class="det-sec-seg ${i < secIdx ? 'done' : i === secIdx ? 'current' : ''}"></div>
              `).join('')}
            </div>
          </div>

          <h2 class="det-sec-title">${escapeHtml(sec.title)}</h2>
          ${sec.subtitle ? `<p class="det-sec-subtitle">${escapeHtml(sec.subtitle)}</p>` : ''}

          <div class="det-sec-stats-card">
            <div class="det-sec-stat">
              <div class="det-sec-stat-label">${escapeHtml(sec.stat1Label)}</div>
              <div class="det-sec-stat-val">${escapeHtml(sec.stat1Value)}</div>
            </div>
            <div class="det-sec-stat-divider"></div>
            <div class="det-sec-stat">
              <div class="det-sec-stat-label">${escapeHtml(sec.stat2Label)}</div>
              <div class="det-sec-stat-val">${escapeHtml(sec.stat2Value)}</div>
            </div>
          </div>
        </div>
      `;

      let moving = false;
      const go = () => {
        if (moving || sessionEnded) return;
        moving = true;
        unlockSpeech();
        const btn = footInnerEl.querySelector('#sec-continue');
        showButtonDots(btn);
        if (activeTaskTimer) { activeTaskTimer.stop(); activeTaskTimer = null; }
        transitionTimer = setTimeout(() => {
          if (!sessionEnded) loadTask(currentTaskIdx);
        }, 160);
      };

      footInnerEl.querySelector('#sec-continue')?.addEventListener('click', go);
      activeTaskTimer = createMockTimer({
        totalSec: 15,
        urgentSec: 3,
        onTick: setHeaderTimerUi,
        onExpire: go
      });
    };

    // ----------------------------------------------------------
    // TASK ROUTER
    // ----------------------------------------------------------
    const loadTask = async (taskIdx) => {
      if (sessionEnded) return;
      stopCurrentTask();
      const { qType } = flatTasks[taskIdx];
      const item = await pickItemForTask(taskIdx, qType);
      if (sessionEnded) return;

      if (qType === 'read_select') renderMockReadSelect(item);
      else if (qType === 'fill_blanks') renderMockFillBlanks(item);
      else if (qType === 'listen_type') renderMockListenType(item);
      else if (qType === 'read_complete') renderMockReadComplete(item);
      else if (qType === 'interactive_reading') renderMockInteractiveReading(item);
      else if (qType === 'interactive_listening') renderMockInteractiveListening(item);
      else if (qType === 'write_photo') renderMockWritePhoto(item);
      else if (qType === 'interactive_writing') renderMockInteractiveWriting(item);
      else if (qType === 'speak_photo' || qType === 'read_then_speak') renderMockSpeakPhotoOrReadThenSpeak(item);
      else if (qType === 'interactive_speaking') renderMockInteractiveSpeaking(item);
      else if (qType === 'writing_sample') renderMockWritingSample(item);
      else if (qType === 'speaking_sample') renderMockSpeakingSample(item);
    };

    // ----------------------------------------------------------
    // 1. READ AND SELECT (5s, silent Yes/No dots)
    // ----------------------------------------------------------
    function renderMockReadSelect(item) {
      setHeaderSubLabel('for this', 'question');
      footEl.classList.add('hidden');
      stageEl.className = 'det-mock-stage centered';
      stageEl.innerHTML = `
        <div class="det-rs-wrap">
          <h3 class="det-rs-prompt">Is this a real English word?</h3>
          <div class="det-rs-word">${escapeHtml(item.word)}</div>
          <div class="det-rs-grid">
            <button type="button" class="det-rs-card" data-rs="true" aria-label="Yes">
              <svg width="38" height="38" viewBox="0 0 36 36" fill="none"><path d="M7.5 18.5L14.5 25.5L28.5 10.5" stroke="#1CB0F6" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span class="det-rs-label">Yes</span>
            </button>
            <button type="button" class="det-rs-card" data-rs="false" aria-label="No">
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none"><path d="M9.5 9.5L26.5 26.5M26.5 9.5L9.5 26.5" stroke="#1CB0F6" stroke-width="4.8" stroke-linecap="round"/></svg>
              <span class="det-rs-label">No</span>
            </button>
          </div>
        </div>
      `;

      let done = false;
      const submit = (val) => {
        if (done || sessionEnded) return;
        done = true;
        const btns = stageEl.querySelectorAll('[data-rs]');
        btns.forEach((b) => {
          b.disabled = true;
          if (val !== null && (b.dataset.rs === 'true') === val) {
            b.innerHTML = DOTS_HTML;
          }
        });
        recordAndAdvance(item, val, { delayMs: val === null ? 0 : 180 });
      };

      stageEl.querySelectorAll('[data-rs]').forEach((b) => {
        b.addEventListener('click', () => submit(b.dataset.rs === 'true'));
      });

      const onKey = (e) => {
        if (done) return;
        const k = e.key.toLowerCase();
        if (k === 'y' || e.key === 'ArrowLeft') { e.preventDefault(); submit(true); }
        else if (k === 'n' || e.key === 'ArrowRight') { e.preventDefault(); submit(false); }
      };
      document.addEventListener('keydown', onKey);
      activeTaskCleanup = () => document.removeEventListener('keydown', onKey);

      activeTaskTimer = createMockTimer({
        totalSec: 5,
        urgentSec: 1,
        onTick: setHeaderTimerUi,
        onExpire: () => submit(null)
      });
    }

    // ----------------------------------------------------------
    // 2. FILL IN THE BLANKS (20s + sticky SUBMIT)
    // ----------------------------------------------------------
    function renderMockFillBlanks(item) {
      setHeaderSubLabel('for this', 'question');
      footEl.classList.remove('hidden');
      footInnerEl.innerHTML = '<button type="button" id="mock-fb-submit" class="det-btn-blue" disabled>SUBMIT</button>';
      const submitBtn = footInnerEl.querySelector('#mock-fb-submit');

      stageEl.className = 'det-mock-stage';
      stageEl.innerHTML = '<div id="mock-fb-mount" style="width:100%;"></div>';
      const mountEl = stageEl.querySelector('#mock-fb-mount');

      let done = false;
      const submit = () => {
        if (done || sessionEnded) return;
        done = true;
        showButtonDots(submitBtn);
        const ans = renderer.getAnswer();
        recordAndAdvance(item, ans, { delayMs: 140 });
      };

      const renderer = mountQuestionRenderer(mountEl, item, {
        settings,
        lang,
        onSubmitReady: (ready) => { if (!done && submitBtn) submitBtn.disabled = !ready; },
        onEnterSubmit: () => { if (!done && submitBtn && !submitBtn.disabled) submit(); }
      });
      activeTaskCleanup = () => renderer.cleanup();
      submitBtn.addEventListener('click', submit);

      activeTaskTimer = createMockTimer({
        totalSec: 20,
        urgentSec: 3,
        onTick: setHeaderTimerUi,
        onExpire: submit
      });
    }

    // ----------------------------------------------------------
    // 3a. LISTEN AND TYPE (60s, big blue square speaker + REPLAYS LEFT)
    // ----------------------------------------------------------
    function renderMockListenType(item) {
      setHeaderSubLabel('for this', 'question');
      footEl.classList.remove('hidden');
      footInnerEl.innerHTML = '<button type="button" id="mock-lt-submit" class="det-btn-blue" disabled>SUBMIT</button>';
      const submitBtn = footInnerEl.querySelector('#mock-lt-submit');

      let replaysLeft = 3;
      let isPlaying = false;
      let disposed = false;

      stageEl.className = 'det-mock-stage';
      stageEl.innerHTML = `
        <div class="det-mock-lt-wrap">
          <h3 class="det-rs-prompt" style="margin-bottom:28px;">Type what you hear</h3>
          <button type="button" id="mock-lt-play" class="det-mock-lt-speaker" aria-label="Play audio">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
              <path d="M5 9.5H8.5L13.5 5V19L8.5 14.5H5V9.5Z" fill="#FFFFFF"/>
              <path d="M16.5 8.5C18.2 10.2 18.2 13.8 16.5 15.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M19 6C21.8 9 21.8 15 19 18" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
          </button>
          <div class="det-mock-replays-pill" id="mock-lt-pill">REPLAYS LEFT: ${replaysLeft}</div>
          <textarea id="mock-lt-input" class="det-mock-textarea" placeholder="Your response"></textarea>
        </div>
      `;

      const playBtn = stageEl.querySelector('#mock-lt-play');
      const pillEl = stageEl.querySelector('#mock-lt-pill');
      const textarea = stageEl.querySelector('#mock-lt-input');

      const syncAudioUi = () => {
        if (disposed) return;
        pillEl.textContent = `REPLAYS LEFT: ${replaysLeft}`;
        playBtn.disabled = replaysLeft <= 0 || isPlaying;
        playBtn.classList.toggle('playing', isPlaying);
      };

      const playClip = () => {
        if (disposed || replaysLeft <= 0 || isPlaying) return;
        let consumed = false;
        isPlaying = true;
        syncAudioUi();
        speakText(item.sentence, {
          rate: settings.ttsRate || 1.0,
          voiceName: settings.ttsVoice || '',
          onStart: () => {
            if (disposed) return;
            if (!consumed) { consumed = true; replaysLeft = Math.max(0, replaysLeft - 1); }
            syncAudioUi();
          },
          onEnd: () => {
            if (disposed) return;
            isPlaying = false;
            syncAudioUi();
          },
          onError: () => {
            if (disposed) return;
            isPlaying = false;
            syncAudioUi();
          }
        });
      };

      playBtn.addEventListener('click', () => { unlockSpeech(); playClip(); });
      textarea.addEventListener('input', () => {
        submitBtn.disabled = !textarea.value.trim();
      });

      const autoTimer = setTimeout(playClip, 180);
      const focusTimer = setTimeout(() => { if (!disposed) textarea.focus(); }, 60);

      let done = false;
      const submit = (timedOut = false) => {
        if (done || sessionEnded) return;
        done = true;
        disposed = true;
        showButtonDots(submitBtn);
        recordAndAdvance(item, textarea.value, { delayMs: timedOut ? 650 : 140, showTimesUp: timedOut });
      };

      submitBtn.addEventListener('click', () => submit(false));
      activeTaskCleanup = () => {
        disposed = true;
        clearTimeout(autoTimer);
        clearTimeout(focusTimer);
      };
      activeTaskTimer = createMockTimer({
        totalSec: 60,
        urgentSec: 10,
        onTick: setHeaderTimerUi,
        onExpire: () => submit(true)
      });
    }

    // ----------------------------------------------------------
    // 3b. READ AND COMPLETE (180s + sticky SUBMIT)
    // ----------------------------------------------------------
    function renderMockReadComplete(item) {
      setHeaderSubLabel('for this', 'question');
      footEl.classList.remove('hidden');
      footInnerEl.innerHTML = '<button type="button" id="mock-rc-submit" class="det-btn-blue" disabled>SUBMIT</button>';
      const submitBtn = footInnerEl.querySelector('#mock-rc-submit');

      stageEl.className = 'det-mock-stage';
      stageEl.innerHTML = '<div id="mock-rc-mount" style="width:100%;"></div>';
      const mountEl = stageEl.querySelector('#mock-rc-mount');

      let done = false;
      const submit = (timedOut = false) => {
        if (done || sessionEnded) return;
        done = true;
        showButtonDots(submitBtn);
        const ans = renderer.getAnswer();
        recordAndAdvance(item, ans, { delayMs: timedOut ? 650 : 140, showTimesUp: timedOut });
      };

      const renderer = mountQuestionRenderer(mountEl, item, {
        settings,
        lang,
        onSubmitReady: (hasAny) => { if (!done && submitBtn) submitBtn.disabled = !hasAny; }
      });
      activeTaskCleanup = () => renderer.cleanup();
      submitBtn.addEventListener('click', () => submit(false));

      activeTaskTimer = createMockTimer({
        totalSec: 180,
        urgentSec: 15,
        onTick: setHeaderTimerUi,
        onExpire: () => submit(true)
      });
    }

    // ----------------------------------------------------------
    // 4. INTERACTIVE READING (480s, 6 stages matching mobile DET UI)
    // ----------------------------------------------------------
    function renderMockInteractiveReading(item) {
      let stageIdx = 0; // 0..5
      const answers = {
        stage1: new Array((item.stage1?.blanks || []).length).fill(''),
        stage2: '',
        stage3a: undefined,
        stage3b: undefined,
        stage4: '',
        stage5: ''
      };
      let stageCleanup = () => {};
      let submitted = false;

      const syncSub = () => {
        const rem = 6 - stageIdx;
        if (rem > 1) setHeaderSubLabel(`for ${rem}`, 'questions');
        else setHeaderSubLabel('for this', 'question');
      };

      const openPassageModal = () => {
        const fullSentences = item.fullSentences || [];
        const chunks = [];
        for (let i = 0; i < fullSentences.length; i += 3) {
          chunks.push(fullSentences.slice(i, i + 3).join(' '));
        }
        modalWrapEl.classList.remove('hidden');
        modalWrapEl.innerHTML = `
          <div class="det-ir-modal" role="dialog" aria-modal="true" aria-label="Passage">
            <div class="det-ir-modal-head">
              <h3 class="det-ir-modal-title">${escapeHtml(item.title || 'Passage')}</h3>
              <button type="button" id="mock-ir-modal-x" class="det-rs-icon-btn" aria-label="Close">✕</button>
            </div>
            <div class="det-ir-modal-body">
              ${chunks.map((p) => `<p style="margin:0 0 14px;">${escapeHtml(p)}</p>`).join('')}
            </div>
            <div class="det-ir-modal-foot">
              <button type="button" id="mock-ir-modal-close" class="det-btn-blue">CLOSE</button>
            </div>
          </div>
        `;
        const close = () => {
          modalWrapEl.classList.add('hidden');
          modalWrapEl.innerHTML = '';
        };
        modalWrapEl.querySelector('#mock-ir-modal-x')?.addEventListener('click', close);
        modalWrapEl.querySelector('#mock-ir-modal-close')?.addEventListener('click', close);
        modalWrapEl.onclick = (e) => { if (e.target === modalWrapEl) close(); };
      };

      const chevDownSvg = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M5.5 7.5L10 12L14.5 7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

      const renderStage = () => {
        if (sessionEnded || submitted) return;
        stageCleanup();
        stageCleanup = () => {};
        syncSub();
        footEl.classList.remove('hidden');
        footInnerEl.innerHTML = '<button type="button" id="mock-ir-submit" class="det-btn-blue" disabled>SUBMIT</button>';
        const submitBtn = footInnerEl.querySelector('#mock-ir-submit');

        const nextOrFinish = (timedOut = false) => {
          if (submitted || sessionEnded) return;
          if (timedOut || stageIdx >= 5) {
            submitted = true;
            showButtonDots(submitBtn);
            recordAndAdvance(item, answers, { delayMs: timedOut ? 650 : 180, showTimesUp: timedOut });
            return;
          }
          showButtonDots(submitBtn);
          transitionTimer = setTimeout(() => {
            if (!sessionEnded && !submitted) {
              stageIdx += 1;
              renderStage();
            }
          }, 120);
        };
        submitBtn.addEventListener('click', () => nextOrFinish(false));

        stageEl.className = 'det-mock-stage';

        // Stage 0: Select the best option for each missing word
        if (stageIdx === 0) {
          const parts = item.stage1?.paragraphParts || [];
          const blanks = item.stage1?.blanks || [];
          let openIdx = -1;

          const passageHtml = parts.map((txt, idx) => {
            let html = `<span>${escapeHtml(txt)}</span>`;
            if (idx < blanks.length) {
              const b = blanks[idx];
              const cur = answers.stage1[idx];
              html += `
                <span class="det-ir-select-wrap" data-ir-wrap="${idx}">
                  <button type="button" class="det-ir-select-btn ${cur ? 'filled' : ''}" data-ir-btn="${idx}">
                    <span class="det-ir-select-left">
                      <span class="det-ir-num">${idx + 1}</span>
                      <span data-ir-lbl="${idx}">${escapeHtml(cur || 'Select a word')}</span>
                    </span>
                    <span class="det-ir-chev">${chevDownSvg}</span>
                  </button>
                  <div class="det-ir-menu hidden" data-ir-menu="${idx}">
                    ${(b.options || []).map((opt) => `
                      <button type="button" class="det-ir-menu-item ${cur === opt ? 'picked' : ''}" data-ir-pick="${idx}" data-val="${escapeHtml(opt)}">${escapeHtml(opt)}</button>
                    `).join('')}
                  </div>
                </span>
              `;
            }
            return html;
          }).join('');

          stageEl.innerHTML = `
            <div class="det-fb-wrap">
              <h3 class="det-fb-prompt">Select the best option for each missing word</h3>
              <div class="det-ir-passage">${passageHtml}</div>
            </div>
          `;
          submitBtn.disabled = !answers.stage1.every(Boolean);

          const closeMenus = () => {
            openIdx = -1;
            stageEl.querySelectorAll('.det-ir-menu').forEach((m) => m.classList.add('hidden'));
            stageEl.querySelectorAll('.det-ir-select-btn').forEach((b) => b.classList.remove('open'));
          };
          const docClick = (e) => { if (!e.target.closest?.('.det-ir-select-wrap')) closeMenus(); };
          document.addEventListener('click', docClick);
          stageCleanup = () => document.removeEventListener('click', docClick);

          stageEl.querySelectorAll('[data-ir-btn]').forEach((btn) => {
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const bIdx = Number(btn.dataset.irBtn);
              const wasOpen = openIdx === bIdx;
              closeMenus();
              if (!wasOpen) {
                openIdx = bIdx;
                const menu = stageEl.querySelector(`[data-ir-menu="${bIdx}"]`);
                const rect = btn.getBoundingClientRect();
                menu?.classList.toggle('open-up', window.innerHeight - rect.bottom < 250);
                if (menu) {
                  const overflowsRight = rect.left + 220 > window.innerWidth - 12;
                  menu.style.left = overflowsRight ? 'auto' : '0';
                  menu.style.right = overflowsRight ? '0' : 'auto';
                }
                btn.classList.add('open');
                menu?.classList.remove('hidden');
              }
            });
          });

          stageEl.querySelectorAll('[data-ir-pick]').forEach((optBtn) => {
            optBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              const bIdx = Number(optBtn.dataset.irPick);
              const val = optBtn.dataset.val;
              answers.stage1[bIdx] = val;
              const btn = stageEl.querySelector(`[data-ir-btn="${bIdx}"]`);
              const lbl = stageEl.querySelector(`[data-ir-lbl="${bIdx}"]`);
              if (lbl) lbl.textContent = val;
              btn?.classList.add('filled');
              stageEl.querySelectorAll(`[data-ir-pick="${bIdx}"]`).forEach((m) => m.classList.toggle('picked', m.dataset.val === val));
              closeMenus();
              submitBtn.disabled = !answers.stage1.every(Boolean);
            });
          });
        }

        // Stage 1: Select the best sentence to fill the gap
        else if (stageIdx === 1) {
          stageEl.innerHTML = `
            <div class="det-fb-wrap">
              <div class="det-ir-passage" style="margin-bottom:20px;">
                <p style="margin:0 0 12px;">${escapeHtml(item.stage2?.before || '')}</p>
                <div id="mock-ir-slot" class="det-ir-gap-box ${answers.stage2 ? 'filled' : ''}">${escapeHtml(answers.stage2 || 'Select a sentence')}</div>
                <p style="margin:12px 0 0;">${escapeHtml(item.stage2?.after || '')}</p>
              </div>
              <div class="det-ir-options-list">
                ${(item.stage2?.options || []).map((opt, idx) => `
                  <button type="button" class="det-ir-option-card ${answers.stage2 === opt ? 'selected' : ''}" data-opt="${idx}">${escapeHtml(opt)}</button>
                `).join('')}
              </div>
            </div>
          `;
          submitBtn.disabled = !answers.stage2;
          stageEl.querySelectorAll('[data-opt]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const opt = item.stage2.options[Number(btn.dataset.opt)];
              answers.stage2 = opt;
              const slotEl = stageEl.querySelector('#mock-ir-slot');
              if (slotEl) { slotEl.textContent = opt; slotEl.classList.add('filled'); }
              stageEl.querySelectorAll('[data-opt]').forEach((b) => b.classList.toggle('selected', b === btn));
              submitBtn.disabled = false;
            });
          });
        }

        // Stages 2 & 3: Highlight text in the passage to answer the question below
        else if (stageIdx === 2 || stageIdx === 3) {
          const key = stageIdx === 2 ? 'stage3a' : 'stage3b';
          const qObj = item[key];
          const sentences = item.fullSentences || [];
          const pickedText = answers[key] !== undefined ? (sentences[answers[key]] || '') : '';

          stageEl.innerHTML = `
            <div class="det-fb-wrap">
              <h3 class="det-fb-prompt" style="margin-bottom:8px;">Highlight text in the passage to answer the question below</h3>
              <div style="font-size:16px;font-weight:800;color:#3C3C3C;margin-bottom:14px;">${escapeHtml(qObj?.question || '')}</div>
              <div id="mock-ir-hl-preview" class="det-ir-hl-preview ${pickedText ? 'filled' : ''}">
                ${escapeHtml(pickedText || 'Tap the start and end of the text to highlight')}
              </div>
              <div class="det-ir-passage" style="margin-top:16px;">
                ${sentences.map((s, idx) => `<span class="det-ir-hl-sent ${answers[key] === idx ? 'highlighted' : ''}" data-hl="${idx}">${escapeHtml(s)} </span>`).join('')}
              </div>
            </div>
          `;
          submitBtn.disabled = answers[key] === undefined;
          stageEl.querySelectorAll('[data-hl]').forEach((span) => {
            span.addEventListener('click', () => {
              const idx = Number(span.dataset.hl);
              answers[key] = idx;
              const prev = stageEl.querySelector('#mock-ir-hl-preview');
              if (prev) { prev.textContent = sentences[idx] || ''; prev.classList.add('filled'); }
              stageEl.querySelectorAll('[data-hl]').forEach((sp) => sp.classList.toggle('highlighted', Number(sp.dataset.hl) === idx));
              submitBtn.disabled = false;
            });
          });
        }

        // Stages 4 & 5: Radio options + VIEW PASSAGE modal button
        else {
          const isIdea = stageIdx === 4;
          const key = isIdea ? 'stage4' : 'stage5';
          const qObj = item[key];
          const promptTitle = isIdea ? 'Select the idea that is expressed in the passage' : 'Select the best title for the passage';

          stageEl.innerHTML = `
            <div class="det-fb-wrap">
              <h3 class="det-fb-prompt" style="margin-bottom:16px;">${promptTitle}</h3>
              <div class="det-ir-options-list">
                ${(qObj?.options || []).map((opt, idx) => `
                  <button type="button" class="det-ir-radio-card ${answers[key] === opt ? 'selected' : ''}" data-rad="${idx}">
                    <span class="det-ir-radio-dot"></span>
                    <span>${escapeHtml(opt)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          `;

          footInnerEl.innerHTML = `
            <div style="display:flex;flex-direction:column;gap:10px;width:100%;">
              <button type="button" id="mock-ir-view" class="det-btn-outline">VIEW PASSAGE</button>
              <button type="button" id="mock-ir-submit" class="det-btn-blue" ${answers[key] ? '' : 'disabled'}>SUBMIT</button>
            </div>
          `;
          const newSub = footInnerEl.querySelector('#mock-ir-submit');
          newSub.addEventListener('click', () => nextOrFinish(false));
          footInnerEl.querySelector('#mock-ir-view')?.addEventListener('click', openPassageModal);

          stageEl.querySelectorAll('[data-rad]').forEach((btn) => {
            btn.addEventListener('click', () => {
              answers[key] = qObj.options[Number(btn.dataset.rad)];
              stageEl.querySelectorAll('[data-rad]').forEach((b) => b.classList.toggle('selected', b === btn));
              newSub.disabled = false;
            });
          });
        }
      };

      activeTaskCleanup = () => stageCleanup();
      renderStage();
      activeTaskTimer = createMockTimer({
        totalSec: 480,
        urgentSec: 30,
        onTick: setHeaderTimerUi,
        onExpire: () => {
          submitted = true;
          recordAndAdvance(item, answers, { delayMs: 650, showTimesUp: true });
        }
      });
    }

    // ----------------------------------------------------------
    // 5. INTERACTIVE LISTENING (Phase A Scenario + Phase B Turns + Phase C Summary)
    // ----------------------------------------------------------
    function renderMockInteractiveListening(item) {
      const scenarioQs = item.scenarioQuestions || [];
      const maxTurns = mode === 'express' ? Math.min(3, (item.turns || []).length) : (item.turns || []).length;
      const turns = (item.turns || []).slice(0, maxTurns);
      const scenarioAnswers = new Array(scenarioQs.length).fill('');
      const turnChoices = [];
      let summaryText = '';

      let phase = 'scenario'; // 'scenario' | 'turns' | 'summary'
      let turnIdx = 0;
      let turnFeedbackShown = false;
      let isPlayingAudio = false;
      let scenarioPlays = 0;
      let turnPlays = 0;
      let disposed = false;
      let phaseCleanup = () => {};

      const totalQuestionsInChat = scenarioQs.length + turns.length;
      const updateListeningSub = () => {
        if (phase === 'summary') {
          setHeaderSubLabel('to write', '');
          return;
        }
        const rem = phase === 'scenario'
          ? totalQuestionsInChat
          : Math.max(1, turns.length - turnIdx);
        if (rem > 1) setHeaderSubLabel(`for ${rem}`, 'questions');
        else setHeaderSubLabel('for this', 'question');
      };

      const finishListening = (timedOut = false) => {
        if (disposed || sessionEnded) return;
        disposed = true;
        phaseCleanup();
        recordAndAdvance(item, { scenarioAnswers, turnChoices, summaryText }, {
          delayMs: timedOut ? 650 : 180,
          showTimesUp: timedOut
        });
      };

      // Phase A: Listen to the scenario + 3 fill-in-the-blank boxes
      const renderScenarioPhase = () => {
        if (disposed || sessionEnded) return;
        phase = 'scenario';
        phaseCleanup();
        updateListeningSub();
        footEl.classList.remove('hidden');
        footInnerEl.innerHTML = '<button type="button" id="il-sc-submit" class="det-btn-blue" disabled>SUBMIT</button>';
        const submitBtn = footInnerEl.querySelector('#il-sc-submit');

        stageEl.className = 'det-mock-stage';
        stageEl.innerHTML = `
          <div class="det-fb-wrap">
            <h3 class="det-fb-prompt" style="margin-bottom:20px;">Listen to the scenario and then answer questions</h3>
            <div class="det-mock-audio-bar">
              <button type="button" id="il-sc-play" class="det-mock-mini-play" aria-label="Play scenario">▶</button>
              ${getWaveformSvg(22)}
            </div>
            <div class="det-mock-sc-questions">
              ${scenarioQs.map((sq, idx) => `
                <div class="det-mock-sc-q">
                  <div class="det-mock-sc-qtitle">${escapeHtml(sq.question)}</div>
                  <div class="det-mock-sc-line">
                    ${sq.prefix ? `<span>${escapeHtml(sq.prefix)}</span>` : ''}
                    <input type="text" class="det-mock-inline-input" data-sc-in="${idx}" value="${escapeHtml(scenarioAnswers[idx])}" autocomplete="off" spellcheck="false" />
                    ${sq.suffix ? `<span>${escapeHtml(sq.suffix)}</span>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;

        const playBtn = stageEl.querySelector('#il-sc-play');
        const audioBar = stageEl.querySelector('.det-mock-audio-bar');
        const inputs = Array.from(stageEl.querySelectorAll('[data-sc-in]'));

        const refreshSubmit = () => {
          submitBtn.disabled = !scenarioAnswers.every((v) => v.trim().length > 0);
        };
        inputs.forEach((inp) => {
          inp.addEventListener('input', () => {
            scenarioAnswers[Number(inp.dataset.scIn)] = inp.value;
            refreshSubmit();
          });
        });

        const playScenarioClip = () => {
          if (disposed || isPlayingAudio || scenarioPlays >= 2) return;
          isPlayingAudio = true;
          playBtn.disabled = true;
          playBtn.textContent = '⏸';
          audioBar?.classList.add('playing');
          speakText(item.scenarioAudio || item.scenario, {
            rate: settings.ttsRate || 1.0,
            voiceName: settings.ttsVoice || '',
            onStart: () => { scenarioPlays += 1; },
            onEnd: () => {
              if (disposed) return;
              isPlayingAudio = false;
              audioBar?.classList.remove('playing');
              playBtn.textContent = '▶';
              playBtn.disabled = scenarioPlays >= 2;
            },
            onError: () => {
              if (disposed) return;
              isPlayingAudio = false;
              audioBar?.classList.remove('playing');
              playBtn.textContent = '▶';
              playBtn.disabled = false;
            }
          });
        };

        playBtn.addEventListener('click', () => { unlockSpeech(); playScenarioClip(); });
        const autoTimer = setTimeout(playScenarioClip, 220);
        submitBtn.addEventListener('click', () => {
          stopSpeaking();
          isPlayingAudio = false;
          showButtonDots(submitBtn);
          transitionTimer = setTimeout(() => {
            if (!disposed) renderTurnsPhase();
          }, 140);
        });

        phaseCleanup = () => clearTimeout(autoTimer);
      };

      // Phase B: Multi-turn dialogue with inline ✓ / ✕ Best Answer bubble + character
      const renderTurnsPhase = () => {
        if (disposed || sessionEnded) return;
        phase = 'turns';
        phaseCleanup();
        updateListeningSub();

        const completedChat = turnIdx >= turns.length;
        const currentTurn = turns[turnIdx];
        const avatarSvg = getAvatarSvg(1);

        const chatItemsHtml = [];
        for (let i = 0; i < Math.min(turnIdx + (turnFeedbackShown ? 1 : 0), turns.length); i++) {
          const tObj = turns[i];
          const chosen = turnChoices[i];
          const ok = chosen === tObj.correct;
          if (chosen !== undefined) {
            chatItemsHtml.push(`
              <div class="det-mock-il-turn-result ${ok ? 'ok' : 'bad'}">
                <div class="det-mock-il-res-head">
                  <span class="det-mock-il-badge ${ok ? 'ok' : 'bad'}">${ok ? '✓' : '✕'}</span>
                  <span class="det-mock-il-chosen ${ok ? '' : 'strike'}">${escapeHtml(chosen)}</span>
                </div>
                ${!ok ? `
                  <div class="det-mock-il-best">
                    <div class="det-mock-il-best-lbl">Best Answer:</div>
                    <div>${escapeHtml(tObj.correct)}</div>
                  </div>
                ` : ''}
              </div>
            `);
          }
          // After grading turn i, show peer reply bubble (audio or completion)
          if (i < turnIdx || turnFeedbackShown) {
            const nextAudio = i + 1 < turns.length ? turns[i + 1].audioText : '';
            if (nextAudio && i === turns.length - 1) {
              // Handled by completed note
            } else if (nextAudio && i === turnIdx && turnFeedbackShown) {
              chatItemsHtml.push(`
                <div class="det-mock-il-peer-row">
                  <div class="det-mock-il-avatar-sm">${avatarSvg}</div>
                  <div class="det-mock-audio-bar inline" id="il-peer-audio">
                    <button type="button" id="il-peer-play" class="det-mock-mini-play">▶</button>
                    ${getWaveformSvg(18)}
                  </div>
                </div>
              `);
            }
          }
        }

        if (completedChat) {
          chatItemsHtml.push(`
            <div class="det-mock-il-peer-row" style="margin-top:8px;">
              <div class="det-mock-il-avatar-sm">${avatarSvg}</div>
              <div class="det-mock-il-closing">${escapeHtml(item.closingAudio || 'Thank you for stopping by today!')}</div>
            </div>
            <div class="det-mock-il-complete-note">The conversation is complete</div>
          `);
        }

        stageEl.className = 'det-mock-stage';
        stageEl.innerHTML = `
          <div class="det-fb-wrap">
            ${chatItemsHtml.length ? `<div class="det-mock-il-history">${chatItemsHtml.join('')}</div>` : ''}
            ${!completedChat && !turnFeedbackShown ? `
              <div class="det-mock-il-peer-row" style="margin-bottom:14px;">
                <div class="det-mock-il-avatar-sm">${avatarSvg}</div>
                <div class="det-mock-audio-bar inline" id="il-turn0-audio">
                  <button type="button" id="il-turn0-play" class="det-mock-mini-play">▶</button>
                  ${getWaveformSvg(18)}
                </div>
              </div>
              <h3 class="det-fb-prompt" style="margin-bottom:14px;">Select the best response</h3>
              <div class="det-ir-options-list">
                ${(currentTurn.options || []).map((opt, idx) => `
                  <button type="button" class="det-ir-radio-card ${turnChoices[turnIdx] === opt ? 'selected' : ''}" data-il-opt="${idx}">
                    <span class="det-ir-radio-dot"></span>
                    <span>${escapeHtml(opt)}</span>
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `;

        footEl.classList.remove('hidden');

        const playTurnPrompt = (audioText, playBtn, barEl) => {
          if (disposed || !audioText || turnPlays >= 2) return;
          isPlayingAudio = true;
          if (playBtn) { playBtn.disabled = true; playBtn.textContent = '⏸'; }
          barEl?.classList.add('playing');
          speakText(audioText, {
            rate: settings.ttsRate || 1.0,
            voiceName: settings.ttsVoice || '',
            onStart: () => { turnPlays += 1; },
            onEnd: () => {
              if (disposed) return;
              isPlayingAudio = false;
              barEl?.classList.remove('playing');
              if (playBtn) { playBtn.textContent = '▶'; playBtn.disabled = turnPlays >= 2; }
            },
            onError: () => {
              if (disposed) return;
              isPlayingAudio = false;
              barEl?.classList.remove('playing');
              if (playBtn) { playBtn.textContent = '▶'; playBtn.disabled = false; }
            }
          });
        };

        let localAuto = null;
        if (completedChat) {
          footInnerEl.innerHTML = '<button type="button" id="il-done-chat" class="det-btn-blue">CONTINUE</button>';
          footInnerEl.querySelector('#il-done-chat').addEventListener('click', () => {
            stopSpeaking();
            renderSummaryPhase();
          });
        } else if (turnFeedbackShown) {
          const nextTurnObj = turns[turnIdx + 1];
          const peerPlayBtn = stageEl.querySelector('#il-peer-play');
          const peerBar = stageEl.querySelector('#il-peer-audio');
          footInnerEl.innerHTML = '<button type="button" id="il-next-turn" class="det-btn-blue">CONTINUE</button>';
          const nextBtn = footInnerEl.querySelector('#il-next-turn');

          if (nextTurnObj) {
            turnPlays = 0;
            peerPlayBtn?.addEventListener('click', () => { unlockSpeech(); playTurnPrompt(nextTurnObj.audioText, peerPlayBtn, peerBar); });
            localAuto = setTimeout(() => playTurnPrompt(nextTurnObj.audioText, peerPlayBtn, peerBar), 240);
          }

          nextBtn.addEventListener('click', () => {
            stopSpeaking();
            isPlayingAudio = false;
            turnFeedbackShown = false;
            turnIdx += 1;
            turnPlays = 0;
            renderTurnsPhase();
          });
        } else {
          footInnerEl.innerHTML = '<button type="button" id="il-turn-submit" class="det-btn-blue" disabled>SUBMIT</button>';
          const subBtn = footInnerEl.querySelector('#il-turn-submit');

          const t0Btn = stageEl.querySelector('#il-turn0-play');
          const t0Bar = stageEl.querySelector('#il-turn0-audio');
          t0Btn?.addEventListener('click', () => { unlockSpeech(); playTurnPrompt(currentTurn.audioText, t0Btn, t0Bar); });
          if (turnIdx === 0) {
            localAuto = setTimeout(() => playTurnPrompt(currentTurn.audioText, t0Btn, t0Bar), 200);
          }

          stageEl.querySelectorAll('[data-il-opt]').forEach((btn) => {
            btn.addEventListener('click', () => {
              turnChoices[turnIdx] = currentTurn.options[Number(btn.dataset.ilOpt)];
              stageEl.querySelectorAll('[data-il-opt]').forEach((b) => b.classList.toggle('selected', b === btn));
              subBtn.disabled = false;
            });
          });

          subBtn.addEventListener('click', () => {
            stopSpeaking();
            isPlayingAudio = false;
            if (turnIdx + 1 >= turns.length) {
              // Last turn: show final inline check + completion message
              turnIdx += 1;
              turnFeedbackShown = false;
              renderTurnsPhase();
            } else {
              turnFeedbackShown = true;
              renderTurnsPhase();
            }
          });
        }

        phaseCleanup = () => { if (localAuto) clearTimeout(localAuto); };
      };

      // Phase C: Write a summary of the conversation you just had (1:15)
      const renderSummaryPhase = () => {
        if (disposed || sessionEnded) return;
        phase = 'summary';
        phaseCleanup();
        updateListeningSub();

        footEl.classList.remove('hidden');
        footInnerEl.innerHTML = '<button type="button" id="il-sum-submit" class="det-btn-blue" disabled>SUBMIT</button>';
        const subBtn = footInnerEl.querySelector('#il-sum-submit');

        stageEl.className = 'det-mock-stage';
        stageEl.innerHTML = `
          <div class="det-fb-wrap">
            <h3 class="det-fb-prompt" style="margin-bottom:18px;">Write a summary of the conversation you just had</h3>
            <textarea id="il-sum-text" class="det-mock-textarea lg" placeholder="Your response">${escapeHtml(summaryText)}</textarea>
          </div>
        `;
        const ta = stageEl.querySelector('#il-sum-text');
        ta.addEventListener('input', () => {
          summaryText = ta.value;
          subBtn.disabled = !summaryText.trim();
        });
        setTimeout(() => { if (!disposed) ta.focus(); }, 40);
        subBtn.addEventListener('click', () => {
          showButtonDots(subBtn);
          finishListening(false);
        });

        activeTaskTimer.reset(75, { startPaused: false });
      };

      renderScenarioPhase();
      activeTaskCleanup = () => {
        disposed = true;
        phaseCleanup();
      };
      activeTaskTimer = createMockTimer({
        totalSec: 390,
        urgentSec: 15,
        onTick: setHeaderTimerUi,
        onExpire: () => {
          if (phase !== 'summary') {
            renderSummaryPhase();
          } else {
            finishListening(true);
          }
        }
      });
    }

    // ----------------------------------------------------------
    // 6a. WRITE ABOUT THE PHOTO (60s)
    // ----------------------------------------------------------
    function renderMockWritePhoto(item) {
      setHeaderSubLabel('for this', 'question');
      const scene = getSceneById(item.sceneId);
      footEl.classList.remove('hidden');
      footInnerEl.innerHTML = '<button type="button" id="wp-submit" class="det-btn-blue" disabled>SUBMIT</button>';
      const subBtn = footInnerEl.querySelector('#wp-submit');

      stageEl.className = 'det-mock-stage';
      stageEl.innerHTML = `
        <div class="det-fb-wrap" style="max-width:780px;">
          <h3 class="det-fb-prompt" style="margin-bottom:20px;">Write a description of the image below for 1 minute</h3>
          <div class="det-mock-photo-split">
            <div class="det-mock-photo-frame">${renderSceneMedia(scene)}</div>
            <textarea id="wp-text" class="det-mock-textarea lg" placeholder="Your response" style="min-height:240px;"></textarea>
          </div>
        </div>
      `;
      const ta = stageEl.querySelector('#wp-text');
      ta.addEventListener('input', () => { subBtn.disabled = !ta.value.trim(); });
      setTimeout(() => { if (!sessionEnded) ta.focus(); }, 40);

      let done = false;
      const submit = (timedOut = false) => {
        if (done || sessionEnded) return;
        done = true;
        showButtonDots(subBtn);
        recordAndAdvance(item, ta.value, { delayMs: timedOut ? 650 : 140, showTimesUp: timedOut });
      };
      subBtn.addEventListener('click', () => submit(false));

      activeTaskTimer = createMockTimer({
        totalSec: 60,
        urgentSec: 10,
        onTick: setHeaderTimerUi,
        onExpire: () => submit(true)
      });
    }

    // ----------------------------------------------------------
    // 6b. INTERACTIVE WRITING (Prep 30s -> Step 1 5m -> Step 2 3m)
    // ----------------------------------------------------------
    function renderMockInteractiveWriting(item) {
      const prepSec = mode === 'express' ? 20 : 30;
      const step1Sec = mode === 'express' ? 180 : 300;
      const step2Sec = mode === 'express' ? 120 : 180;
      const min1 = Math.round(step1Sec / 60);
      const min2 = Math.round(step2Sec / 60);

      let part1Text = '';
      let part2Text = '';
      let currentPhase = 'prep'; // 'prep' | 'step1' | 'step2'
      let done = false;

      const finishWriting = (timedOut = false) => {
        if (done || sessionEnded) return;
        done = true;
        recordAndAdvance(item, {
          part1Text,
          part2Text,
          combined: `Part 1:\n${part1Text}\n\nPart 2 Follow-up:\n${part2Text}`
        }, { delayMs: timedOut ? 650 : 140, showTimesUp: timedOut });
      };

      const showPrep = () => {
        currentPhase = 'prep';
        setHeaderSubLabel('to prepare', '');
        footEl.classList.remove('hidden');
        footInnerEl.innerHTML = '<button type="button" id="iw-prep-next" class="det-btn-blue">CONTINUE</button>';
        stageEl.className = 'det-mock-stage';
        stageEl.innerHTML = `
          <div class="det-fb-wrap">
            <h3 class="det-fb-prompt" style="margin-bottom:10px;">Prepare to write about the topic below</h3>
            <p class="det-mock-subtext">You will write for ${min1} minutes, and then write a follow-up response for ${min2} minutes</p>
            <div class="det-mock-prompt-card">${escapeHtml(item.part1Prompt)}</div>
          </div>
        `;
        footInnerEl.querySelector('#iw-prep-next').addEventListener('click', showStep1);
      };

      const showStep1 = () => {
        currentPhase = 'step1';
        setHeaderSubLabel('to write', '');
        footEl.classList.remove('hidden');
        footInnerEl.innerHTML = '<button type="button" id="iw-step1-submit" class="det-btn-blue" disabled>SUBMIT</button>';
        const subBtn = footInnerEl.querySelector('#iw-step1-submit');

        stageEl.className = 'det-mock-stage';
        stageEl.innerHTML = `
          <div class="det-fb-wrap">
            <div class="det-mock-step-kicker">STEP 1 OF 2</div>
            <h3 class="det-fb-prompt" style="margin-bottom:10px;">Write about the topic below for ${min1} minutes</h3>
            <p class="det-mock-prompt-plain">${escapeHtml(item.part1Prompt)}</p>
            <textarea id="iw-ta1" class="det-mock-textarea lg" placeholder="Your response">${escapeHtml(part1Text)}</textarea>
            <div class="det-mock-step-faded">
              <div class="det-mock-step-kicker">STEP 2 OF 2</div>
              <div style="font-size:17px;font-weight:700;">Write a follow-up response for ${min2} minutes</div>
            </div>
          </div>
        `;
        const ta1 = stageEl.querySelector('#iw-ta1');
        ta1.addEventListener('input', () => {
          part1Text = ta1.value;
          subBtn.disabled = !part1Text.trim();
        });
        setTimeout(() => { if (!sessionEnded) ta1.focus(); }, 40);
        subBtn.addEventListener('click', showStep2);
        activeTaskTimer.reset(step1Sec, { startPaused: false });
      };

      const showStep2 = () => {
        currentPhase = 'step2';
        setHeaderSubLabel('to write', '');
        footEl.classList.remove('hidden');
        footInnerEl.innerHTML = '<button type="button" id="iw-step2-submit" class="det-btn-blue" disabled>SUBMIT</button>';
        const subBtn = footInnerEl.querySelector('#iw-step2-submit');

        stageEl.className = 'det-mock-stage';
        stageEl.innerHTML = `
          <div class="det-fb-wrap">
            <div class="det-mock-step-faded" style="margin-top:0;margin-bottom:16px;">
              <div style="font-size:13.5px;color:#777;margin-bottom:8px;">${escapeHtml(item.part1Prompt)}</div>
              <div class="det-mock-prompt-card" style="font-size:13.5px;color:#555;">${escapeHtml(part1Text || '—')}</div>
            </div>
            <div class="det-mock-step-kicker">STEP 2 OF 2</div>
            <h3 class="det-fb-prompt" style="margin-bottom:10px;">Write a follow-up response for ${min2} minutes</h3>
            <p class="det-mock-prompt-plain">${escapeHtml(item.part2Prompt)}</p>
            <textarea id="iw-ta2" class="det-mock-textarea lg" placeholder="Your response">${escapeHtml(part2Text)}</textarea>
          </div>
        `;
        const ta2 = stageEl.querySelector('#iw-ta2');
        ta2.addEventListener('input', () => {
          part2Text = ta2.value;
          subBtn.disabled = !part2Text.trim();
        });
        setTimeout(() => { if (!sessionEnded) ta2.focus(); }, 40);
        subBtn.addEventListener('click', () => {
          showButtonDots(subBtn);
          finishWriting(false);
        });
        activeTaskTimer.reset(step2Sec, { startPaused: false });
      };

      showPrep();
      activeTaskTimer = createMockTimer({
        totalSec: prepSec,
        urgentSec: 5,
        onTick: setHeaderTimerUi,
        onExpire: () => {
          if (currentPhase === 'prep') showStep1();
          else if (currentPhase === 'step1') showStep2();
          else finishWriting(true);
        }
      });
    }

    // ----------------------------------------------------------
    // 7a/b & 8b. SPEAK ABOUT THE PHOTO / READ, THEN SPEAK / SPEAKING SAMPLE
    // ----------------------------------------------------------
    function renderMockSpeakingTask(item, { prepSec, speakSec, minSubmitSec, isPhoto = false, isSample = false }) {
      const recorder = new AudioRecorder();
      let phase = 'prep'; // 'prep' | 'recording' | 'fallback'
      let disposed = false;
      let done = false;
      let micError = '';
      let fallbackText = '';
      const speakTitle = isPhoto ? 'Speak about the image now' : 'Speak about the topic now';
      const prepTitle = isPhoto ? 'Prepare to speak about the image below' : 'Prepare to speak about the topic below';
      const durationSubtitle = isSample
        ? `You will have ${Math.max(1, Math.round(speakSec / 60))} minutes to speak`
        : `You will have ${speakSec} seconds to speak`;

      const scene = isPhoto ? getSceneById(item.sceneId) : null;
      const promptHtml = isPhoto
        ? `<div class="det-mock-photo-frame" style="margin:0 auto 18px;">${renderSceneMedia(scene)}</div>`
        : `
          <div class="det-mock-prompt-card">
            <div style="font-weight:700;margin-bottom:${item.bullets?.length ? '8px' : '0'};">${escapeHtml(item.prompt)}</div>
            ${(item.bullets || []).length ? `
              <ul style="margin:0;padding-left:18px;color:#4B4B4B;font-size:15px;">
                ${item.bullets.map((b) => `<li style="margin-bottom:4px;">${escapeHtml(b)}</li>`).join('')}
              </ul>
            ` : ''}
          </div>
        `;

      const submitSpeaking = async (timedOut = false) => {
        if (done || disposed || sessionEnded) return;
        done = true;
        disposed = true;
        let resultAns;
        if (phase === 'fallback') {
          const words = countWords(fallbackText);
          const estSec = words > 0 ? Math.max(8, Math.min(speakSec, Math.round((words / 130) * 60))) : 0;
          resultAns = { base64: '', mimeType: '', durationSec: estSec, liveTranscript: fallbackText, objectUrl: '' };
        } else if (recorder.isRecording) {
          resultAns = await recorder.stop();
        } else {
          resultAns = { base64: '', mimeType: '', durationSec: 0, liveTranscript: '', objectUrl: '' };
        }
        recordAndAdvance(item, resultAns, { delayMs: timedOut ? 650 : 140, showTimesUp: timedOut });
      };

      const renderPrep = () => {
        phase = 'prep';
        setHeaderSubLabel('to prepare', '');
        stageEl.className = 'det-mock-stage';
        stageEl.innerHTML = `
          <div class="det-fb-wrap">
            <h3 class="det-fb-prompt" style="margin-bottom:8px;">${prepTitle}</h3>
            <p class="det-mock-subtext">${durationSubtitle}</p>
            ${promptHtml}
          </div>
        `;
        footEl.classList.remove('hidden');
        footInnerEl.innerHTML = `
          <button type="button" id="spk-click-rec" class="det-btn-outline-blue">
            ${MIC_BTN_SVG}<span>CLICK TO RECORD</span>
          </button>
        `;
        footInnerEl.querySelector('#spk-click-rec').addEventListener('click', startRecording);
      };

      const startRecording = async () => {
        if (disposed || done || phase === 'recording') return;
        phase = 'recording';
        setHeaderSubLabel('to speak', '');
        activeTaskTimer.reset(speakSec, { startPaused: false });

        stageEl.className = 'det-mock-stage';
        stageEl.innerHTML = `
          <div class="det-fb-wrap">
            <h3 class="det-fb-prompt" style="margin-bottom:18px;">${speakTitle}</h3>
            ${promptHtml}
            <div class="det-mock-wave-stage">
              ${getDotWaveHtml(11)}
            </div>
          </div>
        `;
        const waveEl = stageEl.querySelector('#det-dot-wave');

        footEl.classList.remove('hidden');
        footInnerEl.innerHTML = `<button type="button" id="spk-sub-btn" class="det-btn-blue" disabled>SUBMIT AFTER ${minSubmitSec} SECONDS</button>`;
        const subBtn = footInnerEl.querySelector('#spk-sub-btn');
        subBtn.addEventListener('click', () => {
          showButtonDots(subBtn);
          submitSpeaking(false);
        });

        try {
          await recorder.start({
            onLevel: (lvl) => {
              if (!disposed) updateDotWave(waveEl, lvl);
            }
          });
          if (disposed) { recorder.abort(); return; }
        } catch (err) {
          if (disposed) return;
          micError = err?.message || 'Microphone access blocked.';
          phase = 'fallback';
          stageEl.innerHTML = `
            <div class="det-fb-wrap">
              <h3 class="det-fb-prompt" style="margin-bottom:12px;">${speakTitle}</h3>
              ${promptHtml}
              <div class="banner banner-warn" style="margin-top:12px;text-align:left;">
                <span>${escapeHtml(micError)} — ${lang === 'uz' ? 'Matn bilan davom eting:' : 'Type your response below:'}</span>
              </div>
              <textarea id="spk-fb-ta" class="det-mock-textarea lg" placeholder="Your response"></textarea>
            </div>
          `;
          const ta = stageEl.querySelector('#spk-fb-ta');
          ta.addEventListener('input', () => {
            fallbackText = ta.value;
            subBtn.disabled = !fallbackText.trim();
            if (!subBtn.disabled) subBtn.textContent = 'SUBMIT';
          });
        }
      };

      renderPrep();
      activeTaskCleanup = () => {
        disposed = true;
        recorder.abort();
      };
      activeTaskTimer = createMockTimer({
        totalSec: prepSec,
        urgentSec: 5,
        onTick: (state) => {
          setHeaderTimerUi(state);
          if (phase === 'recording') {
            const subBtn = footInnerEl.querySelector('#spk-sub-btn');
            if (subBtn && !done) {
              const unlocked = state.elapsedMs >= minSubmitSec * 1000;
              if (unlocked && subBtn.disabled) {
                subBtn.disabled = false;
                subBtn.textContent = 'SUBMIT';
              }
            }
          }
        },
        onExpire: () => {
          if (phase === 'prep') startRecording();
          else submitSpeaking(true);
        }
      });
    }

    function renderMockSpeakPhotoOrReadThenSpeak(item) {
      const prepSec = mode === 'express' ? 15 : 20;
      const speakSec = mode === 'express' ? 60 : 90;
      const minSubmitSec = mode === 'express' ? 15 : 30;
      renderMockSpeakingTask(item, {
        prepSec,
        speakSec,
        minSubmitSec,
        isPhoto: item.type === 'speak_photo',
        isSample: false
      });
    }

    // ----------------------------------------------------------
    // 7c. INTERACTIVE SPEAKING (Character Avatar + 35s/turn audio-only interview)
    // ----------------------------------------------------------
    function renderMockInteractiveSpeaking(item) {
      const allTurns = Array.isArray(item.turns) && item.turns.length
        ? item.turns
        : [{ audioText: 'Tell me about a skill you enjoy practicing and why it matters to you.' }];
      const turns = mode === 'express' ? allTurns.slice(0, 3) : allTurns;
      const turnDurationSec = item.turnDurationSec || 35;
      const recorder = new AudioRecorder();
      const turnAnswers = [];

      let turnIdx = 0;
      let phase = 'listening'; // 'listening' | 'blocked' | 'recording' | 'fallback' | 'done'
      let disposed = false;
      let finishing = false;
      let autoPlayTimer = null;
      const avatarSvg = getAvatarSvg(0);

      const finishInterview = () => {
        if (disposed || sessionEnded) return;
        disposed = true;
        const combinedTranscript = turnAnswers.map((tA) => tA.transcript).filter(Boolean).join(' ');
        const totalDurationSec = turnAnswers.reduce((s, tA) => s + (tA.durationSec || 0), 0);
        recordAndAdvance(item, { turns: turnAnswers, combinedTranscript, totalDurationSec }, { delayMs: 140 });
      };

      const renderStage = () => {
        if (disposed || sessionEnded) return;
        setHeaderSubLabel('to speak', '');

        if (phase === 'done' || turnIdx >= turns.length) {
          stageEl.className = 'det-mock-stage centered';
          stageEl.innerHTML = `
            <div class="det-mock-is-stage">
              <div class="det-mock-is-complete">The conversation is complete</div>
              <div class="det-mock-audio-bar inline" style="margin:14px auto;">
                <span class="det-mock-mini-play static">🔊</span>
                ${getWaveformSvg(18)}
              </div>
              <div class="det-mock-is-avatar">${avatarSvg}</div>
            </div>
          `;
          footEl.classList.remove('hidden');
          footInnerEl.innerHTML = '<button type="button" id="is-done-continue" class="det-btn-blue">CONTINUE</button>';
          footInnerEl.querySelector('#is-done-continue').addEventListener('click', finishInterview);
          return;
        }

        const heading = phase === 'recording'
          ? 'Record your answer'
          : (phase === 'blocked' ? 'Tap play to hear the question' : 'Listen to the question');

        stageEl.className = 'det-mock-stage centered';
        stageEl.innerHTML = `
          <div class="det-mock-is-stage">
            <h3 class="det-fb-prompt" style="margin-bottom:22px;">${heading}</h3>
            ${phase === 'listening' || phase === 'blocked' ? `
              <div class="det-mock-audio-bar inline ${phase === 'listening' ? 'playing' : ''}" style="margin:0 auto 22px;">
                <button type="button" id="is-play-q" class="det-mock-mini-play">${phase === 'blocked' ? '▶' : '🔊'}</button>
                ${getWaveformSvg(18)}
              </div>
            ` : `<div style="height:28px;"></div>`}
            <div class="det-mock-is-avatar">${avatarSvg}</div>
            ${phase === 'recording' ? `<div class="det-mock-wave-stage" style="margin-top:26px;">${getDotWaveHtml(11)}</div>` : ''}
            ${phase === 'fallback' ? `
              <div style="width:100%;max-width:460px;margin:18px auto 0;">
                <textarea id="is-fb-ta" class="det-mock-textarea" placeholder="Type your response"></textarea>
              </div>
            ` : ''}
          </div>
        `;

        footEl.classList.remove('hidden');
        if (phase === 'listening' || phase === 'blocked') {
          footInnerEl.innerHTML = '<button type="button" class="det-btn-blue" disabled>SUBMIT</button>';
          stageEl.querySelector('#is-play-q')?.addEventListener('click', () => {
            if (phase === 'blocked') { unlockSpeech(); playCurrentQuestion(); }
          });
        } else if (phase === 'recording') {
          footInnerEl.innerHTML = '<button type="button" id="is-turn-submit" class="det-btn-blue">SUBMIT</button>';
          footInnerEl.querySelector('#is-turn-submit').addEventListener('click', () => submitTurn());
        } else if (phase === 'fallback') {
          footInnerEl.innerHTML = '<button type="button" id="is-fb-submit" class="det-btn-blue" disabled>SUBMIT</button>';
          const ta = stageEl.querySelector('#is-fb-ta');
          const btn = footInnerEl.querySelector('#is-fb-submit');
          ta.addEventListener('input', () => { btn.disabled = !ta.value.trim(); });
          btn.addEventListener('click', () => {
            const text = ta.value.trim();
            const words = countWords(text);
            turnAnswers.push({
              question: turns[turnIdx].audioText,
              transcript: text,
              durationSec: words > 0 ? Math.max(6, Math.min(35, Math.round((words / 130) * 60))) : 0,
              objectUrl: '',
              base64: '',
              mimeType: ''
            });
            turnIdx += 1;
            if (turnIdx >= turns.length) {
              phase = 'done';
              activeTaskTimer.reset(0, { startPaused: true });
              renderStage();
            } else {
              playCurrentQuestion();
            }
          });
        }
      };

      const submitTurn = async () => {
        if (disposed || finishing || phase !== 'recording') return;
        finishing = true;
        activeTaskTimer.pause();
        const res = recorder.isRecording ? await recorder.stop() : null;
        if (disposed) return;

        turnAnswers.push({
          question: turns[turnIdx].audioText,
          transcript: res?.liveTranscript || '',
          durationSec: res?.durationSec || 0,
          objectUrl: res?.objectUrl || '',
          base64: res?.base64 || '',
          mimeType: res?.mimeType || ''
        });
        finishing = false;
        turnIdx += 1;
        if (turnIdx >= turns.length) {
          phase = 'done';
          renderStage();
        } else {
          playCurrentQuestion();
        }
      };

      const startTurnRecording = async () => {
        if (disposed || phase === 'recording' || phase === 'done') return;
        phase = 'recording';
        activeTaskTimer.reset(turnDurationSec, { startPaused: false });
        renderStage();
        const waveEl = stageEl.querySelector('#det-dot-wave');
        try {
          await recorder.start({
            onLevel: (lvl) => { if (!disposed) updateDotWave(waveEl, lvl); }
          });
          if (disposed) { recorder.abort(); return; }
        } catch {
          if (disposed) return;
          phase = 'fallback';
          renderStage();
        }
      };

      const playCurrentQuestion = () => {
        if (disposed || turnIdx >= turns.length) return;
        const myIdx = turnIdx;
        phase = 'listening';
        activeTaskTimer.reset(turnDurationSec, { startPaused: true });
        renderStage();

        let retryBlocked = true;
        speakText(turns[myIdx].audioText, {
          rate: settings.ttsRate || 1.0,
          voiceName: settings.ttsVoice || '',
          onStart: () => { retryBlocked = false; },
          onEnd: () => {
            if (disposed || myIdx !== turnIdx) return;
            startTurnRecording();
          },
          onError: () => {
            if (disposed || myIdx !== turnIdx) return;
            if (retryBlocked) {
              retryBlocked = false;
              phase = 'blocked';
              renderStage();
            } else {
              startTurnRecording();
            }
          }
        });
      };

      activeTaskCleanup = () => {
        disposed = true;
        if (autoPlayTimer) clearTimeout(autoPlayTimer);
        recorder.abort();
      };
      activeTaskTimer = createMockTimer({
        totalSec: turnDurationSec,
        urgentSec: 5,
        onTick: setHeaderTimerUi,
        onExpire: () => {
          if (phase === 'recording') submitTurn();
          else if (phase === 'fallback') {
            turnAnswers.push({ question: turns[turnIdx].audioText, transcript: '', durationSec: 0, objectUrl: '', base64: '', mimeType: '' });
            turnIdx += 1;
            if (turnIdx >= turns.length) { phase = 'done'; renderStage(); }
            else playCurrentQuestion();
          }
        }
      });
      activeTaskTimer.pause();
      renderStage();
      autoPlayTimer = setTimeout(playCurrentQuestion, 200);
    }

    // ----------------------------------------------------------
    // 8a. WRITING SAMPLE (30s prepare -> 5:00 write)
    // ----------------------------------------------------------
    function renderMockWritingSample(item) {
      const prepSec = mode === 'express' ? 20 : 30;
      const writeSec = mode === 'express' ? 180 : 300;
      const minWrite = Math.round(writeSec / 60);
      let phase = 'prep';
      let responseText = '';
      let done = false;

      const finish = (timedOut = false) => {
        if (done || sessionEnded) return;
        done = true;
        recordAndAdvance(item, responseText, { delayMs: timedOut ? 650 : 140, showTimesUp: timedOut });
      };

      const renderPrep = () => {
        phase = 'prep';
        setHeaderSubLabel('to prepare', '');
        stageEl.className = 'det-mock-stage';
        stageEl.innerHTML = `
          <div class="det-fb-wrap">
            <h3 class="det-fb-prompt" style="margin-bottom:8px;">Prepare to write about the topic below</h3>
            <p class="det-mock-subtext">You will have ${minWrite} minutes to write</p>
            <div class="det-mock-prompt-card">${escapeHtml(item.prompt)}</div>
          </div>
        `;
        footEl.classList.remove('hidden');
        footInnerEl.innerHTML = '<button type="button" id="ws-prep-cont" class="det-btn-blue">CONTINUE</button>';
        footInnerEl.querySelector('#ws-prep-cont').addEventListener('click', renderWrite);
      };

      const renderWrite = () => {
        phase = 'write';
        setHeaderSubLabel('to write', '');
        activeTaskTimer.reset(writeSec, { startPaused: false });
        stageEl.className = 'det-mock-stage';
        stageEl.innerHTML = `
          <div class="det-fb-wrap">
            <h3 class="det-fb-prompt" style="margin-bottom:10px;">Write about the topic below for ${minWrite} minutes</h3>
            <p class="det-mock-prompt-plain">${escapeHtml(item.prompt)}</p>
            <textarea id="ws-ta" class="det-mock-textarea lg" placeholder="Your response">${escapeHtml(responseText)}</textarea>
          </div>
        `;
        footEl.classList.remove('hidden');
        footInnerEl.innerHTML = '<button type="button" id="ws-submit" class="det-btn-blue" disabled>SUBMIT</button>';
        const ta = stageEl.querySelector('#ws-ta');
        const subBtn = footInnerEl.querySelector('#ws-submit');
        ta.addEventListener('input', () => {
          responseText = ta.value;
          subBtn.disabled = !responseText.trim();
        });
        setTimeout(() => { if (!sessionEnded) ta.focus(); }, 40);
        subBtn.addEventListener('click', () => {
          showButtonDots(subBtn);
          finish(false);
        });
      };

      renderPrep();
      activeTaskTimer = createMockTimer({
        totalSec: prepSec,
        urgentSec: 5,
        onTick: setHeaderTimerUi,
        onExpire: () => {
          if (phase === 'prep') renderWrite();
          else finish(true);
        }
      });
    }

    // ----------------------------------------------------------
    // 8b. SPEAKING SAMPLE (30s prepare -> 3:00 speak, 30s min)
    // ----------------------------------------------------------
    function renderMockSpeakingSample(item) {
      const prepSec = mode === 'express' ? 20 : 30;
      const speakSec = mode === 'express' ? 90 : 180;
      const minSubmitSec = mode === 'express' ? 15 : 30;
      renderMockSpeakingTask(item, { prepSec, speakSec, minSubmitSec, isPhoto: false, isSample: true });
    }

    // ----------------------------------------------------------
    // FINISH, GRADE, SAVE & OFFICIAL SCORE GAUGE SCREEN
    // ----------------------------------------------------------
    const finishAndGradeExam = async () => {
      tearDownArena();
      const totalDurationSec = Math.round((Date.now() - examStartedAt) / 1000);
      const hasApi = Boolean(String(settings.apiKey || '').trim());

      container.innerHTML = `
        <div class="det-rs-shell">
          <div class="det-mock-stage centered">
            ${getOwlLoaderHtml(hasApi ? 'ANALYZING WITH GEMINI AI...' : 'CALCULATING YOUR SCORE...')}
          </div>
        </div>
      `;

      const gradedItems = [];
      for (let i = 0; i < collectedResponses.length; i++) {
        const entry = collectedResponses[i];
        const res = entry.preGraded || (await gradeAnyItem({ item: entry.item, answer: entry.answer, settings }));
        gradedItems.push({ item: entry.item, result: res });

        if (!res.correct && ['read_select', 'fill_blanks', 'read_complete', 'listen_type'].includes(entry.item.type)) {
          addMistake({
            type: entry.item.type,
            prompt: buildMistakePrompt(entry.item),
            userAnswer: res.userSummary,
            correctAnswer: res.expected,
            note: `Mock Exam (${mode})`
          });
        }
        const label = container.querySelector('#gr-label');
        if (label) label.textContent = `${i + 1} / ${collectedResponses.length}`;
      }

      const scored = computeSubscores(gradedItems.map((g) => ({ ...g.result, difficulty: g.item.difficulty || 3 })));
      const report = {
        id: `exam_${Date.now()}`,
        date: new Date().toISOString(),
        mode,
        totalDurationSec,
        proctorEnabled: enableProctor,
        proctorFlags,
        overall: scored.overall,
        subscores: scored.subscores,
        integrated: scored.integrated,
        items: gradedItems.map((g) => ({
          item: {
            id: g.item.id,
            type: g.item.type,
            word: g.item.word,
            sentence: g.item.sentence,
            before: g.item.before,
            prefix: g.item.prefix,
            missing: g.item.missing,
            after: g.item.after,
            fullWord: g.item.fullWord,
            title: g.item.title,
            prompt: g.item.prompt,
            isReal: g.item.isReal
          },
          result: g.result
        }))
      };

      const storageReport = {
        ...report,
        items: report.items.map((entry) => {
          const cleanRes = { ...entry.result };
          if (cleanRes.audioUrl) cleanRes.audioUrl = '';
          if (Array.isArray(cleanRes.turnAnswers)) {
            cleanRes.turnAnswers = cleanRes.turnAnswers.map((tA) => ({ ...tA, objectUrl: '' }));
          }
          return { item: entry.item, result: cleanRes };
        })
      };

      recordExamReport(storageReport);

      const bandLow = Math.max(10, scored.overall - 5);
      const bandHigh = Math.min(160, scored.overall + 5);
      const bandLabel = scoreToBandLabel(scored.overall);
      const ieltsRange = scoreToIeltsRange(scored.overall);
      const toeflRange = scoreToToeflRange(scored.overall);

      // 255deg horseshoe arc gauge matching screenshot (radius 86, stroke 14)
      const r = 86;
      const circ = 2 * Math.PI * r;
      const arcLen = circ * (240 / 360);
      const normScore = Math.max(0, Math.min(1, (scored.overall - 10) / 150));
      const fillLen = arcLen * normScore;

      container.innerHTML = `
        <div class="det-rs-shell">
          <div class="det-mock-stage centered" style="padding-bottom:100px;">
            <div class="det-mock-gauge-screen">
              <div class="det-mock-gauge-wrap">
                <svg width="240" height="200" viewBox="0 0 240 200" aria-hidden="true">
                  <g transform="rotate(150 120 112)">
                    <circle cx="120" cy="112" r="${r}" fill="none" stroke="#E5E5E5" stroke-width="14" stroke-linecap="round"
                      stroke-dasharray="${arcLen.toFixed(1)} ${circ.toFixed(1)}"/>
                    <circle cx="120" cy="112" r="${r}" fill="none" stroke="#58CC02" stroke-width="14" stroke-linecap="round"
                      stroke-dasharray="${fillLen.toFixed(1)} ${circ.toFixed(1)}"/>
                  </g>
                  <text x="54" y="188" font-size="13" font-weight="700" fill="#AFAFAF">10</text>
                  <text x="172" y="188" font-size="13" font-weight="700" fill="#AFAFAF">160</text>
                </svg>
                <div class="det-mock-gauge-center">
                  <div class="det-mock-gauge-score">${bandLow}–${bandHigh}</div>
                  <div class="det-mock-gauge-band">${escapeHtml(bandLabel)}</div>
                </div>
              </div>

              <h2 class="det-mock-gauge-heading">Well done! You completed the<br/>practice test.</h2>

              <div class="det-mock-equiv-card">
                <div class="det-mock-equiv-row">
                  <span class="det-mock-equiv-lbl">IELTS EQUIVALENT</span>
                  <span class="det-mock-equiv-val">${escapeHtml(ieltsRange)}</span>
                </div>
                <div class="det-mock-equiv-row">
                  <span class="det-mock-equiv-lbl">TOEFL IBT EQUIVALENT</span>
                  <span class="det-mock-equiv-val">${escapeHtml(toeflRange)}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="det-fb-submit-bar">
            <div class="det-fb-submit-inner">
              <button type="button" id="mock-rep-continue" class="det-btn-blue">CONTINUE</button>
            </div>
          </div>
        </div>
      `;

      container.querySelector('#mock-rep-continue').addEventListener('click', () => {
        topNavEl?.classList.remove('hidden');
        mainEl?.classList.remove('arena-mode');
        renderScoreReport(container, report, { lang, onDone: onExit });
      });
    };

    // Launch Section 1 Intro right after Welcome Continue!
    renderSectionIntro(0);
  }

  return () => activeCleanup();
}
