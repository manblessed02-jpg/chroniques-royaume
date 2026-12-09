const CUSTOM_KEY = 'chroniques-custom-chapters';

function openEditor() {
  const current = localStorage.getItem(CUSTOM_KEY) || '[]';
  document.getElementById('editorTextarea').value = current;
  if (typeof showScreen === 'function') showScreen('screen-editor');
}

function validateChapter(ch) {
  const errors = [];
  if (!ch.id) errors.push('id manquant');
  if (!ch.emoji) errors.push('emoji manquant');
  if (!ch.name) errors.push('name manquant');
  if (!Array.isArray(ch.questions) || ch.questions.length === 0) {
    errors.push('questions vides');
  } else {
    ch.questions.forEach((q, i) => {
      if (!q.text) errors.push(`Q${i+1}: text manquant`);
      if (!Array.isArray(q.choices) || q.choices.length < 2) errors.push(`Q${i+1}: au moins 2 choix`);
      else if (!q.choices.some(c => c.correct)) errors.push(`Q${i+1}: aucune bonne réponse`);
    });
  }
  if (!ch.reward || !ch.reward.badge) errors.push('reward.badge manquant');
  return errors;
}

function saveCustomChapters() {
  const textarea = document.getElementById('editorTextarea');
  try {
    const chapters = JSON.parse(textarea.value);
    if (!Array.isArray(chapters)) throw new Error('Le JSON doit être un tableau');
    const allErrors = [];
    chapters.forEach((ch, i) => {
      const errs = validateChapter(ch);
      if (errs.length) allErrors.push(`Chapitre ${i+1} (${ch.id || '?'}): ${errs.join(', ')}`);
    });
    if (allErrors.length) {
      if (typeof showToast === 'function') showToast('Erreurs : ' + allErrors.join(' | '), 'error');
      return;
    }
    localStorage.setItem(CUSTOM_KEY, textarea.value);
    if (typeof showToast === 'function') showToast('✦ Chapitres enregistrés', 'success');
    if (typeof reloadChapters === 'function') reloadChapters();
  } catch (e) {
    if (typeof showToast === 'function') showToast('JSON invalide : ' + e.message, 'error');
  }
}

function exportChapters() {
  const blob = new Blob([localStorage.getItem(CUSTOM_KEY) || '[]'], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'mes-chapitres.json';
  a.click();
}

function importChapters(file) {
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById('editorTextarea').value = e.target.result;
    saveCustomChapters();
  };
  reader.readAsText(file);
}
