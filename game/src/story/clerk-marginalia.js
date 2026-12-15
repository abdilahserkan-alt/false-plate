// Clerk marginalia: pencil notes in the plate margins, three to a plate,
// written by whoever held the archive before you. They rotate under the
// plates as the hunt deepens — advice, gossip, and warnings in a hand
// that gets less patient as the plates go on.
export const MARGINALIA = {
  1: [
    'Margin: count the row before you admire the comet.',
    'Margin: she signed the corner. She will deny the signature. Stamp anyway.',
    'Margin: the porter hears everything. Ask him second, not first.',
  ],
  2: [
    'Margin: the gauge bar was cast with the disc. Trust brass over almanacs.',
    'Margin: Ines calls the second aloud. If she did not call it, it did not cross.',
    'Margin: a confident moon is a swollen moon.',
  ],
  3: [
    'Margin: four clocks, one midnight. The header is the fifth clock, and it does not lie.',
    'Margin: never ask which clock photographs best.',
    'Margin: wind them in order. Stamp them in order too.',
  ],
  4: [
    'Margin: count the Cross twice. The engraver did.',
    'Margin: a thumb-width is a reef. Stamp the drift.',
    'Margin: the sea agrees with the pins. So should you.',
  ],
  5: [
    'Margin: lamp west, shadows east. That is the whole law and most of the game.',
    'Margin: lean is a signature. Feel the edge like Anton.',
    'Margin: atmosphere is her word for a dancing shadow.',
  ],
  6: [
    'Margin: totality was four minutes. Anyone extending it is selling something.',
    'Margin: pages held are pages improved. Take them back with stamps.',
    'Margin: Elias times by pulse. The pulse does not negotiate.',
  ],
  7: [
    'Margin: instruments in rows, each facing its appointed sky. One faces wrong.',
    'Margin: Odile gardens the terrace. Ask the gardener which hedge moved.',
    'Margin: nothing grows on Felix\u2019s stairs. Remember that.',
  ],
  8: [
    'Margin: four hours of exposure; four seconds of invention. The pin knows which.',
    'Margin: silver nitrate does not invent. People invent. Brushes invent.',
    'Margin: June counted the minutes in the cold. Honour the count.',
  ],
  9: [
    'Margin: a vault where everything agrees needs one liar to look like an opinion.',
    'Margin: Priya rates by ear. The vault agrees with her.',
    'Margin: George checks the door twice. She came through it anyway.',
  ],
  10: [
    'Margin: a pair is not a match. Measure both; they differ.',
    'Margin: Marco printed the true one, mostly. Stamp the rest true.',
    'Margin: tidiness is the tell, in stars as in ledgers.',
  ],
  11: [
    'Margin: the ghost crosses at midnight, or the lamps make a shape that does.',
    'Margin: witnesses argue about the ghost and agree about Mara.',
    'Margin: even a ghost deserves an honest plate.',
  ],
  12: [
    'Margin: safekeeping is a drawer. Drawers are where pages improve.',
    'Margin: Nora\u2019s pins are still in the plate. Trust the pins.',
    'Margin: the dome came down in spring. The lies stayed up.',
  ],
  13: [
    'Margin: your gold ghosts through. She worked around it, mostly.',
    'Margin: absence twice is a signature. Stamp it twice.',
    'Margin: twenty years on, Ada still dries her hands before pointing.',
  ],
  14: [
    'Margin: same disc, same size, same founder swearing in the corridor.',
    'Margin: roundness improved a second time is a style, she says.',
    'Margin: at ten, then and now. Read the wire.',
  ],
  15: [
    'Margin: midnight again. She just chose this time.',
    'Margin: Henri answers no questions about clocks now. Ask the header.',
    'Margin: chosen without asking; stamp without asking.',
  ],
  16: [
    'Margin: count slower if you must. Count the same.',
    'Margin: she hopes you forgot how. The game is whether you have.',
    'Margin: nine more years at sea, and the chart still wrecks.',
  ],
  17: [
    'Margin: mirrored twice in one lifetime. Stamp over the signature.',
    'Margin: the lamp still hangs west. Her shadow still dances.',
    'Margin: Anton feels for his own edges. Feel for the lean.',
  ],
  18: [
    'Margin: she is in the doorway. You can hear her brush.',
    'Margin: everything she holds, in pages. Everything you hold, in stamps.',
    'Margin: one lie remains. Stamp true, and she keeps nothing.',
  ],
};

export function marginaliaFor(plateNumber, seed = 0) {
  const notes = MARGINALIA[plateNumber] || [];
  if (!notes.length) return '';
  return notes[Math.abs(seed) % notes.length];
}

export function marginaliaCount() {
  return Object.values(MARGINALIA).reduce((sum, notes) => sum + notes.length, 0);
}
