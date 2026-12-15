// Advancing the archive: clear all nine lies and the next plate is laid on
// the table. Clear plate 18 and the ending is chosen from Mara's pages,
// your accuracy, and the ink you kept.
import { PLATE_SECONDS, accuracy } from './game-state.js';
import { rewardPlateCleared } from '../ink/ink-and-pages.js';
import { chooseEnding } from '../endings/five-endings.js';
import { maraQuoteFromArchive } from '../ledger/verdict-archive.js';
import { letterLine } from '../story/mara-letters.js';
import { plateByNumber } from '../plates/eighteen-plates-of-the-archive.js';

export function plateCleared(state, scene) {
  return scene.lies.every((lie) => state.locked.has(lie.id));
}

export function advanceArchive(state, scene) {
  if (!plateCleared(state, scene)) return 'hunting';
  rewardPlateCleared(state);
  if (state.plateNumber >= 18) {
    state.finished = true;
    state.ending = chooseEnding({ maraPages: state.maraPages, accuracy: accuracy(state) });
    state.message = `The archive closes. ${state.correct} true stamps, ${state.wrong} wrong, ${state.ink} ink left.`;
    return 'finished';
  }
  state.plateNumber += 1;
  state.locked = new Set();
  state.accusedId = null;
  state.clock = PLATE_SECONDS;
  const plate = plateByNumber(state.plateNumber);
  state.message = plate.rereadOf
    ? `Plate ${plate.n}: ${plate.title}. Your old markers ghost through. Nine new lies hide between them.`
    : `Plate ${plate.n}: ${plate.title}. Nine lies. Stamp which picture tells each one.`;
  state.maraLine = plate.rereadOf
    ? (maraQuoteFromArchive(state, plate.rereadOf) || letterLine(plate.n))
    : letterLine(plate.n);
  state.witnessLine = '';
  return 'advanced';
}
