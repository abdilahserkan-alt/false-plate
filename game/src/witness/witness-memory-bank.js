// The witness memory bank: what each of the thirty-six witnesses carries
// into the room besides their testimony — a habit, a grudge against Mara,
// and the way they react when your stamp lands true or false. Witnesses
// are not clue dispensers; they are people who watched a sky get repainted
// and have been waiting years for a clerk with a stamp.
export const WITNESS_MEMORIES = {
  'Ada Venn': {
    habit: 'dries her hands on her apron before she points at anything',
    grudge: 'Mara signed a plate Ada had washed and called the signature a scratch',
    trueStamp: 'There. That is the plate I washed.',
    falseStamp: 'No. I washed that sky. It did not look like that.',
  },
  'Tom Rook': {
    habit: 'keeps the night keys on a ring that announces him down every corridor',
    grudge: 'Mara came at dawn with a wet brush and expected the porter to say nothing',
    trueStamp: 'Stamped true. I heard it from the stairs.',
    falseStamp: 'Careful. She is listening for exactly that mistake.',
  },
  'Ines Halden': {
    habit: 'calls the second aloud even when nobody is timing her',
    grudge: 'Mara moved a transit Ines had called in front of the whole room',
    trueStamp: 'On the wire. On the second. True.',
    falseStamp: 'That is not the second I called.',
  },
  'Piotr Szell': {
    habit: 'taps every disc twice with a knuckle, listening for the cast',
    grudge: 'Mara swelled a moon Piotr cast to a size he never poured',
    trueStamp: 'That rings true. I know my own brass.',
    falseStamp: 'My brass does not ring like that. Stamp again.',
  },
  'Claire Bisset': {
    habit: 'winds the four clocks in the same order, every night, without looking',
    grudge: 'Mara asked which clock photographed best, as if midnight were a portrait',
    trueStamp: 'Midnight agrees with you. So do I.',
    falseStamp: 'None of my clocks said that. None.',
  },
  'Henri Aubert': {
    habit: 'stands with his back to the meridian line, out of twenty years of respect',
    grudge: 'Henri answered Mara\u2019s question about the clocks and has regretted it since',
    trueStamp: 'Yes. That is the hour we kept.',
    falseStamp: 'I should have known better. So should you.',
  },
  'Samuel Okafor': {
    habit: 'counts under his breath, twice, before he trusts any chart',
    grudge: 'Mara moved a Cross star Samuel engraved star by star',
    trueStamp: 'Counted twice. Stamped once. True.',
    falseStamp: 'Count again, clerk. The pin counts true.',
  },
  'Ruth Marais': {
    habit: 'still checks the sky before she checks any chart of it',
    grudge: 'Mara\u2019s chart would have put Ruth\u2019s ship on a reef',
    trueStamp: 'That sky would bring a ship home.',
    falseStamp: 'That sky would wreck us. Read the pin.',
  },
  'Vera Lindqvist': {
    habit: 'glances at the west lamp before she believes any shadow',
    grudge: 'Mara taught a refractor shadow to fall against the lamp Vera tends',
    trueStamp: 'East, as it must. True stamp.',
    falseStamp: 'The lamp hangs west. Look again.',
  },
  'Anton Weiss': {
    habit: 'runs a thumb along every instrument edge, feeling for his own work',
    grudge: 'Mara mirrored Anton\u2019s refractor and called left and right the same',
    trueStamp: 'It leans as I built it. True.',
    falseStamp: 'Mirrors are for dressing rooms, clerk.',
  },
  'Elias Thorn': {
    habit: 'times everything — kettles, corridors, eclipses — by his own pulse',
    grudge: 'Mara extended a totality Elias timed with his heart in his mouth',
    trueStamp: 'Four minutes. No more. True.',
    falseStamp: 'Totality was four minutes. I was there.',
  },
  'Mara the Retoucher': {
    habit: 'holds her brush the way other people hold a pen they intend to use',
    grudge: 'You keep stamping her sky, and she keeps a ledger of her own',
    trueStamp: 'Stamped true, darling. Enjoy it while it dries.',
    falseStamp: 'There. Even you prefer my sky sometimes.',
  },
  'Odile Marchand': {
    habit: 'prunes the astrograph rows like hedges, gloves on, in all weathers',
    grudge: 'Mara turns Odile\u2019s instruments toward different heavens at dusk',
    trueStamp: 'It faces its appointed sky again.',
    falseStamp: 'That one faces wrong. I planted it myself.',
  },
  'Felix Brandt': {
    habit: 'carries plates flat, both hands, counting stairs he already knows',
    grudge: 'Mara claims stars appear in transit; Felix carried every plate himself',
    trueStamp: 'Nothing grew on my stairs. True.',
    falseStamp: 'I carried that plate. It did not grow anything.',
  },
  'June Park': {
    habit: 'counts minutes in the cold without a watch, and is never wrong by one',
    grudge: 'Mara added in seconds what June exposed for four hours',
    trueStamp: 'Four hours of truth. Stamped.',
    falseStamp: 'Extra stars do not develop themselves.',
  },
  'Walter Goss': {
    habit: 'smells of silver nitrate and says so before anyone else can',
    grudge: 'Mara blames chemistry for what her brush did in Walter\u2019s darkroom',
    trueStamp: 'Chemistry agrees. So does the stamp.',
    falseStamp: 'Silver nitrate does not invent, clerk.',
  },
  'Priya Nair': {
    habit: 'rates chronometers the way other people tune instruments, by ear',
    grudge: 'Mara made one vault chronometer disagree with Priya\u2019s whole rating',
    trueStamp: 'To the second. True.',
    falseStamp: 'Ask them. They agree. That stamp does not.',
  },
  'George Hallam': {
    habit: 'checks the vault door twice and the corridor once, in that order',
    grudge: 'Somebody entered George\u2019s vault at night with a brush',
    trueStamp: 'Vault secure. Stamp true.',
    falseStamp: 'Nobody enters at night. Except her. And now you, wrongly.',
  },
  'Lena Fischer': {
    habit: 'measures pairs with a micrometer she trusts more than most people',
    grudge: 'Mara tidies Lena\u2019s double stars into matching pairs',
    trueStamp: 'They differ, and that is the point. True.',
    falseStamp: 'A pair is not a match. Measure again.',
  },
  'Marco Ruiz': {
    habit: 'keeps one true almanac under the counter and shows it to nobody',
    grudge: 'Mara offered Marco a prettier sky and he printed it once, mostly',
    trueStamp: 'That is the sky I should have printed.',
    falseStamp: 'I printed her version once. Once was enough.',
  },
  'Agnes Crowe': {
    habit: 'crosses the meridian line only at noon, never at midnight',
    grudge: 'Mara improved the ghost of Agnes\u2019s husband until witnesses argue',
    trueStamp: 'The ghost is his. The stamp is true.',
    falseStamp: 'Even a ghost deserves an honest plate.',
  },
  'Silas Reed': {
    habit: 'lights the lamps west to east and would notice any shadow out of place',
    grudge: 'Mara repaints shadows Silas\u2019s lamps cast honestly every night',
    trueStamp: 'Shadows fall as they must. True.',
    falseStamp: 'I light them west to east. Look at the shadow.',
  },
  'Nora Blythe': {
    habit: 'catalogues everything, including the catalogue, in pencil first',
    grudge: 'Mara took Nora\u2019s last catalogued plate home before demolition',
    trueStamp: 'My pins are still in it. True stamp.',
    falseStamp: 'Trust the pins, clerk. I wrote them.',
  },
  'Caspar Holt': {
    habit: 'taps walls before he drops them and plates before he trusts them',
    grudge: 'Mara took the old dome\u2019s last plate for safekeeping, his word quoted back',
    trueStamp: 'That plate can come down honest now.',
    falseStamp: 'Safekeeping. That is what she called it too.',
  },
  'Ada Venn, older': {
    habit: 'still dries her hands before pointing, twenty years retired',
    grudge: 'Mara waited twenty years and touched Ada\u2019s comet plate again',
    trueStamp: 'Twice stamped, twice true. I washed it once.',
    falseStamp: 'You stamped this comet before. Remember how.',
  },
  'Tom Rook, older': {
    habit: 'keeps the retired keys and rattles them when Mara is mentioned',
    grudge: 'Mara worked around Tom\u2019s gold ghost markers, mostly',
    trueStamp: 'Your marks ghost through. So does the truth.',
    falseStamp: 'She worked around them. Do not help her.',
  },
  'Ines Halden, older': {
    habit: 'calls the second aloud to an empty room, out of honour',
    grudge: 'The moon crossed at ten then and now; Mara\u2019s plate says otherwise, again',
    trueStamp: 'At ten. Then and now. True.',
    falseStamp: 'Again? Read the wire, clerk.',
  },
  'Piotr Szell, older': {
    habit: 'taps discs twice, slower now, listening longer',
    grudge: 'Same disc, same size, and Mara still cannot leave it round',
    trueStamp: 'Same brass. Same ring. True.',
    falseStamp: 'She cannot leave a round thing round. Can you?',
  },
  'Claire Bisset, older': {
    habit: 'winds clocks she no longer owns, in her sleep, in order',
    grudge: 'Mara negotiates with clocks the way she negotiates with you',
    trueStamp: 'Midnight, kept. True stamp.',
    falseStamp: 'She just chose this time. Do not choose like her.',
  },
  'Henri Aubert, older': {
    habit: 'stands back to the line, older, and answers no questions about clocks',
    grudge: 'This time Mara did not ask Henri. She just chose',
    trueStamp: 'The hour we kept. Again.',
    falseStamp: 'I should have known. You have no such excuse.',
  },
  'Samuel Okafor, older': {
    habit: 'counts slower now, but counts the same, twice',
    grudge: 'Mara hopes the Cross has been forgotten how to count',
    trueStamp: 'Counted. Stamped. True. As before.',
    falseStamp: 'She hopes you forgot how. Prove her wrong.',
  },
  'Ruth Marais, older': {
    habit: 'checks the real sky first, even indoors, from memory',
    grudge: 'Nine more years at sea, and Mara\u2019s chart would still wreck Ruth',
    trueStamp: 'That sky brings ships home. Still.',
    falseStamp: 'Nine years on, that chart still wrecks us.',
  },
  'Vera Lindqvist, older': {
    habit: 'glances west before believing anything, including people',
    grudge: 'The lamp still hangs west and Mara\u2019s shadow still dances',
    trueStamp: 'Stamped down. East, as it must.',
    falseStamp: 'Her shadow dances. Stamp it down, not up.',
  },
  'Anton Weiss, older': {
    habit: 'feels for his own edges on instruments he built a lifetime ago',
    grudge: 'Mirrored twice in one lifetime: once an insult, twice a signature',
    trueStamp: 'It leans as I built it. Both times.',
    falseStamp: 'Twice mirrored, clerk. Do not sign her work.',
  },
  'Elias Thorn, older': {
    habit: 'times the archive\u2019s last night by a pulse that knows eclipses',
    grudge: 'Mara is in the doorway on the last night, brush audible',
    trueStamp: 'Last night, true stamp. Hear that? Silence.',
    falseStamp: 'You can hear her brush. Stamp true.',
  },
  'Mara the Retoucher, in person': {
    habit: 'stands in doorways, where the light makes an entrance of her',
    grudge: 'Stamp true and she keeps nothing; that is the whole of her grudge',
    trueStamp: 'Nothing kept, darling. Nothing at all.',
    falseStamp: 'And I keep the sky. Thank you.',
  },
};

export function memoryFor(witness) {
  return WITNESS_MEMORIES[witness.name]
    || WITNESS_MEMORIES[witness.name.replace(/, in person$/, '')]
    || null;
}

export function witnessReaction(witness, right) {
  const memory = memoryFor(witness);
  if (!memory) return '';
  return right ? memory.trueStamp : memory.falseStamp;
}

export function witnessHabitLine(witness) {
  const memory = memoryFor(witness);
  if (!memory) return '';
  return `${witness.name} ${memory.habit}.`;
}
