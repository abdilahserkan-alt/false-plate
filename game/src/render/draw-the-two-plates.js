// Drawing the two plates side by side: same sky, one lying. Gold markers
// lock onto stamped lies on BOTH plates; ghost markers show where your old
// stamps fell on a re-read plate.
import { drawObject, drawCataloguePin } from './draw-observatory-objects.js';
import { drawLampLight, drawPaperGrain, drawPlateEdge } from './paper-grain-and-lamp-light.js';

export const PLATE_LAYOUT = { leftX: 18, rightX: 452, top: 64, w: 414, h: 442 };

export function plateRect(side) {
  return {
    x: side === 'left' ? PLATE_LAYOUT.leftX : PLATE_LAYOUT.rightX,
    y: PLATE_LAYOUT.top, w: PLATE_LAYOUT.w, h: PLATE_LAYOUT.h,
  };
}

export function drawScene(ctx, state, scene, ghosts) {
  const { plate } = scene;
  ctx.clearRect(0, 0, 884, 560);
  ctx.fillStyle = '#10182e';
  ctx.fillRect(0, 0, 884, 560);
  for (const side of ['left', 'right']) drawPlate(ctx, state, scene, side, ghosts);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`PLATE ${plate.n} \u00b7 ${plate.title.toUpperCase()} \u00b7 ${plate.year} \u00b7 EXPOSED ${plate.hour}:00`, 442, 30);
  ctx.font = '12px Georgia, serif';
  ctx.fillStyle = '#c9b98a';
  ctx.fillText(plate.site, 442, 47);
}

function drawPlate(ctx, state, scene, side, ghosts) {
  const rect = plateRect(side);
  const { plate } = scene;
  ctx.save();
  ctx.fillStyle = plate.paper;
  ctx.fillRect(rect.x - 6, rect.y - 6, rect.w + 12, rect.h + 12);
  const grad = ctx.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.h);
  grad.addColorStop(0, plate.sky);
  grad.addColorStop(1, '#0d1526');
  ctx.fillStyle = grad;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.strokeStyle = plate.accent; ctx.lineWidth = 2;
  ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
  drawPaperGrain(ctx, rect, plate.seed);
  drawGraticule(ctx, rect);
  drawLampLight(ctx, rect);
  drawPlateEdge(ctx, rect, plate.accent);
  drawDistantStars(ctx, rect, plate.seed + (side === 'left' ? 0 : 0));

  const lieByObject = new Map(scene.lies.map((lie) => [lie.objectId, lie]));
  for (const object of scene.objects) {
    const lie = lieByObject.get(object.id);
    const isFalseHere = lie && lie.falseSide === side;
    if (lie && lie.kindId === 'vanished' && isFalseHere) {
      drawCataloguePin(ctx, object, rect.x + object.x * rect.w, rect.y + object.y * rect.h, rect.w, lie);
      continue;
    }
    if (lie && lie.kindId === 'invented' && !isFalseHere) {
      drawCataloguePin(ctx, object, rect.x + object.x * rect.w, rect.y + object.y * rect.h, rect.w, lie);
      continue;
    }
    const mutation = isFalseHere ? lie.kindId : null;
    drawObject(ctx, object, rect.x + object.x * rect.w, rect.y + object.y * rect.h, rect.w, mutation);
    if (lie) drawCataloguePin(ctx, object, rect.x + object.x * rect.w, rect.y + object.y * rect.h, rect.w, lie);
  }

  for (const ghost of ghosts) {
    drawMarker(ctx, rect.x + ghost.x * rect.w, rect.y + ghost.y * rect.h, 'rgba(232,220,192,0.35)', true);
  }
  for (const lie of scene.lies) {
    const px = rect.x + lie.x * rect.w; const py = rect.y + lie.y * rect.h;
    if (state.locked.has(lie.id)) drawMarker(ctx, px, py, '#f5c542', false);
    if (state.accusedId === lie.id) drawAccusation(ctx, px, py);
  }
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(side === 'left' ? 'LEFT PLATE' : 'RIGHT PLATE', rect.x + rect.w / 2, rect.y + rect.h + 28);
  ctx.restore();
}

function drawGraticule(ctx, rect) {
  ctx.save();
  ctx.strokeStyle = 'rgba(232,220,192,0.14)'; ctx.lineWidth = 1;
  for (let i = 1; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(rect.x + (rect.w / 6) * i, rect.y);
    ctx.lineTo(rect.x + (rect.w / 6) * i, rect.y + rect.h);
    ctx.stroke();
  }
  for (let i = 1; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(rect.x, rect.y + (rect.h / 5) * i);
    ctx.lineTo(rect.x + rect.w, rect.y + (rect.h / 5) * i);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(163,59,46,0.55)';
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w / 2, rect.y);
  ctx.lineTo(rect.x + rect.w / 2, rect.y + rect.h);
  ctx.stroke();
  ctx.restore();
}

function drawDistantStars(ctx, rect, seed) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  let a = seed >>> 0;
  for (let i = 0; i < 90; i += 1) {
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    const x = rect.x + (a / 4294967296) * rect.w;
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    const y = rect.y + (a / 4294967296) * rect.h;
    ctx.globalAlpha = 0.25 + ((i * 37) % 60) / 100;
    ctx.beginPath(); ctx.arc(x, y, i % 9 === 0 ? 1.8 : 1, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawMarker(ctx, x, y, colour, ghost) {
  ctx.save();
  ctx.strokeStyle = colour;
  ctx.lineWidth = ghost ? 1.6 : 3;
  ctx.setLineDash(ghost ? [5, 5] : []);
  ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  if (!ghost) {
    ctx.fillStyle = colour;
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('\u2713', x + 20, y - 20);
  }
  ctx.restore();
}

function drawAccusation(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#ffdf6b'; ctx.lineWidth = 2.4;
  ctx.setLineDash([7, 5]);
  ctx.beginPath(); ctx.arc(x, y, 32, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffdf6b';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('ACCUSED', x, y - 40);
  ctx.restore();
}
