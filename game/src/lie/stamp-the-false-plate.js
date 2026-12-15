// Stamping the false plate: the priced decision at the heart of the game.
// 1 STAMP LEFT FALSE costs 1 ink and the witness speaks.
// 2 STAMP RIGHT FALSE is free, but Mara gains a page if you are wrong.
// 3 ASK WITNESS costs 40 seconds and reveals the deciding clue.
import { ASK_WITNESS_COST, WRONG_STAMP_CLOCK } from '../state/game-state.js';
import { witnessesForPlate } from '../witness/thirty-six-witnesses.js';
import { fullTestimony, doubtTestimony } from '../witness/testimony-variations.js';
import { witnessReaction } from '../witness/witness-memory-bank.js';
import { caseLine } from './field-guide-cases.js';
import { maraRevivesAMarker } from './mara-revives-a-marker.js';
import { recordVerdict } from '../ledger/evidence-ledger.js';
import { secondTestimony } from '../witness/second-testimonies.js';

export function accuse(state, scene, lieId) {
  const lie = scene.lies.find((candidate) => candidate.id === lieId);
  if (!lie || state.locked.has(lieId)) return null;
  state.accusedId = lieId;
  state.message = `Accused: ${lie.objectName}. Which picture is lying? Read the catalogue pin, then stamp.`;
  return lie;
}

export function stampVerdict(state, scene, side) {
  const lie = scene.lies.find((candidate) => candidate.id === state.accusedId);
  if (!lie) {
    state.message = 'Accuse a difference first — click one on either plate.';
    return { ok: false, reason: 'no-accusation' };
  }
  if (side === 'left') {
    if (state.ink <= 0) {
      state.message = 'No ink left. Stamp right for free, or ask a witness.';
      return { ok: false, reason: 'no-ink' };
    }
    state.ink -= 1;
  }
  const right = lie.falseSide === side;
  recordVerdict(state, lie, side, right);
  if (right) {
    state.correct += 1;
    state.locked.add(lie.id);
    state.accusedId = null;
    const witness = witnessesForPlate(lie.plate)[state.correct % 2];
    state.witnessLine = `${fullTestimony(witness, lie, side, state.correct)} `
      + `${witnessReaction(witness, true)}`;
    state.maraLine = '';
    state.lastStamp = { lieId: lie.id, at: typeof performance !== 'undefined' ? performance.now() : 0 };
    if (state.revivedId === lie.id) state.revivedId = null;
    state.message = `STAMPED TRUE. The ${side} plate lied about ${lie.objectName} (${lie.kindName}). Marker locked in gold.`;
    return { ok: true, right: true, lie };
  }
  state.wrong += 1;
  state.clock = Math.max(0, state.clock - WRONG_STAMP_CLOCK);
  if (side === 'right') state.maraPages = Math.min(18, state.maraPages + 1);
  const revived = maraRevivesAMarker(state, scene);
  state.revivedId = revived ? revived.id : null;
  state.maraLine = `Mara: \u201c${lie.maraLine}\u201d`;
  const doubter = witnessesForPlate(lie.plate)[state.wrong % 2];
  state.witnessLine = `${doubtTestimony(doubter, lie, side)} ${witnessReaction(doubter, false)}`;
  state.message = revived
    ? `WRONG STAMP. The ${side} plate was honest. Mara revives ${revived.objectName} and her clock jumps ${WRONG_STAMP_CLOCK}s.`
    : `WRONG STAMP. The ${side} plate was honest. Mara\u2019s clock jumps ${WRONG_STAMP_CLOCK}s${side === 'right' ? ' and she gains a page' : ''}.`;
  return { ok: true, right: false, lie, revived };
}

export function askWitness(state, scene) {
  const lie = scene.lies.find((candidate) => candidate.id === state.accusedId)
    || scene.lies.find((candidate) => !state.locked.has(candidate.id));
  if (!lie) return { ok: false, reason: 'nothing-left' };
  state.clock = Math.max(0, state.clock - ASK_WITNESS_COST);
  state.asked += 1;
  state.accusedId = lie.id;
  const witness = witnessesForPlate(lie.plate)[state.asked % 2];
  state.witnessLine = `${witness.name}, ${witness.role}: \u201c${witness.saw} `
    + `${secondTestimony((lie.plate - 1) * 2 + (state.asked % 2))}\u201d`;
  state.message = `Witness clue (${ASK_WITNESS_COST}s): ${lie.clue} `
    + `${caseLine(lie.kindId, state.asked + lie.plate)}`;
  return { ok: true, lie, clue: lie.clue };
}
