// Second testimonies: what each witness says when asked twice. The first
// testimony names what they saw; the second names what Mara said to them.
export const SECOND_TESTIMONIES = [
  'She told me a brighter comet would make the archive famous.',
  'She tipped me double and asked which stairs creak least.',
  'She asked whether the wire or the moon was easier to move.',
  'She offered to polish the disc. Polishing removes metal, clerk.',
  'She said midnight is a matter of opinion in Paris.',
  'She asked which clock the director trusts. Then she smiled.',
  'She said sailors never count. Sailors always count.',
  'She offered me a prettier chart for the wardroom wall.',
  'She called the west lamp old-fashioned. The lamp is load-bearing.',
  'She said a telescope points up either way. It does not.',
  'She asked how long totality felt. Longer, she said, is better.',
  'I keep what I improve, darling. Ask your ledger.',
  'She walks my rows at dusk and hums. Something always turns.',
  'She asked if plates get heavier when stars are added. They do.',
  'She said four hours is a long time to wait for one nebula.',
  'She asked what silver nitrate forgets. Nothing, I told her.',
  'She asked which chronometer the vault would miss least.',
  'She has a key, clerk. Or the vault has a weakness. One of those.',
  'She said pairs should match, like gloves. Stars are not gloves.',
  'She offered the almanac a sky with better manners.',
  'She asked if the ghost would mind being improved. He would.',
  'She asked me to light the lamps east to west, just once.',
  'She said catalogues are only opinions with pins in them.',
  'She said safekeeping. I have heard safekeeping before.',
  'She waited twenty years, clerk. Patience is her best brush.',
  'She worked around your gold marks. Mostly. Remember mostly.',
  'She said the moon crossed at ten in her sky too. Her sky.',
  'Same disc. She polished it again. It is smaller and larger.',
  'She negotiates with clocks the way she negotiates with you.',
  'This time she did not ask. That frightened me more.',
  'She hopes you forgot how to count. Prove her wrong slowly.',
  'Her chart would wreck us, and she would call it weather.',
  'The lamp hangs west. Stamp her dancing shadow down.',
  'Twice mirrored is a signature. Stamp over signatures.',
  'She is in the doorway. You can hear her brush deciding.',
  'Stamp true and I keep nothing. I said it. I meant it.',
];

export function secondTestimony(witnessIndex) {
  return SECOND_TESTIMONIES[witnessIndex % SECOND_TESTIMONIES.length];
}
