// FALSE PLATE — the nine kinds of lie one picture can tell.
// Every difference in the archive is exactly one of these. The kind decides
// how the false plate is retouched and which catalogue clue betrays it.
export const LIE_KINDS = [
  {
    id: 'vanished',
    name: 'The Vanished Star',
    verb: 'vanished',
    clueKind: 'catalogue-count',
    clueLabel: 'Catalogue count',
    tell: 'The catalogue pin counts the bodies in its row. A plate with one fewer is lying.',
    maraLine: 'I only lifted it out with a wet brush. Nobody misses one star.',
  },
  {
    id: 'invented',
    name: 'The Invented Star',
    verb: 'was invented',
    clueKind: 'catalogue-count',
    clueLabel: 'Catalogue count',
    tell: 'The catalogue pin counts the bodies in its row. A plate with one extra is lying.',
    maraLine: 'A sky looks richer with one more light. I was improving it.',
  },
  {
    id: 'recoloured',
    name: 'The Recoloured Star',
    verb: 'changed colour',
    clueKind: 'catalogue-swatch',
    clueLabel: 'Catalogue swatch',
    tell: 'The pin carries the ink swatch the astronomer recorded. Match the swatch, not your eye.',
    maraLine: 'Copper ink flatters everything. Even the truth.',
  },
  {
    id: 'displaced',
    name: 'The Displaced Star',
    verb: 'moved house',
    clueKind: 'catalogue-bearing',
    clueLabel: 'Catalogue bearing',
    tell: 'The pin arrow points from the row anchor to where the body was charted.',
    maraLine: 'It sat awkwardly. I nudged it somewhere prettier.',
  },
  {
    id: 'mirrored',
    name: 'The Mirrored Instrument',
    verb: 'was mirrored',
    clueKind: 'catalogue-bearing',
    clueLabel: 'Catalogue bearing',
    tell: 'The pin arrow leans the way the instrument truly leans. The mirror plate leans back.',
    maraLine: 'Left, right — a telescope points up either way, darling.',
  },
  {
    id: 'resized',
    name: 'The Swollen Moon',
    verb: 'changed size',
    clueKind: 'catalogue-gauge',
    clueLabel: 'Catalogue gauge',
    tell: 'The pin bar is the measured diameter. The plate whose disc matches the bar is honest.',
    maraLine: 'A bigger moon sells more almanacs. Ask any publisher.',
  },
  {
    id: 'wrong-shadow',
    name: 'The Lying Shadow',
    verb: 'casts a lying shadow',
    clueKind: 'shadow-law',
    clueLabel: 'Shadow law',
    tell: 'Every honest shadow on the plate falls the same way, away from the lamp. One falls against the law.',
    maraLine: 'Shadows are so obedient. I taught one to dance.',
  },
  {
    id: 'wrong-reflection',
    name: 'The Lying Reflection',
    verb: 'reflects a lie',
    clueKind: 'reflection-law',
    clueLabel: 'Reflection law',
    tell: 'The brass mirror under the instrument repeats the disc above it. A reflection that disagrees is retouched.',
    maraLine: 'Mirrors exaggerate. I merely helped this one.',
  },
  {
    id: 'wrong-clock',
    name: 'The Lying Clock',
    verb: 'tells the wrong hour',
    clueKind: 'plate-hour',
    clueLabel: 'Plate hour',
    tell: 'The plate header stamps the hour of exposure. The clock that disagrees with the header is lying.',
    maraLine: 'Time is the easiest thing to retouch. It never sits still.',
  },
];

export function lieKindById(id) {
  return LIE_KINDS.find((kind) => kind.id === id) || null;
}

export function lieKindAt(index) {
  return LIE_KINDS[((index % LIE_KINDS.length) + LIE_KINDS.length) % LIE_KINDS.length];
}
