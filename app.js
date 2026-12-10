let state = {
  souffle: 100, eclats: 0, sceaux: [], completed: [],
  xp: 0, level: 1, elan: 0, streak: 0, lastPlayed: null,
  currentChapter: null, currentQuestion: 0, correctInChapter: 0
};
window.state = state;

const RANKS = [
  { min: 1, name: { fr: 'Chercheur', en: 'Seeker' } },
  { min: 3, name: { fr: 'Voyageur', en: 'Traveler' } },
  { min: 5, name: { fr: 'Disciple', en: 'Disciple' } },
  { min: 7, name: { fr: 'Porteur de Lumière', en: 'Light Bearer' } },
  { min: 10, name: { fr: 'Guide', en: 'Guide' } },
  { min: 15, name: { fr: 'Sage', en: 'Sage' } }
];

function getDefaultState() {
  return {
    souffle: 100, eclats: 0, sceaux: [], completed: [],
    xp: 0, level: 1, elan: 0, streak: 0, lastPlayed: null,
    currentChapter: null, currentQuestion: 0, correctInChapter: 0
  };
}

function loadState() {
  const id = getCurrentProfileId();
  const key = `chroniques-state-${id}`;
  const saved = localStorage.getItem(key);
  if (saved) state = { ...getDefaultState(), ...JSON.parse(saved) };
  else state = getDefaultState();
  window.state = state;
}

function saveState() {
  const id = getCurrentProfileId();
  localStorage.setItem(`chroniques-state-${id}`, JSON.stringify(state));
  window.state = state;
}

function getRank() {
  let rank = RANKS[0];
  for (const r of RANKS) if (state.level >= r.min) rank = r;
  return L(rank.name);
}

function xpForLevel(level) { return 100 + (level - 1) * 50; }

function addXP(amount) {
  state.xp += amount;
  let needed = xpForLevel(state.level);
  while (state.xp >= needed) {
    state.xp -= needed;
    state.level++;
    SOUNDS.levelup();
    showRewardPop(`✦ ${t('levelUp')} ${state.level} ✦`);
    needed = xpForLevel(state.level);
  }
}

let CHAPTERS = [];
function reloadChapters() {
  const custom = JSON.parse(localStorage.getItem('chroniques-custom-chapters') || '[]');
  CHAPTERS = [...CHAPTERS_NATIVE, ...custom];
  window.CHAPTERS = CHAPTERS;
  window.ALL_BADGES = CHAPTERS.map(c => c.reward.badge);
}
window.reloadChapters = reloadChapters;

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
  window.scrollTo(0, 0);
}

function updateHUD() {
  ['hpValue', 'hpValue2', 'hpValue3'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = state.souffle;
  });
  ['gemValue', 'gemValue2', 'gemValue3'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = state.eclats;
  });
  const bv = document.getElementById('badgeValue');
  if (bv) bv.textContent = state.sceaux.length;

  const rank = document.getElementById('playerRank');
  if (rank) rank.textContent = getRank();
  const lvl = document.getElementById('playerLevel');
  if (lvl) lvl.textContent = state.level;
  const xpFill = document.getElementById('xpFill');
  if (xpFill) xpFill.style.width = (state.xp / xpForLevel(state.level) * 100) + '%';
  const sc = document.getElementById('streakCount');
  if (sc) sc.textContent = state.streak;
  const avatar = document.getElementById('playerAvatar');
  if (avatar) avatar.textContent = getCurrentProfileAvatar();
}

function checkDailyStreak() {
  const today = new Date().toDateString();
  if (state.lastPlayed === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const wasYesterday = state.lastPlayed === yesterday.toDateString();
  if (wasYesterday) {
    state.streak++;
    state.eclats += 50;
    setTimeout(() => { showToast(t('streakReward'), 'success'); SOUNDS.reward(); }, 800);
  } else {
    state.streak = 1;
  }
  state.lastPlayed = today;
  saveState();
}

function renderHome() {
  applyI18N();
  updateHUD();
  updateMusicBtn();
  showScreen('screen-home');
}

function renderMap() {
  const list = document.getElementById('chapterList');
  list.innerHTML = '';
  CHAPTERS.forEach((ch, i) => {
    const prevDone = i === 0 || state.completed.includes(CHAPTERS[i - 1].id);
    const isDone = state.completed.includes(ch.id);
    const unlocked = prevDone || isDone;
    const card = document.createElement('div');
    card.className = `chapter-card ${unlocked ? 'unlocked' : 'locked'} ${isDone ? 'completed' : ''}`;
    card.innerHTML = `
      <span class="chapter-emoji">${ch.emoji}</span>
      <div class="chapter-name">${L(ch.name)}</div>
      <div class="chapter-desc">${unlocked ? L(ch.desc) : t('lockedHint')}</div>
    `;
    if (unlocked) card.addEventListener('click', () => { SOUNDS.tap(); startChapter(ch.id); });
    list.appendChild(card);
  });
  updateHUD();
  showScreen('screen-map');
}

function startChapter(id) {
  stopSpeaking();
  state.currentChapter = id;
  state.currentQuestion = 0;
  state.correctInChapter = 0;
  state.elan = 0;
  const ch = CHAPTERS.find(c => c.id === id);
  document.getElementById('storyScene').textContent = ch.scene;
  document.getElementById('storyTitle').textContent = L(ch.name);
  document.getElementById('storyText').textContent = L(ch.intro);
  
  SOUNDS.whoosh();
  // Lance la voix automatiquement pour l'intro
  speak(L(ch.intro));
  
  renderChoices({ choices: [{ text: { fr: t('startTrial'), en: t('startTrial') }, correct: true, isStart: true }] }, true);
  showScreen('screen-story');
  updateHUD();
}

function renderChoices(question, isIntro = false) {
  const container = document.getElementById('choicesContainer');
  container.innerHTML = '';
  if (!isIntro) {
    document.getElementById('storyText').textContent = L(question.text);
    // Lance la voix automatiquement pour la question
    speak(L(question.text));
  }
  question.choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = L(choice.text);
    btn.addEventListener('click', () => handleChoice(btn, choice, question));
    container.appendChild(btn);
  });
}

function handleChoice(btn, choice, question) {
  const allBtns = document.querySelectorAll('.choice-btn');
  allBtns.forEach(b => b.disabled = true);

  if (choice.isStart) {
    const ch = CHAPTERS.find(c => c.id === state.currentChapter);
    renderChoices(ch.questions[0]);
    return;
  }

  if (choice.correct) {
    btn.classList.add('correct');
    state.correctInChapter++;
    state.elan++;
    const elanBonus = Math.min(state.elan, 5);
    const gainEclats = 10 + elanBonus * 2;
    const gainXP = 15 + elanBonus * 5;
    state.eclats += gainEclats;
    state.souffle = Math.min(100, state.souffle + 4);
    addXP(gainXP);
    SOUNDS.correct();
    if (navigator.vibrate) navigator.vibrate([30, 50, 30]);
    
    showToast(`✦ ${t('correctMsg').replace('{eclats}', gainEclats).replace('{xp}', gainXP)}\n${L(choice.feedback)}`, 'success');
    // Lit le feedback de bonne réponse
    readFeedback(true, L(choice.feedback));
    
    updateElanBar();

    const ch = CHAPTERS.find(c => c.id === state.currentChapter);
    const verse = ch.questions[state.currentQuestion].verse;
    if (verse) {
      setTimeout(() => {
        const v = document.createElement('div');
        v.style.cssText = 'margin-top:18px;padding:16px 20px;background:rgba(212,168,74,0.06);border-left:2px solid var(--gold);border-radius:4px 12px 12px 4px;font-style:italic;color:var(--gold-light);font-size:14px;line-height:1.7;';
        v.textContent = `« ${L(verse)} »`;
        document.getElementById('choicesContainer').appendChild(v);
      }, 500);
    }
    saveState();
    setTimeout(nextQuestion, 4000); // Laisse plus de temps pour écouter
  } else {
    btn.classList.add('wrong');
    state.elan = 0;
    state.souffle = Math.max(0, state.souffle - 8);
    SOUNDS.wrong();
    if (navigator.vibrate) navigator.vibrate([40]);
    
    showToast(L(choice.feedback), 'error');
    // Lit le feedback de mauvaise réponse
    readFeedback(false, L(choice.feedback));
    
    updateElanBar();
    setTimeout(() => {
      allBtns.forEach(b => {
        if (b !== btn && question.choices.find(c => L(c.text) === b.textContent)?.correct) b.classList.add('correct');
      });
    }, 600);
    if (state.souffle <= 0) {
      setTimeout(() => {
        state.souffle = 30;
        saveState();
        updateHUD();
        showToast(t('riseAgain'), 'success');
        SOUNDS.reward();
      }, 1400);
    }
    saveState();
    setTimeout(nextQuestion, 4000); // Laisse plus de temps
  }
}

function updateElanBar() {
  const bar = document.getElementById('comboBar');
  if (!bar) return;
  if (state.elan >= 2) { bar.hidden = false; document.getElementById('comboValue').textContent = state.elan; }
  else bar.hidden = true;
}

function nextQuestion() {
  stopSpeaking();
  const ch = CHAPTERS.find(c => c.id === state.currentChapter);
  state.currentQuestion++;
  if (state.currentQuestion < ch.questions.length) {
    document.getElementById('storyText').textContent = L(ch.questions[state.currentQuestion].text);
    renderChoices(ch.questions[state.currentQuestion]);
  } else {
    finishChapter(ch);
  }
}

function finishChapter(ch) {
  const wasCompleted = state.completed.includes(ch.id);
  if (!wasCompleted) state.completed.push(ch.id);
  const perfectBonus = state.correctInChapter === ch.questions.length ? 20 : 0;
  const gainEclats = ch.reward.gems + perfectBonus;
  state.eclats += gainEclats;
  addXP(50 + perfectBonus);
  if (!wasCompleted) state.sceaux.push(ch.reward.badge);
  SOUNDS.reward();
  if (navigator.vibrate) navigator.vibrate([50, 30, 50, 30, 80]);
  launchConfetti();
  document.getElementById('resultIcon').textContent = ch.reward.badge.emoji;
  document.getElementById('resultTitle').textContent = wasCompleted ? t('chapterRevisited') : t('chapterDone');
  document.getElementById('resultText').textContent = L(ch.reward.encouragement);
  
  // Lit le message de fin
  speak(L(ch.reward.encouragement));
  
  document.getElementById('resultRewards').innerHTML = `
    <div class="reward-item"><span class="reward-value">+${gainEclats} ✦</span><span class="reward-label">${t('sparksLabel')}</span></div>
    <div class="reward-item"><span class="reward-value">+${50 + perfectBonus}</span><span class="reward-label">${t('xpLabel')}</span></div>
    ${!wasCompleted ? `<div class="reward-item"><span class="reward-value">${ch.reward.badge.emoji}</span><span class="reward-label">${L(ch.reward.badge.name)}</span></div>` : ''}
  `;
  saveState();
  showScreen('screen-result');
}

function renderBadges() {
  const list = document.getElementById('badgesList');
  list.innerHTML = '';
  window.ALL_BADGES.forEach(b => {
    const earned = state.sceaux.some(s => s.id === b.id);
    const card = document.createElement('div');
    card.className = `badge-card ${earned ? 'earned' : 'locked'}`;
    card.innerHTML = `<span class="badge-emoji">${b.emoji}</span><div class="badge-name">${earned ? L(b.name) : '???'}</div>`;
    list.appendChild(card);
  });
  showScreen('screen-badges');
}

let toastTimer;
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function showRewardPop(text) {
  const pop = document.getElementById('rewardPop');
  pop.textContent = text;
  pop.classList.add('show');
  setTimeout(() => pop.classList.remove('show'), 1800);
}

function launchConfetti() {
  const container = document.getElementById('confetti');
  const colors = ['#d4a84a', '#f0d78c', '#b87333', '#8ba888', '#f5ead7'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.style.cssText = `position:absolute;left:${Math.random()*100}%;top:-20px;width:${4+Math.random()*6}px;height:${4+Math.random()*6}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>0.5?'50%':'1px'};opacity:${0.6+Math.random()*0.4};animation:fall ${2+Math.random()*2}s linear forwards;`;
    container.appendChild(p);
    setTimeout(() => p.remove(), 4000);
  }
}

function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  const particles = [];
  for (let i = 0; i < 40; i++) {
    particles.push({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3, vy: -Math.random() * 0.3 - 0.1,
      vx: (Math.random() - 0.5) * 0.1, alpha: Math.random() * 0.5 + 0.2
    });
  }
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y += p.vy; p.x += p.vx;
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240,215,140,${p.alpha})`; ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
  window.addEventListener('resize', resize);
}

reloadChapters();
loadState();
checkDailyStreak();
initParticles();
renderHome();

document.getElementById('startBtn').addEventListener('click', () => { SOUNDS.tap(); renderMap(); });
document.getElementById('badgesBtn').addEventListener('click', () => { SOUNDS.tap(); renderBadges(); });
document.getElementById('shareBtn').addEventListener('click', () => { SOUNDS.tap(); generatePilgrimCard(); });
document.getElementById('profilesBtn').addEventListener('click', () => { SOUNDS.tap(); renderProfiles(); });
document.getElementById('backToMap').addEventListener('click', () => { SOUNDS.tap(); state.elan = 0; updateElanBar(); renderMap(); });
document.getElementById('backFromBadges').addEventListener('click', () => { SOUNDS.tap(); renderHome(); });
document.getElementById('backFromProfiles').addEventListener('click', () => { SOUNDS.tap(); renderHome(); });
document.getElementById('continueBtn').addEventListener('click', () => { SOUNDS.tap(); renderMap(); });
document.getElementById('closeEditor').addEventListener('click', () => { renderHome(); });
document.getElementById('saveChapters').addEventListener('click', saveCustomChapters);
document.getElementById('exportChapters').addEventListener('click', exportChapters);
document.getElementById('importFile').addEventListener('change', e => { if (e.target.files[0]) importChapters(e.target.files[0]); });
document.getElementById('langToggle').addEventListener('click', () => { setLang(CURRENT_LANG === 'fr' ? 'en' : 'fr'); renderHome(); });
document.getElementById('musicToggle').addEventListener('click', toggleMusic);
document.getElementById('newProfileBtn').addEventListener('click', () => {
  const name = prompt(t('newProfilePrompt'));
  if (name && name.trim()) { createProfile(name.trim()); renderProfiles(); }
});

let logoTap = 0, logoTimer;
document.querySelector('.logo-container').addEventListener('click', () => {
  logoTap++;
  clearTimeout(logoTimer);
  logoTimer = setTimeout(() => logoTap = 0, 800);
  if (logoTap === 3) { logoTap = 0; openEditor(); }
});

let deferredPrompt;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(console.error);
  });
}
