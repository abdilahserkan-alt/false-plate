// FALSE PLATE — thirty-six witnesses, two to a plate.
// Each witness saw the exposure, or the retouching, or both. When you stamp
// a verdict they quote it back at you — your own words, kept in the ledger.
export const WITNESSES = [
  { plate: 1, name: 'Ada Venn', role: 'plate washer', saw: 'I washed that comet plate myself. The tail pointed at the dome, not away from it.' },
  { plate: 1, name: 'Tom Rook', role: 'night porter', saw: 'Mara came at dawn with a brush and a story. The brush was wet. The story was not.' },
  { plate: 2, name: 'Ines Halden', role: 'transit observer', saw: 'The moon crossed the wire at ten. I called the second aloud. The whole room heard me.' },
  { plate: 2, name: 'Piotr Szell', role: 'brass founder', saw: 'I cast that disc. It is the size I cast it, whatever her plate claims.' },
  { plate: 3, name: 'Claire Bisset', role: 'clock keeper', saw: 'Four clocks, one midnight. I wind them all. None of them said what her plate says.' },
  { plate: 3, name: 'Henri Aubert', role: 'meridian assistant', saw: 'She asked me which clock photographed best. I should have known.' },
  { plate: 4, name: 'Samuel Okafor', role: 'chart engraver', saw: 'I engraved the Cross star by star. Count them against my catalogue pin.' },
  { plate: 4, name: 'Ruth Marais', role: 'ship navigator', saw: 'I steered by that chart for nine years. The sea agrees with me, not with her.' },
  { plate: 5, name: 'Vera Lindqvist', role: 'refractor assistant', saw: 'The lamp hangs west. Every shadow in that room falls east. Every honest one.' },
  { plate: 5, name: 'Anton Weiss', role: 'instrument maker', saw: 'A refractor leans as it was built to lean. Mirrors are for dressing rooms.' },
  { plate: 6, name: 'Elias Thorn', role: 'eclipse chaser', saw: 'Totality was four minutes. I timed it with my heart in my mouth.' },
  { plate: 6, name: 'Mara the Retoucher', role: 'the accused', saw: 'You keep stamping my sky, darling. One day I shall stamp yours.' },
  { plate: 7, name: 'Odile Marchand', role: 'astrograph gardener', saw: 'I tend the instruments like hedges. I know which way each one faces.' },
  { plate: 7, name: 'Felix Brandt', role: 'plate carrier', saw: 'I carried every plate down those stairs. None of them grew a star on the way.' },
  { plate: 8, name: 'June Park', role: 'exposure timer', saw: 'Four hours for the nebula. I counted the minutes. Extra stars do not develop themselves.' },
  { plate: 8, name: 'Walter Goss', role: 'darkroom chemist', saw: 'Silver nitrate does not invent. People invent. Brushes invent.' },
  { plate: 9, name: 'Priya Nair', role: 'chronometer rater', saw: 'I rate every chronometer in the vault. They agree to the second. Ask them.' },
  { plate: 9, name: 'George Hallam', role: 'vault guard', saw: 'Nobody enters the vault at night. Except, apparently, somebody with a brush.' },
  { plate: 10, name: 'Lena Fischer', role: 'double-star measurer', saw: 'A pair is not a match. I measured both. They differ, and that is the point.' },
  { plate: 10, name: 'Marco Ruiz', role: 'almanac printer', saw: 'She offered me a prettier sky for the almanac. I printed the true one. Mostly.' },
  { plate: 11, name: 'Agnes Crowe', role: 'meridian widow', saw: 'My husband crossed that line every midnight for forty years. The ghost is his. The lies are hers.' },
  { plate: 11, name: 'Silas Reed', role: 'gas lamp lighter', saw: 'I light the lamps west to east. Shadows fall as they must. I would notice.' },
  { plate: 12, name: 'Nora Blythe', role: 'dome archivist', saw: 'I catalogued the last plate before demolition. My pins are still in it. Trust the pins.' },
  { plate: 12, name: 'Caspar Holt', role: 'demolition foreman', saw: 'She took the plate home the night before we dropped the dome. Said it was for safekeeping.' },
  { plate: 13, name: 'Ada Venn, older', role: 'plate washer, retired', saw: 'You stamped this comet once before. She waited twenty years and touched it again.' },
  { plate: 13, name: 'Tom Rook, older', role: 'night porter, retired', saw: 'Your gold marks still ghost through, see? She worked around them. Mostly.' },
  { plate: 14, name: 'Ines Halden, older', role: 'transit observer, retired', saw: 'The moon crossed at ten then, and at ten now. Her plate says otherwise. Again.' },
  { plate: 14, name: 'Piotr Szell, older', role: 'brass founder, retired', saw: 'Same disc. Same size. She cannot leave a round thing round.' },
  { plate: 15, name: 'Claire Bisset, older', role: 'clock keeper, retired', saw: 'Midnight again. She negotiates with clocks the way she negotiates with you.' },
  { plate: 15, name: 'Henri Aubert, older', role: 'meridian assistant, retired', saw: 'This time she did not ask which clock photographed best. She just chose.' },
  { plate: 16, name: 'Samuel Okafor, older', role: 'chart engraver, retired', saw: 'Count the Cross again. She hopes you have forgotten how. You have not.' },
  { plate: 16, name: 'Ruth Marais, older', role: 'ship navigator, retired', saw: 'Nine more years at sea. The chart she sells now would wreck us.' },
  { plate: 17, name: 'Vera Lindqvist, older', role: 'refractor assistant, retired', saw: 'The lamp still hangs west. Her shadow still dances. Stamp it down.' },
  { plate: 17, name: 'Anton Weiss, older', role: 'instrument maker, retired', saw: 'She mirrored my refractor twice in one lifetime. Once was an insult. Twice is a signature.' },
  { plate: 18, name: 'Elias Thorn, older', role: 'eclipse chaser, retired', saw: 'Last night of the archive. She is in the doorway. You can hear her brush.' },
  { plate: 18, name: 'Mara the Retoucher', role: 'the accused, in person', saw: 'Stamp true, darling, and I keep nothing. Stamp false, and I keep the sky.' },
];

export function witnessesForPlate(plateNumber) {
  return WITNESSES.filter((witness) => witness.plate === plateNumber);
}
