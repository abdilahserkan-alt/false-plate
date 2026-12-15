// FALSE PLATE tests: validator counts, verdict pricing, Mara's revival,
// witness clues, endings, and a full-archive perfect playthrough.
// Run: node tools/test-archive.mjs
import { validateArchive, breadthStrip } from '../game/src/validate/solvability-validator.js';
import { newGame, sceneFor, liesRemain, accuracy } from '../game/src/state/game-state.js';
import { accuse, stampVerdict, askWitness } from '../game/src/lie/stamp-the-false-plate.js';
import { advanceArchive, plateCleared } from '../game/src/state/advance-the-archive.js';
import { chooseEnding } from '../game/src/endings/five-endings.js';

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

console.log(failures === 0 ? 'ALL TESTS PASS' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
