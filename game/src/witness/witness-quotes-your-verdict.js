// Witnesses quote your verdict back at you, word for word from the ledger.
// A stamp is never private in this archive.
export function witnessQuotesVerdict(witness, lie, side) {
  return `${witness.name}, ${witness.role}: \u201cYou stamped the ${side} plate false `
    + `over ${lie.objectName} on Plate ${lie.plate} — and you were right. ${witness.saw}\u201d`;
}

export function witnessDoubtsVerdict(witness, lie, side) {
  return `${witness.name}, ${witness.role}: \u201cYou stamped the ${side} plate false `
    + `over ${lie.objectName}. The pin says otherwise. Read the pin.\u201d`;
}
