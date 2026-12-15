// The evidence ledger: every verdict you stamp, kept where Mara can read it.
// It is always on screen, because she is always reading it.
export function recordVerdict(state, lie, side, right) {
  state.verdicts.push({
    plate: lie.plate,
    objectName: lie.objectName,
    kindName: lie.kindName,
    side,
    right,
    text: `Plate ${lie.plate}: stamped ${side.toUpperCase()} FALSE over ${lie.objectName} — ${right ? 'TRUE' : 'WRONG'}`,
  });
}

export function ledgerHeadline(state) {
  const remembered = state.verdicts.filter((verdict) => !verdict.right).length;
  return `EVIDENCE LEDGER — ${state.verdicts.length} verdicts stamped \u00b7 Mara remembers ${remembered}`;
}

export function ledgerTail(state, count = 4) {
  return state.verdicts.slice(-count).map((verdict) => verdict.text);
}
