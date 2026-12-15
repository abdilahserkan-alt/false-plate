// The pages Mara holds: one per plate, kept in her drawer, improving
// quietly. The ending is decided by how many she still holds at the close.
export const MARAS_PAGES = [
  'Page 1: the comet, tail brightened, signature denied.',
  'Page 2: the brass moon, grown apologetic no longer.',
  'Page 3: midnight, negotiated with four clocks.',
  'Page 4: the Southern Cross, one star thumb-width off course.',
  'Page 5: a shadow taught to dance against the lamp.',
  'Page 6: totality, extended beyond four minutes.',
  'Page 7: an instrument facing a different heaven.',
  'Page 8: a star that developed in the logbook first.',
  'Page 9: one chronometer disagreeing with the vault.',
  'Page 10: a pair of stars made tidy, made matching, made false.',
  'Page 11: a ghost improved until even witnesses argue.',
  'Page 12: the last plate of the old dome, kept for safekeeping.',
  'Page 13: the comet again, worked around your gold markers.',
  'Page 14: the moon again, roundness improved a second time.',
  'Page 15: midnight again, chosen without asking.',
  'Page 16: the Cross again, hoping you forgot how to count.',
  'Page 17: the refractor mirrored twice — a signature.',
  'Page 18: the eclipse, and Mara in the doorway, brush wet.',
];

export function pageText(index) {
  return MARAS_PAGES[index % MARAS_PAGES.length];
}

export function pagesSummary(held) {
  if (held <= 0) return 'Mara holds no pages. The drawer is empty.';
  if (held <= 5) return `Mara holds ${held} pages and improves them on quiet nights.`;
  if (held <= 11) return `Mara holds ${held} pages — half the sky is hers.`;
  if (held <= 17) return `Mara holds ${held} pages. Her almanac outsells the true one.`;
  return 'Mara holds all 18 pages. The sky is hers.';
}
