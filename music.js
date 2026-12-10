let musicCtx = null;
let musicNodes = [];
let musicPlaying = false;
let masterGain = null;
let chordTimer = null;

const CHORDS = [
  [130.81, 196.00, 261.63],
  [110.00, 164.81, 261.63],
  [87.31, 130.81, 174.61],
  [98.00, 146.83, 196.00]
];

function startMusic() {
  if (musicPlaying) return;
  musicCtx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = musicCtx.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(musicCtx.destination);
  masterGain.gain.linearRampToValueAtTime(0.08, musicCtx.currentTime + 5);
  playChord();
  musicPlaying = true;
  chordTimer = setInterval(() => {
    playChord();
  }, 6000);
}

function playChord() {
  if (!musicCtx) return;
  const now = musicCtx.currentTime;
  const chord = CHORDS[Math.floor(Math.random() * CHORDS.length)];
  chord.forEach(freq => {
    const osc = musicCtx.createOscillator();
    const gain = musicCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.detune.value = (Math.random() - 0.5) * 10;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.5, now + 2);
    gain.gain.linearRampToValueAtTime(0, now + 7);
    osc.connect(gain).connect(masterGain);
    osc.start(now);
    osc.stop(now + 7);
    musicNodes.push(osc);
  });
}

function stopMusic() {
  if (!musicPlaying) return;
  if (masterGain && musicCtx) masterGain.gain.linearRampToValueAtTime(0, musicCtx.currentTime + 2);
  clearInterval(chordTimer);
  setTimeout(() => {
    if (musicCtx) { musicCtx.close(); musicCtx = null; }
    musicPlaying = false;
  }, 2500);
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
