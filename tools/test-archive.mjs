// FALSE PLATE tests: validator counts, verdict pricing, Mara's revival,
// witness clues, endings, and a full-archive perfect playthrough.
// Run: node tools/test-archive.mjs
import { validateArchive, breadthStrip } from '../game/src/validate/solvability-validator.js';
import { newGame, sceneFor, liesRemain, accuracy } from '../game/src/state/game-state.js';
import { accuse, stampVerdict, askWitness } from '../game/src/lie/stamp-the-false-plate.js';
import { advanceArchive, plateCleared } from '../game/src/state/advance-the-archive.js';
import { chooseEnding, ENDINGS } from '../game/src/endings/five-endings.js';
import { validateDeepArchive } from '../game/src/validate/deep-archive-validator.js';
import { WITNESSES } from '../game/src/witness/thirty-six-witnesses.js';
import { memoryFor, witnessReaction } from '../game/src/witness/witness-memory-bank.js';
import { fullTestimony, doubtTestimony } from '../game/src/witness/testimony-variations.js';
import { allCases, caseLine } from '../game/src/lie/field-guide-cases.js';
import { letterFor, letterCount } from '../game/src/story/mara-letters.js';
import { catalogueFor, catalogueCount } from '../game/src/plates/plate-catalogue-entries.js';
import { marginaliaFor, marginaliaCount } from '../game/src/story/clerk-marginalia.js';
import { epilogueLines, sceneForEnding } from '../game/src/endings/ending-scenes.js';
import {
  verdictTotals, accuracyByKind, statisticsStrip, statisticsLines, streaks,
} from '../game/src/ledger/ledger-statistics.js';
import { maraQuoteFromArchive, sideBias } from '../game/src/ledger/verdict-archive.js';
import { earnedHonours, HONOURS } from '../game/src/ledger/ledger-honours.js';
import { actionForKey, accuseInDirection, cycleAccusation } from '../game/src/input/keyboard-atlas.js';
import { coachLine, coachStages } from '../game/src/ui/tutorial-coach.js';
import { helpLines, guideSections } from '../game/src/ui/help-and-field-guide.js';
import { asterismLayout, ASTERISMS } from '../game/src/render/constellation-web.js';
import { stampScale, accusePulse } from '../game/src/render/marker-and-stamp-animation.js';
import { romanNumeral } from '../game/src/render/parchment-and-plate-marks.js';
import { serialiseState, loadSavedState } from '../game/src/state/save-and-resume.js';
import { applyShotScene } from '../game/src/state/shot-scenes.js';
import { ledgerHeadline } from '../game/src/ledger/evidence-ledger.js';

let failures = 0;
function check(name, condition) {
  console.log(`${condition ? 'PASS' : 'FAIL'}  ${name}`);
  if (!condition) failures += 1;
}

const report = validateArchive();
check('validator ok (18/162/9/36/5, every lie clued)', report.ok);
if (!report.ok) console.log(report.problems);
console.log('breadth:', breadthStrip());

// Pricing: stamp left costs ink, stamp right is free, wrong right feeds Mara.
{
  const state = newGame();
  const scene = sceneFor(state);
  const leftLie = scene.lies.find((lie) => lie.falseSide === 'left');
  const inkBefore = state.ink;
  accuse(state, scene, leftLie.id);
  const result = stampVerdict(state, scene, 'left');
  check('correct left stamp locks marker and costs 1 ink',
    result.right && state.locked.has(leftLie.id) && state.ink === inkBefore - 1);
  check('witness speaks after a true stamp', state.witnessLine.length > 20);

  const rightLie = scene.lies.find((lie) => lie.falseSide === 'right' && !state.locked.has(lie.id));
  const pagesBefore = state.maraPages;
  const lockedBefore = state.locked.size;
  accuse(state, scene, rightLie.id);
  const wrong = stampVerdict(state, scene, 'right');
  // Stamping right on a right-false lie is correct; stamp the honest side instead:
  check('right stamp on right-false lie is correct and free',
    wrong.right && state.maraPages === pagesBefore);
  check('locked count grew', state.locked.size === lockedBefore + 1);
}
{
  const state = newGame();
  const scene = sceneFor(state);
  const lie = scene.lies[0];
  accuse(state, scene, lie.id);
  stampVerdict(state, scene, lie.falseSide); // lock one
  const next = scene.lies.find((candidate) => !state.locked.has(candidate.id));
  const honestSide = next.falseSide === 'left' ? 'right' : 'left';
  const pagesBefore = state.maraPages;
  const clockBefore = state.clock;
  accuse(state, scene, next.id);
  const result = stampVerdict(state, scene, honestSide);
  check('wrong stamp revives a locked marker', !result.right && result.revived !== null);
  check('wrong stamp advances Mara clock', state.clock < clockBefore);
  if (honestSide === 'right') {
    check('wrong right stamp gives Mara a page', state.maraPages === pagesBefore + 1);
  }
}
{
  const state = newGame();
  const scene = sceneFor(state);
  const clockBefore = state.clock;
  const result = askWitness(state, scene);
  check('ask witness costs 40s and reveals clue',
    result.ok && state.clock === clockBefore - 40 && result.clue.length > 20);
}
check('ending I needs 0 pages + 90%', chooseEnding({ maraPages: 0, accuracy: 0.95 }).id === 'the-true-sky');
check('ending V at 18 pages', chooseEnding({ maraPages: 18, accuracy: 0.4 }).id === 'the-false-plate');

// Perfect playthrough of all 18 plates through the real verdict path.
{
  const state = newGame();
  let guard = 0;
  while (!state.finished && guard < 40) {
    guard += 1;
    const scene = sceneFor(state);
    for (const lie of scene.lies) {
      accuse(state, scene, lie.id);
      stampVerdict(state, scene, lie.falseSide);
    }
    check(`plate ${state.plateNumber} cleared, 0 remain`,
      plateCleared(state, scene) && liesRemain(state, scene) === 0);
    advanceArchive(state, scene);
  }
  check('archive finished after 18 plates', state.finished && state.platesCleared === 18);
  check('perfect accuracy', accuracy(state) === 1 && state.correct === 162);
  console.log('ending:', state.ending.title, '| ink left:', state.ink, '| mara pages:', state.maraPages);
}


// Session 2 depth: memories, cases, letters, catalogue, statistics, honours.
{
  const deep = validateDeepArchive();
  check('deep validator ok (memories/cases/letters/catalogue/scenes)', deep.ok);
  if (!deep.ok) console.log(deep.problems);
  console.log('deep counts:', deep.counts);
  check('all 36 witnesses carry a memory', WITNESSES.every((w) => memoryFor(w)));
  check('witness reactions differ true vs false',
    witnessReaction(WITNESSES[0], true) !== witnessReaction(WITNESSES[0], false));
  check('27 field-guide cases, 3 per kind', allCases().length === 27);
  check('case line names a plate', /Plate \d+/.test(caseLine('vanished', 1)));
  check('18 Mara letters', letterCount() === 18 && letterFor(18).signoff.includes('Mara'));
  check('18 catalogue entries', catalogueCount() === 18 && catalogueFor(6).condition.length > 10);
  check('54 marginalia', marginaliaCount() === 54 && marginaliaFor(1, 0).startsWith('Margin:'));
  check('12 named asterisms, 4 laid per plate',
    ASTERISMS.length === 12 && asterismLayout(1103).length === 4);
  check('roman numerals for plate marks', romanNumeral(18) === 'XVIII' && romanNumeral(9) === 'IX');
  check('stamp animation settles to 1', stampScale(0) > 1.5 && stampScale(10000) === 1);
  check('accuse pulse in range', accusePulse(0) >= 0 && accusePulse(700) <= 1);
  check('help and guide sections complete',
    helpLines().length === 10 && guideSections().length === 9
    && guideSections().every((g) => g.cases.length === 3));
  check('coach stages cover the hunt', coachStages().length === 6);
  check('keyboard atlas actions', actionForKey('1') === 'stamp-left'
    && actionForKey('g') === 'overlay-guide' && actionForKey('ArrowRight') === 'accuse-east');
  check('save serialises without a browser',
    JSON.parse(serialiseState(newGame())).plateNumber === 1 && loadSavedState() === null);
}

{
  // Testimony quotes the specific verdict: side, object, plate.
  const state = newGame();
  const scene = sceneFor(state);
  const lie = scene.lies[0];
  const line = fullTestimony(WITNESSES[0], lie, lie.falseSide, 3);
  check('testimony quotes side, object and plate',
    line.includes(lie.objectName) && line.includes(`Plate ${lie.plate}`));
  const doubt = doubtTestimony(WITNESSES[0], lie, lie.falseSide);
  check('doubt testimony reads the pin back', doubt.includes('Read the pin'));
  check('coach line speaks on plate 1', coachLine(state, scene).startsWith('Coach:'));
  const east = accuseInDirection(state, scene, 'east');
  check('arrow accusation finds a lie', Boolean(east));
  const cycled = cycleAccusation(state, scene, 1);
  check('tab cycle finds a lie', Boolean(cycled));
}

{
  // Statistics and honours over a played plate.
  const state = newGame();
  const scene = sceneFor(state);
  for (const lie of scene.lies) {
    accuse(state, scene, lie.id);
    stampVerdict(state, scene, lie.falseSide);
  }
  const totals = verdictTotals(state);
  check('statistics totals after a clean plate',
    totals.total === 9 && totals.right === 9 && totals.accuracy === 1);
  check('accuracy by kind covers 9 kinds', accuracyByKind(state).length === 9);
  check('streak of nine true', streaks(state).longestTrue === 9);
  check('statistics strip counts archive lies',
    statisticsStrip(state, scene).includes('9/162'));
  check('statistics lines are written', statisticsLines(state).length >= 4);
  check('side bias reads the stamps', sideBias(state).length > 10);
  const honours = earnedHonours(state);
  check('honours earned on a clean plate',
    honours.some((h) => h.id === 'clean-plate') && HONOURS.length >= 18);
  check('mara quote empty before re-read history',
    maraQuoteFromArchive(state, 7) === '');
}

{
  // Ending scenes: beats plus conditioned epilogue for every ending.
  const state = newGame();
  state.correct = 150; state.wrong = 12; state.asked = 4; state.ink = 7;
  for (const ending of ENDINGS) {
    const lines = epilogueLines(state, ending);
    check(`ending scene ${ending.id} has beats and epilogue`,
      sceneForEnding(ending.id).beats.length === 5 && lines.length >= 8);
  }
}

{
  // Shot scenes: ledger headline agrees with seeded history.
  const shot2 = newGame();
  applyShotScene(shot2, '2');
  check('shot 2 ledger remembers twelve',
    ledgerHeadline(shot2).includes('Mara remembers 12')
    && shot2.wrong === 12 && shot2.correct === 50);
  const shot4 = newGame();
  applyShotScene(shot4, '4');
  check('shot 4 one lie from the ending',
    shot4.plateNumber === 18 && shot4.locked.size === 8 && shot4.correct === 161);
  const shot3 = newGame();
  applyShotScene(shot3, '3');
  check('shot 3 re-read history coherent',
    shot3.plateNumber === 13 && shot3.correct === 111 && shot3.wrong === 19);
}

console.log(failures === 0 ? 'ALL TESTS PASS' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
