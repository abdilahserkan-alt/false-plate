// The solvability validator: counts the archive from the data itself and
// refuses any lie that lacks a clue naming the honest side. The breadth
// strip on the cover is these numbers, never a claim typed by hand.
import { PLATES } from '../plates/eighteen-plates-of-the-archive.js';
import { LIE_KINDS } from '../lie/nine-kinds-of-lie.js';
import { WITNESSES } from '../witness/thirty-six-witnesses.js';
import { ENDINGS } from '../endings/five-endings.js';
import { forgeWholeArchive } from '../lie/forge-nine-lies.js';

export function validateArchive() {
  const scenes = forgeWholeArchive(PLATES);
  const lies = scenes.flatMap((scene) => scene.lies);
  const kindsUsed = new Set(lies.map((lie) => lie.kindId));
  const problems = [];

  if (PLATES.length !== 18) problems.push(`plates=${PLATES.length}, want 18`);
  if (lies.length !== 162) problems.push(`lies=${lies.length}, want 162`);
  if (LIE_KINDS.length !== 9) problems.push(`lie kinds=${LIE_KINDS.length}, want 9`);
  if (kindsUsed.size !== 9) problems.push(`kinds used=${kindsUsed.size}, want 9`);
  if (WITNESSES.length !== 36) problems.push(`witnesses=${WITNESSES.length}, want 36`);
  if (ENDINGS.length !== 5) problems.push(`endings=${ENDINGS.length}, want 5`);

  for (const scene of scenes) {
    if (scene.lies.length !== 9) problems.push(`plate ${scene.plate.n} has ${scene.lies.length} lies`);
    const perKind = new Set(scene.lies.map((lie) => lie.kindId));
    if (perKind.size !== 9) problems.push(`plate ${scene.plate.n} repeats a lie kind`);
    const witnesses = WITNESSES.filter((w) => w.plate === scene.plate.n);
    if (witnesses.length !== 2) problems.push(`plate ${scene.plate.n} has ${witnesses.length} witnesses`);
    for (const lie of scene.lies) {
      if (!lie.clue || lie.clue.length < 20) problems.push(`${lie.id} has no deciding clue`);
      if (lie.falseSide !== 'left' && lie.falseSide !== 'right') problems.push(`${lie.id} has no false side`);
      if (lie.honestSide === lie.falseSide) problems.push(`${lie.id} honest side equals false side`);
      if (!scene.objects.some((object) => object.id === lie.objectId)) {
        problems.push(`${lie.id} points at a missing object`);
      }
    }
  }
  const rereads = PLATES.filter((plate) => plate.rereadOf > 0);
  if (rereads.length !== 6) problems.push(`re-read plates=${rereads.length}, want 6`);

  return {
    ok: problems.length === 0,
    problems,
    counts: {
      plates: PLATES.length,
      lies: lies.length,
      lieKinds: LIE_KINDS.length,
      witnesses: WITNESSES.length,
      endings: ENDINGS.length,
      rereads: rereads.length,
    },
  };
}

export function breadthStrip() {
  const { counts } = validateArchive();
  return `${counts.plates} PLATES \u00b7 ${counts.lies} LIES \u00b7 ${counts.lieKinds} LIE KINDS \u00b7 `
    + `${counts.witnesses} WITNESSES \u00b7 ${counts.endings} ENDINGS \u00b7 1 RETOUCHER`;
}
