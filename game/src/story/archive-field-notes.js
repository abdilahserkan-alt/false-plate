// Field notes from the archive clerks, one per plate. Shown under the
// plates as you hunt; together they tell how Mara learned the archive,
// and how the archive learned her.
export const FIELD_NOTES = {
  1: 'Clerk\u2019s note: Mara was hired to clean plates, not to improve them. '
    + 'The comet plate came back from cleaning with a brighter tail and a '
    + 'signature in the corner that she swore was a scratch. We believed her. '
    + 'That was the first mistake, and she has been charging us interest since.',
  2: 'Clerk\u2019s note: the brass moon was cast to calibrate the transit '
    + 'circle. Mara said a moon that size looked apologetic. The almanac '
    + 'printed her version for one year. Sailors wrote in to say the moon '
    + 'had shrunk. It had not. The plate had grown.',
  3: 'Clerk\u2019s note: four clocks keep midnight in the Paris room, and '
    + 'the keeper winds them in the same order every night. Mara asked which '
    + 'one photographed best. A clock that photographs best is a clock that '
    + 'has been chosen, and a chosen clock can be made to lie alone.',
  4: 'Clerk\u2019s note: the Southern Cross chart was engraved from the '
    + 'catalogue pins, star by star, by a man who counted twice. Mara moved '
    + 'one star a thumb-width. A thumb-width at sea is a reef. The pins '
    + 'still count true, which is why she hates pins.',
  5: 'Clerk\u2019s note: the lamp in the refractor room hangs west and has '
    + 'hung west for thirty years. Every shadow falls east. Mara taught one '
    + 'shadow to fall west and called it atmosphere. The instrument maker '
    + 'called it something else, in writing, twice.',
  6: 'Clerk\u2019s note: totality lasted four minutes and the whole '
    + 'observatory held its breath. Mara has been extending those four '
    + 'minutes ever since, a page at a time, because an eclipse that lasts '
    + 'longer is an eclipse more people will pay to see.',
  7: 'Clerk\u2019s note: the astrograph terrace is laid out like a garden, '
    + 'instruments in rows, each facing its appointed sky. Mara walks the '
    + 'rows at dusk. Afterwards one instrument always faces a slightly '
    + 'different heaven than the one it was planted for.',
  8: 'Clerk\u2019s note: the nebula plate exposed for four hours while the '
    + 'timer counted minutes in the cold. The extra star appeared in the '
    + 'margin of the logbook first, in Mara\u2019s handwriting, before it '
    + 'appeared in the sky. Silver nitrate does not invent. People invent.',
  9: 'Clerk\u2019s note: every chronometer in the vault agrees to the '
    + 'second; that is what a vault is for. Mara only needed one to '
    + 'disagree, because a single lying clock makes every honest clock '
    + 'look like an opinion. Stamp the liar, and the vault is a vault again.',
  10: 'Clerk\u2019s note: a double star is two stars that differ and '
    + 'belong together anyway. Mara thinks pairs should match. She recolours '
    + 'the dimmer twin, resizes it, mirrors it — anything to make the pair '
    + 'tidy. The measurer\u2019s pins say otherwise. Trust the pins.',
  11: 'Clerk\u2019s note: the meridian ghost crosses the line at midnight, '
    + 'or the gas lamps make a shape that does. The witnesses argue about '
    + 'the ghost and agree about Mara, which tells you where the real '
    + 'haunting is. Even a ghost deserves an honest plate.',
  12: 'Clerk\u2019s note: the old dome came down in spring. The night '
    + 'before, Mara took the last plate home for safekeeping. Safekeeping '
    + 'is her word for the drawer where the pages she holds are kept, '
    + 'improving quietly, like wine or evidence.',
  13: 'Clerk\u2019s note: plate 1 again, twenty-two years on. Your gold '
    + 'markers ghost through the paper. Mara worked around them, mostly, '
    + 'and where she could not work around them she worked between them. '
    + 'A re-read plate is a confession that the first reading mattered.',
  14: 'Clerk\u2019s note: the brass moon, re-read. Same disc, same size, '
    + 'same founder swearing in the corridor. Mara cannot leave a round '
    + 'thing round, because a round thing looks finished, and finished '
    + 'things do not need a retoucher.',
  15: 'Clerk\u2019s note: the clock room, re-read. Midnight negotiated a '
    + 'second time, and this time she did not ask which clock photographed '
    + 'best. She just chose. That is what twenty years of being believed '
    + 'does to a person\u2019s manners.',
  16: 'Clerk\u2019s note: the Southern Cross, re-read. The engraver is old '
    + 'now and counts slower, but he counts the same. Mara hopes you have '
    + 'forgotten how. The whole game, in the end, is whether you have.',
  17: 'Clerk\u2019s note: the refractor, re-read. The lamp still hangs '
    + 'west. Her shadow still dances. Mirroring a man\u2019s instrument '
    + 'twice in one lifetime is not carelessness; it is a signature, and '
    + 'signatures can be stamped over.',
  18: 'Clerk\u2019s note: the eclipse, re-read, and Mara herself in the '
    + 'archive doorway with her brush wet. Everything she holds, she holds '
    + 'in pages. Everything you hold, you hold in stamps. One lie remains. '
    + 'Stamp true, and she keeps nothing.',
};

export function fieldNoteFor(plateNumber) {
  return FIELD_NOTES[plateNumber] || '';
}
