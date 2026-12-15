// A field guide to the nine lies, written for new clerks. Asking a witness
// reads the relevant entry aloud; the guide is why no verdict is a guess.
export const FIELD_GUIDE = {
  vanished: {
    heading: 'The Vanished Star — what is missing accuses the plate',
    method: 'Count the row against the catalogue pin. The pin was written '
      + 'at exposure, before Mara had the plate alone. A plate with one '
      + 'fewer body than its pin is the lying plate, however clean it looks.',
    trap: 'Do not stamp the fuller plate false out of suspicion. Fullness '
      + 'is not invention until the pin says so.',
  },
  invented: {
    heading: 'The Invented Star — what is extra accuses the plate',
    method: 'Count the row against the catalogue pin. Mara adds light the '
      + 'way other people add sugar: to make it richer. The pin counts zero '
      + 'where her plate glows.',
    trap: 'A beautiful star is not evidence. Beauty is her whole method.',
  },
  recoloured: {
    heading: 'The Recoloured Star — match the swatch, not your eye',
    method: 'The pin carries the ink swatch the astronomer recorded. '
      + 'Archival ink is pale and patient; Mara\u2019s ink is garish and '
      + 'pleased with itself. The plate that matches the swatch is honest.',
    trap: 'Your eye adapts. The swatch does not. That is why it is pinned.',
  },
  displaced: {
    heading: 'The Displaced Star — the cross remembers the address',
    method: 'Every charted body sits on its catalogue cross. Mara nudges '
      + 'bodies somewhere prettier, off the cross by a thumb-width. The '
      + 'plate where the body drifted is the lying plate.',
    trap: 'Prettier is not truer. At sea, a thumb-width is a reef.',
  },
  mirrored: {
    heading: 'The Mirrored Instrument — lean is a signature',
    method: 'Instruments lean as they were built to lean, and the pin arrow '
      + 'records the lean. A mirrored plate leans back like a reflection '
      + 'that has forgotten which side of the glass it lives on.',
    trap: 'Left and right both point up. Only one of them is the instrument.',
  },
  resized: {
    heading: 'The Swollen Moon — the gauge bar is the measurement',
    method: 'The pin bar is the measured diameter, taken with calipers by '
      + 'someone who did not care about almanac sales. The disc that matches '
      + 'the bar is honest; the swollen one is Mara improving on roundness.',
    trap: 'A bigger moon feels more like a moon. Feelings are not calipers.',
  },
  'wrong-shadow': {
    heading: 'The Lying Shadow — shadows obey the lamp',
    method: 'The lamp hangs west, so every honest shadow falls east. Find '
      + 'the one shadow falling against the law and you have found the '
      + 'retouched plate, however innocent the instrument above it looks.',
    trap: 'Do not judge the instrument. Judge its shadow. Shadows cannot '
      + 'be flattered, only repainted.',
  },
  'wrong-reflection': {
    heading: 'The Lying Reflection — the mirror repeats, or it lies',
    method: 'The brass mirror under the instrument repeats the disc above '
      + 'it exactly. When the reflection disagrees with its own disc, the '
      + 'plate was retouched after the mirror was polished.',
    trap: 'Mirrors exaggerate, Mara says. Polished brass does not. Brushes do.',
  },
  'wrong-clock': {
    heading: 'The Lying Clock — the header stamps the hour',
    method: 'The plate header stamps the exposure hour before Mara ever '
      + 'sees the plate. The clock that disagrees with the header is lying, '
      + 'and every honest clock in the room will back you up.',
    trap: 'Time never sits still, she says. Headers do. Read the header.',
  },
};

export function guideEntry(kindId) {
  return FIELD_GUIDE[kindId] || null;
}

export function guideLine(kindId) {
  const entry = guideEntry(kindId);
  return entry ? `${entry.heading}. ${entry.method}` : '';
}
