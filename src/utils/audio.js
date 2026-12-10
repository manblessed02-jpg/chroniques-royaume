let sfxCtx = null;

function getSfxCtx() {
  if (!sfxCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    sfxCtx = new Ctx();
  }
  if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(() => {});
  return sfxCtx;
}

function playTone(freq, duration = 0.35, type = 'sine', vol = 0.1, delay = 0) {
  const ctx = getSfxCtx();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(vol, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export const SFX = {
  tap() { playTone(760, 0.07, 'sine', 0.05); },
  correct() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.38, 'sine', 0.09, i * 0.075)); },
  wrong() { playTone(220, 0.35, 'sine', 0.09, 0); playTone(185, 0.45, 'sine', 0.08, 0.12); },
  reward() { [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => playTone(f, 0.45, 'triangle', 0.08, i * 0.09)); },
  levelup() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => playTone(f, 0.32, 'sine', 0.09, i * 0.06)); }
};

let musicCtx = null;
let musicGain = null;
let musicTimer = null;
let musicCloseTimer = null;
let musicPlaying = false;

const CHORDS = [
  [130.81, 196.00, 261.63],
  [110.00, 164.81, 261.63],
  [87.31, 130.81, 174.61],
  [98.00, 146.83, 196.00]
];

function playAmbientChord() {
  if (!musicCtx || !musicGain || !musicPlaying) return;
  const now = musicCtx.currentTime;
  const chord = CHORDS[Math.floor(Math.random() * CHORDS.length)];
  chord.forEach(freq => {
    const osc = musicCtx.createOscillator();
    const g = musicCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.detune.value = (Math.random() - 0.5) * 8;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.45, now + 2);
    g.gain.linearRampToValueAtTime(0.0001, now + 6.8);
    osc.connect(g).connect(musicGain);
    osc.start(now);
    osc.stop(now + 7);
  });
}

export const ambientMusic = {
  start() {
    if (musicPlaying) return true;
    clearTimeout(musicCloseTimer);
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    if (!musicCtx) musicCtx = new Ctx();
    if (musicCtx.state === 'suspended') musicCtx.resume().catch(() => {});
    musicGain = musicCtx.createGain();
    musicGain.gain.setValueAtTime(0.0001, musicCtx.currentTime);
    musicGain.gain.linearRampToValueAtTime(0.07, musicCtx.currentTime + 2.5);
    musicGain.connect(musicCtx.destination);
    musicPlaying = true;
    playAmbientChord();
    clearInterval(musicTimer);
    musicTimer = setInterval(playAmbientChord, 6000);
    return true;
  },
  stop() {
    if (!musicPlaying) return false;
    musicPlaying = false;
    clearInterval(musicTimer);
    if (musicGain && musicCtx) {
      const now = musicCtx.currentTime;
      musicGain.gain.setValueAtTime(musicGain.gain.value, now);
      musicGain.gain.linearRampToValueAtTime(0.0001, now + 1.2);
      const oldCtx = musicCtx;
      musicCloseTimer = setTimeout(() => {
        if (!musicPlaying && oldCtx === musicCtx) {
          oldCtx.close().catch(() => {});
          musicCtx = null;
          musicGain = null;
        }
      }, 1400);
    }
    return false;
  }
};

export const tts = {
  speak(text, lang = 'fr') {
    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined' || !text) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'fr' ? 'fr-FR' : 'en-US';
    u.rate = 0.96;
    u.pitch = 1;
    synth.speak(u);
  },
  stop() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  },
  isSpeaking() {
    return Boolean(window.speechSynthesis && window.speechSynthesis.speaking);
  }
};
