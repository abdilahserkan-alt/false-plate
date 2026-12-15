// FALSE PLATE — boot and wiring. Every difference is a lie one picture
// tells: click a difference to accuse it, then stamp which plate is lying.
import { newGame, sceneFor, ghostsFor } from './state/game-state.js';
import { drawScene } from './render/draw-the-two-plates.js';
import { grabHud, paintHud } from './render/hud-panels.js';
import { accuse, stampVerdict, askWitness } from './lie/stamp-the-false-plate.js';
import { advanceArchive } from './state/advance-the-archive.js';
import { tickClock } from './clock/retouch-clock.js';
import { lieAtPoint, canvasPoint } from './input/click-to-accuse.js';
import { stampSound, tearSound, witnessSound, pageSound } from './audio/paper-and-stamp-sounds.js';
import { applyShotScene } from './state/shot-scenes.js';
import { validateArchive } from './validate/solvability-validator.js';

const canvas = document.getElementById('plates');
const ctx = canvas.getContext('2d');
const hud = grabHud();
let state = newGame();
let scene = sceneFor(state);

const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  applyShotScene(state, shot);
  scene = sceneFor(state);
}

const report = validateArchive();
if (!report.ok) console.error('FALSE PLATE validator:', report.problems);
else console.log('FALSE PLATE archive valid:', report.counts);

function repaint() {
  drawScene(ctx, state, scene, ghostsFor(state));
  paintHud(hud, state, scene);
}

function afterAction(result) {
  if (result && result.ok && result.right) { stampSound(); witnessSound(); }
  if (result && result.ok && result.right === false) tearSound();
  const flow = advanceArchive(state, scene);
  if (flow !== 'hunting') {
    pageSound();
    scene = sceneFor(state);
  }
  repaint();
}

canvas.addEventListener('click', (event) => {
  if (state.finished) return;
  const point = canvasPoint(canvas, event);
  const lie = lieAtPoint(scene, point.x, point.y);
  if (lie && !state.locked.has(lie.id)) {
    accuse(state, scene, lie.id);
    repaint();
  } else if (lie) {
    state.message = `${lie.objectName} is already stamped true. ${scene.lies.length - state.locked.size} lies remain.`;
    repaint();
  }
});

function doStamp(side) {
  if (state.finished) return;
  afterAction(stampVerdict(state, scene, side));
}

function doAsk() {
  if (state.finished) return;
  const result = askWitness(state, scene);
  if (result.ok) witnessSound();
  repaint();
}

document.getElementById('stamp-left').addEventListener('click', () => doStamp('left'));
document.getElementById('stamp-right').addEventListener('click', () => doStamp('right'));
document.getElementById('ask-witness').addEventListener('click', doAsk);

window.addEventListener('keydown', (event) => {
  if (event.key === '1') doStamp('left');
  else if (event.key === '2') doStamp('right');
  else if (event.key === '3') doAsk();
  else if (event.key === 'r' || event.key === 'R') {
    state = newGame();
    scene = sceneFor(state);
    repaint();
  } else if (event.key === 'Tab') {
    event.preventDefault();
    const open = scene.lies.filter((lie) => !state.locked.has(lie.id));
    if (open.length) {
      const index = open.findIndex((lie) => lie.id === state.accusedId);
      accuse(state, scene, open[(index + 1) % open.length].id);
      repaint();
    }
  }
});

let lastTick = performance.now();
function loop(now) {
  const elapsed = (now - lastTick) / 1000;
  lastTick = now;
  if (!shot && !state.finished && elapsed > 0 && elapsed < 2) {
    const before = Math.ceil(state.clock);
    tickClock(state, elapsed);
    if (Math.ceil(state.clock) !== before) repaint();
  }
  requestAnimationFrame(loop);
}

repaint();
requestAnimationFrame(loop);
