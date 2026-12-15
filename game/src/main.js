// FALSE PLATE — boot and wiring. Every difference is a lie one picture
// tells: click a difference to accuse it, read its catalogue pin, then
// stamp which plate is lying. Overlay, keyboard atlas, honours, save and
// the procedural soundscape all hang off this one loop.
import { newGame, sceneFor, ghostsFor } from './state/game-state.js';
import { drawScene } from './render/draw-the-two-plates.js';
import { grabHud, paintHud } from './render/hud-panels.js';
import { accuse, stampVerdict, askWitness } from './lie/stamp-the-false-plate.js';
import { advanceArchive } from './state/advance-the-archive.js';
import { tickClock } from './clock/retouch-clock.js';
import { lieAtPoint, canvasPoint } from './input/click-to-accuse.js';
import {
  stampSlam, wrongTear, maraBrush, witnessChime, pageTurn, paperRustle,
  accuseTick, clockTick, clockRunsOut, endingChord, honourChime,
  setMuted, isMuted,
} from './audio/procedural-soundscapes.js';
import { applyShotScene } from './state/shot-scenes.js';
import { validateDeepArchive } from './validate/deep-archive-validator.js';
import { renderOverlay, hideOverlay } from './ui/help-and-field-guide.js';
import { actionForKey, cycleAccusation, accuseInDirection } from './input/keyboard-atlas.js';
import { newlyEarned } from './ledger/ledger-honours.js';
import {
  loadSavedState, applySavedState, saveState, clearSavedState,
} from './state/save-and-resume.js';

const canvas = document.getElementById('plates');
const ctx = canvas.getContext('2d');
const hud = grabHud();
const overlay = document.getElementById('overlay');
let state = newGame();
let scene = sceneFor(state);
let overlayMode = null;

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const overlayParam = params.get('overlay');
if (shot) {
  applyShotScene(state, shot);
  scene = sceneFor(state);
} else {
  const saved = loadSavedState();
  if (saved && saved.verdicts.length > 0) {
    applySavedState(state, saved);
    scene = sceneFor(state);
  }
}

const report = validateDeepArchive();
if (!report.ok) console.error('FALSE PLATE validator:', report.problems);
else console.log('FALSE PLATE archive valid:', report.counts);

function repaint(nowMs = performance.now()) {
  drawScene(ctx, state, scene, ghostsFor(state), shot ? 700 : nowMs);
  paintHud(hud, state, scene);
  if (overlayMode) renderOverlay(overlay, overlayMode, state, scene);
}

function checkHonours() {
  const fresh = newlyEarned(state, state.honours);
  for (const honour of fresh) {
    state.honours.add(honour.id);
    state.honourLine = `Honour earned: ${honour.name} — ${honour.note}`;
    honourChime();
  }
}

function persist() {
  if (!shot) saveState(state);
}

function afterAction(result) {
  if (result && result.ok && result.right) {
    stampSlam();
    witnessChime(state.plateNumber);
  }
  if (result && result.ok && result.right === false) {
    wrongTear();
    if (result.revived) maraBrush();
  }
  const flow = advanceArchive(state, scene);
  if (flow === 'advanced') {
    pageTurn();
    paperRustle();
    scene = sceneFor(state);
  } else if (flow === 'finished') {
    endingChord(state.ending.id);
    scene = sceneFor(state);
  }
  checkHonours();
  persist();
  repaint();
}

canvas.addEventListener('click', (event) => {
  if (state.finished || overlayMode) return;
  const point = canvasPoint(canvas, event);
  const lie = lieAtPoint(scene, point.x, point.y);
  if (lie && !state.locked.has(lie.id)) {
    accuse(state, scene, lie.id);
    accuseTick();
    repaint();
  } else if (lie) {
    state.message = `${lie.objectName} is already stamped true. ${scene.lies.length - state.locked.size} lies remain.`;
    repaint();
  }
});

function doStamp(side) {
  if (state.finished || overlayMode) return;
  afterAction(stampVerdict(state, scene, side));
}

function doAsk() {
  if (state.finished || overlayMode) return;
  const result = askWitness(state, scene);
  if (result.ok) witnessChime(state.plateNumber);
  checkHonours();
  persist();
  repaint();
}

function accuseLie(lie) {
  if (!lie) return;
  accuse(state, scene, lie.id);
  accuseTick();
  repaint();
}

function toggleOverlay(mode) {
  overlayMode = overlayMode === mode ? null : mode;
  if (overlayMode) {
    paperRustle();
    renderOverlay(overlay, overlayMode, state, scene);
  } else {
    hideOverlay(overlay);
  }
}

document.getElementById('stamp-left').addEventListener('click', () => doStamp('left'));
document.getElementById('stamp-right').addEventListener('click', () => doStamp('right'));
document.getElementById('ask-witness').addEventListener('click', doAsk);
document.getElementById('open-help').addEventListener('click', () => toggleOverlay('help'));
document.getElementById('open-guide').addEventListener('click', () => toggleOverlay('guide'));
document.getElementById('open-archive').addEventListener('click', () => toggleOverlay('archive'));

window.addEventListener('keydown', (event) => {
  const action = actionForKey(event.key);
  if (!action) return;
  if (action === 'cycle-accusation') event.preventDefault();
  switch (action) {
    case 'stamp-left': doStamp('left'); break;
    case 'stamp-right': doStamp('right'); break;
    case 'ask-witness': doAsk(); break;
    case 'cycle-accusation':
      if (!overlayMode) accuseLie(cycleAccusation(state, scene, event.shiftKey ? -1 : 1));
      break;
    case 'accuse-east': if (!overlayMode) accuseLie(accuseInDirection(state, scene, 'east')); break;
    case 'accuse-west': if (!overlayMode) accuseLie(accuseInDirection(state, scene, 'west')); break;
    case 'accuse-south': if (!overlayMode) accuseLie(accuseInDirection(state, scene, 'south')); break;
    case 'accuse-north': if (!overlayMode) accuseLie(accuseInDirection(state, scene, 'north')); break;
    case 'overlay-help': toggleOverlay('help'); break;
    case 'overlay-guide': toggleOverlay('guide'); break;
    case 'overlay-archive': toggleOverlay('archive'); break;
    case 'close-overlay':
      overlayMode = null;
      hideOverlay(overlay);
      break;
    case 'mute': {
      const muted = setMuted(!isMuted());
      state.honourLine = muted ? 'Archive sounds muted. Press M to hear the plates again.'
        : 'Archive sounds on: paper, stamps, witnesses, Mara\u2019s brush.';
      repaint();
      break;
    }
    case 'restart':
      clearSavedState();
      state = newGame();
      scene = sceneFor(state);
      overlayMode = null;
      hideOverlay(overlay);
      paperRustle();
      repaint();
      break;
    default: break;
  }
});

let lastTick = performance.now();
let lastPaint = 0;
function loop(now) {
  const elapsed = (now - lastTick) / 1000;
  lastTick = now;
  if (!shot && !state.finished && !overlayMode && elapsed > 0 && elapsed < 2) {
    const before = Math.ceil(state.clock);
    const ticked = tickClock(state, elapsed);
    if (ticked === 'mara-took-a-page') {
      clockRunsOut();
      persist();
      repaint(now);
    } else if (Math.ceil(state.clock) !== before) {
      if (state.clock <= 40) clockTick(true);
      repaint(now);
    }
  }
  // Animate the accused ring and the settling stamp at a clerkly 20fps;
  // a still plate does not need repainting.
  const stampSettling = state.lastStamp && now - state.lastStamp.at < 450;
  if (!shot && (state.accusedId || stampSettling || state.revivedId)
    && now - lastPaint > 50) {
    lastPaint = now;
    drawScene(ctx, state, scene, ghostsFor(state), now);
  }
  requestAnimationFrame(loop);
}

if (overlayParam && ['help', 'guide', 'archive'].includes(overlayParam)) {
  overlayMode = overlayParam;
}
repaint();
requestAnimationFrame(loop);
