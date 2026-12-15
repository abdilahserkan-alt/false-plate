// The retouch clock: Mara is coming to retouch this plate. When it reaches
// zero she takes a page and the plate resets its clock — she is never in a
// hurry, which is exactly the pressure.
import { PLATE_SECONDS } from '../state/game-state.js';

export function tickClock(state, seconds) {
  if (state.finished) return 'finished';
  state.clock -= seconds;
  if (state.clock <= 0) {
    state.maraPages = Math.min(18, state.maraPages + 1);
    state.clock = PLATE_SECONDS;
    state.message = 'The clock ran out. Mara retouched the plate and took a page. The hunt goes on.';
    state.maraLine = 'Mara: \u201cTime, darling. I told you it never sits still.\u201d';
    return 'mara-took-a-page';
  }
  return 'ticking';
}

export function clockUrgency(state) {
  if (state.clock <= 40) return 'critical';
  if (state.clock <= 100) return 'pressing';
  return 'calm';
}
