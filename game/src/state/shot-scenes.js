// Shot scenes: ?shot=1..4 lays the archive mid-hunt so screenshots show the
// real game at its most complete — markers locked, lies remaining, ledger
// full, a re-read plate ghosted, and Mara herself on the last plate.
// History is seeded from the archive's own lies, plate by plate, so the
// ledger headline, the statistics strip and Mara's memory all agree with
// the verdicts on screen. These are states the game's own rules reach.
import { sceneFor } from './game-state.js';
import { accuse, stampVerdict, askWitness } from '../lie/stamp-the-false-plate.js';
import { forgePlate } from '../lie/forge-nine-lies.js';
import { plateByNumber } from '../plates/eighteen-plates-of-the-archive.js';
import { recordVerdict } from '../ledger/evidence-ledger.js';

// Seed the verdicts of plates already cleared, with a believable number of
// wrong stamps interleaved — the ones Mara remembers.
function seedHistory(state, throughPlate, wrongCount) {
  const correctEntries = [];
  for (let n = 1; n <= throughPlate; n += 1) {
    const scene = forgePlate(plateByNumber(n));
    for (const lie of scene.lies) correctEntries.push(lie);
  }
  let wrongLeft = wrongCount;
  correctEntries.forEach((lie, index) => {
    if (wrongLeft > 0 && index % 7 === 3) {
      const honestSide = lie.falseSide === 'left' ? 'right' : 'left';
      recordVerdict(state, lie, honestSide, false);
      state.wrong += 1;
      wrongLeft -= 1;
    }
    recordVerdict(state, lie, lie.falseSide, true);
    state.correct += 1;
  });
  while (wrongLeft > 0) {
    const lie = correctEntries[wrongLeft % correctEntries.length];
    const honestSide = lie.falseSide === 'left' ? 'right' : 'left';
    recordVerdict(state, lie, honestSide, false);
    state.wrong += 1;
    wrongLeft -= 1;
  }
  state.platesCleared = throughPlate;
}

function stampFirst(state, count) {
  const scene = sceneFor(state);
  for (const lie of scene.lies.slice(0, count)) {
    accuse(state, scene, lie.id);
    stampVerdict(state, scene, lie.falseSide);
  }
  return scene;
}

function accuseNext(state, scene) {
  const next = scene.lies.find((lie) => !state.locked.has(lie.id));
  if (next) accuse(state, scene, next.id);
  return next;
}

export function applyShotScene(state, shot) {
  if (shot === '1') {
    // Cover: plate 1 mid-hunt, four gold markers, five lies remain, one accused.
    const scene = stampFirst(state, 4);
    accuseNext(state, scene);
    askWitness(state, scene);
    state.clock = 252 - 40;
    state.lastStamp = null;
    return;
  }
  if (shot === '2') {
    // Ledger and witness: plate 6, five plates of verdicts behind you,
    // twelve wrong stamps Mara remembers by name.
    seedHistory(state, 5, 12);
    state.plateNumber = 6; state.maraPages = 4; state.ink = 17; state.asked = 6;
    const scene = stampFirst(state, 5);
    accuseNext(state, scene);
    state.lastStamp = null;
    state.message = 'Eclipse over the Meridian Line. Four lies remain — and Mara remembers twelve verdicts.';
    return;
  }
  if (shot === '3') {
    // Re-read: plate 13 ghosted with plate 1 markers, fresh lies between.
    seedHistory(state, 12, 19);
    state.plateNumber = 13; state.maraPages = 6; state.ink = 14; state.asked = 11;
    const scene = stampFirst(state, 3);
    accuseNext(state, scene);
    state.lastStamp = null;
    state.maraLine = 'Mara: \u201cYou stamped the comet false on Plate 1. I kept it.\u201d';
    state.message = 'Plate 13 re-reads Plate 1. Dashed ghosts are your old stamps. Six new lies remain.';
    return;
  }
  if (shot === '4') {
    // Last plate: Mara in person, eight locked, one lie between you and the ending.
    seedHistory(state, 17, 23);
    state.plateNumber = 18; state.maraPages = 5; state.ink = 9; state.asked = 15;
    const scene = stampFirst(state, 8);
    accuseNext(state, scene);
    state.lastStamp = null;
    state.clock = 67;
    state.maraLine = 'Mara: \u201cStamp true, darling, and I keep nothing. Stamp false, and I keep the sky.\u201d';
    state.message = 'One lie remains in the whole archive. Mara is in the doorway, brush wet.';
  }
}
