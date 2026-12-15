// Keyboard atlas: the whole hunt without a mouse. Tab cycles accusations
// in catalogue order; arrow keys move the accusation spatially across the
// plate, the way an eye moves; 1/2/3 stamp and ask; H/G/A open help, the
// field guide and the archive record; M mutes; R re-opens the archive.
export const KEY_BINDINGS = [
  { key: '1', action: 'stamp-left', label: 'Stamp left plate false (1 ink)' },
  { key: '2', action: 'stamp-right', label: 'Stamp right plate false (free, page if wrong)' },
  { key: '3', action: 'ask-witness', label: 'Ask witness (-40 seconds)' },
  { key: 'Tab', action: 'cycle-accusation', label: 'Cycle accusations' },
  { key: 'ArrowRight', action: 'accuse-east', label: 'Accuse the next lie east' },
  { key: 'ArrowLeft', action: 'accuse-west', label: 'Accuse the next lie west' },
  { key: 'ArrowDown', action: 'accuse-south', label: 'Accuse the next lie south' },
  { key: 'ArrowUp', action: 'accuse-north', label: 'Accuse the next lie north' },
  { key: 'h', action: 'overlay-help', label: 'Help overlay' },
  { key: 'g', action: 'overlay-guide', label: 'Field guide to the nine lies' },
  { key: 'a', action: 'overlay-archive', label: 'Archive record and statistics' },
  { key: 'm', action: 'mute', label: 'Mute or unmute the archive sounds' },
  { key: 'r', action: 'restart', label: 'Re-open the archive from plate 1' },
  { key: 'Escape', action: 'close-overlay', label: 'Close the overlay' },
];

export function actionForKey(key) {
  const binding = KEY_BINDINGS.find(
    (entry) => entry.key === key || entry.key === key.toLowerCase(),
  );
  return binding ? binding.action : null;
}

export function openLies(state, scene) {
  return scene.lies.filter((lie) => !state.locked.has(lie.id));
}

export function cycleAccusation(state, scene, step = 1) {
  const open = openLies(state, scene);
  if (!open.length) return null;
  const index = open.findIndex((lie) => lie.id === state.accusedId);
  const next = open[((index + step) % open.length + open.length) % open.length];
  return next;
}

// Spatial accusation: from the currently accused lie (or the plate
// centre), find the open lie that lies most nearly in the arrow's
// direction — scored by alignment first, distance second, the way a
// clerk's eye crosses a plate.
export function accuseInDirection(state, scene, direction) {
  const open = openLies(state, scene);
  if (!open.length) return null;
  const current = scene.lies.find((lie) => lie.id === state.accusedId);
  const from = current ? { x: current.x, y: current.y } : { x: 0.5, y: 0.5 };
  const vectors = {
    east: { x: 1, y: 0 },
    west: { x: -1, y: 0 },
    south: { x: 0, y: 1 },
    north: { x: 0, y: -1 },
  };
  const vector = vectors[direction];
  if (!vector) return null;
  let best = null;
  let bestScore = -Infinity;
  for (const lie of open) {
    if (current && lie.id === current.id) continue;
    const dx = lie.x - from.x;
    const dy = (lie.y - from.y) * 1.07;
    const dist = Math.hypot(dx, dy);
    if (dist < 0.0001) continue;
    const alignment = (dx * vector.x + dy * vector.y) / dist;
    if (alignment < 0.35) continue;
    const score = alignment * 2 - dist;
    if (score > bestScore) {
      bestScore = score;
      best = lie;
    }
  }
  // Wrap: if nothing lies that way, take the furthest lie the other way,
  // so arrows never dead-end at a plate edge.
  if (!best) {
    const sorted = open
      .filter((lie) => !current || lie.id !== current.id)
      .sort((a, b) => {
        const da = (a.x - from.x) * vector.x + (a.y - from.y) * vector.y;
        const db = (b.x - from.x) * vector.x + (b.y - from.y) * vector.y;
        return da - db;
      });
    best = sorted[0] || open[0];
  }
  return best;
}

export function keyboardHelpLines() {
  return KEY_BINDINGS.map((binding) => `${binding.key} — ${binding.label}`);
}
