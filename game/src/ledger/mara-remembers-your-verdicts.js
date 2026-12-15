// Mara remembers: on re-read plates she quotes the verdicts you stamped on
// the original, especially the wrong ones. The ledger is her favourite book.
export function maraRemembers(state, plateNumber) {
  const old = state.verdicts.filter((verdict) => verdict.plate === plateNumber);
  if (old.length === 0) return '';
  const wrong = old.find((verdict) => !verdict.right) || old[old.length - 1];
  return `Mara: \u201c${wrong.text}. I kept it. I keep everything.\u201d`;
}
