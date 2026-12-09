const I18N = {
  fr: {
    title: 'CHRONIQUES', subtitle: 'DU ROYAUME',
    level: 'Niveau', breath: 'Souffle', sparks: 'Éclats', seals: 'Sceaux',
    streak: 'Série', days: 'jours', streakHint: 'Reviens demain pour +50 ✦',
    play: '▶ JOUER', myBadges: '🏅 Mes Sceaux', share: '✦ Partager ma carte',
    companions: '👥 Compagnons', install: '📥 Installer',
    adventure: 'Choisis ton destin', continue: '▶ Continuer',
    collection: 'Collection', newCompanion: '✦ Nouveau compagnon',
    startTrial: '✦ Commencer l\'épreuve',
    elan: 'Élan de foi',
    chapterDone: '✦ Chapitre accompli ✦',
    chapterRevisited: '✦ Chapitre revisité ✦',
    lockedHint: '✦ À découvrir après le chapitre précédent',
    levelUp: 'Tu grandis — Niveau',
    streakReward: '🔥 Ta fidélité porte du fruit — +50 ✦',
    correctMsg: '+{eclats} ✦ · +{xp} XP',
    riseAgain: '💫 Tu trébuches, mais tu te relèves. Le Souffle revient.',
    cardCopied: '✦ Carte copiée',
    newProfilePrompt: 'Nom du compagnon ?',
    sparksLabel: 'Éclats', xpLabel: 'XP'
  },
  en: {
    title: 'CHRONICLES', subtitle: 'OF THE KINGDOM',
    level: 'Level', breath: 'Breath', sparks: 'Sparks', seals: 'Seals',
    streak: 'Streak', days: 'days', streakHint: 'Come back tomorrow for +50 ✦',
    play: '▶ PLAY', myBadges: '🏅 My Seals', share: '✦ Share my card',
    companions: '👥 Companions', install: '📥 Install',
    adventure: 'Choose your path', continue: '▶ Continue',
    collection: 'Collection', newCompanion: '✦ New companion',
    startTrial: '✦ Begin the trial',
    elan: 'Strength of faith',
    chapterDone: '✦ Chapter complete ✦',
    chapterRevisited: '✦ Chapter revisited ✦',
    lockedHint: '✦ To unlock after the previous chapter',
    levelUp: 'You grow — Level',
    streakReward: '🔥 Your faithfulness bears fruit — +50 ✦',
    correctMsg: '+{eclats} ✦ · +{xp} XP',
    riseAgain: '💫 You stumble, but you rise again. Breath returns.',
    cardCopied: '✦ Card copied',
    newProfilePrompt: 'Companion name?',
    sparksLabel: 'Sparks', xpLabel: 'XP'
  }
};

let CURRENT_LANG = (navigator.language || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr';
const savedLang = localStorage.getItem('chroniques-lang');
if (savedLang) CURRENT_LANG = savedLang;

function t(key) {
  return (I18N[CURRENT_LANG] && I18N[CURRENT_LANG][key]) || key;
}

function L(obj) {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj;
  return obj[CURRENT_LANG] || obj.fr || obj.en || '';
}

function applyI18N() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.documentElement.lang = CURRENT_LANG;
}

function setLang(lang) {
  CURRENT_LANG = lang;
  localStorage.setItem('chroniques-lang', lang);
  applyI18N();
  if (typeof renderHome === 'function') renderHome();
  if (typeof renderMap === 'function' && document.getElementById('screen-map').classList.contains('active')) renderMap();
}
