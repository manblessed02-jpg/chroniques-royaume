let synth = window.speechSynthesis;

function speak(text) {
  if (!synth) return;
  synth.cancel(); // Coupe la voix précédente
  let utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = CURRENT_LANG === 'fr' ? 'fr-FR' : 'en-US';
  utterance.rate = 0.95; // Vitesse naturelle
  utterance.pitch = 1; // Voix normale
  synth.speak(utterance);
}

function stopSpeaking() {
  if (synth) synth.cancel();
}

// Fonction pour lire la question et les choix
function readQuestion() {
  const text = document.getElementById('storyText').innerText;
  const choices = Array.from(document.querySelectorAll('.choice-btn')).map((b, i) => `Choix ${i+1} : ${b.innerText}`).join('. ');
  speak(`${text}. ${choices}`);
}

// Fonction pour lire le feedback (bonne ou mauvaise réponse)
function readFeedback(isCorrect, text) {
  let prefix = isCorrect ? "Félicitations ! " : "Courage ! ";
  if (CURRENT_LANG === 'en') {
    prefix = isCorrect ? "Congratulations! " : "Be brave! ";
  }
  speak(`${prefix} ${text}`);
}
