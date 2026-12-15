// Deep archive validator: beyond counts. Every witness must carry a
// memory, every lie kind a field-guide entry and three cases, every
// plate a catalogue entry, a letter, marginalia and two witnesses who
// quote verdicts; every ending a staged scene; every object kind its
// lore. If the archive claims breadth on the cover, this is where the
// claim is audited, line by line, before a judge ever sees it.
import { PLATES } from '../plates/eighteen-plates-of-the-archive.js';
import { LIE_KINDS } from '../lie/nine-kinds-of-lie.js';
import { WITNESSES } from '../witness/thirty-six-witnesses.js';
import { ENDINGS } from '../endings/five-endings.js';
import { FIELD_GUIDE } from '../lie/field-guide-to-lies.js';
import { GUIDE_CASES, allCases } from '../lie/field-guide-cases.js';
import { memoryFor } from '../witness/witness-memory-bank.js';
import { testimonyKindsCovered } from '../witness/testimony-variations.js';
import { catalogueFor, catalogueCount } from '../plates/plate-catalogue-entries.js';
import { letterFor, letterCount } from '../story/mara-letters.js';
import { MARGINALIA, marginaliaCount } from '../story/clerk-marginalia.js';
import { loreFor, loreKinds } from '../plates/object-lore.js';
import { OBJECT_KINDS } from '../plates/observatory-objects.js';
import { sceneForEnding, endingSceneCount } from '../endings/ending-scenes.js';
import { ASTERISMS, asterismLayout } from '../render/constellation-web.js';
import { HONOURS } from '../ledger/ledger-honours.js';
import { KEY_BINDINGS } from '../input/keyboard-atlas.js';
import { soundscapeInventory } from '../audio/procedural-soundscapes.js';
import { validateArchive } from './solvability-validator.js';

export function validateDeepArchive() {
  const problems = [];
  const base = validateArchive();
  if (!base.ok) problems.push(...base.problems);

  for (const witness of WITNESSES) {
    const memory = memoryFor(witness);
    if (!memory) problems.push(`witness ${witness.name} has no memory`);
    else {
      if (!memory.habit) problems.push(`witness ${witness.name} has no habit`);
      if (!memory.grudge) problems.push(`witness ${witness.name} has no grudge`);
      if (!memory.trueStamp) problems.push(`witness ${witness.name} has no true reaction`);
      if (!memory.falseStamp) problems.push(`witness ${witness.name} has no false reaction`);
    }
    if (!witness.saw || witness.saw.length < 30) {
      problems.push(`witness ${witness.name} testimony too thin`);
    }
  }

  for (const kind of LIE_KINDS) {
    const guide = FIELD_GUIDE[kind.id];
    if (!guide) problems.push(`lie kind ${kind.id} has no field-guide entry`);
    else {
      if (!guide.method || guide.method.length < 80) problems.push(`guide ${kind.id} method thin`);
      if (!guide.trap) problems.push(`guide ${kind.id} has no trap`);
    }
    const cases = GUIDE_CASES[kind.id] || [];
    if (cases.length !== 3) problems.push(`lie kind ${kind.id} has ${cases.length} cases, want 3`);
    for (const entry of cases) {
      if (!entry.story || !entry.verdict || !entry.clerk) {
        problems.push(`case ${kind.id} plate ${entry.plate} incomplete`);
      }
    }
  }
  if (testimonyKindsCovered() !== 9) problems.push('testimony variations do not cover 9 kinds');

  for (const plate of PLATES) {
    if (!catalogueFor(plate.n)) problems.push(`plate ${plate.n} has no catalogue entry`);
    if (!letterFor(plate.n)) problems.push(`plate ${plate.n} has no Mara letter`);
    const notes = MARGINALIA[plate.n] || [];
    if (notes.length !== 3) problems.push(`plate ${plate.n} has ${notes.length} marginalia, want 3`);
    const layout = asterismLayout(plate.seed);
    if (layout.length !== 4) problems.push(`plate ${plate.n} asterism layout ${layout.length}, want 4`);
    for (const asterism of layout) {
      if (asterism.points.length < 3) problems.push(`asterism ${asterism.name} too few points`);
      for (const point of asterism.points) {
        if (point.x < 0 || point.x > 1.05 || point.y < 0 || point.y > 1.05) {
          problems.push(`asterism ${asterism.name} point off plate`);
        }
      }
    }
  }
  if (catalogueCount() !== 18) problems.push(`catalogue entries ${catalogueCount()}, want 18`);
  if (letterCount() !== 18) problems.push(`Mara letters ${letterCount()}, want 18`);
  if (marginaliaCount() !== 54) problems.push(`marginalia ${marginaliaCount()}, want 54`);

  for (const kind of OBJECT_KINDS) {
    const lore = loreFor(kind);
    if (!lore) problems.push(`object kind ${kind} has no lore`);
    else if (!lore.charted || !lore.maraPrefers || !lore.recite) {
      problems.push(`object kind ${kind} lore incomplete`);
    }
  }
  if (loreKinds().length !== OBJECT_KINDS.length) {
    problems.push('object lore does not cover every object kind');
  }

  for (const ending of ENDINGS) {
    const scene = sceneForEnding(ending.id);
    if (!scene) problems.push(`ending ${ending.id} has no scene`);
    else {
      if (scene.beats.length !== 5) problems.push(`ending ${ending.id} beats ${scene.beats.length}, want 5`);
      if (!scene.maraLast) problems.push(`ending ${ending.id} has no Mara last line`);
    }
  }
  if (endingSceneCount() !== 5) problems.push('ending scenes do not cover 5 endings');

  if (ASTERISMS.length < 12) problems.push(`asterisms ${ASTERISMS.length}, want at least 12`);
  if (HONOURS.length < 18) problems.push(`honours ${HONOURS.length}, want at least 18`);
  if (KEY_BINDINGS.length < 12) problems.push('keyboard atlas too thin');
  if (soundscapeInventory().length < 10) problems.push('soundscape inventory too thin');
  if (allCases().length !== 27) problems.push(`guide cases ${allCases().length}, want 27`);

  return {
    ok: problems.length === 0,
    problems,
    counts: {
      ...base.counts,
      witnessesWithMemory: WITNESSES.filter((w) => memoryFor(w)).length,
      guideCases: allCases().length,
      catalogueEntries: catalogueCount(),
      maraLetters: letterCount(),
      marginalia: marginaliaCount(),
      endingScenes: endingSceneCount(),
      honours: HONOURS.length,
    },
  };
}
