// Help and field guide overlay: H for how the verdict works, G for the
// nine lie kinds with their cases, A for the archive record of the plate
// on the table. The overlay is built from the same data the game runs on
// — field guide, cases, catalogue entries, object lore, ledger
// statistics — so what it teaches is what the pins enforce.
import { FIELD_GUIDE } from '../lie/field-guide-to-lies.js';
import { LIE_KINDS } from '../lie/nine-kinds-of-lie.js';
import { casesFor } from '../lie/field-guide-cases.js';
import { catalogueFor } from '../plates/plate-catalogue-entries.js';
import { OBJECT_LORE, loreKinds } from '../plates/object-lore.js';
import { catalogueEntry } from '../plates/catalogue-of-objects.js';
import { statisticsLines, kindAccuracyLines } from '../ledger/ledger-statistics.js';
import { archiveSummary, sideBias } from '../ledger/verdict-archive.js';
import { fieldNoteFor } from '../story/archive-field-notes.js';
import { pagesSummary, pageText } from '../story/maras-pages.js';
import { letterFor } from '../story/mara-letters.js';
import { honoursLine } from '../ledger/ledger-honours.js';

export const OVERLAY_MODES = ['help', 'guide', 'archive'];

export function helpLines() {
  return [
    ['The law', 'Every difference is a lie one picture tells. Finding it is '
      + 'half the verdict; stamping which plate is lying is the other half.'],
    ['Accuse', 'Click a difference on either plate, or press Tab to cycle '
      + 'accusations and the arrow keys to move between lies. The dashed '
      + 'ring is an accusation, not yet a verdict.'],
    ['Read the pin', 'Every accused body carries a parchment catalogue pin, '
      + 'identical on both plates: count, swatch, bearing, gauge, shadow '
      + 'law, mirror, plate hour. The pin encodes the truth.'],
    ['1 · Stamp left false', 'Costs 1 ink, and a witness speaks, quoting '
      + 'your verdict back at you.'],
    ['2 · Stamp right false', 'Free — but if you are wrong, Mara gains a '
      + 'page of the archive, and pages decide the ending.'],
    ['3 · Ask witness', 'Minus 40 seconds off Mara\u2019s retouch clock; '
      + 'reveals the deciding clue and the field-guide entry.'],
    ['Wrong stamp', 'Mara revives a locked marker — that lie is loose '
      + 'again — and her clock jumps 25 seconds closer.'],
    ['The clock', 'When Mara\u2019s retouch clock reaches zero she takes a '
      + 'page and the clock resets. She is never in a hurry.'],
    ['Re-read plates', 'Plates 13–18 re-read plates 1–6. Dashed ghosts are '
      + 'your old stamps; nine new lies hide between them.'],
    ['Keys', '1/2/3 verdicts · Tab cycle · arrows move · H help · '
      + 'G field guide · A archive · M mute · R re-open the archive.'],
  ];
}

export function guideSections() {
  return LIE_KINDS.map((kind) => {
    const entry = FIELD_GUIDE[kind.id];
    const cases = casesFor(kind.id);
    return {
      kindId: kind.id,
      heading: entry.heading,
      method: entry.method,
      trap: entry.trap,
      tell: kind.tell,
      maraLine: kind.maraLine,
      cases: cases.map((c) => `Plate ${c.plate} — ${c.clerk}, ${c.body}: ${c.story} ${c.verdict}`),
    };
  });
}

export function archiveSections(state, scene) {
  const entry = catalogueFor(scene.plate.n);
  const sections = [];
  if (entry) {
    sections.push({
      heading: `Plate ${scene.plate.n} — ${scene.plate.title} (${scene.plate.year})`,
      lines: [
        `Site: ${scene.plate.site}. Exposed ${scene.plate.hour}:00.`,
        `Emulsion: ${entry.emulsion}. Instrument: ${entry.instrument}.`,
        `Exposure: ${entry.exposure}.`,
        `Provenance: ${entry.provenance}.`,
        `Condition report: ${entry.condition}.`,
      ],
    });
  }
  const letter = letterFor(scene.plate.n);
  if (letter) {
    sections.push({
      heading: 'Mara\u2019s letter, left on this plate',
      lines: [letter.salutation, letter.body, letter.signoff, fieldNoteFor(scene.plate.n)],
    });
  }
  sections.push({
    heading: 'The pages Mara holds',
    lines: [pagesSummary(state.maraPages),
      ...Array.from({ length: state.maraPages }, (_, i) => pageText(i))],
  });
  sections.push({
    heading: 'The evidence ledger, counted',
    lines: [...statisticsLines(state), sideBias(state), honoursLine(state)],
  });
  sections.push({
    heading: 'Accuracy by lie kind',
    lines: kindAccuracyLines(state),
  });
  const summary = archiveSummary(state);
  if (summary.length) {
    sections.push({ heading: 'Verdicts by plate', lines: summary });
  }
  sections.push({
    heading: 'The furniture of a plate',
    lines: loreKinds().map((kind) => {
      const lore = OBJECT_LORE[kind];
      return `${catalogueEntry(kind).title}: charted — ${lore.charted}. `
        + `Mara prefers ${lore.maraPrefers}. ${lore.recite}`;
    }),
  });
  return sections;
}

function sectionNode(documentRef, heading, lines) {
  const section = documentRef.createElement('section');
  const title = documentRef.createElement('h3');
  title.textContent = heading;
  section.append(title);
  for (const line of lines) {
    const p = documentRef.createElement('p');
    p.textContent = line;
    section.append(p);
  }
  return section;
}

export function renderOverlay(element, mode, state, scene) {
  const documentRef = element.ownerDocument;
  element.innerHTML = '';
  const title = documentRef.createElement('h2');
  const close = documentRef.createElement('p');
  close.className = 'overlay-close';
  close.textContent = 'Press H, G or A to switch · Esc or the same key to close';
  if (mode === 'help') {
    title.textContent = 'HOW A VERDICT WORKS';
    element.append(title);
    for (const [heading, line] of helpLines()) {
      element.append(sectionNode(documentRef, heading, [line]));
    }
  } else if (mode === 'guide') {
    title.textContent = 'FIELD GUIDE TO THE NINE LIES';
    element.append(title);
    for (const section of guideSections()) {
      element.append(sectionNode(documentRef, section.heading, [
        section.method,
        `Trap: ${section.trap}`,
        `Mara: \u201c${section.maraLine}\u201d`,
        ...section.cases,
      ]));
    }
  } else {
    title.textContent = 'THE ARCHIVE RECORD';
    element.append(title);
    for (const section of archiveSections(state, scene)) {
      element.append(sectionNode(documentRef, section.heading, section.lines));
    }
  }
  element.append(close);
  element.hidden = false;
  element.scrollTop = 0;
}

export function hideOverlay(element) {
  element.hidden = true;
  element.innerHTML = '';
}
