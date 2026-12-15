// Save and resume: the ledger survives closing the archive. State is
// stored locally in the browser — verdicts, ink, pages, plate, honours —
// and restored on return, unless a shot scene or a fresh R asks for a
// clean archive. Mara remembers your verdicts; so does the browser.
const SAVE_KEY = 'false-plate-ledger-v1';

function storage() {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch {
    return null;
  }
}

export function serialiseState(state) {
  return JSON.stringify({
    plateNumber: state.plateNumber,
    ink: state.ink,
    maraPages: state.maraPages,
    clock: state.clock,
    locked: [...state.locked],
    verdicts: state.verdicts,
    correct: state.correct,
    wrong: state.wrong,
    asked: state.asked,
    platesCleared: state.platesCleared,
    finished: state.finished,
    honours: state.honours ? [...state.honours] : [],
  });
}

export function saveState(state) {
  const store = storage();
  if (!store) return false;
  try {
    store.setItem(SAVE_KEY, serialiseState(state));
    return true;
  } catch {
    return false;
  }
}

export function loadSavedState() {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data.plateNumber !== 'number') return null;
    if (data.plateNumber < 1 || data.plateNumber > 18) return null;
    if (!Array.isArray(data.verdicts) || !Array.isArray(data.locked)) return null;
    return data;
  } catch {
    return null;
  }
}

export function applySavedState(state, data) {
  state.plateNumber = data.plateNumber;
  state.ink = data.ink;
  state.maraPages = data.maraPages;
  state.clock = data.clock;
  state.locked = new Set(data.locked);
  state.verdicts = data.verdicts;
  state.correct = data.correct;
  state.wrong = data.wrong;
  state.asked = data.asked;
  state.platesCleared = data.platesCleared;
  state.finished = false;
  state.ending = null;
  state.accusedId = null;
  state.honours = new Set(data.honours || []);
  state.message = `The archive re-opens where you left it: plate ${data.plateNumber}, `
    + `${data.verdicts.length} verdicts in the ledger. Mara remembers them all.`;
  return state;
}

export function clearSavedState() {
  const store = storage();
  if (!store) return false;
  try {
    store.removeItem(SAVE_KEY);
    return true;
  } catch {
    return false;
  }
}

export function hasSavedState() {
  return loadSavedState() !== null;
}
