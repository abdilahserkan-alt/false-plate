// Drawing the observatory furniture on canvas: stars, moons, telescopes,
// clocks and domes in archival ink, with Mara's mutations applied only to
// the false plate. A catalogue pin beside each accused body carries the clue.
export function drawObject(ctx, object, px, py, unit, mutation) {
  const r = object.r * unit * (mutation === 'resized' ? 1.55 : 1);
  const colour = mutation === 'recoloured' ? object.maraColour : object.colour;
  const lean = mutation === 'mirrored' ? -object.lean : object.lean;
  const dx = mutation === 'displaced' ? unit * 0.045 : 0;
  const dy = mutation === 'displaced' ? -unit * 0.03 : 0;
  const x = px + dx; const y = py + dy;

  drawShadow(ctx, object, px, py, unit, mutation);
  ctx.save();
  ctx.translate(x, y);
  switch (object.kind) {
    case 'star': drawStar(ctx, r, colour, 4); break;
    case 'double-star':
      drawStarAt(ctx, -r * 0.55, 0, r * 0.75, colour);
      drawStarAt(ctx, r * 0.55, -r * 0.3, r * 0.55, colour);
      break;
    case 'comet': drawComet(ctx, r, colour, lean); break;
    case 'moon': drawMoon(ctx, r, colour); break;
    case 'planet': drawPlanet(ctx, r, colour); break;
    case 'nebula': drawNebula(ctx, r, colour); break;
    case 'telescope': drawTelescope(ctx, r, colour, lean); break;
    case 'astrolabe': drawAstrolabe(ctx, r, colour, lean); break;
    case 'clock': drawClock(ctx, r, mutation === 'wrong-clock' ? object.hour + 3 : object.hour); break;
    case 'chart-pin': drawChartPin(ctx, r, colour); break;
    case 'dome': drawDome(ctx, r, colour, lean); break;
    case 'meridian-post': drawMeridianPost(ctx, r, colour); break;
    default: drawStar(ctx, r, colour, 4);
  }
  ctx.restore();
  drawReflection(ctx, object, px, py, unit, mutation, colour);
}

function drawShadow(ctx, object, px, py, unit, mutation) {
  if (!['telescope', 'dome', 'meridian-post', 'astrolabe'].includes(object.kind)) return;
  const wrong = mutation === 'wrong-shadow';
  const dir = wrong ? -1 : 1; // honest shadows fall east, away from the west lamp
  ctx.save();
  ctx.fillStyle = 'rgba(10,14,30,0.45)';
  ctx.beginPath();
  ctx.ellipse(px + dir * unit * 0.035, py + object.r * unit * 0.95,
    object.r * unit * 1.15, object.r * unit * 0.32, dir * 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawReflection(ctx, object, px, py, unit, mutation, colour) {
  if (!['moon', 'planet', 'telescope'].includes(object.kind)) return;
  const my = py + object.r * unit * 1.55;
  ctx.save();
  ctx.strokeStyle = 'rgba(201,138,45,0.8)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(px, my, object.r * unit * 0.95, object.r * unit * 0.3, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 0.55;
  const rr = object.r * unit * 0.42 * (mutation === 'wrong-reflection' ? 1.7 : 1);
  ctx.fillStyle = mutation === 'wrong-reflection' ? '#ff7a59' : colour;
  ctx.beginPath();
  ctx.ellipse(px, my, rr, rr * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStar(ctx, r, colour, points) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.38;
    const x = Math.cos(angle) * radius; const y = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fill();
}

function drawStarAt(ctx, x, y, r, colour) {
  ctx.save(); ctx.translate(x, y); drawStar(ctx, r, colour, 4); ctx.restore();
}

function drawComet(ctx, r, colour, lean) {
  ctx.strokeStyle = colour; ctx.lineWidth = Math.max(1.4, r * 0.14); ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i += 1) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(lean * r * 1.1, i * r * 0.45 + r * 0.5, lean * r * 1.9, i * r * 0.8 + r * 1.1);
    ctx.stroke();
  }
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2); ctx.fill();
}

function drawMoon(ctx, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(120,90,40,0.35)';
  for (const [cx, cy, cr] of [[-0.3, -0.2, 0.22], [0.25, 0.3, 0.16], [0.1, -0.45, 0.12]]) {
    ctx.beginPath(); ctx.arc(cx * r, cy * r, cr * r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(90,64,24,0.7)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
}

function drawPlanet(ctx, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(232,220,192,0.9)'; ctx.lineWidth = Math.max(1.4, r * 0.16);
  ctx.beginPath(); ctx.ellipse(0, r * 0.15, r * 1.35, r * 0.38, -0.28, 0, Math.PI * 2); ctx.stroke();
}

function drawNebula(ctx, r, colour) {
  for (const [cx, cy, cr, alpha] of [[0, 0, 1, 0.4], [-0.5, 0.25, 0.65, 0.32], [0.5, -0.2, 0.6, 0.3]]) {
    ctx.fillStyle = colour; ctx.globalAlpha = alpha;
    ctx.beginPath(); ctx.arc(cx * r, cy * r, cr * r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  drawStarAt(ctx, -r * 0.3, -r * 0.2, r * 0.3, '#ffffff');
  drawStarAt(ctx, r * 0.45, r * 0.3, r * 0.24, '#ffffff');
}

function drawTelescope(ctx, r, colour, lean) {
  ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = Math.max(1.6, r * 0.13); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, r * 0.2); ctx.lineTo(-r * 0.7, r * 1.05); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, r * 0.2); ctx.lineTo(r * 0.7, r * 1.05); ctx.stroke();
  ctx.save(); ctx.rotate(lean * -0.62);
  ctx.fillStyle = colour;
  ctx.fillRect(-r * 0.28, -r * 1.25, r * 0.56, r * 1.7);
  ctx.fillStyle = '#c98a2d';
  ctx.fillRect(-r * 0.36, -r * 1.38, r * 0.72, r * 0.24);
  ctx.fillRect(-r * 0.36, r * 0.28, r * 0.72, r * 0.2);
  ctx.restore();
}

function drawAstrolabe(ctx, r, colour, lean) {
  ctx.strokeStyle = colour; ctx.lineWidth = Math.max(1.5, r * 0.12);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-lean * r * 0.85, r * 0.5); ctx.lineTo(lean * r * 0.85, -r * 0.5); ctx.stroke();
  ctx.fillStyle = '#c98a2d';
  ctx.beginPath(); ctx.arc(0, -r * 1.18, r * 0.16, 0, Math.PI * 2); ctx.fill();
}

function drawClock(ctx, r, hour) {
  ctx.fillStyle = '#f2e7cb';
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6d3b'; ctx.lineWidth = Math.max(1.6, r * 0.14); ctx.stroke();
  ctx.fillStyle = '#3a2c14';
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.sin(a) * r * 0.78, -Math.cos(a) * r * 0.78, Math.max(1, r * 0.06), 0, Math.PI * 2);
    ctx.fill();
  }
  const hourAngle = ((hour % 12) / 12) * Math.PI * 2;
  ctx.strokeStyle = '#3a2c14'; ctx.lineWidth = Math.max(2, r * 0.14); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.lineTo(Math.sin(hourAngle) * r * 0.55, -Math.cos(hourAngle) * r * 0.55); ctx.stroke();
  ctx.lineWidth = Math.max(1.4, r * 0.09);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r * 0.8); ctx.stroke();
}

function drawChartPin(ctx, r, colour) {
  ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a33b2e';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fill();
}

function drawDome(ctx, r, colour, lean) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(0, r * 0.55, r * 1.05, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillRect(-r * 1.05, r * 0.55, r * 2.1, r * 0.5);
  ctx.fillStyle = '#141f3a';
  ctx.save(); ctx.translate(lean * r * 0.35, -r * 0.1); ctx.rotate(lean * 0.5);
  ctx.fillRect(-r * 0.16, -r * 0.85, r * 0.32, r * 0.95);
  ctx.restore();
  ctx.fillStyle = '#ffd9a0';
  ctx.fillRect(-r * 0.55, r * 0.72, r * 0.24, r * 0.24);
  ctx.fillRect(r * 0.35, r * 0.72, r * 0.24, r * 0.24);
}

function drawMeridianPost(ctx, r, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(-r * 0.16, -r * 1.05, r * 0.32, r * 2.1);
  ctx.fillRect(-r * 0.75, -r * 1.05, r * 1.5, r * 0.3);
  ctx.fillStyle = '#a33b2e';
  ctx.beginPath(); ctx.arc(0, -r * 0.9, r * 0.2, 0, Math.PI * 2); ctx.fill();
}

// The catalogue pin: a parchment tag identical on both plates, encoding the
// truth — swatch, gauge bar, bearing arrow, or count — so every lie can be
// decided by reading, never by guessing.
export function drawCataloguePin(ctx, object, px, py, unit, lie) {
  if (!lie) return;
  const w = unit * 0.108; const h = unit * 0.044;
  let x = object.x > 0.74 ? px - unit * 0.148 : px + unit * 0.04;
  let y = py + unit * 0.042;
  x = Math.max(px - unit * 0.2, Math.min(x, px + unit * 0.2));
  ctx.save();
  // Leader line from the body to its pin, so the clue visibly belongs.
  ctx.strokeStyle = 'rgba(242,231,203,0.75)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.lineTo(x + w / 2, y + h / 2);
  ctx.stroke();
  ctx.fillStyle = '#f2e7cb';
  ctx.beginPath(); ctx.arc(px, py, 2.4, 0, Math.PI * 2); ctx.fill();
  // Parchment tag with a soft shadow, sized to read at cover scale.
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(x + 2.5, y + 3, w, h);
  ctx.fillStyle = '#f2e7cb';
  ctx.strokeStyle = '#8a6d3b'; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(138,109,59,0.5)'; ctx.lineWidth = 0.8;
  ctx.strokeRect(x + 2.5, y + 2.5, w - 5, h - 5);
  ctx.fillStyle = '#3a2c14';
  ctx.font = `bold ${Math.max(9.5, unit * 0.023)}px Georgia, serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const label = {
    'catalogue-count': lie.kindId === 'invented' ? 'NO. 0' : 'NO. 1',
    'catalogue-swatch': 'INK',
    'catalogue-bearing': object.lean < 0 ? '\u2190 LEAN' : 'LEAN \u2192',
    'catalogue-gauge': 'GAUGE',
    'shadow-law': 'EAST',
    'reflection-law': 'MIRROR',
    'plate-hour': `${object.hour}:00`,
  }[lie.clueKind] || 'PIN';
  if (lie.clueKind === 'catalogue-swatch') {
    ctx.fillStyle = object.colour;
    ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
    ctx.strokeStyle = '#3a2c14'; ctx.lineWidth = 0.8;
    ctx.strokeRect(x + 4, y + 4, w - 8, h - 8);
    ctx.fillStyle = '#3a2c14';
  }
  if (lie.clueKind === 'catalogue-gauge') {
    ctx.fillStyle = '#3a2c14';
    ctx.fillRect(x + 5, y + h - 8, (w - 10) * Math.min(1, object.r / 0.06), 3.4);
  }
  const textWidth = ctx.measureText(label).width;
  if (textWidth > w - 6) {
    ctx.font = `bold ${Math.max(8, (unit * 0.023) * (w - 6) / textWidth)}px Georgia, serif`;
  }
  ctx.fillText(label, x + w / 2, y + h / 2 - (lie.clueKind === 'catalogue-gauge' ? 3.4 : 0));
  ctx.restore();
}
