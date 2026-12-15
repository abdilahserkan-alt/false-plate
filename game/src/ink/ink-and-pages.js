// Ink and pages: stamping left costs ink, stamping right wrongly costs a
// page. Clearing a plate earns ink back — the archive pays its honest clerks.
export function rewardPlateCleared(state) {
  state.platesCleared += 1;
  state.ink += 3;
  if (state.maraPages > 0 && state.wrong === 0) state.maraPages -= 1;
}

export function currenciesLine(state) {
  return `INK ${state.ink} \u00b7 MARA HOLDS ${state.maraPages} OF 18 PAGES`;
}
