// The furniture of a nineteenth-century observatory plate.
// Each object kind knows its honest colours; Mara's brush knows the others.
export const OBJECT_KINDS = [
  'star', 'double-star', 'comet', 'moon', 'planet', 'nebula',
  'telescope', 'astrolabe', 'clock', 'chart-pin', 'dome', 'meridian-post',
];

export const HONEST_COLOURS = ['#f4e3b2', '#dfe8ff', '#ffd9a0', '#cfe8d8', '#f2c9c9', '#e8ddff'];
export const MARA_COLOURS = ['#ff7a59', '#59d8ff', '#b6ff59', '#ff59c8', '#ffe259', '#7a59ff'];

export const OBJECT_NAMES = {
  star: ['Vega Minor', 'the Widow Star', 'Kew Star', 'the Porter\u2019s Star', 'Alderamin Minor', 'the Ninth Star'],
  'double-star': ['the Divided Pair', 'the Twins of Nice', 'the Married Stars', 'the Parted Pair'],
  comet: ['Comet Venn', 'the Dawn Comet', 'Comet Rook', 'the Meridian Comet'],
  moon: ['the Brass Moon', 'the Transit Moon', 'the Almanac Moon', 'the Paper Moon'],
  planet: ['the Copper Planet', 'the Slow Planet', 'the Evening Planet', 'the Vault Planet'],
  nebula: ['the First Nebula', 'the Veil Nebula', 'the Chemist\u2019s Nebula', 'the Deep Nebula'],
  telescope: ['the Great Refractor', 'the Transit Telescope', 'the Garden Astrograph', 'the Old Refractor'],
  astrolabe: ['the Brass Astrolabe', 'the Navigator\u2019s Astrolabe', 'the Vault Astrolabe'],
  clock: ['the Midnight Clock', 'the Vault Chronometer', 'the Meridian Clock', 'the Keeper\u2019s Clock'],
  'chart-pin': ['the Engraver\u2019s Pin', 'the Catalogue Pin', 'the Southern Pin'],
  dome: ['the Old Dome', 'the Transit Dome', 'the Meridian Dome'],
  'meridian-post': ['the Meridian Post', 'the Noon Post', 'the Line Post'],
};

export function objectName(kind, index) {
  const names = OBJECT_NAMES[kind] || ['the unnamed body'];
  return names[index % names.length];
}

// Which object kinds can carry which lie, so a clock lies about the hour
// and a shadow lies under an instrument, never the other way round.
export const LIE_HOSTS = {
  vanished: ['star', 'planet', 'nebula', 'chart-pin'],
  invented: ['star', 'planet', 'comet'],
  recoloured: ['star', 'planet', 'moon', 'comet'],
  displaced: ['star', 'planet', 'moon', 'nebula'],
  mirrored: ['telescope', 'astrolabe', 'comet', 'dome'],
  resized: ['moon', 'planet', 'nebula', 'dome'],
  'wrong-shadow': ['telescope', 'dome', 'meridian-post', 'astrolabe'],
  'wrong-reflection': ['moon', 'planet', 'telescope'],
  'wrong-clock': ['clock'],
};
