// Main Application Controller for PH23132 3D Virtual Physics Laboratory
import { EXPERIMENTS, LEAST_COUNTS } from '../data/experiments.js';
import {
  getDefaultState,
  computeLiveReadings,
  recordSingleRow,
  autoPopulateTrial,
  computeFinalResult
} from '../data/physics_engine.js';
import { LAB_SAFETY } from '../data/viva_kb.js';
import { ClassroomScene } from './classroom.js';
import { buildExp1, buildExp2, buildExp10 } from './apparatus/optics_exp.js';
import { buildExp3, buildExp4, buildExp6 } from './apparatus/magnetism_exp.js';
import { buildExp5, buildExp7, buildExp8, buildExp9 } from './apparatus/circuits_semi_exp.js';
import { renderExperimentGraph } from './graphs.js';
import { renderCircuitDiagram } from './diagrams.js';
import { initPanelManager } from './panel_manager.js';
import { renderMicroscopeEyepiece } from './microscope_view.js';
import { LabChatbot } from './chatbot.js';

const expStates = {};
const expTables = {};
for (const exp of EXPERIMENTS) {
  expStates[exp.id] = getDefaultState(exp.id);
  expTables[exp.id] = {};
  for (const t of exp.tables) expTables[exp.id][t.id] = [];
}

let activeExpId = null;
let activeStepIdx = 0;
let demoTimer = null;
let microscopeOpen = false;

// DOM refs
const container = document.getElementById('canvas-container');
const tooltipEl = document.getElementById('bench-tooltip');
const subtitleEl = document.getElementById('header-subtitle');
const btnOverview = document.getElementById('btn-overview');
const btnTakeReadingsTop = document.getElementById('btn-take-readings-top');
const stepStrip = document.getElementById('step-strip');
const circuitPanel = document.getElementById('circuit-panel');
const circuitPanelTitle = document.getElementById('circuit-panel-title');
const circuitDiagramSvg = document.getElementById('circuit-diagram-svg');
const rightPanel = document.getElementById('right-panel');
const expDock = document.getElementById('exp-dock');
const expSelect = document.getElementById('exp-select');
const demoBtn = document.getElementById('btn-guided-demo');
const airwedgeCueBox = document.getElementById('airwedge-cue-box');
const microscopeHud = document.getElementById('microscope-hud');

const EXP_THEMES = {
  1:  { cat: 'cat-optics', accent: '#dc2626', tint: '#fef2f2' },
  2:  { cat: 'cat-optics', accent: '#dc2626', tint: '#fef2f2' },
  10: { cat: 'cat-optics', accent: '#d97706', tint: '#fffbeb' },
  3:  { cat: 'cat-mag',    accent: '#1d4ed8', tint: '#eff6ff' },
  4:  { cat: 'cat-mag',    accent: '#4338ca', tint: '#eef2ff' },
  6:  { cat: 'cat-mag',    accent: '#4f46e5', tint: '#eef2ff' },
  5:  { cat: 'cat-semi',   accent: '#0f766e', tint: '#f0fdfa' },
  7:  { cat: 'cat-semi',   accent: '#0f766e', tint: '#f0fdfa' },
  8:  { cat: 'cat-semi',   accent: '#047857', tint: '#ecfdf5' },
  9:  { cat: 'cat-semi',   accent: '#059669', tint: '#ecfdf5' }
};

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast-msg');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
}

// Populate Bottom Bench Directory & Top Workbench Dropdown
for (const exp of EXPERIMENTS) {
  const theme = EXP_THEMES[exp.id] || { cat: 'cat-mag' };
  const btn = document.createElement('button');
  btn.className = `dock-card ${theme.cat}`;
  btn.dataset.expId = exp.id;
  btn.innerHTML = `<span class="num">${String(exp.id).padStart(2, '0')}</span><span class="name">${exp.shortTitle}</span>`;
  btn.addEventListener('click', () => selectExperiment(exp.id));
  expDock.appendChild(btn);

  const opt = document.createElement('option');
  opt.value = String(exp.id);
  opt.textContent = `Expt ${exp.id}: ${exp.shortTitle}`;
  expSelect.appendChild(opt);
}

expSelect.addEventListener('change', () => {
  if (expSelect.value === 'overview') returnToOverview();
  else selectExperiment(Number(expSelect.value));
});

// Initialize 3D Classroom & Register All 10 Benches
const classroom = new ClassroomScene(
  container,
  (benchId) => selectExperiment(benchId),
  (hoverId) => {
    if (!hoverId) {
      tooltipEl.classList.add('hidden');
      return;
    }
    const exp = EXPERIMENTS.find(e => e.id === hoverId);
    tooltipEl.innerHTML = `<strong>Expt ${exp.id}: ${exp.shortTitle}</strong><br><span style="color:#475569">${exp.apparatus.slice(0, 4).join(', ')}…</span><br><span style="color:#1d4ed8;font-weight:600">Click bench to start live 3D recording</span>`;
    tooltipEl.classList.remove('hidden');
  }
);

window.addEventListener('pointermove', (e) => {
  if (!tooltipEl.classList.contains('hidden')) {
    tooltipEl.style.left = `${Math.min(window.innerWidth - 290, e.clientX + 14)}px`;
    tooltipEl.style.top = `${Math.max(60, e.clientY - 12)}px`;
  }
});

// Register exact apparatus onto each of the 10 benches
classroom.registerApparatus(1, buildExp1);
classroom.registerApparatus(2, buildExp2);
classroom.registerApparatus(3, buildExp3);
classroom.registerApparatus(4, buildExp4);
classroom.registerApparatus(5, buildExp5);
classroom.registerApparatus(6, buildExp6);
classroom.registerApparatus(7, buildExp7);
classroom.registerApparatus(8, buildExp8);
classroom.registerApparatus(9, buildExp9);
classroom.registerApparatus(10, buildExp10);

// Initialize Resizable / Minimizable / Maximizable Panel Manager
const panelManager = initPanelManager(() => {
  classroom.handleResize();
  if (document.getElementById('rtab-graph').classList.contains('active') && activeExpId) {
    drawCurrentGraph();
  }
});

// Initialize Chatbot
const chatbot = new LabChatbot(
  {
    panel: document.getElementById('chatbot-panel'),
    toggleBtn: document.getElementById('btn-chatbot-top'),
    closeBtn: document.getElementById('btn-close-chat'),
    messagesEl: document.getElementById('chat-messages'),
    inputEl: document.getElementById('chat-input'),
    sendBtn: document.getElementById('chat-send'),
    chipsEl: document.getElementById('chat-chips'),
    expTagEl: document.getElementById('chat-exp-tag')
  },
  () => {
    const id = activeExpId || 1;
    const live = computeLiveReadings(id, expStates[id]);
    const res = computeFinalResult(id, expTables[id], expStates[id]);
    return { expId: id, liveReadings: live, finalResult: res };
  }
);

function returnToOverview() {
  stopGuidedDemo();
  closeMicroscopeView(false);
  activeExpId = null;
  document.body.classList.remove('exp-mode', 'right-minimized');
  stepStrip.classList.add('hidden');
  circuitPanel.classList.add('hidden');
  rightPanel.classList.add('hidden');
  document.getElementById('right-restore-pill').classList.add('hidden');
  btnOverview.classList.add('hidden');
  btnTakeReadingsTop.classList.add('hidden');
  expSelect.value = 'overview';
  subtitleEl.textContent = 'Classroom View — Select a bench to start live 3D recording';
  document.querySelectorAll('.dock-card').forEach(c => c.classList.remove('active'));
  chatbot.setActiveExperiment(null);
  classroom.handleResize();
  classroom.flyToOverview();
}

btnOverview.addEventListener('click', returnToOverview);

function selectExperiment(expId) {
  stopGuidedDemo();
  closeMicroscopeView(false);
  activeExpId = expId;
  activeStepIdx = 0;
  tooltipEl.classList.add('hidden');

  const exp = EXPERIMENTS.find(e => e.id === expId);
  const theme = EXP_THEMES[expId] || { accent: '#1d4ed8', tint: '#eff6ff' };
  document.documentElement.style.setProperty('--exp-accent', theme.accent);
  document.documentElement.style.setProperty('--exp-tint', theme.tint);

  document.body.classList.add('exp-mode');
  stepStrip.classList.remove('hidden', 'collapsed', 'maximized');
  document.getElementById('btn-min-strip').textContent = '−';
  document.getElementById('btn-max-strip').textContent = '□';

  circuitPanel.classList.remove('hidden', 'collapsed', 'maximized');
  document.getElementById('btn-min-circuit').textContent = '−';
  document.getElementById('btn-max-circuit').textContent = '□';
  circuitPanelTitle.textContent = exp.diagramTitle || (exp.diagramType === 'circuit' ? 'Circuit Diagram' : 'Optical Setup Diagram');

  panelManager.resetRightPanel();
  btnOverview.classList.remove('hidden');

  // Show "Take Readings" cue tag prominently for Expt 10 (Air Wedge Travelling Microscope)
  const isAirWedge = expId === 10;
  btnTakeReadingsTop.classList.toggle('hidden', !isAirWedge);
  airwedgeCueBox.classList.toggle('hidden', !isAirWedge);

  expSelect.value = String(expId);
  subtitleEl.textContent = `Experiment ${exp.id}: ${exp.shortTitle}`;

  document.querySelectorAll('.dock-card').forEach(c => {
    c.classList.toggle('active', Number(c.dataset.expId) === expId);
  });

  classroom.handleResize();
  classroom.flyToBench(expId);
  chatbot.setActiveExperiment(exp);
  renderManualDetails(exp);
  renderControls(exp);
  refreshLiveAndTables();
  requestAnimationFrame(() => panelManager.syncCircuitPosition());
}

// Right Console Tabs
document.querySelectorAll('.tab-btn[data-rtab]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn[data-rtab]').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('#right-panel .tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`rtab-${btn.dataset.rtab}`).classList.add('active');
    if (btn.dataset.rtab === 'graph' && activeExpId) {
      drawCurrentGraph();
    }
  });
});

function renderManualDetails(exp) {
  document.getElementById('exp-unit').textContent = exp.unit;
  document.getElementById('exp-title').textContent = exp.title;
  document.getElementById('exp-aim').textContent = exp.aim;

  document.getElementById('apparatus-list').innerHTML = exp.apparatus.map(a => `<li>${a}</li>`).join('');
  document.getElementById('formula-list').innerHTML = exp.formulas.map(f =>
    `<div class="formula-card"><div class="flabel">${f.label}</div><div class="ftex">${f.tex}</div></div>`
  ).join('');
  document.getElementById('precautions-list').innerHTML = exp.precautions.map(p => `<li>${p}</li>`).join('');
  document.getElementById('lc-list').innerHTML = LEAST_COUNTS.map(l =>
    `<li><strong>${l.instrument}:</strong> ${l.lc} — <span style="color:#64748b">${l.derivation}</span></li>`
  ).join('');

  renderProcedureSteps(exp);
}

function renderProcedureSteps(exp) {
  const cur = exp.procedure[activeStepIdx];
  document.getElementById('step-counter').textContent = `Step ${activeStepIdx + 1} / ${exp.procedure.length}`;
  document.getElementById('step-part-tag').textContent = cur.part;
  document.getElementById('active-step-text').textContent = cur.text;
  const pct = ((activeStepIdx + 1) / exp.procedure.length) * 100;
  document.getElementById('step-progress-fill').style.width = `${pct}%`;

  const procEl = document.getElementById('procedure-list');
  procEl.innerHTML = exp.procedure.map((step, i) => `
    <li class="${i === activeStepIdx ? 'active-step' : ''}" data-step="${i}">
      <span class="step-part">Step ${i + 1} — ${step.part}</span>
      ${step.text}
    </li>
  `).join('');

  procEl.querySelectorAll('li').forEach(li => {
    li.addEventListener('click', () => {
      activeStepIdx = Number(li.dataset.step);
      renderProcedureSteps(exp);
    });
  });
}

document.getElementById('btn-prev-step').addEventListener('click', () => {
  if (!activeExpId) return;
  activeStepIdx = Math.max(0, activeStepIdx - 1);
  renderProcedureSteps(EXPERIMENTS.find(e => e.id === activeExpId));
});

document.getElementById('btn-next-step').addEventListener('click', () => {
  if (!activeExpId) return;
  const exp = EXPERIMENTS.find(e => e.id === activeExpId);
  activeStepIdx = Math.min(exp.procedure.length - 1, activeStepIdx + 1);
  renderProcedureSteps(exp);
});

demoBtn.addEventListener('click', () => {
  if (demoTimer) stopGuidedDemo();
  else if (activeExpId) startGuidedDemo(activeExpId);
});

function stopGuidedDemo() {
  if (demoTimer) {
    clearInterval(demoTimer);
    demoTimer = null;
  }
  demoBtn.textContent = 'Auto-Run Procedure';
}

function startGuidedDemo(expId) {
  const exp = EXPERIMENTS.find(e => e.id === expId);
  demoBtn.textContent = 'Stop Auto-Run';
  activeStepIdx = 0;
  renderProcedureSteps(exp);

  let tick = 0;
  const sweep = getDemoFrames(expId);
  demoTimer = setInterval(() => {
    if (!activeExpId || activeExpId !== expId || tick >= sweep.length) {
      stopGuidedDemo();
      return;
    }
    const frame = sweep[tick];
    Object.assign(expStates[expId], frame.patch);
    if (typeof frame.step === 'number') {
      activeStepIdx = Math.min(exp.procedure.length - 1, frame.step);
      renderProcedureSteps(exp);
    }
    renderControls(exp);
    const live = computeLiveReadings(expId, expStates[expId]);
    if (frame.record) {
      recordSingleRow(expId, expStates[expId], live, expTables[expId]);
    }
    refreshLiveAndTables();
    tick++;
  }, 650);
}

function getDemoFrames(expId) {
  switch (expId) {
    case 1: return [
      { step: 0, patch: { mode: 'grating', laserOn: true, D: 76, order: 1 }, record: true },
      { step: 2, patch: { order: 2 }, record: true },
      { step: 2, patch: { order: 3 }, record: true },
      { step: 3, patch: { order: 4 }, record: true },
      { step: 4, patch: { mode: 'particle', D: 14, order: 1 }, record: true },
      { step: 5, patch: { D: 14, order: 2 }, record: true },
      { step: 6, patch: { D: 19, order: 1 }, record: true }
    ];
    case 2: return [
      { step: 0, patch: { laserOn: true, d: 0.60 }, record: true },
      { step: 2, patch: { d: 1.20 }, record: true },
      { step: 2, patch: { d: 1.80 }, record: true },
      { step: 3, patch: { d: 2.30 }, record: true }
    ];
    case 3: return [0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2].map((v, i) => ({
      step: i < 2 ? 2 : i < 6 ? 3 : 4,
      patch: { powerOn: true, zeroed: true, current: v },
      record: true
    }));
    case 4: return [
      { step: 0, patch: { powerOn: true, r1Select: '50', hGain: 1.0, vGain: 1.0 }, record: false },
      { step: 3, patch: { hGain: 1.3, vGain: 1.3 }, record: true },
      { step: 4, patch: { r1Select: '150', hGain: 1.2, vGain: 1.2 }, record: true }
    ];
    case 5: return [70, 66, 62, 58, 54, 50, 46, 42].map((t, i) => ({
      step: i === 0 ? 2 : i < 6 ? 3 : 4,
      patch: { powerOn: true, heaterOn: false, tempC: t },
      record: true
    }));
    case 6: return [
      { step: 1, patch: { stage: 'calibration', solenoidI: 1.0 }, record: true },
      { step: 1, patch: { stage: 'calibration', solenoidI: 2.0 }, record: true },
      { step: 1, patch: { stage: 'calibration', solenoidI: 3.0 }, record: true },
      { step: 3, patch: { stage: 'hall', solenoidI: 1.0, sampleI: 1.0 }, record: true },
      { step: 3, patch: { stage: 'hall', solenoidI: 1.0, sampleI: 2.0 }, record: true },
      { step: 4, patch: { stage: 'hall', solenoidI: 1.0, sampleI: 4.0 }, record: true }
    ];
    case 7: return [1, 2, 3, 4, 5].map((R, i) => ({
      step: i < 3 ? 1 : 3,
      patch: { keyClosed: true, gapMode: 'left', R, jockeyPos: Number(((100 * R) / (R + 2.15)).toFixed(1)), wireRadiusPos: i + 1, zeroError: 10 },
      record: true
    }));
    case 8: return [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000].map((f, i) => ({
      step: i < 4 ? 2 : 3,
      patch: { fgOn: true, capSelect: 'C1', freq: f },
      record: true
    }));
    case 9: return ['0', '50', '250', '500', '750', '1000', '5000', 'inf'].map((rl, i) => ({
      step: i < 2 ? 1 : i < 6 ? 2 : 3,
      patch: { lampOn: true, lightMode: 'sun', rlIndex: rl },
      record: true
    }));
    case 10: return [9.712, 9.663, 9.613, 9.564, 9.514, 8.662, 3.972].map((pos, i) => ({
      step: i < 4 ? 3 : 4,
      patch: { lampOn: true, microX: pos },
      record: true
    }));
    default: return [];
  }
}

function renderControls(exp) {
  const el = document.getElementById('controls-container');
  const state = expStates[exp.id];
  el.innerHTML = '';

  for (const ctrl of exp.controlsSchema) {
    const wrap = document.createElement('div');
    wrap.className = 'control-item';

    if (ctrl.type === 'range') {
      wrap.innerHTML = `
        <div class="control-head"><span>${ctrl.label}</span><span id="val-${ctrl.key}">${state[ctrl.key]}</span></div>
        <input type="range" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${state[ctrl.key]}" />
      `;
      const inp = wrap.querySelector('input');
      inp.addEventListener('input', () => {
        state[ctrl.key] = Number(inp.value);
        wrap.querySelector(`#val-${ctrl.key}`).textContent = inp.value;
        refreshLiveAndTables();
      });
    } else if (ctrl.type === 'select') {
      const optsHtml = ctrl.options.map(o => `<option value="${o.value}" ${String(state[ctrl.key]) === String(o.value) ? 'selected' : ''}>${o.label}</option>`).join('');
      wrap.innerHTML = `<div class="control-head"><span>${ctrl.label}</span></div><select>${optsHtml}</select>`;
      const sel = wrap.querySelector('select');
      sel.addEventListener('change', () => {
        state[ctrl.key] = sel.value;
        refreshLiveAndTables();
      });
    } else if (ctrl.type === 'toggle') {
      const on = !!state[ctrl.key];
      wrap.innerHTML = `
        <div class="control-head"><span>${ctrl.label}</span></div>
        <button class="toggle-btn ${on ? 'on' : 'off'}">${on ? 'ON / ACTIVE' : 'OFF'}</button>
      `;
      const btn = wrap.querySelector('button');
      btn.addEventListener('click', () => {
        state[ctrl.key] = !state[ctrl.key];
        btn.className = `toggle-btn ${state[ctrl.key] ? 'on' : 'off'}`;
        btn.textContent = state[ctrl.key] ? 'ON / ACTIVE' : 'OFF';
        refreshLiveAndTables();
      });
    }
    el.appendChild(wrap);
  }
}

function refreshLiveAndTables(flashTables = false) {
  if (!activeExpId) return;
  const exp = EXPERIMENTS.find(e => e.id === activeExpId);
  const state = expStates[activeExpId];
  const live = computeLiveReadings(activeExpId, state);

  // Sync left Circuit / Optical Setup Diagram live
  renderCircuitDiagram(circuitDiagramSvg, activeExpId, state, live);

  // Sync Microscope Eyepiece HUD if open
  if (activeExpId === 10 && microscopeOpen) {
    syncMicroscopeHUD(live);
  }

  document.getElementById('live-readings').innerHTML = live.readings.map(r => `
    <div class="reading-card">
      <div class="rlbl">${r.label}</div>
      <div class="rval">${r.value}<span class="runit">${r.unit}</span></div>
    </div>
  `).join('');

  const tablesEl = document.getElementById('tables-container');
  const tablesData = expTables[activeExpId];
  tablesEl.innerHTML = exp.tables.map(t => {
    const rows = tablesData[t.id] || [];
    const headerRow = t.columns.map(c => `<th>${c.label}</th>`).join('');
    const unitRow = t.columns.map(c => `<th>${c.unit}</th>`).join('');
    const bodyRows = rows.length
      ? rows.map((r, idx) => `<tr class="${flashTables && idx === rows.length - 1 ? 'flash-row' : ''}">${t.columns.map(c => `<td>${r[c.key] ?? '-'}</td>`).join('')}</tr>`).join('')
      : `<tr><td colspan="${t.columns.length}" style="color:#64748b;padding:10px">No observations recorded yet.</td></tr>`;
    return `
      <div class="table-block">
        <h4>${t.title}</h4>
        <table class="obs-table">
          <thead><tr>${headerRow}</tr><tr class="unit-row">${unitRow}</tr></thead>
          <tbody>${bodyRows}</tbody>
        </table>
      </div>
    `;
  }).join('');

  const res = computeFinalResult(activeExpId, tablesData, state);
  const resHtml = `<strong>Calculated Result:</strong><br>${res.summary.join('<br>')}`;
  document.getElementById('result-box-live').innerHTML = resHtml;
  document.getElementById('result-box-table').innerHTML = resHtml;
  document.getElementById('result-box-graph').innerHTML = resHtml;
  document.getElementById('graph-title').textContent = exp.graphTitle;

  if (document.getElementById('rtab-graph').classList.contains('active')) {
    drawCurrentGraph();
  }
}

function drawCurrentGraph() {
  if (!activeExpId) return;
  const canvas = document.getElementById('exp-graph-canvas');
  const state = expStates[activeExpId];
  const live = computeLiveReadings(activeExpId, state);
  renderExperimentGraph(canvas, activeExpId, expTables[activeExpId], live, state);
}

document.getElementById('btn-record-row').addEventListener('click', () => {
  if (!activeExpId) return;
  const state = expStates[activeExpId];
  const live = computeLiveReadings(activeExpId, state);
  recordSingleRow(activeExpId, state, live, expTables[activeExpId]);
  refreshLiveAndTables(true);
  showToast(`Recorded reading for Expt ${activeExpId}`);
});

document.getElementById('btn-auto-trial').addEventListener('click', () => {
  if (!activeExpId) return;
  expTables[activeExpId] = autoPopulateTrial(activeExpId, expStates[activeExpId]);
  refreshLiveAndTables(true);
  showToast(`Full trial recorded for Expt ${activeExpId} — check Tabular Column & Graph`);
});

document.getElementById('btn-clear-table').addEventListener('click', () => {
  if (!activeExpId) return;
  const exp = EXPERIMENTS.find(e => e.id === activeExpId);
  for (const t of exp.tables) expTables[activeExpId][t.id] = [];
  refreshLiveAndTables();
  showToast('Observation table cleared');
});

// =========================================================================
// Air Wedge Microscope Eyepiece "Take Readings" Mode (Expt 10)
// =========================================================================
const microSlider = document.getElementById('micro-eyepiece-slider');
const eyeCanvas = document.getElementById('microscope-eyepiece-canvas');
const vernierCanvas = document.getElementById('vernier-scale-canvas');

function syncMicroscopeHUD(live) {
  const st = expStates[10];
  const d = live.derived;
  microSlider.value = st.microX;
  document.getElementById('micro-pos-lbl').textContent = Number(st.microX).toFixed(3);
  document.getElementById('micro-msr').textContent = d.msrCm.toFixed(2);
  document.getElementById('micro-vsc').textContent = String(d.vsc);
  document.getElementById('micro-tr').textContent = `${d.trCm.toFixed(3)} cm`;
  renderMicroscopeEyepiece(eyeCanvas, vernierCanvas, st, live);
}

function openMicroscopeView() {
  if (activeExpId !== 10) selectExperiment(10);
  microscopeOpen = true;
  microscopeHud.classList.remove('hidden');
  classroom.flyToMicroscope(10, expStates[10].microX);
  const live = computeLiveReadings(10, expStates[10]);
  syncMicroscopeHUD(live);
}

function closeMicroscopeView(flyBack = true) {
  if (!microscopeOpen) return;
  microscopeOpen = false;
  microscopeHud.classList.add('hidden');
  if (flyBack && activeExpId === 10) {
    classroom.flyToBench(10);
  }
}

btnTakeReadingsTop.addEventListener('click', openMicroscopeView);
document.getElementById('btn-take-readings-panel').addEventListener('click', openMicroscopeView);
document.getElementById('btn-exit-microscope').addEventListener('click', () => closeMicroscopeView(true));

function setMicroPos(newVal) {
  const clamped = Math.max(3.600, Math.min(9.800, Math.round(newVal * 1000) / 1000));
  expStates[10].microX = clamped;
  if (microscopeOpen) {
    classroom.flyToMicroscope(10, clamped);
  }
  const ctrlSlider = document.querySelector('#controls-container input[type="range"]');
  if (ctrlSlider) ctrlSlider.value = clamped;
  const ctrlLbl = document.getElementById('val-microX');
  if (ctrlLbl) ctrlLbl.textContent = clamped.toFixed(3);
  refreshLiveAndTables();
}

microSlider.addEventListener('input', () => setMicroPos(Number(microSlider.value)));
document.querySelectorAll('.fine-btns button[data-step]').forEach(btn => {
  btn.addEventListener('click', () => setMicroPos(Number(expStates[10].microX) + Number(btn.dataset.step)));
});
document.querySelectorAll('.jump-btns button[data-jump]').forEach(btn => {
  btn.addEventListener('click', () => setMicroPos(Number(btn.dataset.jump)));
});

document.getElementById('btn-micro-record').addEventListener('click', () => {
  const state = expStates[10];
  const live = computeLiveReadings(10, state);
  recordSingleRow(10, state, live, expTables[10]);
  refreshLiveAndTables(true);
  const countT1 = expTables[10].t1.length;
  const countT2 = expTables[10].t2.length;
  document.getElementById('micro-last-msg').textContent = `Recorded TR = ${live.derived.trCm.toFixed(3)} cm (Table 1: ${countT1} rows, Table 2: ${countT2} rows)`;
  showToast(`Recorded Microscope Reading: ${live.derived.trCm.toFixed(3)} cm`);
});

// Safety Modal
const safetyModal = document.getElementById('safety-modal');
document.getElementById('safety-body').innerHTML = `
  <h4>Do…</h4>
  <ul class="clean-list">${LAB_SAFETY.dos.map(d => `<li>${d}</li>`).join('')}</ul>
  <h4 class="dont">Don't…</h4>
  <ul class="clean-list">${LAB_SAFETY.donts.map(d => `<li>${d}</li>`).join('')}</ul>
`;
document.getElementById('btn-safety').addEventListener('click', () => safetyModal.classList.remove('hidden'));
document.getElementById('btn-close-safety').addEventListener('click', () => safetyModal.classList.add('hidden'));

let frameCounter = 0;
function animate(now) {
  requestAnimationFrame(animate);
  const tSec = now * 0.001;
  frameCounter++;

  if (activeExpId !== null) {
    // Update active bench every frame for silky-smooth animations & zero wasted CPU on hidden benches
    const st = expStates[activeExpId];
    const live = computeLiveReadings(activeExpId, st);
    classroom.updateApparatus(activeExpId, st, live, tSec);
  } else {
    // In Classroom Overview, update benches staggered cleanly
    const id = (frameCounter % 10) + 1;
    const st = expStates[id];
    const live = computeLiveReadings(id, st);
    classroom.updateApparatus(id, st, live, tSec);
  }
  classroom.render(now);
}
requestAnimationFrame(animate);

// Optional deep-link params: ?exp=1..10, ?auto=1, ?tab=live|table|graph|manual, ?microscope=1
const urlParams = new URLSearchParams(window.location.search);
const initExp = Number(urlParams.get('exp'));
if (initExp >= 1 && initExp <= 10) {
  selectExperiment(initExp);
  if (urlParams.get('auto') === '1') {
    expTables[initExp] = autoPopulateTrial(initExp, expStates[initExp]);
    refreshLiveAndTables();
  }
  const initTab = urlParams.get('tab');
  if (initTab) {
    const tbtn = document.querySelector(`.tab-btn[data-rtab="${initTab}"]`);
    if (tbtn) tbtn.click();
  }
  if (initExp === 10 && urlParams.get('microscope') === '1') {
    setTimeout(() => openMicroscopeView(), 200);
  }
}
