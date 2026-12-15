// FALSE PLATE — five endings, decided by Mara's pages, your accuracy,
// and the ink you have left when the archive closes.
export const ENDINGS = [
  {
    id: 'the-true-sky',
    title: 'ENDING I — THE TRUE SKY',
    needs: 'Mara holds 0 pages, accuracy 90% or better',
    text: 'The archive reopens with every plate honest. Mara leaves her brush on the meridian line, where the noon sun finds it. The catalogue pins hold. The sky, for once, is exactly the sky.',
  },
  {
    id: 'the-kept-archive',
    title: 'ENDING II — THE KEPT ARCHIVE',
    needs: 'Mara holds 5 pages or fewer',
    text: 'Most plates are true, and the ledger says which few are not. Scholars cite your stamps for a century. Mara keeps a handful of pages and, on quiet nights, improves them.',
  },
  {
    id: 'the-shared-sky',
    title: 'ENDING III — THE SHARED SKY',
    needs: 'Mara holds 6 to 11 pages',
    text: 'Half the archive is hers, half is yours, and the catalogue now prints both skies side by side. Students learn astronomy and suspicion in the same lesson.',
  },
  {
    id: 'maras-almanac',
    title: 'ENDING IV — MARA\u2019S ALMANAC',
    needs: 'Mara holds 12 to 17 pages',
    text: 'Her almanac outsells the true one. Sailors steer by prettier stars and arrive, mostly, somewhere. Your ledger survives in a drawer, stamped and waiting.',
  },
  {
    id: 'the-false-plate',
    title: 'ENDING V — THE FALSE PLATE',
    needs: 'Mara holds all 18 pages',
    text: 'Every plate in the archive is hers now. The comet points where she wishes. The clocks agree with her. And somewhere a young astronomer is learning the sky she invented, perfectly.',
  },
];

export function chooseEnding({ maraPages, accuracy }) {
  if (maraPages <= 0 && accuracy >= 0.9) return ENDINGS[0];
  if (maraPages <= 5) return ENDINGS[1];
  if (maraPages <= 11) return ENDINGS[2];
  if (maraPages <= 17) return ENDINGS[3];
  return ENDINGS[4];
}
