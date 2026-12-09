const PROFILES_KEY = 'chroniques-profiles';
const CURRENT_PROFILE_KEY = 'chroniques-current-profile';

function getProfiles() {
  return JSON.parse(localStorage.getItem(PROFILES_KEY) || '[]');
}
function saveProfilesList(profiles) {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}
function getCurrentProfileId() {
  let id = localStorage.getItem(CURRENT_PROFILE_KEY);
  if (!id) {
    const profiles = getProfiles();
    if (profiles.length > 0) {
      id = profiles[0].id;
    } else {
      id = createProfile('Pèlerin', '🛡️');
    }
    localStorage.setItem(CURRENT_PROFILE_KEY, id);
  }
  return id;
}
function createProfile(name, avatar = '🛡️') {
  const profiles = getProfiles();
  const id = 'p_' + Date.now();
  profiles.push({ id, name, avatar, createdAt: Date.now() });
  saveProfilesList(profiles);
  return id;
}
function switchProfile(id) {
  localStorage.setItem(CURRENT_PROFILE_KEY, id);
  if (typeof loadState === 'function') loadState();
  if (typeof renderHome === 'function') renderHome();
  if (typeof renderProfiles === 'function') renderProfiles();
}
function getCurrentProfileName() {
  const p = getProfiles().find(x => x.id === getCurrentProfileId());
  return p ? p.name : 'Pèlerin';
}
function getCurrentProfileAvatar() {
  const p = getProfiles().find(x => x.id === getCurrentProfileId());
  return p ? p.avatar : '🛡️';
}

function renderProfiles() {
  const list = document.getElementById('profileList');
  if (!list) return;
  list.innerHTML = '';
  const current = getCurrentProfileId();
  getProfiles().forEach(p => {
    const card = document.createElement('div');
    card.className = 'profile-item' + (p.id === current ? ' active' : '');
    card.innerHTML = `
      <div class="avatar">${p.avatar}</div>
      <div style="flex:1;">
        <div style="font-weight:600;color:var(--gold-light);">${p.name}</div>
        <div style="font-size:12px;color:var(--text-dim);">${p.id === current ? '● Actif' : 'Cliquer pour choisir'}</div>
      </div>
    `;
    card.addEventListener('click', () => { if (typeof SOUNDS !== 'undefined') SOUNDS.tap(); switchProfile(p.id); });
    list.appendChild(card);
  });
  if (typeof showScreen === 'function') showScreen('screen-profiles');
}

function generatePilgrimCard() {
  const rank = typeof getRank === 'function' ? getRank() : '';
  const state = window.state || {};
  const sceaux = (state.sceaux || []).map(s => s.emoji).join(' ');
  const card = `
✦ CARTE DU PÈLERIN ✦
━━━━━━━━━━━━━━━━
Nom : ${getCurrentProfileName()}
Rang : ${rank}
Niveau : ${state.level || 1}
Sceaux : ${(state.sceaux || []).length}/${typeof ALL_BADGES !== 'undefined' ? ALL_BADGES.length : 12} ${sceaux}
Éclats : ${state.eclats || 0} ✦
Chapitres : ${(state.completed || []).length}
━━━━━━━━━━━━━━━━
Chroniques du Royaume
  `.trim();
  if (navigator.share) {
    navigator.share({ title: 'Ma Carte du Pèlerin', text: card }).catch(() => {});
  } else {
    navigator.clipboard.writeText(card).then(() => {
      if (typeof showToast === 'function') showToast(t('cardCopied'), 'success');
    });
  }
}
