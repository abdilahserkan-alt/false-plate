// Object lore: what the archive believes about each kind of body on a
// plate — how it was charted, how Mara prefers to retouch it, and the
// sentence a clerk recites before stamping it. The catalogue overlay
// reads from here; the pins on the plate are this lore, pinned down.
export const OBJECT_LORE = {
  star: {
    charted: 'counted in rows against the pin, twice, by lamplight',
    maraPrefers: 'vanishing one, or inventing one richer',
    recite: 'Count the row. The pin was written at exposure.',
    danger: 'a beautiful star is not evidence; beauty is her method',
  },
  'double-star': {
    charted: 'measured with a micrometer, both components, differing',
    maraPrefers: 'making the pair match in colour, size, or lean',
    recite: 'A pair is not a match. They differ, and that is the point.',
    danger: 'tidiness is the tell; heaven is not tidy',
  },
  comet: {
    charted: 'head and tail tracked by hand through the exposure',
    maraPrefers: 'mirroring the tail toward a better composition',
    recite: 'The tail points as the pin arrow says.',
    danger: 'a brighter tail is a signed tail, whatever she swears',
  },
  moon: {
    charted: 'disc measured with calipers; gauge bar cast with it',
    maraPrefers: 'swelling it past round to sell almanacs',
    recite: 'The gauge bar is the measurement. Feelings are not calipers.',
    danger: 'a bigger moon feels more like a moon; that is the trap',
  },
  planet: {
    charted: 'ringed disc, slow and coppery, bands initialled',
    maraPrefers: 'recolouring it, because nobody remembers a planet\u2019s colour',
    recite: 'Match the swatch, not your eye.',
    danger: 'copper ink flatters everything, even the truth',
  },
  nebula: {
    charted: 'hours of exposure while the timer counted in the cold',
    maraPrefers: 'adding a star in seconds to a patient cloud',
    recite: 'Anything that appeared in seconds was painted, not developed.',
    danger: 'silver nitrate does not invent; people invent',
  },
  telescope: {
    charted: 'leaning as built, finder and counterweight engraved',
    maraPrefers: 'mirroring the lean and dancing the shadow',
    recite: 'It leans as it was built to lean; its shadow falls east.',
    danger: 'left and right both point up; only one is the instrument',
  },
  astrolabe: {
    charted: 'brass rings, rete stars, rule leaning with the pin',
    maraPrefers: 'mirroring the rule toward a mirrored sea',
    recite: 'The rule leans with the pin arrow, or it lies.',
    danger: 'a mirrored astrolabe navigates to a mirrored sea',
  },
  clock: {
    charted: 'header stamps the exposure hour before Mara sees the plate',
    maraPrefers: 'choosing the clock that photographs best, then moving it',
    recite: 'The header stamps the hour. The clock agrees, or it lies.',
    danger: 'time never sits still, she says; headers do',
  },
  'chart-pin': {
    charted: 'engraver\u2019s cross and dot; bodies sit on their pins',
    maraPrefers: 'nudging the body off its cross, somewhere prettier',
    recite: 'The cross remembers the address.',
    danger: 'prettier is not truer; at sea, a thumb-width is a reef',
  },
  dome: {
    charted: 'slit leaning toward its appointed sky, ribs engraved',
    maraPrefers: 'mirroring the slit onto the wrong heaven',
    recite: 'The slit opens where the pin arrow leans.',
    danger: 'a dome opened on the wrong heaven shows a wrong sky honestly',
  },
  'meridian-post': {
    charted: 'noon post on the meridian line, graduations down its face',
    maraPrefers: 'teaching its shadow to fall west, against the lamp',
    recite: 'East, always east, away from the west lamp.',
    danger: 'the archive\u2019s oldest law is a shadow; she breaks laws for atmosphere',
  },
};

export function loreFor(kind) {
  return OBJECT_LORE[kind] || null;
}

export function loreLine(kind) {
  const lore = loreFor(kind);
  if (!lore) return '';
  return `Charted: ${lore.charted}. Mara prefers ${lore.maraPrefers}. ${lore.recite}`;
}

export function loreKinds() {
  return Object.keys(OBJECT_LORE);
}
