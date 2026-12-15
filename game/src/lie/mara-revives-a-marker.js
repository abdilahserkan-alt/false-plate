// Mara's answer to a wrong stamp: she wets her brush and one marker you
// had locked in gold comes alive again. The lie returns; the ledger keeps
// the embarrassment forever.
export function maraRevivesAMarker(state, scene) {
  const lockedLies = scene.lies.filter((lie) => state.locked.has(lie.id));
  if (lockedLies.length === 0) return null;
  const revived = lockedLies[(state.wrong * 3 + state.correct) % lockedLies.length];
  state.locked.delete(revived.id);
  state.accusedId = revived.id;
  return revived;
}

export function maraTaunts(state) {
  const taunts = [
    'Mara: \u201cStamp carefully, darling. Ink is dear and I am patient.\u201d',
    'Mara: \u201cEvery page you give me, I keep. I keep everything.\u201d',
    'Mara: \u201cYou found the difference. Now find the liar. That is the game.\u201d',
    'Mara: \u201cThe catalogue pins were my idea, you know. Fair play is so flattering.\u201d',
  ];
  return taunts[(state.correct + state.wrong) % taunts.length];
}
