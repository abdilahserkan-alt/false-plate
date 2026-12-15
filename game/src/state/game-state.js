// The state of the hunt: ink, Mara's pages, and the retouch clock are the
// three currencies, and every verdict trades one against another.
import { plateByNumber } from '../plates/eighteen-plates-of-the-archive.js';
import { forgePlate, ghostMarkersFor } from '../lie/forge-nine-lies.js';

export const PLATE_SECONDS = 252; // 04:12 — Mara retouches this plate in 04:12.
export const ASK_WITNESS_COST = 40;
export const WRONG_STAMP_CLOCK = 25;

export function newGame() {
  return {
    plateNumber: 1,
    ink: 36,
    maraPages: 3,
    clock: PLATE_SECONDS,
    locked: new Set(),
    accusedId: null,
    verdicts: [],
    correct: 0,
    wrong: 0,
    asked: 0,
    platesCleared: 0,
    finished: false,
    ending: null,
    message: 'Find a difference. Then stamp which picture is lying.',
    witnessLine: '',
    maraLine: '',
    honourLine: '',
    honours: new Set(),
    lastStamp: null,
    revivedId: null,
  };
}

export function sceneFor(state) {
  return forgePlate(plateByNumber(state.plateNumber));
}

export function ghostsFor(state) {
  return ghostMarkersFor(plateByNumber(state.plateNumber));
}

export function liesRemain(state, scene) {
  return scene.lies.filter((lie) => !state.locked.has(lie.id)).length;
}

export function accuracy(state) {
  const total = state.correct + state.wrong;
  return total === 0 ? 1 : state.correct / total;
}

export function formatClock(seconds) {
  const safe = Math.max(0, Math.ceil(seconds));
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}
