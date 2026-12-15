// Tutorial coach: a clerk looking over your shoulder for the first plates,
// naming the next honest action from the state of the hunt. The coach
// never gives away a verdict; it teaches the loop — accuse, read the pin,
// weigh the price, stamp — and then, plate by plate, falls silent.
import { liesRemain } from '../state/game-state.js';

export function coachStage(state, scene) {
  if (state.finished) return 'finished';
  if (state.plateNumber >= 13) return 'reread';
  if (state.correct + state.wrong >= 27) return 'trusted';
  if (state.accusedId) return 'accused';
  if (state.locked.size === 0 && state.correct === 0) return 'first-accusation';
  if (state.locked.size > 0) return 'hunting';
  return 'hunting';
}

const COACH_LINES = {
  'first-accusation': [
    'Coach: two plates, nine lies. Click a difference on either plate to accuse it.',
    'Coach: look for what changed — a body missing, invented, recoloured, moved, mirrored, swollen.',
    'Coach: shadows, reflections and clocks lie too. The pins beside each body tell the truth.',
  ],
  accused: [
    'Coach: accused. Now read its parchment pin — count, swatch, bearing, gauge, shadow, mirror, hour.',
    'Coach: the pin is identical on both plates. The plate that disagrees with the pin is lying.',
    'Coach: weigh the price — 1 stamps left for 1 ink, 2 stamps right free but risks a page, 3 asks a witness for 40 seconds.',
  ],
  hunting: [
    'Coach: gold markers are stamped true on both plates. The counter says how many lies remain.',
    'Coach: a wrong stamp revives a locked marker. Stamp from the pin, never from suspicion.',
    'Coach: Tab cycles accusations; G opens the field guide to the nine lies.',
  ],
  trusted: [
    'Coach: the pins trust you now. Mara has started working around your markers.',
    'Coach: watch the ink and the pages — the ending counts both.',
    'Coach: A opens the archive record: your accuracy by lie kind.',
  ],
  reread: [
    'Coach: a re-read plate. Dashed ghosts are your old stamps; nine new lies hide between them.',
    'Coach: Mara quotes your old verdicts here. The ledger is her favourite book.',
    'Coach: same sky, new lies. Count again — she hopes you forgot how.',
  ],
  finished: [
    'Coach: the archive closes. Press R to re-open it and stamp a truer sky.',
  ],
};

export function coachLine(state, scene) {
  const stage = coachStage(state, scene);
  const lines = COACH_LINES[stage];
  const seed = state.correct * 3 + state.wrong * 5 + state.locked.size
    + (state.accusedId ? 1 : 0);
  const remain = liesRemain(state, scene);
  if (stage === 'hunting' && remain === 1) {
    return 'Coach: one lie remains on this plate. Accuse it, read the pin, stamp true.';
  }
  if (state.clock <= 40 && !state.finished) {
    return 'Coach: Mara retouches in under forty seconds. Stamp, or she takes a page.';
  }
  if (state.ink <= 2 && !state.finished) {
    return 'Coach: ink nearly gone. Right stamps are free — and pages are the price of error.';
  }
  return lines[seed % lines.length];
}

export function coachStages() {
  return Object.keys(COACH_LINES);
}
