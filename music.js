let musicCtx = null;
let musicNodes = [];
let musicPlaying = false;
let masterGain = null;
let chordIndex = 0;
let chordTimer = null;

const CHORDS = [
  [261.63, 329.63, 392.00],
  [220.00, 261.63, 329.63],
  [174.61, 220.00, 261.63],
  [196.00, 246.94, 293.66]
];

function startMusic() {
  if (musicPlaying) return;
  musicCtx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = musicCtx.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(musicCtx.destination);
  masterGain.gain.linearRampToValueAtTime(0.06, musicCtx.currentTime + 3);
  playChord();
  musicPlaying = true;
  chordTimer = setInterval(() => {
    chordIndex = (chordIndex + 1) % CHORDS.length;
    playChord();
  }, 8000);
}

function playChord() {
  if (!musicCtx) return;
  const now = musicCtx.currentTime;
  CHORDS[chordIndex].forEach(freq => {
    const osc = musicCtx.createOscillator();
    const gain = musicCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.detune.value = (Math.random() - 0.5) * 6;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.8, now + 2);
    gain.gain.linearRampToValueAtTime(0, now + 8);
    osc.connect(gain).connect(masterGain);
    osc.start(now);
    osc.stop(now + 8);
    musicNodes.push(osc);
  });
  setTimeout(() => musicNodes = musicNodes.filter(n => n.context && n.context.state !== 'closed'), 9000);
}

function stopMusic() {
  if (!musicPlaying) return;
  if (masterGain && musicCtx) masterGain.gain.linearRampToValueAtTime(0, musicCtx.currentTime + 1.5);
  clearInterval(chordTimer);
  setTimeout(() => {
    if (musicCtx) { musicCtx.close(); musicCtx = null; }
    musicPlaying = false;
  }, 1600);
}

function toggleMusic() {
  if (musicPlaying) stopMusic();
  else startMusic();
  localStorage.setItem('chroniques-music', musicPlaying ? 'on' : 'off');
  updateMusicBtn();
}

function updateMusicBtn() {
  const btn = document.getElementById('musicToggle');
  if (btn) btn.textContent = musicPlaying ? '🎵' : '🔇';
}

let musicStarted = false;
document.addEventListener('click', () => {
  if (!musicStarted && localStorage.getItem('chroniques-music') !== 'off') {
    musicStarted = true;
    startMusic();
    updateMusicBtn();
  }
}, { once: true });
