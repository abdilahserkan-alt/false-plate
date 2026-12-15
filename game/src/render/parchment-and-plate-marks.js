// Parchment and plate marks: the physical plate under the sky. Foxing,
// fibres, deckled edges, registration crosses, catalogue ruling in the
// margins, the engraver's roman numeral and the archive stamp in the
// corner. Seeded by the plate and identical on both sides — the paper is
// never the lie; only the picture on it can be. This is what makes a plate
// feel handled by a century of clerks instead of rendered a second ago.
import { mulberry, range } from '../plates/seeded-sky.js';

export const ROMAN = [
  'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX',
  'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII',
];

export function romanNumeral(n) {
  return ROMAN[n - 1] || String(n);
}

// Foxing: the brown age-spots old paper grows, heavier near the edges
// where hands and damp have been.
export function drawFoxing(ctx, rect, seed) {
  const rand = mulberry(seed * 211 + 29);
  ctx.save();
  ctx.beginPath();
  ctx.rect(rect.x, rect.y, rect.w, rect.h);
  ctx.clip();
  for (let i = 0; i < 130; i += 1) {
    const edgeBias = Math.pow(rand(), 2.2);
    const side = Math.floor(rand() * 4);
    let x; let y;
    if (side === 0) { x = rect.x + rand() * rect.w; y = rect.y + edgeBias * rect.h * 0.3; }
    else if (side === 1) { x = rect.x + rand() * rect.w; y = rect.y + rect.h - edgeBias * rect.h * 0.3; }
    else if (side === 2) { x = rect.x + edgeBias * rect.w * 0.3; y = rect.y + rand() * rect.h; }
    else { x = rect.x + rect.w - edgeBias * rect.w * 0.3; y = rect.y + rand() * rect.h; }
    const r = 1 + rand() * rand() * 9;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(150,104,48,${0.05 + rand() * 0.11})`);
    grad.addColorStop(1, 'rgba(150,104,48,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Paper fibres: short pale strokes in the emulsion, catching the lamp.
export function drawFibres(ctx, rect, seed) {
  const rand = mulberry(seed * 307 + 13);
  ctx.save();
  ctx.beginPath();
  ctx.rect(rect.x, rect.y, rect.w, rect.h);
  ctx.clip();
  ctx.lineWidth = 0.7;
  for (let i = 0; i < 240; i += 1) {
    const x = rect.x + rand() * rect.w;
    const y = rect.y + rand() * rect.h;
    const a = rand() * Math.PI;
    const len = 3 + rand() * 8;
    ctx.strokeStyle = rand() < 0.5
      ? 'rgba(232,220,192,0.07)'
      : 'rgba(0,0,0,0.10)';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  ctx.restore();
}

// Catalogue ruling: the faint blue-red grid the clerks ruled before
// exposure, with degree ticks and numbers along the margins. The numbers
// are the same on both plates — coordinates do not lie, bodies do.
export function drawCatalogueRuling(ctx, rect, plate) {
  ctx.save();
  ctx.strokeStyle = 'rgba(140,170,220,0.10)';
  ctx.lineWidth = 0.8;
  const cols = 12;
  const rows = 10;
  for (let i = 1; i < cols; i += 1) {
    const x = rect.x + (rect.w / cols) * i;
    ctx.beginPath();
    ctx.moveTo(x, rect.y);
    ctx.lineTo(x, rect.y + rect.h);
    ctx.stroke();
  }
  for (let i = 1; i < rows; i += 1) {
    const y = rect.y + (rect.h / rows) * i;
    ctx.beginPath();
    ctx.moveTo(rect.x, y);
    ctx.lineTo(rect.x + rect.w, y);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(201,185,138,0.62)';
  ctx.font = '8px Georgia, serif';
  ctx.textAlign = 'center';
  for (let i = 0; i <= cols; i += 2) {
    const x = rect.x + (rect.w / cols) * i;
    const degrees = ((plate.n * 7 + i * 5) % 60) + 5;
    ctx.fillText(`${degrees}\u00B0`, x, rect.y + 10);
    ctx.fillText(`${degrees}\u00B0`, x, rect.y + rect.h - 4);
  }
  ctx.textAlign = 'left';
  for (let i = 1; i < rows; i += 2) {
    const y = rect.y + (rect.h / rows) * i;
    ctx.fillText(`${(plate.hour + i) % 24}h`, rect.x + 3, y - 2);
  }
  ctx.restore();
}

// Registration crosses in the corners: how the engraver aligned the plate
// on the press. Mara's brush never touches them, which is itself a clue
// about where she works — inside the crosses, never outside.
export function drawRegistrationMarks(ctx, rect) {
  ctx.save();
  ctx.strokeStyle = 'rgba(232,220,192,0.55)';
  ctx.lineWidth = 1.1;
  const inset = 12;
  const arm = 7;
  const corners = [
    [rect.x + inset, rect.y + inset],
    [rect.x + rect.w - inset, rect.y + inset],
    [rect.x + inset, rect.y + rect.h - inset],
    [rect.x + rect.w - inset, rect.y + rect.h - inset],
  ];
  for (const [x, y] of corners) {
    ctx.beginPath();
    ctx.moveTo(x - arm, y); ctx.lineTo(x + arm, y);
    ctx.moveTo(x, y - arm); ctx.lineTo(x, y + arm);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, arm * 0.62, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

// The archive stamp in the lower corner and the engraver's numeral in the
// upper: provenance, pressed into the paper before either picture existed.
export function drawArchiveStamp(ctx, rect, plate, side) {
  ctx.save();
  const x = rect.x + rect.w - 64;
  const y = rect.y + rect.h - 30;
  ctx.translate(x, y);
  ctx.rotate(-0.06);
  ctx.fillStyle = 'rgba(13,19,38,0.88)';
  ctx.fillRect(-54, -15, 108, 30);
  ctx.strokeStyle = 'rgba(163,59,46,0.75)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(-52, -13, 104, 26);
  ctx.strokeStyle = 'rgba(163,59,46,0.45)';
  ctx.lineWidth = 0.8;
  ctx.strokeRect(-48, -9.5, 96, 19);
  ctx.fillStyle = 'rgba(240,190,170,0.88)';
  ctx.font = 'bold 9.5px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`ARCHIVE \u00B7 PLATE ${romanNumeral(plate.n)}`, 0, -3);
  ctx.font = '8px Georgia, serif';
  ctx.fillText(side === 'left' ? 'LEFT EXPOSURE' : 'RIGHT EXPOSURE', 0, 6.5);
  ctx.restore();

  ctx.save();
  ctx.fillStyle = 'rgba(232,220,192,0.8)';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(romanNumeral(plate.n), rect.x + rect.w - 14, rect.y + 24);
  ctx.font = 'italic 9px Georgia, serif';
  ctx.fillStyle = 'rgba(201,185,138,0.75)';
  ctx.fillText(`${plate.year}`, rect.x + rect.w - 14, rect.y + 37);
  ctx.restore();
}

// Deckled edge and corner wear: the paper border is torn, not cut, and
// the corners have been thumbed by every clerk since the exposure.
export function drawDeckledEdge(ctx, rect, seed, paper) {
  const rand = mulberry(seed * 97 + 5);
  ctx.save();
  ctx.fillStyle = paper;
  const step = 14;
  const jitter = () => range(rand, -2.4, 2.4);
  ctx.beginPath();
  ctx.moveTo(rect.x - 6, rect.y - 6);
  for (let x = rect.x - 6; x < rect.x + rect.w + 6; x += step) {
    ctx.lineTo(x, rect.y - 6 + jitter());
  }
  for (let y = rect.y - 6; y < rect.y + rect.h + 6; y += step) {
    ctx.lineTo(rect.x + rect.w + 6 + jitter(), y);
  }
  for (let x = rect.x + rect.w + 6; x > rect.x - 6; x -= step) {
    ctx.lineTo(x, rect.y + rect.h + 6 + jitter());
  }
  for (let y = rect.y + rect.h + 6; y > rect.y - 6; y -= step) {
    ctx.lineTo(rect.x - 6 + jitter(), y);
  }
  ctx.closePath();
  ctx.fill();
  // Corner wear: pale thumb-polish at the four corners of the sky.
  for (const [x, y] of [
    [rect.x, rect.y], [rect.x + rect.w, rect.y],
    [rect.x, rect.y + rect.h], [rect.x + rect.w, rect.y + rect.h],
  ]) {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, 46);
    grad.addColorStop(0, 'rgba(232,220,192,0.13)');
    grad.addColorStop(1, 'rgba(232,220,192,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - 46, y - 46, 92, 92);
  }
  ctx.restore();
}

// Vignette: the exposure darkens toward the plate edges, the way the
// telescope's field always did. Both plates vignette alike.
export function drawVignette(ctx, rect) {
  const grad = ctx.createRadialGradient(
    rect.x + rect.w / 2, rect.y + rect.h / 2, rect.w * 0.34,
    rect.x + rect.w / 2, rect.y + rect.h / 2, rect.w * 0.78,
  );
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(4,6,16,0.42)');
  ctx.save();
  ctx.fillStyle = grad;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.restore();
}

export function drawParchmentLayer(ctx, rect, plate) {
  drawCatalogueRuling(ctx, rect, plate);
  drawFoxing(ctx, rect, plate.seed);
  drawFibres(ctx, rect, plate.seed);
  drawVignette(ctx, rect);
  drawRegistrationMarks(ctx, rect);
}
