// Engraved instruments: the brass-and-stone furniture of the plate —
// telescope finder and counterweight, astrolabe rete, clock numerals and
// pendulum, dome ribs, meridian graduations, chart-pin alignment ticks.
// Split from instrument-detail so no logic file outgrows its job; the
// celestial bodies live there, the instruments live here.

export function telescopeDetail(ctx, r, lean) {
  ctx.save();
  ctx.rotate(lean * -0.62);
  // Tube bands and the finder scope riding on top.
  ctx.fillStyle = 'rgba(20,16,40,0.35)';
  for (const bandY of [-1.02, -0.55, -0.08]) {
    ctx.fillRect(-r * 0.28, bandY * r, r * 0.56, r * 0.09);
  }
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(r * 0.34, -r * 1.15, r * 0.16, r * 0.85);
  ctx.fillStyle = '#c98a2d';
  ctx.fillRect(r * 0.3, -r * 1.22, r * 0.24, r * 0.12);
  // Eyepiece and the diagonal the assistant actually looks through.
  ctx.fillStyle = '#3a2c14';
  ctx.fillRect(-r * 0.11, r * 0.44, r * 0.22, r * 0.3);
  ctx.restore();
  // Counterweight shaft and the setting circles on the mount.
  ctx.save();
  ctx.strokeStyle = '#c9b98a';
  ctx.lineWidth = Math.max(1.2, r * 0.08);
  ctx.beginPath();
  ctx.moveTo(0, r * 0.2);
  ctx.lineTo(lean * r * 0.85, r * 0.95);
  ctx.stroke();
  ctx.fillStyle = '#8a6d3b';
  ctx.beginPath();
  ctx.arc(lean * r * 0.85, r * 0.95, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(232,220,192,0.8)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, r * 0.2, r * 0.34, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.27, r * 0.2 + Math.sin(a) * r * 0.27);
    ctx.lineTo(Math.cos(a) * r * 0.34, r * 0.2 + Math.sin(a) * r * 0.34);
    ctx.stroke();
  }
  ctx.restore();
}

export function astrolabeDetail(ctx, r, lean) {
  ctx.save();
  // Rete stars: the pierced star pointers of the rotating plate.
  ctx.fillStyle = '#f4e3b2';
  for (let i = 0; i < 7; i += 1) {
    const a = i * 0.92 + lean * 0.4;
    const radius = r * (0.35 + (i % 3) * 0.2);
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    ctx.beginPath();
    ctx.moveTo(x, y - r * 0.12);
    ctx.lineTo(x + r * 0.05, y);
    ctx.lineTo(x, y + r * 0.12);
    ctx.lineTo(x - r * 0.05, y);
    ctx.closePath();
    ctx.fill();
  }
  // Degree ticks around the rim.
  ctx.strokeStyle = 'rgba(232,220,192,0.75)';
  ctx.lineWidth = 0.9;
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2;
    const inner = i % 6 === 0 ? 0.82 : 0.9;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * inner, Math.sin(a) * r * inner);
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.fillStyle = '#a33b2e';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

const NUMERALS = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

export function clockDetail(ctx, r, hour) {
  ctx.save();
  // Roman numerals — clockmakers write IIII, and so does this archive.
  ctx.fillStyle = '#3a2c14';
  ctx.font = `bold ${Math.max(6, r * 0.3)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.fillText(NUMERALS[i], Math.sin(a) * r * 0.68, -Math.cos(a) * r * 0.68);
  }
  // Minute track and the counterpoise tail on the hour hand.
  ctx.strokeStyle = 'rgba(58,44,20,0.6)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 60; i += 1) {
    const a = (i / 60) * Math.PI * 2;
    const inner = i % 5 === 0 ? 0.84 : 0.9;
    ctx.beginPath();
    ctx.moveTo(Math.sin(a) * r * inner, -Math.cos(a) * r * inner);
    ctx.lineTo(Math.sin(a) * r * 0.96, -Math.cos(a) * r * 0.96);
    ctx.stroke();
  }
  const hourAngle = ((hour % 12) / 12) * Math.PI * 2;
  ctx.strokeStyle = '#3a2c14';
  ctx.lineWidth = Math.max(1.6, r * 0.1);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-Math.sin(hourAngle) * r * 0.28, Math.cos(hourAngle) * r * 0.28);
  ctx.lineTo(Math.sin(hourAngle) * r * 0.5, -Math.cos(hourAngle) * r * 0.5);
  ctx.stroke();
  ctx.fillStyle = '#a33b2e';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.09, 0, Math.PI * 2);
  ctx.fill();
  // Pendulum case below the dial, swinging in the keeper's room.
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = Math.max(1.2, r * 0.08);
  ctx.beginPath();
  ctx.moveTo(0, r * 0.9);
  ctx.lineTo(r * 0.18, r * 1.55);
  ctx.stroke();
  ctx.fillStyle = '#c98a2d';
  ctx.beginPath();
  ctx.arc(r * 0.2, r * 1.62, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function chartPinDetail(ctx, r) {
  ctx.save();
  ctx.strokeStyle = 'rgba(232,220,192,0.55)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.18, 0, Math.PI * 2);
  ctx.stroke();
  // Diagonal ticks: the engraver's alignment check.
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(s * r * 0.55, -r * 0.55);
    ctx.lineTo(s * r * 0.8, -r * 0.8);
    ctx.moveTo(s * r * 0.55, r * 0.55);
    ctx.lineTo(s * r * 0.8, r * 0.8);
    ctx.stroke();
  }
  ctx.restore();
}

export function domeDetail(ctx, r, lean) {
  ctx.save();
  // Ribs over the hemisphere and the shutter track beside the slit.
  ctx.strokeStyle = 'rgba(20,16,40,0.4)';
  ctx.lineWidth = 1.1;
  for (const t of [-0.72, -0.38, 0, 0.38, 0.72]) {
    ctx.beginPath();
    ctx.ellipse(t * r * 0.55, r * 0.55, r * (1.05 - Math.abs(t) * 0.55), r * 1.02, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,217,160,0.65)';
  ctx.beginPath();
  ctx.moveTo(lean * r * 0.62, -r * 0.42);
  ctx.lineTo(lean * r * 0.62, r * 0.55);
  ctx.stroke();
  // Stone courses and a door with lamplight in its fanlight.
  ctx.strokeStyle = 'rgba(20,16,40,0.45)';
  ctx.beginPath();
  ctx.moveTo(-r * 1.05, r * 0.8);
  ctx.lineTo(r * 1.05, r * 0.8);
  ctx.stroke();
  ctx.fillStyle = '#141f3a';
  ctx.fillRect(-r * 0.16, r * 0.62, r * 0.32, r * 0.43);
  ctx.fillStyle = '#ffd9a0';
  ctx.beginPath();
  ctx.arc(0, r * 0.62, r * 0.16, Math.PI, 0);
  ctx.fill();
  ctx.restore();
}

export function meridianDetail(ctx, r) {
  ctx.save();
  // Graduations down the post and the brass noon plate at its foot.
  ctx.strokeStyle = 'rgba(20,16,40,0.55)';
  ctx.lineWidth = 0.9;
  for (let i = 0; i < 8; i += 1) {
    const y = -r * 0.85 + i * r * 0.24;
    ctx.beginPath();
    ctx.moveTo(-r * 0.16, y);
    ctx.lineTo(r * (i % 2 === 0 ? 0.16 : 0.02), y);
    ctx.stroke();
  }
  ctx.fillStyle = '#c98a2d';
  ctx.beginPath();
  ctx.ellipse(0, r * 1.12, r * 0.85, r * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(20,16,40,0.6)';
  ctx.beginPath();
  ctx.moveTo(-r * 0.85, r * 1.12);
  ctx.lineTo(r * 0.85, r * 1.12);
  ctx.stroke();
  // The gnomon triangle the shadow law is read from.
  ctx.fillStyle = 'rgba(232,220,192,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, -r * 1.05);
  ctx.lineTo(r * 0.55, -r * 0.75);
  ctx.lineTo(0, -r * 0.75);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
