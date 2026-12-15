// The verdict archive: queries over every stamp you have laid, so the
// ledger can be read the way Mara reads it — by plate, by kind, by the
// wrong ones first. Re-read plates quote from here; the ending counts
// from here; nobody edits here.
import { maraRemembers } from './mara-remembers-your-verdicts.js';
export function verdictsForPlate(state, plateNumber) {
  return state.verdicts.filter((verdict) => verdict.plate === plateNumber);
}

export function verdictsForKind(state, kindName) {
  return state.verdicts.filter((verdict) => verdict.kindName === kindName);
}

export function wrongVerdicts(state) {
  return state.verdicts.filter((verdict) => !verdict.right);
}

export function trueVerdicts(state) {
  return state.verdicts.filter((verdict) => verdict.right);
}

export function lastVerdict(state) {
  return state.verdicts.length ? state.verdicts[state.verdicts.length - 1] : null;
}

export function verdictAbout(state, objectName) {
  const matches = state.verdicts.filter((v) => v.objectName === objectName);
  return matches.length ? matches[matches.length - 1] : null;
}

// The verdict Mara quotes on a re-read plate: the wrong one if there is
// one, otherwise the last true stamp she had to work around.
export function quotedVerdict(state, originalPlate) {
  const old = verdictsForPlate(state, originalPlate);
  if (!old.length) return null;
  return old.find((verdict) => !verdict.right) || old[old.length - 1];
}

export function maraQuoteFromArchive(state, originalPlate) {
  const quoted = quotedVerdict(state, originalPlate);
  if (!quoted) return '';
  if (!quoted.right) {
    return maraRemembers(state, originalPlate)
      || `Mara: \u201c${quoted.text}. I kept it. I keep everything, darling.\u201d`;
  }
  return `Mara: \u201c${quoted.text}. Your gold still ghosts through. I worked around it. Mostly.\u201d`;
}

export function archiveSummary(state) {
  const byPlate = new Map();
  for (const verdict of state.verdicts) {
    if (!byPlate.has(verdict.plate)) byPlate.set(verdict.plate, []);
    byPlate.get(verdict.plate).push(verdict);
  }
  return [...byPlate.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([plate, verdicts]) => {
      const right = verdicts.filter((v) => v.right).length;
      return `Plate ${plate}: ${right}/${verdicts.length} true.`;
    });
}

export function sideBias(state) {
  const left = state.verdicts.filter((v) => v.side === 'left').length;
  const right = state.verdicts.filter((v) => v.side === 'right').length;
  if (left + right < 6) return 'Too few stamps to read a bias. Mara is patient.';
  if (left > right * 1.6) return 'You stamp left false often, paying ink for certainty.';
  if (right > left * 1.6) return 'You stamp right false often, free — and Mara collects the pages.';
  return 'Your stamps fall on both plates alike. The pins, not habit, decide.';
}
