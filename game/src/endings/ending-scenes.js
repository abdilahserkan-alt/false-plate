// Ending scenes: the five endings as staged moments, beat by beat, with
// epilogue lines conditioned on the ink you kept, the accuracy you held,
// and the pages Mara still holds. The ending panel plays the beats; the
// ledger statistics decide which epilogue the archive prints.
export const ENDING_SCENES = {
  'the-true-sky': {
    beats: [
      'The last marker locks in gold on both plates, and the doorway is empty.',
      'Mara leaves her brush on the meridian line, where the noon sun finds it.',
      'The catalogue pins hold. The witnesses go home by a true sky.',
      'Ada washes the final plate herself, and signs nothing.',
      'The archive reopens. The sky, for once, is exactly the sky.',
    ],
    maraLast: 'Stamped true, darling. All of it. I keep nothing — not even the story.',
    archivePrints: 'The catalogue reprints all eighteen plates as exposed.',
  },
  'the-kept-archive': {
    beats: [
      'Most plates are true, and the ledger says plainly which few are not.',
      'Scholars cite your stamps for a century, pins and all.',
      'Mara keeps a handful of pages in her drawer.',
      'On quiet nights she improves them, a little, for no one.',
      'The archive is kept. That was the job, and it is done.',
    ],
    maraLast: 'A handful of pages, darling. You were thorough. I shall be patient.',
    archivePrints: 'The catalogue prints the true plates and lists the kept pages by name.',
  },
  'the-shared-sky': {
    beats: [
      'Half the archive is hers, half is yours.',
      'The catalogue now prints both skies side by side, like the game itself.',
      'Students learn astronomy and suspicion in the same lesson.',
      'Witnesses argue in the corridor, happily, forever.',
      'Mara and the clerk share the doorway. Neither leaves first.',
    ],
    maraLast: 'Half the sky, darling. We make a handsome pair of pictures.',
    archivePrints: 'The catalogue prints both skies and lets the reader stamp.',
  },
  'maras-almanac': {
    beats: [
      'Her almanac outsells the true one in every port.',
      'Sailors steer by prettier stars and arrive, mostly, somewhere.',
      'Your ledger survives in a drawer, stamped and waiting.',
      'The witnesses keep their pins and their opinions.',
      'Somewhere a clerk is being sent for. It may be you, again.',
    ],
    maraLast: 'My sky sells, darling. Yours is in a drawer, being right quietly.',
    archivePrints: 'The catalogue prints her almanac with your ledger as an appendix.',
  },
  'the-false-plate': {
    beats: [
      'Every plate in the archive is hers now.',
      'The comet points where she wishes. The clocks agree with her.',
      'The shadows dance, beautifully, against the lamp.',
      'A young astronomer is learning the sky she invented, perfectly.',
      'In the doorway, a brush is wet. It is always wet now.',
    ],
    maraLast: 'All eighteen pages, darling. The sky is mine, and it is lovely.',
    archivePrints: 'The catalogue prints the false plate, and calls it the sky.',
  },
};

export function sceneForEnding(endingId) {
  return ENDING_SCENES[endingId] || null;
}

export function epilogueLines(state, ending) {
  const scene = sceneForEnding(ending.id);
  const lines = [];
  if (!scene) return lines;
  lines.push(...scene.beats);
  if (state.ink >= 12) {
    lines.push(`You close the archive with ${state.ink} ink unspent — a clerk who never had to buy a verdict.`);
  } else if (state.ink >= 1) {
    lines.push(`You close the archive with ${state.ink} ink left, enough for one more stamp, had there been one more lie.`);
  } else {
    lines.push('You close the archive with no ink left. Every verdict was bought, and the ledger shows the price.');
  }
  const total = state.correct + state.wrong;
  const pct = total ? Math.round((state.correct / total) * 100) : 100;
  if (pct >= 90) {
    lines.push(`${state.correct} true stamps against ${state.wrong} wrong — ${pct}% true. The pins trusted you.`);
  } else if (pct >= 65) {
    lines.push(`${state.correct} true stamps against ${state.wrong} wrong — ${pct}% true. Mara revived what she could.`);
  } else {
    lines.push(`${state.correct} true stamps against ${state.wrong} wrong — ${pct}% true. She read your ledger like a menu.`);
  }
  if (state.asked === 0) {
    lines.push('You never asked a witness. The thirty-six keep their counsel, and their respect.');
  } else if (state.asked <= 18) {
    lines.push(`You asked witnesses ${state.asked} times, at forty seconds a question. They answered like people who had waited years.`);
  } else {
    lines.push(`You asked witnesses ${state.asked} times. The corridor is tired, the clock is tired, and Mara is delighted.`);
  }
  lines.push(`Mara: \u201c${scene.maraLast}\u201d`);
  lines.push(scene.archivePrints);
  return lines;
}

export function endingSceneCount() {
  return Object.keys(ENDING_SCENES).length;
}
