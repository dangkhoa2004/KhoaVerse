/**
 * Nhạc nền tự sinh bằng Web Audio, không cần tệp âm thanh. Chỉ phát khi người dùng nhấn nút.
 * Một nguồn duy nhất cho cả trang: visualizer, tagline, nút dừng trên thanh điều hướng và lõi 3D cùng đọc từ đây.
 */
interface Engine {
  context: AudioContext;
  master: GainNode;
  analyser: AnalyserNode;
  data: Uint8Array<ArrayBuffer>;
  timer: number;
}

/** Giọng Rê ngũ cung, nốt nào đi cùng nhau cũng thuận tai. */
const MELODY = [293.66, 349.23, 392, 440, 523.25, 587.33, 698.46];
const BASS = [73.42, 87.31, 98, 65.41];
const BEAT_MS = 300;

let engine: Engine | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

function playNote(target: AudioNode, context: AudioContext, type: OscillatorType, frequency: number, volume: number, length: number) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
  oscillator.connect(gain).connect(target);
  oscillator.start(now);
  oscillator.stop(now + length);
}

export function playAudio() {
  if (engine) return;
  const context = new AudioContext();
  const master = context.createGain();
  const filter = context.createBiquadFilter();
  const delay = context.createDelay(1);
  const feedback = context.createGain();
  const analyser = context.createAnalyser();

  filter.type = "lowpass";
  filter.frequency.value = 2600;
  delay.delayTime.value = (BEAT_MS / 1000) * 1.5;
  feedback.gain.value = 0.34;
  analyser.fftSize = 256;
  analyser.smoothingTimeConstant = 0.8;
  master.gain.setValueAtTime(0, context.currentTime);
  master.gain.linearRampToValueAtTime(0.5, context.currentTime + 0.8);

  filter.connect(master);
  filter.connect(delay).connect(feedback).connect(delay);
  delay.connect(master);
  master.connect(analyser).connect(context.destination);

  let beat = 0;
  const step = () => {
    if (beat % 8 === 0) {
      const root = BASS[(beat / 8) % BASS.length]!;
      playNote(filter, context, "sawtooth", root, 0.16, 2.6);
      playNote(filter, context, "sine", root * 2, 0.22, 2.6);
    }
    if (beat % 2 === 0 || Math.random() > 0.62) {
      playNote(filter, context, "triangle", MELODY[Math.floor(Math.random() * MELODY.length)]!, 0.2, 0.9);
    }
    if (beat % 4 === 2) playNote(filter, context, "square", 1760, 0.02, 0.06);
    beat += 1;
  };
  step();

  engine = { context, master, analyser, data: new Uint8Array(analyser.frequencyBinCount), timer: window.setInterval(step, BEAT_MS) };
  void context.resume();
  notify();
}

export function stopAudio() {
  if (!engine) return;
  const { context, master, timer } = engine;
  engine = null;
  window.clearInterval(timer);
  master.gain.cancelScheduledValues(context.currentTime);
  master.gain.setTargetAtTime(0, context.currentTime, 0.08);
  window.setTimeout(() => void context.close(), 500);
  notify();
}

export const isAudioPlaying = () => engine !== null;

export function subscribeAudio(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Phổ tần số hiện tại (0 đến 255), hoặc null khi không phát. */
export function readSpectrum(): Uint8Array | null {
  if (!engine) return null;
  engine.analyser.getByteFrequencyData(engine.data);
  return engine.data;
}

/** Âm lượng trung bình từ 0 đến 1. */
export function readLevel(): number {
  const spectrum = readSpectrum();
  if (!spectrum) return 0;
  let sum = 0;
  for (let index = 0; index < 48; index++) sum += spectrum[index]!;
  return sum / 48 / 255;
}
