// Paper and stamp sounds, synthesised — no audio files, nothing to load.
// A stamp thuds, a wrong stamp tears, a witness speaks in a soft chime.
let context = null;

function audio() {
  if (!context) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    context = new AC();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, seconds, type, gainValue, slideTo) {
  const ctx = audio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + seconds);
  gain.gain.setValueAtTime(gainValue, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + seconds);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + seconds);
}

export function stampSound() { tone(120, 0.16, 'sine', 0.35, 55); tone(660, 0.1, 'triangle', 0.08); }
export function tearSound() { tone(340, 0.28, 'sawtooth', 0.07, 90); }
export function witnessSound() { tone(523, 0.18, 'sine', 0.1); setTimeout(() => tone(784, 0.22, 'sine', 0.09), 110); }
export function pageSound() { tone(220, 0.3, 'triangle', 0.12, 440); }
