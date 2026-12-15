// Testimony variations: witnesses quote your specific verdict — the side
// you stamped, the body, the kind of lie, the plate — and each kind of lie
// draws a different kind of sentence from the room. A vanished star is
// mourned, an invented one is resented, a lying clock is corrected aloud.
// The template is chosen by the lie kind and by how deep into the archive
// you are, so the thirty-sixth witness does not sound like the first.
import { witnessQuotesVerdict } from './witness-quotes-your-verdict.js';

const OPENERS = {
  vanished: [
    'You stamped the {side} plate false over {object} on Plate {plate} — and you were right. What is missing accuses the plate.',
    'Plate {plate}, {object}: gone from the {side} picture, and you said so. The catalogue counts it. So do I.',
    'The {side} plate lost {object} and you caught the empty place. Absence is evidence, clerk.',
  ],
  invented: [
    'You stamped the {side} plate false over {object} on Plate {plate} — right. That light was never exposed.',
    '{object} on Plate {plate}: extra, invented, and you named the {side} plate for it. Beauty is not evidence.',
    'The {side} picture glows where the pin counts zero. You stamped it. Good.',
  ],
  recoloured: [
    'You stamped the {side} plate false over {object} on Plate {plate} — right. Match the swatch, not your eye.',
    '{object} wore Mara\u2019s ink on the {side} plate and you matched the swatch instead. That is the whole craft.',
    'Garish is not a colour in this archive. You stamped the {side} plate over {object}. True.',
  ],
  displaced: [
    'You stamped the {side} plate false over {object} on Plate {plate} — right. The cross remembers the address.',
    '{object} drifted off its pin on the {side} picture, somewhere prettier. You stamped the drift.',
    'A thumb-width at sea is a reef. You stamped the {side} plate over {object} on Plate {plate}.',
  ],
  mirrored: [
    'You stamped the {side} plate false over {object} on Plate {plate} — right. Lean is a signature.',
    '{object} leaned back on the {side} plate like a reflection that forgot its glass. You saw it.',
    'Left and right both point up; only one is the instrument. You stamped the {side} plate.',
  ],
  resized: [
    'You stamped the {side} plate false over {object} on Plate {plate} — right. Feelings are not calipers.',
    '{object} swelled on the {side} picture to sell almanacs. The gauge bar said otherwise, and so did you.',
    'A bigger moon feels more like a moon. You stamped the {side} plate anyway. True.',
  ],
  'wrong-shadow': [
    'You stamped the {side} plate false over {object} on Plate {plate} — right. Shadows obey the lamp.',
    'Under {object} on the {side} plate, one shadow fell against the law. You judged the shadow, not the instrument.',
    'The lamp hangs west; honest shadows fall east. You stamped the {side} plate over {object}.',
  ],
  'wrong-reflection': [
    'You stamped the {side} plate false over {object} on Plate {plate} — right. The mirror repeats, or it lies.',
    'The brass mirror under {object} disagreed with its own disc on the {side} plate. You believed the brass.',
    'Mirrors exaggerate, she says. Polished brass does not. You stamped the {side} plate.',
  ],
  'wrong-clock': [
    'You stamped the {side} plate false over {object} on Plate {plate} — right. Headers do not negotiate.',
    '{object} told another hour on the {side} picture. The header stamped the exposure; you read it.',
    'Time never sits still, she says. The plate header does. You stamped the {side} plate over {object}.',
  ],
};

const CLOSERS_EARLY = [
  'Stamp the next one the same way: pin first, pride after.',
  'Mara is reading over your shoulder. Let her.',
  'The ledger keeps it now. She cannot retouch a ledger.',
  'One true stamp. The archive notices these things.',
];

const CLOSERS_MID = [
  'You stamp like someone the pins trust.',
  'She has started working around your markers. That is respect, of a kind.',
  'The witnesses have begun quoting you to each other.',
  'Half the archive true, and the drawer still rattles.',
];

const CLOSERS_LATE = [
  'Your old markers ghost through these plates. So does your judgement.',
  'She waited twenty years for this plate. You took a minute. Stamp on.',
  'The re-read plates confess the first reading mattered.',
  'Nearly the whole sky stamped true. She can hear it.',
];

const DOUBTS = {
  vanished: 'You stamped the {side} plate false over {object}, but the pin counts it there. What is present cannot accuse.',
  invented: 'You stamped the {side} plate false over {object}, yet the catalogue charts it. Extra suspicion is not a count.',
  recoloured: 'You stamped the {side} plate false over {object}; the swatch matches that plate. Your eye adapted. The swatch did not.',
  displaced: 'You stamped the {side} plate false over {object}, but it sits on its cross there. Prettier is not the charge; drift is.',
  mirrored: 'You stamped the {side} plate false over {object}; it leans as the pin arrow leans. The mirror is the other picture.',
  resized: 'You stamped the {side} plate false over {object}; its disc matches the gauge bar. Swollen is the other moon.',
  'wrong-shadow': 'You stamped the {side} plate false over {object}; that shadow falls east, with the law. Judge the other shadow.',
  'wrong-reflection': 'You stamped the {side} plate false over {object}; that mirror repeats truly. The lying reflection is opposite.',
  'wrong-clock': 'You stamped the {side} plate false over {object}; that clock agrees with the header. The liar tells another hour.',
};

function fill(template, lie, side) {
  return template
    .replaceAll('{side}', side)
    .replaceAll('{object}', lie.objectName)
    .replaceAll('{plate}', String(lie.plate));
}

export function testimonyOpener(lie, side, seed) {
  const options = OPENERS[lie.kindId] || OPENERS.vanished;
  return fill(options[Math.abs(seed) % options.length], lie, side);
}

export function testimonyCloser(correctSoFar, seed) {
  const pool = correctSoFar >= 108 ? CLOSERS_LATE
    : correctSoFar >= 45 ? CLOSERS_MID
      : CLOSERS_EARLY;
  return pool[Math.abs(seed) % pool.length];
}

export function testimonyDoubt(lie, side) {
  return fill(DOUBTS[lie.kindId] || DOUBTS.vanished, lie, side);
}

export function fullTestimony(witness, lie, side, correctSoFar) {
  const seed = lie.plate * 31 + correctSoFar * 7 + lie.objectName.length;
  if (seed % 4 === 0) {
    return `${witnessQuotesVerdict(witness, lie, side)} ${testimonyCloser(correctSoFar, seed)}`;
  }
  return `${witness.name}, ${witness.role}: \u201c${testimonyOpener(lie, side, seed)} `
    + `${witness.saw} ${testimonyCloser(correctSoFar, seed)}\u201d`;
}

export function doubtTestimony(witness, lie, side) {
  return `${witness.name}, ${witness.role}: \u201c${testimonyDoubt(lie, side)} Read the pin.\u201d`;
}

export function testimonyKindsCovered() {
  return Object.keys(OPENERS).length;
}
