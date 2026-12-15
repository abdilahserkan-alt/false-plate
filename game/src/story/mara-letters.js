// Mara's letters: one left on each plate, in her hand, addressed to
// whichever clerk the archive sends. She writes the way she retouches —
// prettier than the truth and twice as confident. The letters are shown
// as plates are laid on the table; by plate 18 she is no longer writing,
// because she is standing in the doorway.
export const MARA_LETTERS = {
  1: {
    salutation: 'Dear clerk,',
    body: 'I only cleaned the comet. If the tail is brighter, perhaps the comet was always brighter and your archive was merely dim. Stamp carefully; ink is so permanent.',
    signoff: '— M., who signed nothing',
  },
  2: {
    salutation: 'Dear clerk,',
    body: 'A moon that size looked apologetic. I have given it confidence. Sailors will thank me, and so, eventually, will you.',
    signoff: '— M., improving roundness',
  },
  3: {
    salutation: 'Dear clerk,',
    body: 'Four clocks, one midnight — how wasteful. I have let one of them dream. Time never sits still, darling; why should a plate?',
    signoff: '— M., at another hour',
  },
  4: {
    salutation: 'Dear clerk,',
    body: 'One star sat awkwardly. I nudged it somewhere prettier. If a ship finds a reef, the reef was always there; I merely moved the warning.',
    signoff: '— M., thumb-widths',
  },
  5: {
    salutation: 'Dear clerk,',
    body: 'Shadows are so obedient. I taught one to dance. The lamp hangs west and thinks that settles everything. Lamps are not artists.',
    signoff: '— M., against the light',
  },
  6: {
    salutation: 'Dear clerk,',
    body: 'Totality lasted four minutes and the whole observatory held its breath. I am extending the breath. People will pay to see an eclipse that stays.',
    signoff: '— M., holding pages',
  },
  7: {
    salutation: 'Dear clerk,',
    body: 'The astrograph rows face their appointed heavens like hedges. I have turned one toward a better view. Gardens are meant to be rearranged.',
    signoff: '— M., at dusk',
  },
  8: {
    salutation: 'Dear clerk,',
    body: 'Four hours for a nebula, and the sky still looked sparse. One more star, four seconds. You cannot tell me the long way is the honest way.',
    signoff: '— M., in the logbook margin',
  },
  9: {
    salutation: 'Dear clerk,',
    body: 'Every chronometer in the vault agrees to the second. How dull, how fragile. One disagreement and suddenly everyone must think. I provide thought.',
    signoff: '— M., inside the vault',
  },
  10: {
    salutation: 'Dear clerk,',
    body: 'Two stars that differ and belong together — your measurer calls it a point. I call it an untidiness. Pairs should match, darling. Even in heaven.',
    signoff: '— M., making tidy',
  },
  11: {
    salutation: 'Dear clerk,',
    body: 'Your witnesses argue about the ghost and agree about me. I improved the ghost so the argument would be fair. Even a haunting deserves composition.',
    signoff: '— M., at midnight',
  },
  12: {
    salutation: 'Dear clerk,',
    body: 'They are dropping the old dome in spring. I took the last plate home for safekeeping. Safekeeping is a drawer; drawers are where pages improve.',
    signoff: '— M., keeping safe',
  },
  13: {
    salutation: 'Dear clerk, again,',
    body: 'Your gold markers ghost through plate 1. I worked around them, mostly, and between them where I could not. Twenty years, and you still stamp like that?',
    signoff: '— M., who kept the comet',
  },
  14: {
    salutation: 'Dear clerk, again,',
    body: 'The brass moon remembers being stamped. So do I. Roundness, improved a second time, is not stubbornness; it is a style.',
    signoff: '— M., same disc',
  },
  15: {
    salutation: 'Dear clerk, again,',
    body: 'Midnight, negotiated a second time. This time I did not ask which clock photographed best. Twenty years of being believed improves one\u2019s manners.',
    signoff: '— M., just choosing',
  },
  16: {
    salutation: 'Dear clerk, again,',
    body: 'Count the Cross again. I hope you have forgotten how; the whole game, in the end, is whether you have. The engraver counts slower now. So do you?',
    signoff: '— M., hoping',
  },
  17: {
    salutation: 'Dear clerk, again,',
    body: 'I mirrored his refractor twice in one lifetime. Once was an insult, he says. Twice is a signature. Stamp over it if you can; signatures dry hard.',
    signoff: '— M., signing',
  },
  18: {
    salutation: 'Dear clerk, lastly,',
    body: 'No letter this time. I am in the doorway, brush wet, and everything I hold I hold in pages. Stamp true, darling, and I keep nothing. Stamp false, and I keep the sky.',
    signoff: '— Mara, in person',
  },
};

export function letterFor(plateNumber) {
  return MARA_LETTERS[plateNumber] || null;
}

export function letterLine(plateNumber) {
  const letter = letterFor(plateNumber);
  if (!letter) return '';
  return `Mara\u2019s letter: \u201c${letter.body}\u201d ${letter.signoff}`;
}

export function letterCount() {
  return Object.keys(MARA_LETTERS).length;
}
