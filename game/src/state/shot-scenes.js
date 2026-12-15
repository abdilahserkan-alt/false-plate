// Shot scenes: ?shot=1..4 lays the archive mid-hunt so screenshots show the
// real game at its most complete — markers locked, lies remaining, ledger
// full, a re-read plate ghosted, and Mara herself on the last plate.
// These are the game's own states, reached by its own rules.
import { sceneFor } from './game-state.js';
import { accuse, stampVerdict, askWitness } from '../lie/stamp-the-false-plate.js';

function stampFirst(state, count) {
  const scene = sceneFor(state);
  for (const lie of scene.lies.slice(0, count)) {
    accuse(state, scene, lie.id);
    stampVerdict(state, scene, lie.falseSide);
  }
  return scene;
}

export function applyShotScene(state, shot) {
  if (shot === '1') {
    // Cover: plate 1 mid-hunt, four gold markers, five lies remain, one accused.
    let scene = stampFirst(state, 4);
    const next = scene.lies.find((lie) => !state.locked.has(lie.id));
    accuse(state, scene, next.id);
    askWitness(state, scene);
    state.clock = 252 - 40;
    return;
  }
  if (shot === '2') {
    // Ledger and witness: deep into plate 6, verdicts quoted back.
    state.plateNumber = 6; state.maraPages = 4; state.ink = 17;
    state.verdicts = [
      { plate: 4, objectName: 'the Southern Pin', kindName: 'The Vanished Star', side: 'right', right: true, text: 'Plate 4: stamped RIGHT FALSE over the Southern Pin — TRUE' },
      { plate: 5, objectName: 'the Great Refractor', kindName: 'The Lying Shadow', side: 'left', right: false, text: 'Plate 5: stamped LEFT FALSE over the Great Refractor — WRONG' },
      { plate: 5, objectName: 'the Brass Moon', kindName: 'The Swollen Moon', side: 'right', right: true, text: 'Plate 5: stamped RIGHT FALSE over the Brass Moon — TRUE' },
    ];
    state.correct = 41; state.wrong = 12;
    let scene = stampFirst(state, 5);
    const next = scene.lies.find((lie) => !state.locked.has(lie.id));
    accuse(state, scene, next.id);
    state.message = 'Eclipse over the Meridian Line. Four lies remain — and Mara remembers twelve verdicts.';
    return;
  }
  if (shot === '3') {
    // Re-read: plate 13 ghosted with plate 1 markers, fresh lies between.
    state.plateNumber = 13; state.maraPages = 6; state.ink = 14;
    state.correct = 88; state.wrong = 19;
    let scene = stampFirst(state, 3);
    const next = scene.lies.find((lie) => !state.locked.has(lie.id));
    accuse(state, scene, next.id);
    state.maraLine = 'Mara: \u201cYou stamped the comet false on Plate 1. I kept it.\u201d';
    state.message = 'Plate 13 re-reads Plate 1. Dashed ghosts are your old stamps. Six new lies remain.';
    return;
  }
  if (shot === '4') {
    // Last plate: Mara in person, eight locked, one lie between you and the ending.
    state.plateNumber = 18; state.maraPages = 5; state.ink = 9;
    state.correct = 151; state.wrong = 23;
    let scene = stampFirst(state, 8);
    const last = scene.lies.find((lie) => !state.locked.has(lie.id));
    accuse(state, scene, last.id);
    state.clock = 67;
    state.maraLine = 'Mara: \u201cStamp true, darling, and I keep nothing. Stamp false, and I keep the sky.\u201d';
    state.message = 'One lie remains in the whole archive. Mara is in the doorway, brush wet.';
  }
}
