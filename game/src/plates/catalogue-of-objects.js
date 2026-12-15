// The catalogue of objects: what each kind of body on a plate is, and how
// a clerk reads it. The pins make sense once you know the furniture.
export const CATALOGUE = {
  star: {
    title: 'Star',
    reading: 'A four-pointed archival star. Count it against the pin; '
      + 'Mara vanishes them and invents them with the same wet brush.',
  },
  'double-star': {
    title: 'Double Star',
    reading: 'Two stars that differ and belong together. She makes pairs '
      + 'match. The catalogue insists they differ, and that is the point.',
  },
  comet: {
    title: 'Comet',
    reading: 'Head and tail; the tail points as the pin arrow says. '
      + 'A mirrored comet points its tail at the wrong heaven.',
  },
  moon: {
    title: 'Moon',
    reading: 'A measured disc with craters. The gauge bar is its diameter. '
      + 'Swollen moons sell almanacs and wreck calibration.',
  },
  planet: {
    title: 'Planet',
    reading: 'A ringed disc, slow and coppery. Recoloured planets are her '
      + 'favourite, because nobody remembers a planet\u2019s true colour.',
  },
  nebula: {
    title: 'Nebula',
    reading: 'A patient cloud that took hours to expose. Anything in it '
      + 'that appeared in seconds was painted, not developed.',
  },
  telescope: {
    title: 'Telescope',
    reading: 'The great refractor on its tripod, leaning as built. '
      + 'Its shadow falls east, away from the west lamp, or it lies.',
  },
  astrolabe: {
    title: 'Astrolabe',
    reading: 'Brass rings and a rule. The rule leans with the pin arrow; '
      + 'a mirrored astrolabe navigates to a mirrored sea.',
  },
  clock: {
    title: 'Clock',
    reading: 'The keeper\u2019s clock. The plate header stamps the exposure '
      + 'hour; the clock agrees, or the clock is the lie.',
  },
  'chart-pin': {
    title: 'Chart Pin',
    reading: 'The engraver\u2019s cross and dot. Bodies sit on their pins. '
      + 'A body off its cross has been moved somewhere prettier.',
  },
  dome: {
    title: 'Dome',
    reading: 'The observatory dome with its slit. The slit leans toward '
      + 'its appointed sky; a mirrored dome opens on the wrong heaven.',
  },
  'meridian-post': {
    title: 'Meridian Post',
    reading: 'The noon post on the meridian line. Its shadow is the '
      + 'archive\u2019s oldest law: east, always east, away from the lamp.',
  },
};

export function catalogueEntry(kind) {
  return CATALOGUE[kind] || { title: kind, reading: 'Read the pin.' };
}
