// Plate catalogue entries: the archive's own record of each plate —
// emulsion, instrument, exposure, provenance, and the condition report
// written before Mara had it alone. Shown in the archive overlay and
// quoted in the ledger statistics; together they are why the catalogue
// pins can be trusted and the pictures cannot.
export const PLATE_CATALOGUE = {
  1: {
    emulsion: 'gelatin dry plate, hand-coated', instrument: 'Kew meridian circle',
    exposure: '38 minutes, comet tracked by hand', provenance: 'washed by Ada Venn; cleaned, allegedly, by M.',
    condition: 'tail brighter than exposure log; corner signature denied',
  },
  2: {
    emulsion: 'collodion wet plate', instrument: 'Greenwich transit circle, brass disc calibrator',
    exposure: 'transit timed on the wire at ten', provenance: 'disc cast by Piotr Szell; almanac printed her version one year',
    condition: 'moon rounder than the gauge bar allows',
  },
  3: {
    emulsion: 'gelatin dry plate, clock room', instrument: 'four regulator clocks, one midnight',
    exposure: 'header stamped 12:00 by the keeper', provenance: 'wound nightly by Claire Bisset, in order',
    condition: 'one clock chosen for how it photographs',
  },
  4: {
    emulsion: 'engraved chart from catalogue pins', instrument: 'Cape meridian telescope',
    exposure: 'Cross counted twice by the engraver', provenance: 'steered by for nine years; sea agrees with the pins',
    condition: 'one star a thumb-width off course',
  },
  5: {
    emulsion: 'gelatin dry plate, refractor room', instrument: 'Pulkova great refractor',
    exposure: 'lamp west, shadows east, thirty years running', provenance: 'instrument maker Anton Weiss, twice in writing',
    condition: 'one shadow taught to dance; lean reversed',
  },
  6: {
    emulsion: 'gelatin dry plate, eclipse expedition', instrument: 'meridian line camera',
    exposure: 'totality four minutes, timed by pulse', provenance: 'Elias Thorn, heart in mouth; pages held by M.',
    condition: 'totality extended beyond four minutes',
  },
  7: {
    emulsion: 'astrograph plates, terrace rows', instrument: 'Meudon astrograph garden',
    exposure: 'dusk exposures, instruments as hedges', provenance: 'tended by Odile Marchand; carried by Felix Brandt',
    condition: 'one instrument facing a different heaven',
  },
  8: {
    emulsion: 'long-exposure nebula plate', instrument: 'Lick refractor, clock drive',
    exposure: 'four hours, minutes counted in the cold', provenance: 'timed by June Park; chemistry by Walter Goss',
    condition: 'a star that developed in the logbook first',
  },
  9: {
    emulsion: 'vault plate, chronometer glass', instrument: 'Kew chronometer vault',
    exposure: 'all chronometers agreeing to the second', provenance: 'rated by Priya Nair; guarded by George Hallam',
    condition: 'one chronometer disagreeing with the vault',
  },
  10: {
    emulsion: 'double-star plate, micrometer', instrument: 'Nice refractor',
    exposure: 'pair measured differing, as pairs do', provenance: 'measured by Lena Fischer; printed by Marco Ruiz, mostly true',
    condition: 'the dimmer twin made tidy, made matching, made false',
  },
  11: {
    emulsion: 'meridian plate, gaslight', instrument: 'Greenwich old meridian',
    exposure: 'midnight crossing, ghost or lamps', provenance: 'Agnes Crowe\u2019s husband, forty years; lamps by Silas Reed',
    condition: 'the ghost improved until witnesses argue',
  },
  12: {
    emulsion: 'last plate of the old dome', instrument: 'old dome camera, demolition week',
    exposure: 'final exposure before the drop', provenance: 'catalogued by Nora Blythe; taken home by M. for safekeeping',
    condition: 'kept in a drawer, improving quietly',
  },
  13: {
    emulsion: 'plate 1 re-exposed, twenty-two years on', instrument: 'Kew meridian circle, revisited',
    exposure: 'same sky, gold markers ghosting through', provenance: 'Ada and Tom, retired, still watching',
    condition: 'fresh lies worked around your old stamps',
  },
  14: {
    emulsion: 'plate 2 re-exposed', instrument: 'Greenwich transit circle, revisited',
    exposure: 'moon crossing at ten, then and now', provenance: 'Ines and Piotr, older, unpersuaded',
    condition: 'roundness improved a second time',
  },
  15: {
    emulsion: 'plate 3 re-exposed', instrument: 'Paris clock room, revisited',
    exposure: 'midnight negotiated a second time', provenance: 'Claire and Henri, retired, in order',
    condition: 'the clock chosen without asking',
  },
  16: {
    emulsion: 'plate 4 re-engraved', instrument: 'Cape chart, revisited',
    exposure: 'Cross counted slower, counted same', provenance: 'Samuel and Ruth, older; sea still agreeing',
    condition: 'hoping you have forgotten how to count',
  },
  17: {
    emulsion: 'plate 5 re-exposed', instrument: 'Pulkova refractor, revisited',
    exposure: 'lamp west, shadow dancing, again', provenance: 'Vera and Anton, retired; twice mirrored',
    condition: 'a signature, stamped over once already',
  },
  18: {
    emulsion: 'plate 6 re-exposed, last night', instrument: 'the meridian line, last night',
    exposure: 'one lie between you and the ending', provenance: 'Elias, older; Mara herself, in person',
    condition: 'everything she holds, held in pages; everything you hold, in stamps',
  },
};

export function catalogueFor(plateNumber) {
  return PLATE_CATALOGUE[plateNumber] || null;
}

export function catalogueLine(plateNumber) {
  const entry = catalogueFor(plateNumber);
  if (!entry) return '';
  return `Catalogue: ${entry.emulsion}; ${entry.instrument}; ${entry.exposure}.`;
}

export function conditionLine(plateNumber) {
  const entry = catalogueFor(plateNumber);
  if (!entry) return '';
  return `Condition report: ${entry.condition}. Provenance: ${entry.provenance}.`;
}

export function catalogueCount() {
  return Object.keys(PLATE_CATALOGUE).length;
}
