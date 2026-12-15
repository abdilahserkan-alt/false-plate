// The HUD: headline, Mara banner, lies-remaining counter, priced verdict
// panel, evidence ledger and breadth strip — everything the cover promises,
// always on screen while you play.
import { formatClock, liesRemain } from '../state/game-state.js';
import { maraBanner } from '../story/mara-the-retoucher.js';
import { ledgerHeadline, ledgerTail } from '../ledger/evidence-ledger.js';
import { currenciesLine } from '../ink/ink-and-pages.js';
import { breadthStrip } from '../validate/solvability-validator.js';
import { clockUrgency } from '../clock/retouch-clock.js';
import { fieldNoteFor } from '../story/archive-field-notes.js';
import { pagesSummary } from '../story/maras-pages.js';

export function grabHud() {
  const ids = ['banner', 'counter', 'currencies', 'message', 'witness', 'mara',
    'ledger-head', 'ledger-lines', 'breadth', 'plate-blurb', 'ending'];
  const hud = {};
  for (const id of ids) hud[id] = document.getElementById(id);
  return hud;
}

export function paintHud(hud, state, scene) {
  const remain = liesRemain(state, scene);
  hud.banner.textContent = maraBanner(state, formatClock(state.clock));
  hud.banner.dataset.urgency = clockUrgency(state);
  hud.counter.textContent = `${remain} ${remain === 1 ? 'LIE REMAINS' : 'LIES REMAIN'}`;
  hud.currencies.textContent = currenciesLine(state);
  hud.message.textContent = state.message;
  hud.witness.textContent = state.witnessLine || 'Witnesses wait by the plate. Stamp true and one will speak.';
  hud.mara.textContent = state.maraLine || 'Mara watches from the archive doorway, brush wet.';
  hud['ledger-head'].textContent = ledgerHeadline(state);
  const tail = ledgerTail(state, 4);
  hud['ledger-lines'].textContent = tail.length
    ? tail.join('  \u00b7  ')
    : 'No verdicts stamped yet. Mara is reading over your shoulder.';
  hud.breadth.textContent = breadthStrip();
  hud['plate-blurb'].textContent = `${scene.plate.blurb} ${fieldNoteFor(scene.plate.n)} ${pagesSummary(state.maraPages)}`;
  if (state.finished && state.ending) {
    hud.ending.hidden = false;
    hud.ending.innerHTML = '';
    const title = document.createElement('h2');
    title.textContent = state.ending.title;
    const body = document.createElement('p');
    body.textContent = state.ending.text;
    const again = document.createElement('p');
    again.textContent = 'Press R to re-open the archive.';
    hud.ending.append(title, body, again);
  } else {
    hud.ending.hidden = true;
  }
}
