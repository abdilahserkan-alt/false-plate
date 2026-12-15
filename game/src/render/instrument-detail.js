// Instrument detail: the second pass over every charted body. The first
// pass (draw-observatory-objects) lays the silhouette Mara can retouch;
// this pass engraves what she cannot be bothered to fake — telescope
// finder scopes and counterweights, lunar maria and terminator shading,
// planet banding, dome ribs, clock numerals, astrolabe rete stars, comet
// ion tails, nebula wisps, meridian graduations. Detail follows the same
// mutation as the silhouette, so a mirrored instrument is mirrored in its
// engraving too and the lie stays decidable by its pin.
import {
  telescopeDetail, astrolabeDetail, clockDetail,
  chartPinDetail, domeDetail, meridianDetail,
} from './engraved-instruments.js';

function leanOf(object, mutation) {
  return mutation === 'mirrored' ? -object.lean : object.lean;
}

function radiusOf(object, unit, mutation) {
  return object.r * unit * (mutation === 'resized' ? 1.55 : 1);
}

function offsetOf(unit, mutation) {
  return mutation === 'displaced'
    ? { dx: unit * 0.045, dy: -unit * 0.03 }
    : { dx: 0, dy: 0 };
}

export function drawInstrumentDetail(ctx, object, px, py, unit, mutation) {
  const r = radiusOf(object, unit, mutation);
  const lean = leanOf(object, mutation);
  const { dx, dy } = offsetOf(unit, mutation);
  ctx.save();
  ctx.translate(px + dx, py + dy);
  switch (object.kind) {
    case 'star': starDetail(ctx, r); break;
    case 'double-star': doubleStarDetail(ctx, r); break;
    case 'comet': cometDetail(ctx, r, lean); break;
    case 'moon': moonDetail(ctx, r); break;
    case 'planet': planetDetail(ctx, r); break;
    case 'nebula': nebulaDetail(ctx, r); break;
    case 'telescope': telescopeDetail(ctx, r, lean); break;
    case 'astrolabe': astrolabeDetail(ctx, r, lean); break;
    case 'clock': clockDetail(ctx, r, mutation === 'wrong-clock' ? object.hour + 3 : object.hour); break;
    case 'chart-pin': chartPinDetail(ctx, r); break;
    case 'dome': domeDetail(ctx, r, lean); break;
    case 'meridian-post': meridianDetail(ctx, r); break;
    default: starDetail(ctx, r);
  }
  ctx.restore();
}

function starDetail(ctx, r) {
  // Diffraction spikes and a hot core: the engraver's shorthand for glare.
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-r * 1.5, 0); ctx.lineTo(r * 1.5, 0);
  ctx.moveTo(0, -r * 1.5); ctx.lineTo(0, r * 1.5);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(244,227,178,0.35)';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function doubleStarDetail(ctx, r) {
  ctx.save();
  ctx.strokeStyle = 'rgba(201,185,138,0.6)';
  ctx.setLineDash([2.5, 3]);
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.ellipse(0, -r * 0.15, r * 1.05, r * 0.55, -0.28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  starDetail(ctx, r * 0.55);
  ctx.restore();
}

function cometDetail(ctx, r, lean) {
  ctx.save();
  // Ion tail: straight, blue, and honest about the solar wind.
  ctx.strokeStyle = 'rgba(140,200,255,0.65)';
  ctx.lineWidth = Math.max(1, r * 0.09);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(lean * r * 2.5, r * 1.35);
  ctx.stroke();
  // Coma glow and the bright nucleus offset toward the sunward side.
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.95);
  grad.addColorStop(0, 'rgba(255,255,255,0.5)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-lean * r * 0.16, -r * 0.1, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

const MARIA = [
  [-0.34, -0.3, 0.3], [0.3, -0.42, 0.24], [0.42, 0.18, 0.3],
  [-0.12, 0.34, 0.26], [-0.52, 0.22, 0.18], [0.08, -0.05, 0.2],
];
const CRATERS = [
  [-0.2, -0.55, 0.11], [0.55, -0.1, 0.09], [-0.45, 0.45, 0.13],
  [0.18, 0.58, 0.08], [0.62, 0.48, 0.07], [-0.66, -0.12, 0.08],
  [0.02, 0.12, 0.06], [-0.08, -0.28, 0.07],
];

function moonDetail(ctx, r) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();
  // Maria: the dark seas, where the almanac painters always cheat first.
  ctx.fillStyle = 'rgba(96,78,58,0.38)';
  for (const [cx, cy, cr] of MARIA) {
    ctx.beginPath();
    ctx.ellipse(cx * r, cy * r, cr * r, cr * r * 0.78, cx, 0, Math.PI * 2);
    ctx.fill();
  }
  // Craters with a lit rim on the lamp side.
  for (const [cx, cy, cr] of CRATERS) {
    ctx.fillStyle = 'rgba(90,64,24,0.4)';
    ctx.beginPath();
    ctx.arc(cx * r, cy * r, cr * r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,244,214,0.75)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx * r, cy * r, cr * r, Math.PI * 0.7, Math.PI * 1.45);
    ctx.stroke();
  }
  // Terminator shading: the west lamp lights the west limb.
  const grad = ctx.createLinearGradient(-r, 0, r, 0);
  grad.addColorStop(0, 'rgba(255,240,200,0.20)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(20,16,40,0.34)');
  ctx.fillStyle = grad;
  ctx.fillRect(-r, -r, r * 2, r * 2);
  ctx.restore();
}

function planetDetail(ctx, r) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
  ctx.clip();
  // Cloud bands, alternating pale and copper, clipped to the disc.
  const bands = [-0.62, -0.38, -0.14, 0.12, 0.38, 0.62];
  bands.forEach((bandY, i) => {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,240,214,0.20)' : 'rgba(120,72,32,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, bandY * r, r * 0.85, r * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  // The great spot the clerks initial in the margin.
  ctx.fillStyle = 'rgba(190,90,60,0.55)';
  ctx.beginPath();
  ctx.ellipse(r * 0.3, r * 0.24, r * 0.22, r * 0.13, 0, 0, Math.PI * 2);
  ctx.fill();
  const grad = ctx.createLinearGradient(-r, 0, r, 0);
  grad.addColorStop(0, 'rgba(255,240,200,0.16)');
  grad.addColorStop(1, 'rgba(20,16,40,0.3)');
  ctx.fillStyle = grad;
  ctx.fillRect(-r, -r, r * 2, r * 2);
  ctx.restore();
  // Ring divisions: Cassini's gap, drawn as a dark hairline in the ring.
  ctx.save();
  ctx.strokeStyle = 'rgba(20,16,40,0.55)';
  ctx.lineWidth = Math.max(1, r * 0.06);
  ctx.beginPath();
  ctx.ellipse(0, r * 0.15, r * 1.18, r * 0.33, -0.28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,244,214,0.5)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.ellipse(0, r * 0.15, r * 1.5, r * 0.44, -0.28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function nebulaDetail(ctx, r) {
  ctx.save();
  // Wisps: spiral filaments the long exposure caught and Mara cannot fake
  // in a hurry, which is why her nebulae always look combed.
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 1;
  for (let arm = 0; arm < 3; arm += 1) {
    ctx.beginPath();
    for (let t = 0; t <= 1.001; t += 0.08) {
      const angle = arm * 2.1 + t * 3.4;
      const radius = r * (0.18 + t * 0.85);
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.72;
      if (t === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // Embedded cluster: pinpricks inside the cloud.
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  const cluster = [[-0.3, 0.1], [0.15, -0.3], [0.4, 0.25], [-0.05, 0.4], [0.55, -0.05]];
  for (const [cx, cy] of cluster) {
    ctx.beginPath();
    ctx.arc(cx * r, cy * r, Math.max(0.9, r * 0.05), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

