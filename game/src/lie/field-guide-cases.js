// Field guide cases: the nine lie kinds as they actually happened in the
// archive, three cases to a kind, told by the clerks who stamped them.
// The guide teaches the method; the cases teach the nerve — every case is
// a verdict some clerk once had to defend in front of Mara herself.
export const GUIDE_CASES = {
  vanished: [
    {
      plate: 1, clerk: 'Ada Venn', body: 'the comet\u2019s companion star',
      story: 'The comet plate came back from cleaning one star short. Mara called it a scratch. Ada counted the row against the pin, twice, in front of her.',
      verdict: 'Stamped the cleaned plate false. The star returned in the next printing, unsigned.',
    },
    {
      plate: 4, clerk: 'Samuel Okafor', body: 'the fifth Cross star',
      story: 'A chart with four Cross stars sold better, Mara said. Samuel engraved five and the pin counted five.',
      verdict: 'Stamped the four-star chart false. Sailors kept the fifth star and their reefs apart.',
    },
    {
      plate: 13, clerk: 'Ada Venn, older', body: 'the same companion star, again',
      story: 'Twenty years on, the companion vanished a second time, worked around the ghost of the first stamp.',
      verdict: 'Stamped false again. Absence, twice, is a signature.',
    },
  ],
  invented: [
    {
      plate: 8, clerk: 'June Park', body: 'the four-second star',
      story: 'Four hours of nebula exposure, and a star that appeared in the logbook margin before it appeared in the sky, in Mara\u2019s hand.',
      verdict: 'Stamped the richer plate false. The pin counted zero, beautifully.',
    },
    {
      plate: 2, clerk: 'Ines Halden', body: 'the transit companion',
      story: 'A second body beside the brass moon, very photogenic, never called on the wire.',
      verdict: 'Stamped false. Ines had called the second aloud; there was no second body.',
    },
    {
      plate: 16, clerk: 'Ruth Marais, older', body: 'the harbour star',
      story: 'A bright invented star exactly where a tired navigator would want one. Ruth wanted it too, which was the tell.',
      verdict: 'Stamped false. Wanting a star is not charting one.',
    },
  ],
  recoloured: [
    {
      plate: 10, clerk: 'Lena Fischer', body: 'the dimmer twin',
      story: 'The double star\u2019s dim twin came back copper to match its brother. The swatch said pale archival ink.',
      verdict: 'Stamped the matching pair false. Pairs differ; that is the point.',
    },
    {
      plate: 7, clerk: 'Odile Marchand', body: 'the garden planet',
      story: 'A planet in the astrograph rows turned garish green. Odile knew her rows the way gardeners know hedges.',
      verdict: 'Stamped false by swatch. The planet resumed its copper.',
    },
    {
      plate: 14, clerk: 'Piotr Szell, older', body: 'the brass moon\u2019s tint',
      story: 'Same disc, same size, new colour — Mara improving roundness by other means.',
      verdict: 'Stamped false. Brass has one colour and Piotr cast it.',
    },
  ],
  displaced: [
    {
      plate: 4, clerk: 'Ruth Marais', body: 'the thumb-width star',
      story: 'One Cross star sat a thumb-width off its cross, somewhere prettier. At sea a thumb-width is a reef.',
      verdict: 'Stamped the prettier chart false. The cross remembers the address.',
    },
    {
      plate: 11, clerk: 'Agnes Crowe', body: 'the meridian ghost\u2019s star',
      story: 'The ghost crossed at midnight; its companion star had been nudged to cross with it, for symmetry.',
      verdict: 'Stamped false. Even ghosts keep their appointments alone.',
    },
    {
      plate: 17, clerk: 'Vera Lindqvist, older', body: 'the refractor\u2019s guide star',
      story: 'The guide star drifted off its pin toward the dome slit, where it composed better.',
      verdict: 'Stamped false. Composition is not a coordinate.',
    },
  ],
  mirrored: [
    {
      plate: 5, clerk: 'Anton Weiss', body: 'the great refractor',
      story: 'The refractor leaned back like a reflection. Anton felt the edge with his thumb and knew his own work reversed.',
      verdict: 'Stamped the mirror plate false. Lean is a signature.',
    },
    {
      plate: 1, clerk: 'Tom Rook', body: 'the comet\u2019s tail',
      story: 'The tail pointed away from the dome instead of toward it. Tom had watched it point true all night.',
      verdict: 'Stamped false. The pin arrow leaned with the porter.',
    },
    {
      plate: 17, clerk: 'Anton Weiss, older', body: 'the same refractor, twice',
      story: 'Mirrored again, twenty years on. Once an insult, Anton said. Twice is a signature — and signatures can be stamped over.',
      verdict: 'Stamped false a second lifetime running.',
    },
  ],
  resized: [
    {
      plate: 2, clerk: 'Piotr Szell', body: 'the brass moon',
      story: 'The calibration moon grew apologetic no longer. The gauge bar, cast with the disc, disagreed.',
      verdict: 'Stamped the swollen plate false. Sailors stopped writing in about the shrinking moon.',
    },
    {
      plate: 6, clerk: 'Elias Thorn', body: 'the eclipse disc',
      story: 'Totality\u2019s disc swelled to make four minutes look like an evening. Elias had timed it by pulse.',
      verdict: 'Stamped false. Four minutes, measured twice.',
    },
    {
      plate: 18, clerk: 'Elias Thorn, older', body: 'the last eclipse disc',
      story: 'On the last night the disc swelled once more, with Mara in the doorway to watch the stamp fall.',
      verdict: 'Stamped false in her presence. The gauge bar held.',
    },
  ],
  'wrong-shadow': [
    {
      plate: 5, clerk: 'Vera Lindqvist', body: 'the refractor\u2019s shadow',
      story: 'One shadow in the room fell west, against the lamp, and Mara called it atmosphere.',
      verdict: 'Stamped the dancing shadow false. Shadows obey the lamp.',
    },
    {
      plate: 11, clerk: 'Silas Reed', body: 'the meridian post\u2019s shadow',
      story: 'Silas lights the lamps west to east; the noon post\u2019s shadow fell as if he lit them backwards.',
      verdict: 'Stamped false. The lamp lighter was the law\u2019s witness.',
    },
    {
      plate: 17, clerk: 'Vera Lindqvist, older', body: 'the same shadow, still dancing',
      story: 'Twenty years on the shadow danced again, a little more confidently.',
      verdict: 'Stamped it down. East, as it must, both times.',
    },
  ],
  'wrong-reflection': [
    {
      plate: 3, clerk: 'Claire Bisset', body: 'the clock-room mirror moon',
      story: 'The brass mirror under the moon repeated a larger moon than the one above it. Mirrors exaggerate, Mara said.',
      verdict: 'Stamped false. Polished brass does not exaggerate; brushes do.',
    },
    {
      plate: 9, clerk: 'Priya Nair', body: 'the vault chronometer\u2019s reflection',
      story: 'In the vault glass, one chronometer reflected a different hour than it showed.',
      verdict: 'Stamped false. The vault agreed with itself again.',
    },
    {
      plate: 15, clerk: 'Claire Bisset, older', body: 'the mirror moon, re-read',
      story: 'The reflection lied a second time, in the same mirror, under the same moon.',
      verdict: 'Stamped false. Some mirrors learn; this one was taught.',
    },
  ],
  'wrong-clock': [
    {
      plate: 3, clerk: 'Henri Aubert', body: 'the best-photographing clock',
      story: 'Mara asked which clock photographed best, then chose it to tell a different midnight.',
      verdict: 'Stamped the chosen clock false. Headers do not negotiate.',
    },
    {
      plate: 9, clerk: 'George Hallam', body: 'the vault clock',
      story: 'Every chronometer agreed to the second except the one in the plate, which agreed with Mara.',
      verdict: 'Stamped false. A vault is a vault again.',
    },
    {
      plate: 15, clerk: 'Henri Aubert, older', body: 'midnight, chosen without asking',
      story: 'This time she did not ask which clock photographed best. She just chose.',
      verdict: 'Stamped false without being asked, in return.',
    },
  ],
};

export function casesFor(kindId) {
  return GUIDE_CASES[kindId] || [];
}

export function caseLine(kindId, seed) {
  const cases = casesFor(kindId);
  if (!cases.length) return '';
  const chosen = cases[Math.abs(seed) % cases.length];
  return `Case, Plate ${chosen.plate}: ${chosen.clerk} and ${chosen.body}. ${chosen.verdict}`;
}

export function allCases() {
  return Object.entries(GUIDE_CASES).flatMap(([kindId, cases]) => (
    cases.map((entry) => ({ kindId, ...entry }))
  ));
}
