// The constellation web: the honest sky behind the furniture. Every plate
// is an observatory exposure, so behind the charted bodies there is a deep
// field — a milky-way band, named asterisms joined by hairlines, faint
// catalogue stars down to the plate limit, and the observatory roofline
// along the bottom edge. This layer is seeded by the plate alone and drawn
// identically on both plates: Mara retouches bodies, never the deep field,
// so nothing here can be a lie. It exists so the plate reads as a place —
// a roof, a sky, a century of ink — instead of icons on a grid.
import { mulberry, range } from '../plates/seeded-sky.js';

// Asterisms the archive's clerks named for their own furniture. Each is a
// chain of catalogue stars; the hairlines are the engraver's, drawn before
// Mara ever held the plate.
export const ASTERISMS = [
  { name: 'The Meridian Post', points: 5, lean: 0.12 },
  { name: 'The Keeper\u2019s Ladder', points: 6, lean: -0.3 },
  { name: 'The Brass Triangle', points: 3, lean: 0.5 },
  { name: 'The Retoucher\u2019s Brush', points: 5, lean: -0.62 },
  { name: 'The Porter\u2019s Lantern', points: 4, lean: 0.05 },
  { name: 'The Eclipse Crown', points: 7, lean: 0.9 },
  { name: 'The Southern Pin', points: 4, lean: -0.15 },
  { name: 'The Almanac Chain', points: 6, lean: 0.35 },
  { name: 'The Dome and Slit', points: 5, lean: -0.45 },
  { name: 'The Witness Chair', points: 4, lean: 0.22 },
  { name: 'The Inkwell', points: 5, lean: -0.08 },
  { name: 'The Second Look', points: 6, lean: 0.66 },
];

function deepFieldStars(rand, count) {
  const stars = [];
  for (let i = 0; i < count; i += 1) {
    stars.push({
      x: rand(),
      y: Math.pow(rand(), 1.25),
      r: 0.5 + rand() * 1.5,
      warm: rand() < 0.35,
      bright: rand(),
    });
  }
  return stars;
}

export function drawMilkyWay(ctx, rect, seed) {
  const rand = mulberry(seed * 101 + 17);
  ctx.save();
  ctx.beginPath();
  ctx.rect(rect.x, rect.y, rect.w, rect.h);
  ctx.clip();
  // A diagonal band of unresolved light, denser toward its spine.
  const angle = -0.62 + (seed % 5) * 0.07;
  const cx = rect.x + rect.w * 0.52;
  const cy = rect.y + rect.h * 0.42;
  for (let i = 0; i < 340; i += 1) {
    const along = (rand() - 0.5) * rect.w * 1.5;
    const spread = (rand() + rand() + rand() - 1.5) / 1.5;
    const across = spread * rect.h * 0.17;
    const x = cx + Math.cos(angle) * along - Math.sin(angle) * across;
    const y = cy + Math.sin(angle) * along + Math.cos(angle) * across;
    if (x < rect.x || x > rect.x + rect.w || y < rect.y || y > rect.y + rect.h) continue;
    const density = 1 - Math.abs(spread);
    ctx.globalAlpha = 0.05 + density * 0.16;
    ctx.fillStyle = rand() < 0.3 ? '#ffe9c4' : '#dfe8ff';
    ctx.beginPath();
    ctx.arc(x, y, 0.6 + rand() * 1.7, 0, Math.PI * 2);
    ctx.fill();
  }
  // Two dark rifts cut through the band, the way real exposures show them.
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(10,15,32,0.20)';
  for (let rift = 0; rift < 2; rift += 1) {
    const offset = (rift - 0.5) * rect.h * 0.13;
    ctx.save();
    ctx.translate(cx - Math.sin(angle) * offset, cy + Math.cos(angle) * offset);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, 0, rect.w * 0.42, rect.h * 0.028, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

export function drawDeepField(ctx, rect, seed) {
  const rand = mulberry(seed * 733 + 41);
  const stars = deepFieldStars(rand, 420);
  ctx.save();
  for (const star of stars) {
    const x = rect.x + star.x * rect.w;
    const y = rect.y + star.y * rect.h;
    ctx.globalAlpha = 0.18 + star.bright * 0.62;
    ctx.fillStyle = star.warm ? '#ffd9a0' : '#eef2ff';
    ctx.beginPath();
    ctx.arc(x, y, star.r, 0, Math.PI * 2);
    ctx.fill();
    if (star.bright > 0.93) {
      // Bright field stars carry a four-point diffraction cross.
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = '#f4e3b2';
      ctx.lineWidth = 0.8;
      const arm = 5 + star.bright * 5;
      ctx.beginPath();
      ctx.moveTo(x - arm, y); ctx.lineTo(x + arm, y);
      ctx.moveTo(x, y - arm); ctx.lineTo(x, y + arm);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function asterismLayout(seed) {
  const rand = mulberry(seed * 389 + 7);
  const chosen = [];
  const pool = ASTERISMS.map((_, i) => i);
  for (let k = 0; k < 4; k += 1) {
    const pickAt = Math.floor(rand() * pool.length);
    const asterism = ASTERISMS[pool.splice(pickAt, 1)[0]];
    const anchorX = 0.12 + (k % 2) * 0.52 + rand() * 0.18;
    const anchorY = 0.14 + Math.floor(k / 2) * 0.46 + rand() * 0.16;
    const points = [];
    for (let i = 0; i < asterism.points; i += 1) {
      const t = asterism.points === 1 ? 0 : i / (asterism.points - 1);
      points.push({
        x: Math.min(0.96, Math.max(0.04,
          anchorX + Math.cos(asterism.lean) * t * 0.3 + range(rand, -0.035, 0.035))),
        y: Math.min(0.94, Math.max(0.05,
          anchorY + Math.sin(asterism.lean) * t * 0.3
          + Math.sin(t * Math.PI) * range(rand, -0.05, 0.05))),
      });
    }
    chosen.push({ name: asterism.name, points });
  }
  return chosen;
}

export function drawAsterisms(ctx, rect, seed) {
  const layout = asterismLayout(seed);
  ctx.save();
  for (const asterism of layout) {
    ctx.strokeStyle = 'rgba(201,185,138,0.30)';
    ctx.lineWidth = 0.9;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    asterism.points.forEach((point, i) => {
      const x = rect.x + point.x * rect.w;
      const y = rect.y + point.y * rect.h;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    for (const point of asterism.points) {
      const x = rect.x + point.x * rect.w;
      const y = rect.y + point.y * rect.h;
      ctx.fillStyle = 'rgba(244,227,178,0.9)';
      ctx.beginPath();
      ctx.arc(x, y, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(244,227,178,0.4)';
      ctx.beginPath();
      ctx.arc(x, y, 4.4, 0, Math.PI * 2);
      ctx.stroke();
    }
    const first = asterism.points[0];
    ctx.fillStyle = 'rgba(201,185,138,0.55)';
    ctx.font = 'italic 9px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(asterism.name, rect.x + first.x * rect.w + 7, rect.y + first.y * rect.h - 6);
  }
  ctx.restore();
  return layout;
}

// The roofline: dome silhouettes, chimneys and the meridian post along the
// bottom of the exposure, so the sky has a horizon and the instruments a
// building to stand in. Identical on both plates, always.
export function drawRoofline(ctx, rect, seed) {
  const rand = mulberry(seed * 57 + 3);
  const base = rect.y + rect.h;
  ctx.save();
  ctx.beginPath();
  ctx.rect(rect.x, rect.y, rect.w, rect.h);
  ctx.clip();
  ctx.fillStyle = 'rgba(6,10,22,0.82)';
  ctx.beginPath();
  ctx.moveTo(rect.x, base);
  let x = rect.x;
  const segments = [];
  while (x < rect.x + rect.w) {
    const w = rect.w * range(rand, 0.1, 0.22);
    const h = rect.h * range(rand, 0.035, 0.085);
    segments.push({ x, w, h });
    x += w;
  }
  for (const seg of segments) {
    ctx.lineTo(seg.x, base - seg.h);
    ctx.lineTo(seg.x + seg.w, base - seg.h);
  }
  ctx.lineTo(rect.x + rect.w, base);
  ctx.closePath();
  ctx.fill();
  // Domes on the roof: two hemispheres with slit lines.
  for (const seg of segments.filter((_, i) => i % 3 === 1)) {
    const cx = seg.x + seg.w / 2;
    const cy = base - seg.h;
    const r = Math.min(seg.w * 0.34, rect.h * 0.075);
    ctx.fillStyle = 'rgba(10,16,34,0.95)';
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(201,138,45,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + r * 0.3, cy - r * 0.95);
    ctx.lineTo(cx + r * 0.3, cy);
    ctx.stroke();
  }
  // Lit windows: the night staff, awake in both pictures alike.
  ctx.fillStyle = 'rgba(255,201,110,0.85)';
  for (const seg of segments) {
    const windows = 2 + Math.floor(rand() * 4);
    for (let i = 0; i < windows; i += 1) {
      const wx = seg.x + 6 + rand() * Math.max(4, seg.w - 14);
      const wy = base - seg.h + 5 + rand() * Math.max(3, seg.h - 12);
      if (rand() < 0.72) ctx.fillRect(wx, wy, 3.4, 4.6);
    }
  }
  // Chimney smoke, drifting east with the honest wind.
  ctx.strokeStyle = 'rgba(201,196,222,0.28)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (const seg of segments.filter((_, i) => i % 4 === 2)) {
    const sx = seg.x + seg.w * 0.78;
    const sy = base - seg.h;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + 8, sy - 16, sx + 24, sy - 22);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawConstellationWeb(ctx, rect, seed) {
  drawMilkyWay(ctx, rect, seed);
  drawDeepField(ctx, rect, seed);
  drawAsterisms(ctx, rect, seed);
  drawRoofline(ctx, rect, seed);
}
