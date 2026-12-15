// Paper grain and lamp light: the plate is paper before it is sky.
// A west lamp warms the left edge of each plate — which is also why every
// honest shadow falls east. The light teaches the law before the pin does.
export function drawLampLight(ctx, rect) {
  const grad = ctx.createLinearGradient(rect.x, rect.y, rect.x + rect.w, rect.y);
  grad.addColorStop(0, 'rgba(255,201,110,0.16)');
  grad.addColorStop(0.35, 'rgba(255,201,110,0.04)');
  grad.addColorStop(1, 'rgba(0,0,0,0.10)');
  ctx.fillStyle = grad;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.save();
  ctx.fillStyle = '#ffd9a0';
  ctx.beginPath();
  ctx.arc(rect.x + 10, rect.y + 16, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,217,160,0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(rect.x + 10, rect.y + 16, 10, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(232,220,192,0.85)';
  ctx.font = '9px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('LAMP WEST', rect.x + 24, rect.y + 20);
  ctx.restore();
}

export function drawPaperGrain(ctx, rect, seed) {
  ctx.save();
  let a = (seed * 31 + 7) >>> 0;
  for (let i = 0; i < 260; i += 1) {
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    const x = rect.x + (a / 4294967296) * rect.w;
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    const y = rect.y + (a / 4294967296) * rect.h;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(232,220,192,0.05)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(x, y, 1.6, 1.6);
  }
  ctx.restore();
}

export function drawPlateEdge(ctx, rect, accent) {
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
  ctx.strokeStyle = 'rgba(232,220,192,0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(rect.x + 5, rect.y + 5, rect.w - 10, rect.h - 10);
  ctx.restore();
}
