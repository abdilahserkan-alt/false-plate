// Forging a plate: grow the honest sky from the plate seed, then let Mara
// retouch exactly nine lies into it — one of each kind, each betrayed by a
// catalogue clue that names the honest side. No lie is a coin flip.
import { mulberry, shuffle, range } from '../plates/seeded-sky.js';
import { HONEST_COLOURS, MARA_COLOURS, LIE_HOSTS, objectName } from '../plates/observatory-objects.js';
import { LIE_KINDS, lieKindById } from './nine-kinds-of-lie.js';
import { plateByNumber } from '../plates/eighteen-plates-of-the-archive.js';

const COMPOSITION = [
  'star', 'star', 'star', 'star', 'star', 'star', 'star', 'star',
  'double-star', 'double-star', 'comet', 'moon', 'moon', 'planet', 'planet',
  'nebula', 'nebula', 'telescope', 'telescope', 'telescope', 'astrolabe',
  'astrolabe', 'clock', 'clock', 'chart-pin', 'chart-pin', 'dome', 'dome',
  'meridian-post', 'star',
];

export function growHonestSky(plate) {
  // A re-read plate grows the original sky again, object for object;
  // only Mara's nine new lies differ, laid between your ghost markers.
  const skySeed = plate.rereadOf ? plateByNumber(plate.rereadOf).seed : plate.seed;
  const rand = mulberry(skySeed);
  const kinds = shuffle(rand, COMPOSITION);
  const objects = [];
  const cols = 6; const rows = 5;
  for (let i = 0; i < cols * rows; i += 1) {
    const col = i % cols; const row = Math.floor(i / cols);
    const kind = kinds[i];
    objects.push({
      id: `p${plate.n}-o${i}`,
      kind,
      name: objectName(kind, i + plate.n),
      x: (col + 0.5) / cols + range(rand, -0.028, 0.028),
      y: (row + 0.55) / rows + range(rand, -0.03, 0.03),
      r: kind === 'moon' || kind === 'dome' ? range(rand, 0.045, 0.058)
        : kind === 'nebula' ? range(rand, 0.04, 0.052)
        : kind === 'star' ? range(rand, 0.016, 0.026)
        : range(rand, 0.028, 0.042),
      colour: HONEST_COLOURS[Math.floor(rand() * HONEST_COLOURS.length)],
      maraColour: MARA_COLOURS[Math.floor(rand() * MARA_COLOURS.length)],
      lean: rand() < 0.5 ? -1 : 1,
      hour: plate.hour,
      row,
      col,
    });
  }
  return objects;
}

function clueFor(kindId, object, plate, falseSide) {
  const honestSide = falseSide === 'left' ? 'right' : 'left';
  const base = { clueKind: lieKindById(kindId).clueKind, honestSide };
  switch (kindId) {
    case 'vanished':
      return { ...base, text: `Catalogue pin counts ${object.name} in row ${object.row + 1}. The plate without it is lying.`,
        truth: `${object.name} is charted`, lie: `${object.name} is missing` };
    case 'invented':
      return { ...base, text: `Catalogue pin counts no ${object.name} in row ${object.row + 1}. The plate with it is lying.`,
        truth: `no ${object.name} is charted`, lie: `${object.name} was invented` };
    case 'recoloured':
      return { ...base, text: `Catalogue swatch for ${object.name} is pale archival ink. The garish plate is lying.`,
        truth: `${object.name} in archival ink`, lie: `${object.name} in Mara\u2019s ink` };
    case 'displaced':
      return { ...base, text: `Catalogue bearing puts ${object.name} on its pin cross. The plate where it drifted off the cross is lying.`,
        truth: `${object.name} on its cross`, lie: `${object.name} off its cross` };
    case 'mirrored':
      return { ...base, text: `Catalogue bearing: ${object.name} leans ${object.lean < 0 ? 'left' : 'right'}. The plate leaning back is lying.`,
        truth: `${object.name} leans ${object.lean < 0 ? 'left' : 'right'}`, lie: `${object.name} mirrored` };
    case 'resized':
      return { ...base, text: `Catalogue gauge bar matches the honest disc of ${object.name}. The swollen plate is lying.`,
        truth: `${object.name} at measured size`, lie: `${object.name} swollen` };
    case 'wrong-shadow':
      return { ...base, text: `Shadow law: the lamp hangs west, honest shadows fall east. Under ${object.name}, one plate breaks the law.`,
        truth: `${object.name} shadow falls east`, lie: `${object.name} shadow falls west` };
    case 'wrong-reflection':
      return { ...base, text: `Reflection law: the brass mirror repeats ${object.name} exactly. The plate whose mirror disagrees is lying.`,
        truth: `${object.name} reflected truly`, lie: `${object.name} reflected falsely` };
    case 'wrong-clock':
      return { ...base, text: `Plate header stamps the exposure hour as ${plate.hour}:00. The clock showing another hour is lying.`,
        truth: `${object.name} reads ${plate.hour}:00`, lie: `${object.name} reads the wrong hour` };
    default:
      return { ...base, text: 'The catalogue pin decides.', truth: 'honest', lie: 'retouched' };
  }
}

export function forgePlate(plate) {
  const rand = mulberry(plate.seed * 7 + 13);
  const objects = growHonestSky(plate);
  const used = new Set();
  const order = LIE_KINDS.map((kind, i) => LIE_KINDS[(i + plate.n) % LIE_KINDS.length]);
  const lies = [];
  order.forEach((kind, i) => {
    const hosts = shuffle(rand, objects.filter(
      (object) => !used.has(object.id) && LIE_HOSTS[kind.id].includes(object.kind),
    ));
    const object = hosts[0] || objects.find((candidate) => !used.has(candidate.id));
    used.add(object.id);
    const falseSide = (plate.n + i) % 2 === 0 ? 'right' : 'left';
    const clue = clueFor(kind.id, object, plate, falseSide);
    lies.push({
      id: `p${plate.n}-lie${i}`,
      plate: plate.n,
      kindId: kind.id,
      kindName: kind.name,
      objectId: object.id,
      objectName: object.name,
      x: object.x,
      y: object.y,
      falseSide,
      honestSide: clue.honestSide,
      clueKind: clue.clueKind,
      clue: clue.text,
      truth: clue.truth,
      lie: clue.lie,
      maraLine: kind.maraLine,
    });
  });
  return { plate, objects, lies };
}

export function ghostMarkersFor(plate) {
  if (!plate.rereadOf) return [];
  const original = forgePlate(plateByNumber(plate.rereadOf));
  return original.lies.map((lie) => ({ x: lie.x, y: lie.y, label: `Plate ${plate.rereadOf}` }));
}

export function forgeWholeArchive(plates) {
  return plates.map((plate) => forgePlate(plate));
}
