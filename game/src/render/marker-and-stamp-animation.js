// Marker and stamp animation: a verdict should land like a stamp, not
// appear like a spreadsheet cell. Locked markers carry a wax seal and an
// ink ring; the most recent stamp slams in oversized and settles; the
// accused difference breathes under a dashed ring with corner brackets;
// ghost markers on re-read plates are pale, doubled, and labelled with
// the plate they were stamped on. All phases are pure functions of time,
// so a screenshot at a fixed phase is the real game, not a mock-up.

export const STAMP_SETTLE_MS = 420;
export const ACCUSE_PULSE_MS = 1400;

export function stampScale(ageMs) {
  if (ageMs === null || ageMs === undefined || ageMs >= STAMP_SETTLE_MS) return 1;
  const t = Math.max(0, ageMs) / STAMP_SETTLE_MS;
  // Overshoot down from 1.9 to a small bounce under 1, then settle.
  const ease = 1 - Math.pow(1 - t, 3);
  return 1.9 - 0.9 * ease + Math.sin(t * Math.PI) * 0.06 * (1 - t);
}

export function accusePulse(nowMs) {
  const t = (nowMs % ACCUSE_PULSE_MS) / ACCUSE_PULSE_MS;
  return 0.5 + 0.5 * Math.sin(t * Math.PI * 2);
}

// Ink splatter around a fresh stamp: deterministic per lie, so the splat
// is part of the record and does not crawl between frames.
function splatterPoints(seedText) {
  let a = 2166136261;
  for (const ch of seedText) {
    a ^= ch.charCodeAt(0);
    a = Math.imul(a, 16777619);
  }
  const points = [];
  for (let i = 0; i < 14; i += 1) {
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    const angle = (a / 4294967296) * Math.PI * 2;
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    const dist = 24 + (a / 4294967296) * 17;
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    points.push({ angle, dist, r: 0.8 + (a / 4294967296) * 2.1 });
  }
  return points;
}

export function drawLockedMarker(ctx, x, y, lie, ageMs) {
  const scale = stampScale(ageMs);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Ink splatter first, under the ring.
  ctx.fillStyle = 'rgba(245,197,66,0.75)';
  for (const point of splatterPoints(lie.id)) {
    ctx.beginPath();
    ctx.arc(Math.cos(point.angle) * point.dist, Math.sin(point.angle) * point.dist,
      point.r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Double ring: outer ink, inner hairline.
  ctx.strokeStyle = '#f5c542';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, 0, 27, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(245,197,66,0.55)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(0, 0, 31.5, 0, Math.PI * 2);
  ctx.stroke();
  // Wax seal at the ring's shoulder, stamped with the verdict tick.
  const sealX = 21;
  const sealY = -21;
  const grad = ctx.createRadialGradient(sealX - 3, sealY - 3, 1, sealX, sealY, 11);
  grad.addColorStop(0, '#d4553f');
  grad.addColorStop(1, '#8c2b1e');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,190,0.8)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#fff3d6';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(sealX - 4.4, sealY + 0.4);
  ctx.lineTo(sealX - 1.2, sealY + 3.8);
  ctx.lineTo(sealX + 4.8, sealY - 3.6);
  ctx.stroke();
  ctx.restore();
}

export function drawAccusedMarker(ctx, x, y, nowMs, rect = null) {
  const pulse = accusePulse(nowMs);
  const radius = 33 + pulse * 3.5;
  ctx.save();
  ctx.translate(x, y);
  // Soft halo so the accused body lifts off the plate.
  const grad = ctx.createRadialGradient(0, 0, radius * 0.4, 0, 0, radius * 1.35);
  grad.addColorStop(0, 'rgba(255,223,107,0.16)');
  grad.addColorStop(1, 'rgba(255,223,107,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.35, 0, Math.PI * 2);
  ctx.fill();
  // Dashed ring, rotating slowly — an accusation is not yet a verdict.
  ctx.strokeStyle = '#ffdf6b';
  ctx.lineWidth = 2.6;
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = -(nowMs / 40) % 14;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  // Corner brackets, like the clerk's crop marks around evidence.
  ctx.strokeStyle = 'rgba(255,223,107,0.9)';
  ctx.lineWidth = 2.2;
  const b = radius + 7;
  const arm = 11;
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    ctx.beginPath();
    ctx.moveTo(sx * b - sx * arm, sy * b);
    ctx.lineTo(sx * b, sy * b);
    ctx.lineTo(sx * b, sy * b - sy * arm);
    ctx.stroke();
  }
  // The ACCUSED tag on a parchment chip, readable at cover size.
  ctx.font = 'bold 11.5px Georgia, serif';
  const label = 'ACCUSED';
  const w = ctx.measureText(label).width + 14;
  const tagY = Math.max(-radius - 24, rect ? rect.y + 12 - y : -radius - 24);
  const tagX = rect
    ? Math.min(Math.max(0, rect.x + w / 2 + 4 - x), rect.x + rect.w - w / 2 - 4 - x)
    : 0;
  ctx.fillStyle = '#f2e7cb';
  ctx.strokeStyle = '#a33b2e';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.rect(tagX - w / 2, tagY - 9, w, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#8c2b1e';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, tagX, tagY + 0.5);
  ctx.restore();
}

export function drawGhostMarker(ctx, x, y, label, rect = null) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = 'rgba(232,220,192,0.42)';
  ctx.lineWidth = 1.7;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(232,220,192,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, 30.5, 0, Math.PI * 2);
  ctx.stroke();
  // The ghost tick: your old verdict, faded but legible.
  ctx.strokeStyle = 'rgba(232,220,192,0.5)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(15, -17);
  ctx.lineTo(19, -13);
  ctx.lineTo(26, -22);
  ctx.stroke();
  if (label) {
    ctx.fillStyle = 'rgba(201,185,138,0.75)';
    ctx.font = 'italic 8.5px Georgia, serif';
    ctx.textAlign = 'center';
    const labelX = rect
      ? Math.min(Math.max(0, rect.x + 26 - x), rect.x + rect.w - 26 - x)
      : 0;
    ctx.fillText(label, labelX, 40);
  }
  ctx.restore();
}

// A revived marker — Mara has lifted your stamp and the lie is loose
// again. It smoulders red until you accuse it once more.
export function drawRevivedMarker(ctx, x, y, nowMs) {
  const pulse = accusePulse(nowMs + 400);
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = `rgba(212,42,26,${0.55 + pulse * 0.4})`;
  ctx.lineWidth = 2.4;
  ctx.setLineDash([4, 5]);
  ctx.lineDashOffset = (nowMs / 30) % 9;
  ctx.beginPath();
  ctx.arc(0, 0, 28 + pulse * 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255,170,150,0.95)';
  ctx.font = 'bold 9.5px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('REVIVED', 0, -36);
  ctx.restore();
}
