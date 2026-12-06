// TASK: all sound is synthesized — rain as filtered noise, a stamp as a falling thump,
// paper, a latch's creak, thunder. Nothing is a file. Audio starts only on a player's
// first click, and screenshot mode never starts it at all.

let audioCtx = null;
let rainStarted = false;

function ensureAudio() {
  if (audioCtx) { if (audioCtx.state === 'suspended') audioCtx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  audioCtx = new AC();
  startRain();
}

function noiseBuffer(seconds) {
  const len = Math.floor(audioCtx.sampleRate * seconds);
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.2;
  }
  return buf;
}

function startRain() {
  if (rainStarted || !audioCtx) return;
  rainStarted = true;
  const src = audioCtx.createBufferSource();
  src.buffer = noiseBuffer(2.5);
  src.loop = true;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const gain = audioCtx.createGain();
  gain.gain.value = 0.05;
  src.connect(filter).connect(gain).connect(audioCtx.destination);
  src.start();
}

function blip(freqA, freqB, seconds, type, volume) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqA, t);
  osc.frequency.exponentialRampToValueAtTime(Math.max(freqB, 1), t + seconds);
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start(t);
  osc.stop(t + seconds + 0.02);
}

function noiseBurst(seconds, freq, volume) {
  if (!audioCtx) return;
  const src = audioCtx.createBufferSource();
  src.buffer = noiseBuffer(seconds);
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = freq;
  const gain = audioCtx.createGain();
  gain.gain.value = volume;
  src.connect(filter).connect(gain).connect(audioCtx.destination);
  src.start();
}

function playSound(kind) {
  if (!audioCtx) return;
  if (kind === 'click') blip(660, 440, 0.05, 'square', 0.04);
  else if (kind === 'paper') noiseBurst(0.16, 1800, 0.10);
  else if (kind === 'stamp') { blip(160, 48, 0.18, 'sine', 0.30); noiseBurst(0.08, 700, 0.12); }
  else if (kind === 'creak') blip(120, 300, 0.22, 'sawtooth', 0.03);
  else if (kind === 'step') noiseBurst(0.05, 500, 0.03);
  else if (kind === 'thunder') noiseBurst(1.1, 220, 0.22);
  else if (kind === 'deed') { blip(523, 523, 0.09, 'sine', 0.06); setTimeout(() => blip(784, 784, 0.12, 'sine', 0.05), 70); }
}

function playEvents(events) {
  for (const e of events) playSound(e.kind);
}
