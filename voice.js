let synth = window.speechSynthesis;
let currentUtterance = null;

function speak(text) {
  if (!synth) return;
  synth.cancel(); // Coupe la voix précédente
  currentUtterance = new SpeechSynthesisUtterance(text);
  currentUtterance.lang = CURRENT_LANG === 'fr' ? 'fr-FR' : 'en-US';
  currentUtterance.rate = 0.9; // Parle un peu plus lentement
  currentUtterance.pitch = 0.8; // Voix un peu plus grave/mystérieuse
  synth.speak(currentUtterance);
}

function stopSpeaking() {
  if (synth) synth.cancel();
}

function toggleVoice() {
  const btn = document.getElementById('voiceBtn');
  if (synth.speaking) {
    stopSpeaking();
    if (btn) btn.textContent = '🔊 Écouter';
  } else {
    const textToRead = document.getElementById('storyText').innerText;
    speak(textToRead);
    if (btn) btn.textContent = '⏹️ Arrêter';
  }
}
