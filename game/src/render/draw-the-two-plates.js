// Drawing the two plates side by side: same sky, one lying. Gold markers
// lock onto stamped lies on BOTH plates; ghost markers show where your old
// stamps fell on a re-read plate.
import { drawObject, drawCataloguePin } from './draw-observatory-objects.js';
import { drawLampLight, drawPaperGrain, drawPlateEdge } from './paper-grain-and-lamp-light.js';
import { drawConstellationWeb } from './constellation-web.js';
import { drawParchmentLayer, drawDeckledEdge, drawArchiveStamp } from './parchment-and-plate-marks.js';
import { drawInstrumentDetail } from './instrument-detail.js';
import {
  drawLockedMarker, drawAccusedMarker, drawGhostMarker, drawRevivedMarker,
} from './marker-and-stamp-animation.js';

export const PLATE_LAYOUT = { leftX: 16, rightX: 472, top: 54, w: 432, h: 424 };
export const CANVAS_SIZE = { w: 920, h: 532 };

export function plateRect(side) {
  return {
    x: side === 'left' ? PLATE_LAYOUT.leftX : PLATE_LAYOUT.rightX,
    y: PLATE_LAYOUT.top, w: PLATE_LAYOUT.w, h: PLATE_LAYOUT.h,
  };
}

export function drawScene(ctx, state, scene, ghosts, nowMs = 700) {
  const { plate } = scene;
  ctx.clearRect(0, 0, CANVAS_SIZE.w, CANVAS_SIZE.h);
  ctx.fillStyle = '#10182e';
  ctx.fillRect(0, 0, CANVAS_SIZE.w, CANVAS_SIZE.h);
  for (const side of ['left', 'right']) drawPlate(ctx, state, scene, side, ghosts, nowMs);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`PLATE ${plate.n} \u00b7 ${plate.title.toUpperCase()} \u00b7 ${plate.year} \u00b7 EXPOSED ${plate.hour}:00`, CANVAS_SIZE.w / 2, 28);
  ctx.font = '12px Georgia, serif';
  ctx.fillStyle = '#c9b98a';
  ctx.fillText(plate.site, CANVAS_SIZE.w / 2, 45);
}

function drawPlate(ctx, state, scene, side, ghosts, nowMs) {
  const rect = plateRect(side);
  const { plate } = scene;
  ctx.save();
  drawDeckledEdge(ctx, rect, plate.seed, plate.paper);
  const grad = ctx.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.h);
  grad.addColorStop(0, plate.sky);
  grad.addColorStop(1, '#0d1526');
  ctx.fillStyle = grad;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.strokeStyle = plate.accent; ctx.lineWidth = 2;
  ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
  drawConstellationWeb(ctx, rect, plate.seed);
  drawPaperGrain(ctx, rect, plate.seed);
  drawGraticule(ctx, rect);
  drawParchmentLayer(ctx, rect, plate);
  drawLampLight(ctx, rect);
  drawPlateEdge(ctx, rect, plate.accent);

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
    drawInstrumentDetail(ctx, object, rect.x + object.x * rect.w, rect.y + object.y * rect.h, rect.w, mutation);
    if (lie) drawCataloguePin(ctx, object, rect.x + object.x * rect.w, rect.y + object.y * rect.h, rect.w, lie);
  }

  drawArchiveStamp(ctx, rect, plate, side);
  for (const ghost of ghosts) {
    drawGhostMarker(ctx, rect.x + ghost.x * rect.w, rect.y + ghost.y * rect.h, ghost.label, rect);
  }
  for (const lie of scene.lies) {
    const px = rect.x + lie.x * rect.w; const py = rect.y + lie.y * rect.h;
    if (state.locked.has(lie.id)) {
      const age = state.lastStamp && state.lastStamp.lieId === lie.id
        ? nowMs - state.lastStamp.at : null;
      drawLockedMarker(ctx, px, py, lie, age);
    }
    if (state.revivedId === lie.id && !state.locked.has(lie.id)) {
      drawRevivedMarker(ctx, px, py, nowMs);
    }
    if (state.accusedId === lie.id) drawAccusedMarker(ctx, px, py, nowMs, rect);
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
