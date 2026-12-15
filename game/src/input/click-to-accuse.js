// Click to accuse: a click near a difference on either plate accuses it.
// Clicking empty sky accuses nothing — Mara charges only for stamps.
import { plateRect } from '../render/draw-the-two-plates.js';

export function lieAtPoint(scene, canvasX, canvasY) {
  for (const side of ['left', 'right']) {
    const rect = plateRect(side);
    if (canvasX < rect.x || canvasX > rect.x + rect.w) continue;
    if (canvasY < rect.y || canvasY > rect.y + rect.h) continue;
    const nx = (canvasX - rect.x) / rect.w;
    const ny = (canvasY - rect.y) / rect.h;
    let best = null; let bestDist = 0.085;
    for (const lie of scene.lies) {
      const dist = Math.hypot(lie.x - nx, (lie.y - ny) * (rect.h / rect.w));
      if (dist < bestDist) { best = lie; bestDist = dist; }
    }
    return best;
  }
  return null;
}

export function canvasPoint(canvas, event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * canvas.width,
    y: ((event.clientY - box.top) / box.height) * canvas.height,
  };
}
