let audioCtx = null;
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playNote(freq, duration = 0.4, type = 'sine', volume = 0.15) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, audioCtx.currentTime);
  gain.gain.linearRampToValueAtTime(volume, audioCtx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

const SOUNDS = {
  correct() { initAudio(); [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => setTimeout(() => playNote(f, 0.5, 'sine', 0.12), i * 80)); },
  wrong() { initAudio(); playNote(220, 0.5, 'sine', 0.1); setTimeout(() => playNote(196, 0.6, 'sine', 0.08), 100); },
  reward() { initAudio(); [1046.50, 1318.51, 1567.98, 2093.00].forEach((f, i) => setTimeout(() => playNote(f, 0.6, 'triangle', 0.09), i * 100)); },
  tap() { initAudio(); playNote(880, 0.08, 'sine', 0.06); },
  levelup() { initAudio(); [523.25, 587.33, 659.25, 783.99, 880, 1046.50].forEach((f, i) => setTimeout(() => playNote(f, 0.3, 'sine', 0.1), i * 60)); },
  whoosh() { initAudio(); playNote(392, 0.5, 'sine', 0.08); setTimeout(() => playNote(523.25, 0.5, 'sine', 0.1), 150); }
};
