// Procedural soundscapes: the archive heard, not just seen. Paper rustle
// from filtered noise, a stamp that thuds in layers, Mara's brush stroke
// when she revives a marker, witness chimes pitched by plate, the clock's
// urgent tick, and an ending chord per ending. Everything is synthesised
// from oscillators and noise — no audio files, nothing to load, offline.
let context = null;
let master = null;
let muted = false;

function audio() {
  if (typeof window === 'undefined') return null;
  if (!context) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    context = new AC();
    master = context.createGain();
    master.gain.value = 0.9;
    master.connect(context.destination);
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

export function setMuted(value) {
  muted = Boolean(value);
  return muted;
}

export function isMuted() {
  return muted;
}

function tone({ freq, seconds, type = 'sine', gain = 0.1, slideTo = null, delay = 0 }) {
  const ctx = audio();
  if (!ctx || muted) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + seconds);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  osc.connect(amp).connect(master);
  osc.start(start);
  osc.stop(start + seconds + 0.05);
}

function noiseBurst({ seconds, gain = 0.08, filterFreq = 1800, type = 'bandpass', delay = 0, sweepTo = null }) {
  const ctx = audio();
  if (!ctx || muted) return;
  const start = ctx.currentTime + delay;
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(filterFreq, start);
  if (sweepTo) filter.frequency.exponentialRampToValueAtTime(sweepTo, start + seconds);
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  source.connect(filter).connect(amp).connect(master);
  source.start(start);
}

// Paper: the plate laid on the table, the ledger page turned.
export function paperRustle() {
  noiseBurst({ seconds: 0.32, gain: 0.05, filterFreq: 2600, sweepTo: 900 });
  noiseBurst({ seconds: 0.2, gain: 0.035, filterFreq: 3400, delay: 0.09, sweepTo: 1400 });
}

export function pageTurn() {
  noiseBurst({ seconds: 0.42, gain: 0.06, filterFreq: 1200, sweepTo: 3200 });
  tone({ freq: 196, seconds: 0.3, type: 'triangle', gain: 0.05, slideTo: 294, delay: 0.05 });
}

// The stamp: wooden thud, ink squelch, and the seal's small metallic ring.
export function stampSlam() {
  tone({ freq: 110, seconds: 0.2, type: 'sine', gain: 0.4, slideTo: 48 });
  noiseBurst({ seconds: 0.09, gain: 0.14, filterFreq: 700, type: 'lowpass' });
  tone({ freq: 1320, seconds: 0.16, type: 'triangle', gain: 0.05, delay: 0.02 });
  tone({ freq: 660, seconds: 0.12, type: 'triangle', gain: 0.07, delay: 0.01 });
}

// A wrong stamp: paper tearing, then Mara's brush, wet and pleased.
export function wrongTear() {
  noiseBurst({ seconds: 0.3, gain: 0.1, filterFreq: 3000, sweepTo: 500 });
  tone({ freq: 340, seconds: 0.3, type: 'sawtooth', gain: 0.05, slideTo: 88 });
}

export function maraBrush() {
  noiseBurst({ seconds: 0.5, gain: 0.045, filterFreq: 900, sweepTo: 2400 });
  noiseBurst({ seconds: 0.36, gain: 0.03, filterFreq: 1500, delay: 0.18, sweepTo: 700 });
  tone({ freq: 880, seconds: 0.4, type: 'sine', gain: 0.025, slideTo: 1174, delay: 0.1 });
}

// Witness chime: pitched by plate, so the archive rises as you go deeper.
const PLATE_SCALE = [262, 294, 330, 349, 392, 440, 494, 523, 587, 659, 698, 784];

export function witnessChime(plateNumber) {
  const base = PLATE_SCALE[(plateNumber - 1) % PLATE_SCALE.length];
  tone({ freq: base, seconds: 0.22, type: 'sine', gain: 0.09 });
  tone({ freq: base * 1.5, seconds: 0.3, type: 'sine', gain: 0.07, delay: 0.11 });
  tone({ freq: base * 2, seconds: 0.36, type: 'triangle', gain: 0.045, delay: 0.22 });
}

export function accuseTick() {
  tone({ freq: 980, seconds: 0.06, type: 'triangle', gain: 0.05 });
  noiseBurst({ seconds: 0.05, gain: 0.025, filterFreq: 4200 });
}

// The retouch clock, urgent: a wooden tick under forty seconds.
export function clockTick(urgent) {
  tone({
    freq: urgent ? 1560 : 1180,
    seconds: 0.045,
    type: 'square',
    gain: urgent ? 0.035 : 0.018,
  });
}

export function clockRunsOut() {
  tone({ freq: 523, seconds: 0.5, type: 'triangle', gain: 0.1, slideTo: 262 });
  maraBrush();
  paperRustle();
}

// Ending chords: true sky major and open, false plate minor and closed.
const ENDING_CHORDS = {
  'the-true-sky': [262, 330, 392, 523, 659],
  'the-kept-archive': [262, 330, 392, 494],
  'the-shared-sky': [294, 349, 440, 587],
  'maras-almanac': [277, 330, 415, 554],
  'the-false-plate': [247, 294, 370, 494],
};

export function endingChord(endingId) {
  const chord = ENDING_CHORDS[endingId] || ENDING_CHORDS['the-shared-sky'];
  chord.forEach((freq, i) => {
    tone({ freq, seconds: 1.6, type: 'triangle', gain: 0.07, delay: i * 0.16 });
    tone({ freq: freq * 2, seconds: 1.1, type: 'sine', gain: 0.025, delay: i * 0.16 });
  });
  paperRustle();
}

export function honourChime() {
  [784, 988, 1175].forEach((freq, i) => {
    tone({ freq, seconds: 0.34, type: 'sine', gain: 0.06, delay: i * 0.09 });
  });
}

export function soundscapeInventory() {
  return [
    'paperRustle', 'pageTurn', 'stampSlam', 'wrongTear', 'maraBrush',
    'witnessChime', 'accuseTick', 'clockTick', 'clockRunsOut',
    'endingChord', 'honourChime',
  ];
}
