// FALSE PLATE — the eighteen plates of the observatory archive.
// Plates 1-12 are first readings. Plates 13-18 re-read plates 1-6 after
// Mara has been at them again: same sky, new lies, your old markers ghosted.
export const PLATES = [
  { n: 1, title: 'The Comet over the Dome', year: 1874, site: 'Kew Meridian Room', hour: 9, seed: 1103, sky: '#1d2b4f', paper: '#e8dcc0', accent: '#c98a2d', rereadOf: 0,
    blurb: 'The first plate Mara ever touched. She signed the corner, then denied the signature.' },
  { n: 2, title: 'Transit of the Brass Moon', year: 1876, site: 'Greenwich Transit Circle', hour: 10, seed: 2207, sky: '#22335c', paper: '#eadfc6', accent: '#b87333', rereadOf: 0,
    blurb: 'A moon so round the engraver apologised for it. One of these moons is rounder than round.' },
  { n: 3, title: 'The Clock Room at Midnight', year: 1879, site: 'Paris Observatory, Clock Room', hour: 12, seed: 3311, sky: '#1a2440', paper: '#e6d9bd', accent: '#8a6d3b', rereadOf: 0,
    blurb: 'Four clocks, one hour, and a retoucher who believes midnight is negotiable.' },
  { n: 4, title: 'Chart of the Southern Cross', year: 1881, site: 'Cape of Good Hope', hour: 11, seed: 4417, sky: '#16294d', paper: '#eee3c8', accent: '#2e6f6a', rereadOf: 0,
    blurb: 'Sailors steered by this chart. Mara steered one star a thumb-width off course.' },
  { n: 5, title: 'The Refractor and Its Shadow', year: 1883, site: 'Pulkova Great Refractor', hour: 8, seed: 5521, sky: '#24365e', paper: '#e9dec4', accent: '#7a4a2b', rereadOf: 0,
    blurb: 'The lamp never moves. The shadows know it. One shadow has forgotten.' },
  { n: 6, title: 'Eclipse over the Meridian Line', year: 1885, site: 'Royal Observatory, Meridian Line', hour: 1, seed: 6623, sky: '#141f3a', paper: '#e4d6b8', accent: '#a33b2e', rereadOf: 0,
    blurb: 'Totality lasted four minutes. Mara has been extending it, a page at a time.' },
  { n: 7, title: 'The Astrograph Garden', year: 1887, site: 'Meudon Astrograph Terrace', hour: 9, seed: 7727, sky: '#1e3054', paper: '#ebdfc2', accent: '#4a6b8a', rereadOf: 0,
    blurb: 'Rows of brass instruments like hedges. Something in the rows faces the wrong way.' },
  { n: 8, title: 'Nebula Plate, First Exposure', year: 1888, site: 'Lick Observatory', hour: 2, seed: 8831, sky: '#1b2a52', paper: '#e7dbbf', accent: '#6b4a8a', rereadOf: 0,
    blurb: 'The nebula took four hours to appear. The extra star took Mara four seconds.' },
  { n: 9, title: 'The Chronometer Vault', year: 1890, site: 'Kew Chronometer Vault', hour: 3, seed: 9937, sky: '#202f57', paper: '#ead9b8', accent: '#936639', rereadOf: 0,
    blurb: 'Every chronometer in the vault agrees. Mara only needed one to disagree.' },
  { n: 10, title: 'Double Star, Divided', year: 1891, site: 'Nice Observatory', hour: 10, seed: 10441, sky: '#182a4e', paper: '#eee0c4', accent: '#b8860b', rereadOf: 0,
    blurb: 'Two stars, one orbit, and a retoucher who thinks pairs should match.' },
  { n: 11, title: 'The Meridian Ghost', year: 1893, site: 'Greenwich, Old Meridian', hour: 12, seed: 11543, sky: '#16233f', paper: '#e2d3b2', accent: '#5a6e46', rereadOf: 0,
    blurb: 'A faint figure crosses the meridian line at midnight. Even the witnesses argue about it.' },
  { n: 12, title: 'Last Plate of the Old Dome', year: 1895, site: 'The Old Dome, Demolition Week', hour: 7, seed: 12647, sky: '#25355c', paper: '#ecdcbc', accent: '#8c3b2e', rereadOf: 0,
    blurb: 'The dome came down in spring. Mara took the plate home first. She always does.' },
  { n: 13, title: 'The Comet, Re-read', year: 1896, site: 'Kew Meridian Room, Revisited', hour: 9, seed: 13751, sky: '#1d2b4f', paper: '#e0d0ac', accent: '#c98a2d', rereadOf: 1,
    blurb: 'Plate 1 again, twenty-two years on. Your gold markers ghost through. Mara has added fresh lies between them.' },
  { n: 14, title: 'The Brass Moon, Re-read', year: 1897, site: 'Greenwich Transit Circle, Revisited', hour: 10, seed: 14857, sky: '#22335c', paper: '#e2d2ae', accent: '#b87333', rereadOf: 2,
    blurb: 'Plate 2 again. The moon remembers being stamped. So does Mara.' },
  { n: 15, title: 'The Clock Room, Re-read', year: 1898, site: 'Paris Clock Room, Revisited', hour: 12, seed: 15961, sky: '#1a2440', paper: '#ddcb a6'.replace(' ', ''), accent: '#8a6d3b', rereadOf: 3,
    blurb: 'Plate 3 again. Midnight, negotiated a second time.' },
  { n: 16, title: 'Southern Cross, Re-read', year: 1899, site: 'Cape of Good Hope, Revisited', hour: 11, seed: 16067, sky: '#16294d', paper: '#e4d6b4', accent: '#2e6f6a', rereadOf: 4,
    blurb: 'Plate 4 again. The sailors are older. The chart is younger. That is the problem.' },
  { n: 17, title: 'The Refractor, Re-read', year: 1900, site: 'Pulkova, Revisited', hour: 8, seed: 17171, sky: '#24365e', paper: '#e0d0aa', accent: '#7a4a2b', rereadOf: 5,
    blurb: 'Plate 5 again. The lamp still never moves. Mara moves everything else.' },
  { n: 18, title: 'Eclipse, Re-read — Mara Herself', year: 1901, site: 'The Meridian Line, Last Night', hour: 1, seed: 18277, sky: '#101a33', paper: '#dcc9a0', accent: '#a33b2e', rereadOf: 6,
    blurb: 'Plate 6 again, and Mara is standing in the archive doorway with her brush wet. Stamp true, or she keeps the sky.' },
];

export function plateByNumber(n) {
  return PLATES.find((plate) => plate.n === n) || PLATES[0];
}

export function isReread(plate) {
  return plate.rereadOf > 0;
}
