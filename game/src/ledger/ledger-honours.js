// Ledger honours: the archive's marginal decorations, earned by how you
// stamp — streaks, thrift with ink, nerve on re-read plates, asking the
// right witness. Honours never change the ending; they change what the
// ledger says about the clerk who kept it.
import { streaks, accuracyByKind } from './ledger-statistics.js';

export const HONOURS = [
  {
    id: 'first-stamp', name: 'First Stamp',
    note: 'The first verdict in the ledger, in your hand.',
    earned: (s) => s.correct >= 1,
  },
  {
    id: 'clean-plate', name: 'Clean Plate',
    note: 'A whole plate stamped true without a wrong verdict on it.',
    earned: (s) => {
      const byPlate = new Map();
      for (const v of s.verdicts) {
        if (!byPlate.has(v.plate)) byPlate.set(v.plate, []);
        byPlate.get(v.plate).push(v);
      }
      return [...byPlate.values()].some(
        (vs) => vs.filter((v) => v.right).length >= 9 && vs.every((v) => v.right),
      );
    },
  },
  {
    id: 'nine-true', name: 'Nine True',
    note: 'Nine true stamps — one full plate of lies, named.',
    earned: (s) => s.correct >= 9,
  },
  {
    id: 'half-archive', name: 'Half the Archive',
    note: 'Eighty-one true stamps. Half the sky is stamped.',
    earned: (s) => s.correct >= 81,
  },
  {
    id: 'whole-archive', name: 'The Whole Archive',
    note: 'All 162 lies stamped true across eighteen plates.',
    earned: (s) => s.correct >= 162,
  },
  {
    id: 'streak-nine', name: 'Nine in a Row',
    note: 'Nine true stamps without Mara interrupting.',
    earned: (s) => streaks(s).longestTrue >= 9,
  },
  {
    id: 'streak-twenty-seven', name: 'Three Plates Unbroken',
    note: 'Twenty-seven true stamps in a row.',
    earned: (s) => streaks(s).longestTrue >= 27,
  },
  {
    id: 'ink-thrift', name: 'Ink Thrift',
    note: 'Cleared six plates with twenty ink still in the well.',
    earned: (s) => s.platesCleared >= 6 && s.ink >= 20,
  },
  {
    id: 'never-asked', name: 'Never Asked',
    note: 'Cleared six plates without asking a witness.',
    earned: (s) => s.platesCleared >= 6 && s.asked === 0,
  },
  {
    id: 'witness-friend', name: 'Friend of Witnesses',
    note: 'Asked witnesses eighteen times and listened every time.',
    earned: (s) => s.asked >= 18,
  },
  {
    id: 'page-keeper', name: 'Page Keeper',
    note: 'Reached the re-read plates with Mara holding five pages or fewer.',
    earned: (s) => s.plateNumber >= 13 && s.maraPages <= 5,
  },
  {
    id: 'ghost-reader', name: 'Ghost Reader',
    note: 'Stamped a re-read plate true under your own ghost markers.',
    earned: (s) => s.verdicts.some((v) => v.plate >= 13 && v.right),
  },
  {
    id: 'pin-reader', name: 'Pin Reader',
    note: 'Stamped every lie kind true at least three times.',
    earned: (s) => accuracyByKind(s).every((row) => row.right >= 3),
  },
  {
    id: 'kind-master', name: 'Master of a Kind',
    note: 'Stamped one lie kind true nine times without error.',
    earned: (s) => accuracyByKind(s).some((row) => row.right >= 9 && row.right === row.stamped),
  },
  {
    id: 'free-hand', name: 'Free Hand',
    note: 'Ten free right stamps, all true, no pages paid.',
    earned: (s) => s.verdicts.filter((v) => v.side === 'right' && v.right).length >= 10
      && !s.verdicts.some((v) => v.side === 'right' && !v.right),
  },
  {
    id: 'ink-buyer', name: 'Ink Buyer',
    note: 'Paid ink for twenty left stamps and kept the pages from her.',
    earned: (s) => s.verdicts.filter((v) => v.side === 'left').length >= 20,
  },
  {
    id: 'comeback', name: 'The Comeback',
    note: 'Stamped nine true after three wrong in a row.',
    earned: (s) => {
      const run = streaks(s);
      return run.longestWrong >= 3 && run.longestTrue >= 9;
    },
  },
  {
    id: 'last-lie', name: 'The Last Lie',
    note: 'Stood before plate 18 with one lie remaining.',
    earned: (s) => s.plateNumber === 18,
  },
  {
    id: 'true-sky-clerk', name: 'Clerk of the True Sky',
    note: 'Finished with Mara holding no pages.',
    earned: (s) => s.finished && s.maraPages === 0,
  },
  {
    id: 'ledger-keeper', name: 'Ledger Keeper',
    note: 'One hundred verdicts in the ledger, true or wrong, all kept.',
    earned: (s) => s.verdicts.length >= 100,
  },
];

export function earnedHonours(state) {
  return HONOURS.filter((honour) => {
    try {
      return honour.earned(state);
    } catch {
      return false;
    }
  });
}

export function newlyEarned(state, knownIds) {
  return earnedHonours(state).filter((honour) => !knownIds.has(honour.id));
}

export function honoursLine(state) {
  const earned = earnedHonours(state);
  if (!earned.length) return 'No honours yet. The ledger margin is blank.';
  return `Honours (${earned.length}/${HONOURS.length}): `
    + earned.map((honour) => honour.name).join(' \u00B7 ');
}
