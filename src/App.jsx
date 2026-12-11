import React, { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowLeft, Award, Compass, Feather, ScrollText } from 'lucide-react';
import { AVATARS, CHAPTERS_NATIVE, RANKS } from './data/chapters';
import { I18N, localize } from './utils/i18n';
import { SFX, ambientMusic, tts } from './utils/audio';
import { storage } from './utils/storage';

const PROFILES_KEY = 'chroniques-profiles-v2';
const CURRENT_PROFILE_KEY = 'chroniques-current-profile-v2';
const CUSTOM_CHAPTERS_KEY = 'chroniques-custom-chapters-v2';

function defaultState() {
  return {
    souffle: 100,
    eclats: 0,
    sceaux: [],
    completed: [],
    xp: 0,
    level: 1,
    elan: 0,
    streak: 1,
    lastPlayed: null
  };
}

function xpForLevel(lvl) {
  return 100 + (lvl - 1) * 50;
}

export default function App() {
  const [lang, setLang] = useState(() => {
    const saved = storage.get('chroniques-lang');
    if (saved && I18N[saved]) return saved;
    return (navigator.language || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr';
  });

  const t = (key) => (I18N[lang] && I18N[lang][key]) || key;
  const L = (val) => localize(val, lang);

  // Profiles
  const [profiles, setProfiles] = useState(() => {
    const list = storage.getJSON(PROFILES_KEY, []);
    if (list.length) return list;
    const init = [{ id: 'p_default', name: 'Pèlerin', avatar: '🛡️' }];
    storage.set(PROFILES_KEY, JSON.stringify(init));
    return init;
  });

  const [currentProfileId, setCurrentProfileId] = useState(() => {
    const saved = storage.get(CURRENT_PROFILE_KEY);
    return saved || 'p_default';
  });

  const currentProfile = useMemo(
    () => profiles.find((p) => p.id === currentProfileId) || profiles[0] || { id: 'p_default', name: 'Pèlerin', avatar: '🛡️' },
    [profiles, currentProfileId]
  );

  // Player state per profile
  const [state, setState] = useState(() => ({
    ...defaultState(),
    ...storage.getJSON(`chroniques-state-v2-${currentProfileId}`, {})
  }));

  // Custom chapters
  const [customChapters, setCustomChapters] = useState(() => {
    const arr = storage.getJSON(CUSTOM_CHAPTERS_KEY, []);
    return Array.isArray(arr) ? arr : [];
  });

  const allChapters = useMemo(() => [...CHAPTERS_NATIVE, ...customChapters], [customChapters]);

  // UI state
  const [screen, setScreen] = useState('home');
  const [voiceAuto, setVoiceAuto] = useState(() => storage.get('chroniques-voice', 'on') !== 'off');
  const [musicOn, setMusicOn] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  // Modals
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showCardModal, setShowCardModal] = useState(false);
  const [newProfileName, setNewProfileName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);

  // Story session
  const [session, setSession] = useState({
    chapter: null,
    phase: 'intro',
    qIndex: 0,
    correctCount: 0,
    selectedIdx: null,
    lastChoice: null,
    lastDeltaText: ''
  });
  const [resultSummary, setResultSummary] = useState(null);

  // Editor state
  const [editorTab, setEditorTab] = useState('form');
  const [jsonText, setJsonText] = useState(() => JSON.stringify(customChapters, null, 2));
  const [formState, setFormState] = useState({
    title: '',
    emoji: '✨',
    intro: '',
    question: '',
    correct: '',
    wrong1: '',
    verse: ''
  });

  // Canvas particles
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const dots = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      vy: -Math.random() * 0.28 - 0.08,
      vx: (Math.random() - 0.5) * 0.12,
      a: Math.random() * 0.45 + 0.15
    }));

    let rafId;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 220, 151, ${p.a})`;
        ctx.fill();
      });
      rafId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Persist state & lang
  useEffect(() => {
    storage.set(`chroniques-state-v2-${currentProfile.id}`, JSON.stringify(state));
  }, [state, currentProfile.id]);

  useEffect(() => {
    document.documentElement.lang = lang;
    storage.set('chroniques-lang', lang);
  }, [lang]);

  // Daily streak check
  useEffect(() => {
    const today = new Date().toDateString();
    if (state.lastPlayed === today) return;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    setState((prev) => {
      if (prev.lastPlayed === today) return prev;
      const wasYesterday = prev.lastPlayed === y.toDateString();
      if (wasYesterday) {
        setTimeout(() => notify(t('streakReward')), 500);
        return { ...prev, streak: prev.streak + 1, eclats: prev.eclats + 50, lastPlayed: today };
      }
      return { ...prev, streak: prev.lastPlayed ? 1 : prev.streak, lastPlayed: today };
    });
  }, [currentProfile.id]);

  function notify(msg) {
    setToast(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 3000);
  }

  function getRank(level) {
    let rank = RANKS[0];
    for (const r of RANKS) if (level >= r.min) rank = r;
    return L(rank.name);
  }

  function applyXp(prevXp, prevLevel, amount) {
    let xp = prevXp + amount;
    let level = prevLevel;
    let needed = xpForLevel(level);
    let leveledUp = false;
    while (xp >= needed) {
      xp -= needed;
      level += 1;
      leveledUp = true;
      needed = xpForLevel(level);
    }
    if (leveledUp) {
      SFX.levelup();
      notify(`✦ ${t('levelUp')} ${level} ✦`);
    }
    return { xp, level };
  }

  function startChapter(ch) {
    tts.stop();
    SFX.tap();
    setState((prev) => ({ ...prev, elan: 0 }));
    setSession({
      chapter: ch,
      phase: 'intro',
      qIndex: 0,
      correctCount: 0,
      selectedIdx: null,
      lastChoice: null,
      lastDeltaText: ''
    });
    setScreen('story');
    if (voiceAuto) tts.speak(L(ch.intro), lang);
  }

  function handleAnswer(choice, idx) {
    if (session.phase === 'answered') return;
    const ch = session.chapter;
    if (!ch) return;

    if (choice.correct) {
      const nextElan = state.elan + 1;
      const bonus = Math.min(nextElan, 5);
      const gainEclats = 10 + bonus * 2;
      const gainXp = 15 + bonus * 5;
      SFX.correct();

      setState((prev) => {
        const { xp, level } = applyXp(prev.xp, prev.level, gainXp);
        return {
          ...prev,
          elan: prev.elan + 1,
          eclats: prev.eclats + gainEclats,
          souffle: Math.min(100, prev.souffle + 4),
          xp,
          level
        };
      });

      setSession((prev) => ({
        ...prev,
        phase: 'answered',
        correctCount: prev.correctCount + 1,
        selectedIdx: idx,
        lastChoice: choice,
        lastDeltaText: `+${gainEclats} ✦ · +${gainXp} XP`
      }));
    } else {
      SFX.wrong();
      setState((prev) => {
        const nextSouffle = prev.souffle - 10;
        if (nextSouffle <= 0) notify(t('riseAgain'));
        return {
          ...prev,
          elan: 0,
          souffle: nextSouffle <= 0 ? 35 : nextSouffle
        };
      });

      setSession((prev) => ({
        ...prev,
        phase: 'answered',
        selectedIdx: idx,
        lastChoice: choice,
        lastDeltaText: '-10 ❤️'
      }));
    }

    if (voiceAuto) tts.speak(L(choice.feedback), lang);
  }

  function advanceTrial() {
    tts.stop();
    SFX.tap();
    const ch = session.chapter;
    if (!ch) return;
    const nextIdx = session.qIndex + 1;

    if (nextIdx < ch.questions.length) {
      setSession((prev) => ({
        ...prev,
        phase: 'question',
        qIndex: nextIdx,
        selectedIdx: null,
        lastChoice: null,
        lastDeltaText: ''
      }));
      if (voiceAuto) tts.speak(L(ch.questions[nextIdx].text), lang);
      return;
    }

    const wasDone = state.completed.includes(ch.id);
    const total = ch.questions.length;
    const accuracy = Math.round((session.correctCount / total) * 100);
    const perfectBonus = session.correctCount === total ? 20 : 0;
    const gainEclats = (wasDone ? Math.round(ch.reward.gems / 2) : ch.reward.gems) + perfectBonus;
    const gainXp = (wasDone ? 25 : 50) + perfectBonus;
    const earnedNewBadge = !state.sceaux.some((s) => s.id === ch.reward.badge.id);

    setState((prev) => {
      const { xp, level } = applyXp(prev.xp, prev.level, gainXp);
      return {
        ...prev,
        completed: wasDone ? prev.completed : [...prev.completed, ch.id],
        eclats: prev.eclats + gainEclats,
        sceaux: earnedNewBadge ? [...prev.sceaux, ch.reward.badge] : prev.sceaux,
        xp,
        level
      };
    });

    SFX.reward();
    confetti({ particleCount: 70, spread: 65, origin: { y: 0.6 }, colors: ['#d4a84a', '#f3dc97', '#7fb086', '#ffffff'] });

    setResultSummary({
      chapter: ch,
      wasDone,
      gainEclats,
      gainXp,
      accuracy,
      earnedNewBadge
    });
    setScreen('result');
    if (voiceAuto) tts.speak(L(ch.reward.encouragement), lang);
  }

  function switchProfile(id) {
    SFX.tap();
    storage.set(CURRENT_PROFILE_KEY, id);
    setCurrentProfileId(id);
    setState({ ...defaultState(), ...storage.getJSON(`chroniques-state-v2-${id}`, {}) });
    setShowProfileModal(false);
  }

  function handleCreateProfile(e) {
    e.preventDefault();
    const name = newProfileName.trim();
    if (!name) return;
    const id = `p_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const updated = [...profiles, { id, name, avatar: selectedAvatar }];
    setProfiles(updated);
    storage.set(PROFILES_KEY, JSON.stringify(updated));
    setNewProfileName('');
    switchProfile(id);
    SFX.reward();
  }

  function buildPilgrimText() {
    const seals = state.sceaux.map((s) => s.emoji).join(' ') || '—';
    return [
      '✦ CARTE DU PÈLERIN · CHRONIQUES DU ROYAUME ✦',
      `${currentProfile.avatar} ${currentProfile.name} — ${getRank(state.level)}`,
      `${t('level')} ${state.level} · ${state.eclats} ✦ · ${state.completed.length}/${allChapters.length} ${t('chaptersLabel')}`,
      `${t('seals')}: ${seals}`
    ].join('\n');
  }

  function copyPilgrimCard() {
    const txt = buildPilgrimText();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(txt).then(() => notify(t('cardCopied'))).catch(() => {});
    }
  }

  function handleAddCustomChapter(e) {
    e.preventDefault();
    const title = formState.title.trim();
    const emoji = formState.emoji.trim() || '✨';
    const intro = formState.intro.trim();
    const newChap = {
      id: `custom_${Date.now()}`,
      emoji,
      image: CHAPTERS_NATIVE[0].image,
      name: { fr: title, en: title },
      desc: { fr: intro.slice(0, 80) + (intro.length > 80 ? '...' : ''), en: intro.slice(0, 80) + (intro.length > 80 ? '...' : '') },
      intro: { fr: intro, en: intro },
      questions: [
        {
          text: { fr: formState.question.trim(), en: formState.question.trim() },
          choices: [
            { text: { fr: formState.correct.trim(), en: formState.correct.trim() }, correct: true, feedback: { fr: 'Exact !', en: 'Correct!' } },
            { text: { fr: formState.wrong1.trim(), en: formState.wrong1.trim() }, correct: false, feedback: { fr: 'Ce n’est pas cette réponse.', en: 'Not quite.' } }
          ],
          verse: formState.verse.trim() ? { fr: formState.verse.trim(), en: formState.verse.trim() } : null
        }
      ],
      reward: {
        gems: 30,
        badge: { id: `b_${Date.now()}`, emoji, name: { fr: `Sceau : ${title}`, en: `Seal: ${title}` } },
        encouragement: { fr: 'Bravo pour cette épreuve !', en: 'Well done on this trial!' }
      }
    };
    const updated = [...customChapters, newChap];
    setCustomChapters(updated);
    storage.set(CUSTOM_CHAPTERS_KEY, JSON.stringify(updated));
    setJsonText(JSON.stringify(updated, null, 2));
    setFormState({ title: '', emoji: '✨', intro: '', question: '', correct: '', wrong1: '', verse: '' });
    SFX.reward();
    notify(t('customAdded'));
  }

  const nextChapter = allChapters.find((c) => !state.completed.includes(c.id)) || allChapters[0];
  const neededXp = xpForLevel(state.level);
  const xpPct = Math.min(100, Math.round((state.xp / neededXp) * 100));

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-70" />

      <div className="relative z-10 min-h-screen flex flex-col max-w-4xl mx-auto px-3 sm:px-5 pb-10">
        {/* TOP HUD */}
        <header className="sticky top-0 z-30 pt-3 pb-2">
          <div className="glass-card rounded-2xl px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => { tts.stop(); SFX.tap(); setScreen('home'); }}
              className="flex items-center gap-2 text-left group"
            >
              <span className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-amber-300 font-display text-sm group-hover:scale-105 transition">
                ✦
              </span>
              <div className="leading-tight hidden sm:block">
                <div className="font-display text-xs tracking-[0.18em] text-amber-200 font-bold">{t('title')}</div>
                <div className="text-[10px] tracking-[0.22em] text-amber-400/80 uppercase">{t('subtitle')}</div>
              </div>
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2.5 text-xs font-semibold">
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/35 border border-rose-400/25 text-rose-300">
                <span>❤️</span>
                <span>{state.souffle}</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/35 border border-amber-400/25 text-amber-200">
                <span>✦</span>
                <span>{state.eclats}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-black/35 border border-orange-400/25 text-orange-300">
                <span>🔥</span>
                <span>{state.streak}</span>
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const next = !voiceAuto;
                  setVoiceAuto(next);
                  storage.set('chroniques-voice', next ? 'on' : 'off');
                  if (!next) tts.stop();
                }}
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-amber-400/20 flex items-center justify-center text-sm transition"
              >
                {voiceAuto ? '🔊' : '🔇'}
              </button>
              <button
                type="button"
                onClick={() => setMusicOn(musicOn ? ambientMusic.stop() : ambientMusic.start())}
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-amber-400/20 flex items-center justify-center text-sm transition"
              >
                {musicOn ? '🎵' : '🔇'}
              </button>
              <button
                type="button"
                onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
                className="px-2.5 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-amber-400/20 text-xs font-semibold text-amber-200 transition"
              >
                {lang.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={() => { SFX.tap(); setShowProfileModal(true); }}
                className="w-9 h-9 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/40 flex items-center justify-center text-base transition"
              >
                {currentProfile.avatar}
              </button>
            </div>
          </div>
        </header>

        {/* HOME */}
        {screen === 'home' && (
          <main className="mt-3 space-y-5">
            <section className="glass-card rounded-3xl p-5 sm:p-6 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-amber-400/25 to-amber-700/20 border-2 border-amber-400/70 flex items-center justify-center text-3xl sm:text-4xl shrink-0">
                    {currentProfile.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="font-display text-lg sm:text-xl text-amber-100 font-bold truncate">{currentProfile.name}</h1>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-amber-400/15 text-amber-300 border border-amber-400/30">
                        {getRank(state.level)}
                      </span>
                    </div>
                    <div className="mt-2.5 w-full sm:w-64">
                      <div className="flex justify-between text-xs text-stone-300 mb-1">
                        <span>{t('level')} <strong className="text-amber-200">{state.level}</strong></span>
                        <span className="text-stone-400">{state.xp} / {neededXp} XP</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden border border-amber-400/20">
                        <div className="h-full rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-200 transition-all duration-500" style={{ width: `${xpPct}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  <div className="rounded-2xl bg-black/30 border border-amber-400/15 px-3 py-2.5 text-center">
                    <div className="text-lg font-bold text-rose-300">{state.souffle}</div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-400">{t('breath')}</div>
                  </div>
                  <div className="rounded-2xl bg-black/30 border border-amber-400/15 px-3 py-2.5 text-center">
                    <div className="text-lg font-bold text-amber-200">{state.eclats}</div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-400">{t('sparks')}</div>
                  </div>
                  <div className="rounded-2xl bg-black/30 border border-amber-400/15 px-3 py-2.5 text-center">
                    <div className="text-lg font-bold text-emerald-300">{state.sceaux.length}</div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-400">{t('seals')}</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Chapter */}
            <section className="glass-card rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-5">
              <div className="md:col-span-3 relative min-h-[200px] sm:min-h-[240px] bg-slate-900">
                <img src={nextChapter.image} alt={L(nextChapter.name)} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1322] via-[#0b1322]/30 to-transparent md:bg-gradient-to-r md:from-transparent md:via-[#0b1322]/20 md:to-[#0f1a30]" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-md border border-amber-400/40 text-amber-200">
                  {nextChapter.emoji} {L(nextChapter.reward.badge.name)}
                </span>
              </div>
              <div className="md:col-span-2 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold mb-1.5">{t('nextChronicle')}</div>
                  <h2 className="font-display text-xl text-amber-100 font-bold mb-2">{L(nextChapter.name)}</h2>
                  <p className="font-story text-base text-stone-300 leading-relaxed">{L(nextChapter.desc)}</p>
                </div>
                <div className="space-y-2.5">
                  <button type="button" onClick={() => startChapter(nextChapter)} className="gold-btn w-full py-3.5 px-5 rounded-2xl font-display font-bold text-sm tracking-wider uppercase">
                    {t('playNow')}
                  </button>
                  <button type="button" onClick={() => { SFX.tap(); setScreen('map'); }} className="w-full py-2.5 px-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-amber-400/25 text-xs font-semibold tracking-wider uppercase text-amber-200 transition">
                    {t('allChapters')}
                  </button>
                </div>
              </div>
            </section>

            {/* Action Grid */}
            <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button type="button" onClick={() => { SFX.tap(); setScreen('map'); }} className="glass-card rounded-2xl p-4 text-left hover:border-amber-400/60 transition">
                <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 mb-3">
                  <Compass className="w-5 h-5" />
                </div>
                <div className="font-display text-sm text-amber-100 font-semibold">{t('adventure')}</div>
                <div className="text-xs text-stone-400 mt-0.5">{state.completed.length}/{allChapters.length}</div>
              </button>

              <button type="button" onClick={() => { SFX.tap(); setScreen('badges'); }} className="glass-card rounded-2xl p-4 text-left hover:border-amber-400/60 transition">
                <div className="w-10 h-10 rounded-xl bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <div className="font-display text-sm text-amber-100 font-semibold">{t('myBadges')}</div>
                <div className="text-xs text-stone-400 mt-0.5">{t('collection')}</div>
              </button>

              <button type="button" onClick={() => { SFX.tap(); setShowCardModal(true); }} className="glass-card rounded-2xl p-4 text-left hover:border-amber-400/60 transition">
                <div className="w-10 h-10 rounded-xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center text-sky-300 mb-3">
                  <ScrollText className="w-5 h-5" />
                </div>
                <div className="font-display text-sm text-amber-100 font-semibold">{t('share')}</div>
                <div className="text-xs text-stone-400 mt-0.5">{t('shareSub')}</div>
              </button>

              <button type="button" onClick={() => { SFX.tap(); setScreen('editor'); }} className="glass-card rounded-2xl p-4 text-left hover:border-amber-400/60 transition">
                <div className="w-10 h-10 rounded-xl bg-purple-400/15 border border-purple-400/30 flex items-center justify-center text-purple-300 mb-3">
                  <Feather className="w-5 h-5" />
                </div>
                <div className="font-display text-sm text-amber-100 font-semibold">{t('studio')}</div>
                <div className="text-xs text-stone-400 mt-0.5">{t('studioSub')}</div>
              </button>
            </section>
          </main>
        )}

        {/* CHAPTER MAP */}
        {screen === 'map' && (
          <section className="mt-3 space-y-4">
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => { SFX.tap(); setScreen('home'); }} className="px-3.5 py-2 rounded-xl glass-card text-xs font-semibold text-amber-200 flex items-center gap-1.5">
                <ArrowLeft className="w-4 h-4" />
                <span>{t('backHome')}</span>
              </button>
              <h2 className="font-display text-lg sm:text-xl text-amber-200 font-bold">{t('adventure')}</h2>
              <div className="w-20" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allChapters.map((ch, idx) => {
                const isDone = state.completed.includes(ch.id);
                const prevDone = idx === 0 || state.completed.includes(allChapters[idx - 1].id);
                const unlocked = prevDone || isDone || idx >= CHAPTERS_NATIVE.length;
                return (
                  <div
                    key={ch.id}
                    onClick={() => unlocked && startChapter(ch)}
                    className={`glass-card rounded-3xl overflow-hidden flex flex-col transition ${unlocked ? 'hover:border-amber-400/60 cursor-pointer' : 'opacity-45 cursor-not-allowed grayscale'}`}
                  >
                    <div className="relative h-40 bg-slate-900">
                      <img src={ch.image || CHAPTERS_NATIVE[0].image} alt={L(ch.name)} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a30] via-transparent to-transparent" />
                      <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md border ${
                        isDone ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                        : unlocked ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                        : 'bg-black/60 border-white/15 text-stone-300'
                      }`}>
                        {isDone ? `✦ ${t('completedTag')}` : unlocked ? t('unlockedTag') : `🔒 ${t('lockedTag')}`}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h3 className="font-display text-base font-bold text-amber-100">{ch.emoji} {L(ch.name)}</h3>
                        <p className="font-story text-sm text-stone-300 mt-1">{unlocked ? L(ch.desc) : t('lockedHint')}</p>
                      </div>
                      <div className="flex items-center justify-between text-xs text-amber-300/90 pt-2 border-t border-amber-400/15">
                        <span>{ch.questions.length} {lang === 'fr' ? 'épreuves' : 'trials'}</span>
                        <span>+{ch.reward.gems} ✦ · {ch.reward.badge.emoji}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* STORY / TRIAL */}
        {screen === 'story' && session.chapter && (
          <section className="mt-3 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => { tts.stop(); SFX.tap(); setState((p) => ({ ...p, elan: 0 })); setScreen('map'); }}
                className="px-3.5 py-2 rounded-xl glass-card text-xs font-semibold text-amber-200 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t('backToMap')}</span>
              </button>

              <div className="flex items-center gap-3">
                {state.elan >= 2 && (
                  <div className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400 text-amber-200 text-xs font-semibold flex items-center gap-1.5 animate-pulse">
                    <span>🔥</span>
                    <span>{t('elan')} ×{state.elan}</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  {session.chapter.questions.map((_, idx) => {
                    const active = session.phase !== 'intro' && idx === session.qIndex;
                    const past = session.phase !== 'intro' && idx < session.qIndex;
                    return (
                      <span
                        key={idx}
                        className={`h-2 rounded-full transition-all ${active ? 'w-6 bg-amber-300' : past ? 'w-2 bg-emerald-400' : 'w-2 bg-white/20'}`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <article className="glass-card rounded-3xl overflow-hidden">
              <div className="relative h-48 sm:h-64 bg-slate-950">
                <img src={session.chapter.image || CHAPTERS_NATIVE[0].image} alt={L(session.chapter.name)} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e192f] via-[#0e192f]/35 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-amber-300 font-semibold">
                      {session.phase === 'intro' ? t('introLabel') : `${t('questionLabel')} ${session.qIndex + 1} / ${session.chapter.questions.length}`}
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl text-amber-100 font-bold">
                      {session.chapter.emoji} {L(session.chapter.name)}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (tts.isSpeaking()) { tts.stop(); return; }
                      if (session.phase === 'intro') tts.speak(L(session.chapter.intro), lang);
                      else {
                        const q = session.chapter.questions[session.qIndex];
                        const choicesStr = q.choices.map((c, i) => `${t('choicePrefix')} ${i + 1}: ${L(c.text)}`).join('. ');
                        tts.speak(`${L(q.text)}. ${choicesStr}`, lang);
                      }
                    }}
                    className="px-3 py-2 rounded-xl bg-black/55 hover:bg-black/75 backdrop-blur-md border border-amber-400/40 text-xs font-semibold text-amber-200 shrink-0"
                  >
                    🔊 {t('listen')}
                  </button>
                </div>
              </div>

              <div className="p-5 sm:p-7 space-y-5">
                {session.phase === 'intro' ? (
                  <>
                    <p className="font-story text-lg sm:text-xl leading-relaxed text-stone-100">{L(session.chapter.intro)}</p>
                    <button
                      type="button"
                      onClick={() => {
                        SFX.tap();
                        setSession((prev) => ({ ...prev, phase: 'question' }));
                        if (voiceAuto) tts.speak(L(session.chapter.questions[0].text), lang);
                      }}
                      className="gold-btn w-full py-3.5 rounded-2xl font-display font-bold text-sm tracking-wider uppercase"
                    >
                      {t('startTrial')}
                    </button>
                  </>
                ) : (
                  <>
                    <p className="font-story text-lg sm:text-xl leading-relaxed text-stone-100">
                      {L(session.chapter.questions[session.qIndex].text)}
                    </p>
                    <div className="space-y-2.5">
                      {session.chapter.questions[session.qIndex].choices.map((choice, idx) => {
                        const isAnswered = session.phase === 'answered';
                        const isSelected = session.selectedIdx === idx;
                        let style = 'bg-white/5 hover:bg-amber-400/10 border-amber-400/25 text-stone-100';
                        if (isAnswered && choice.correct) style = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                        else if (isAnswered && isSelected && !choice.correct) style = 'bg-rose-500/20 border-rose-400 text-rose-100 shake-soft';

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => handleAnswer(choice, idx)}
                            className={`w-full text-left px-4 py-3.5 rounded-2xl border text-sm sm:text-base transition flex items-center gap-3 ${style}`}
                          >
                            <span className="w-6 h-6 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 text-xs font-bold flex items-center justify-center shrink-0">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{L(choice.text)}</span>
                          </button>
                        );
                      })}
                    </div>

                    {session.phase === 'answered' && session.lastChoice && (
                      <div className={`rounded-2xl p-4 sm:p-5 border space-y-3 ${
                        session.lastChoice.correct ? 'border-emerald-400/40 bg-emerald-950/30' : 'border-rose-400/40 bg-rose-950/25'
                      }`}>
                        <div className="flex items-start justify-between gap-3">
                          <div className={`font-semibold text-sm ${session.lastChoice.correct ? 'text-emerald-200' : 'text-rose-200'}`}>
                            {session.lastChoice.correct ? `✦ ${L(session.lastChoice.feedback)}` : L(session.lastChoice.feedback)}
                          </div>
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-black/30 text-amber-200">
                            {session.lastDeltaText}
                          </span>
                        </div>
                        {session.chapter.questions[session.qIndex].verse && (
                          <blockquote className="font-story italic text-base text-amber-200/95 border-l-2 border-amber-400/70 pl-3">
                            {L(session.chapter.questions[session.qIndex].verse)}
                          </blockquote>
                        )}
                        <button type="button" onClick={advanceTrial} className="gold-btn w-full py-3 rounded-xl font-display font-bold text-xs tracking-wider uppercase">
                          {t('continueNext')}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </article>
          </section>
        )}

        {/* RESULT */}
        {screen === 'result' && resultSummary && (
          <section className="mt-6">
            <div className="glass-card rounded-3xl p-6 sm:p-9 text-center max-w-xl mx-auto space-y-5">
              <div className="w-20 h-20 mx-auto rounded-full bg-amber-400/15 border-2 border-amber-400 flex items-center justify-center text-4xl">
                {resultSummary.chapter.reward.badge.emoji}
              </div>
              <div>
                <h2 className="font-display text-2xl text-amber-100 font-bold">
                  {resultSummary.wasDone ? t('chapterRevisited') : t('chapterDone')}
                </h2>
                <p className="font-story text-lg text-stone-300 mt-2">{L(resultSummary.chapter.reward.encouragement)}</p>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl bg-black/30 border border-amber-400/20 p-3">
                  <div className="text-xl font-bold text-amber-200">+{resultSummary.gainEclats} ✦</div>
                  <div className="text-[11px] uppercase tracking-wider text-stone-400">{t('sparksLabel')}</div>
                </div>
                <div className="rounded-2xl bg-black/30 border border-amber-400/20 p-3">
                  <div className="text-xl font-bold text-sky-300">+{resultSummary.gainXp}</div>
                  <div className="text-[11px] uppercase tracking-wider text-stone-400">XP</div>
                </div>
                <div className="rounded-2xl bg-black/30 border border-amber-400/20 p-3">
                  <div className="text-xl font-bold text-emerald-300">{resultSummary.accuracy}%</div>
                  <div className="text-[11px] uppercase tracking-wider text-stone-400">{t('accuracy')}</div>
                </div>
              </div>
              {resultSummary.earnedNewBadge && (
                <div className="rounded-2xl bg-amber-400/10 border border-amber-400/40 p-3.5 text-sm text-amber-200">
                  {resultSummary.chapter.reward.badge.emoji} {L(resultSummary.chapter.reward.badge.name)}
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button type="button" onClick={() => { tts.stop(); SFX.tap(); setScreen('map'); }} className="gold-btn flex-1 py-3.5 rounded-2xl font-display font-bold text-xs tracking-wider uppercase">
                  {t('continue')}
                </button>
                <button type="button" onClick={() => { tts.stop(); SFX.tap(); setScreen('badges'); }} className="flex-1 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-amber-400/25 font-display font-semibold text-xs tracking-wider uppercase text-amber-200">
                  {t('myBadges')}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* BADGES */}
        {screen === 'badges' && (
          <section className="mt-3 space-y-4">
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => { SFX.tap(); setScreen('home'); }} className="px-3.5 py-2 rounded-xl glass-card text-xs font-semibold text-amber-200 flex items-center gap-1.5">
                <ArrowLeft className="w-4 h-4" />
                <span>{t('backHome')}</span>
              </button>
              <h2 className="font-display text-lg sm:text-xl text-amber-200 font-bold">{t('collection')}</h2>
              <div className="w-20" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {allChapters.map((ch) => {
                const b = ch.reward.badge;
                const earned = state.sceaux.some((s) => s.id === b.id);
                return (
                  <div key={b.id} className={`glass-card rounded-2xl p-4 text-center space-y-2 transition ${earned ? 'border-amber-400/50' : 'opacity-40 grayscale'}`}>
                    <div className="text-4xl">{b.emoji}</div>
                    <div className="font-display text-xs font-bold text-amber-100">{earned ? L(b.name) : '???'}</div>
                    <div className="text-[11px] text-stone-400">{L(ch.name)}</div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* STUDIO */}
        {screen === 'editor' && (
          <section className="mt-3 space-y-4">
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => { SFX.tap(); setScreen('home'); }} className="px-3.5 py-2 rounded-xl glass-card text-xs font-semibold text-amber-200 flex items-center gap-1.5">
                <ArrowLeft className="w-4 h-4" />
                <span>{t('backHome')}</span>
              </button>
              <h2 className="font-display text-lg sm:text-xl text-amber-200 font-bold">{t('studio')}</h2>
              <div className="w-20" />
            </div>

            <div className="glass-card rounded-3xl p-5 space-y-4">
              <div className="flex gap-2 border-b border-amber-400/20 pb-3">
                <button type="button" onClick={() => setEditorTab('form')} className={`px-4 py-2 rounded-xl text-xs font-semibold border ${editorTab === 'form' ? 'bg-amber-400/20 text-amber-200 border-amber-400/40' : 'bg-white/5 text-stone-300 border-white/10'}`}>
                  {t('tabForm')}
                </button>
                <button type="button" onClick={() => { setJsonText(JSON.stringify(customChapters, null, 2)); setEditorTab('json'); }} className={`px-4 py-2 rounded-xl text-xs font-semibold border ${editorTab === 'json' ? 'bg-amber-400/20 text-amber-200 border-amber-400/40' : 'bg-white/5 text-stone-300 border-white/10'}`}>
                  {t('tabJson')}
                </button>
              </div>

              {editorTab === 'form' ? (
                <form onSubmit={handleAddCustomChapter} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs text-stone-300 mb-1">{t('formTitle')}</label>
                      <input type="text" required value={formState.title} onChange={(e) => setFormState({ ...formState, title: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-amber-400/25 text-sm text-stone-100" />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-300 mb-1">{t('formEmoji')}</label>
                      <input type="text" required maxLength={4} value={formState.emoji} onChange={(e) => setFormState({ ...formState, emoji: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-amber-400/25 text-sm text-stone-100" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-stone-300 mb-1">{t('formIntro')}</label>
                    <textarea rows={2} required value={formState.intro} onChange={(e) => setFormState({ ...formState, intro: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-amber-400/25 text-sm text-stone-100" />
                  </div>
                  <div className="rounded-2xl bg-black/25 border border-amber-400/15 p-3.5 space-y-2.5">
                    <div className="text-xs font-semibold text-amber-300">{t('formQuestionBlock')}</div>
                    <input type="text" required value={formState.question} onChange={(e) => setFormState({ ...formState, question: e.target.value })} placeholder="Question..." className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-amber-400/20 text-sm text-stone-100" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input type="text" required value={formState.correct} onChange={(e) => setFormState({ ...formState, correct: e.target.value })} placeholder="Bonne réponse" className="w-full px-3.5 py-2 rounded-xl bg-emerald-950/30 border border-emerald-400/30 text-sm text-stone-100" />
                      <input type="text" required value={formState.wrong1} onChange={(e) => setFormState({ ...formState, wrong1: e.target.value })} placeholder="Mauvaise réponse" className="w-full px-3.5 py-2 rounded-xl bg-rose-950/20 border border-rose-400/25 text-sm text-stone-100" />
                    </div>
                    <input type="text" value={formState.verse} onChange={(e) => setFormState({ ...formState, verse: e.target.value })} placeholder="Verset (optionnel)" className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-amber-400/20 text-sm text-stone-100" />
                  </div>
                  <button type="submit" className="gold-btn w-full py-3 rounded-xl font-display font-bold text-xs tracking-wider uppercase">{t('addChapterBtn')}</button>
                </form>
              ) : (
                <div className="space-y-3">
                  <textarea rows={10} value={jsonText} onChange={(e) => setJsonText(e.target.value)} className="w-full p-3.5 rounded-2xl bg-black/45 border border-amber-400/25 font-mono text-xs text-amber-100" />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          const parsed = JSON.parse(jsonText);
                          if (!Array.isArray(parsed)) throw new Error('Array expected');
                          setCustomChapters(parsed);
                          storage.set(CUSTOM_CHAPTERS_KEY, JSON.stringify(parsed));
                          notify(t('jsonSaved'));
                        } catch (err) {
                          notify('JSON invalide : ' + err.message);
                        }
                      }}
                      className="gold-btn flex-1 py-2.5 px-4 rounded-xl font-display font-bold text-xs uppercase"
                    >
                      {t('saveJson')}
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-amber-400/15 space-y-2">
                <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">{t('customListTitle')}</div>
                {customChapters.length === 0 ? (
                  <div className="text-xs text-stone-400 italic">{t('noCustom')}</div>
                ) : (
                  customChapters.map((ch, idx) => (
                    <div key={ch.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-black/30 border border-amber-400/15 text-sm">
                      <span className="truncate">{ch.emoji} {L(ch.name)}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = customChapters.filter((_, i) => i !== idx);
                          setCustomChapters(updated);
                          storage.set(CUSTOM_CHAPTERS_KEY, JSON.stringify(updated));
                        }}
                        className="text-xs text-rose-300 px-2 py-1 rounded-lg bg-rose-500/10"
                      >
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* PROFILE MODAL */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-md w-full p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg text-amber-200 font-bold">{t('companions')}</h3>
              <button type="button" onClick={() => setShowProfileModal(false)} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-stone-300">✕</button>
            </div>
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {profiles.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => switchProfile(p.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-2xl border text-left transition ${p.id === currentProfile.id ? 'bg-amber-400/15 border-amber-400/60' : 'bg-black/30 border-white/10'}`}
                >
                  <span className="text-2xl">{p.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-amber-100 truncate">{p.name}</div>
                    <div className="text-[11px] text-stone-400">{p.id === currentProfile.id ? t('activeProfile') : t('selectProfile')}</div>
                  </div>
                </button>
              ))}
            </div>
            <form onSubmit={handleCreateProfile} className="pt-3 border-t border-amber-400/20 space-y-3">
              <div className="text-xs font-semibold text-amber-300">{t('newCompanion')}</div>
              <div className="flex gap-2">
                <input type="text" required maxLength={24} value={newProfileName} onChange={(e) => setNewProfileName(e.target.value)} placeholder="Nom..." className="flex-1 px-3.5 py-2 rounded-xl bg-black/40 border border-amber-400/25 text-sm text-stone-100" />
                <button type="submit" className="gold-btn px-4 py-2 rounded-xl font-display font-bold text-xs">+</button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {AVATARS.map((a) => (
                  <button key={a} type="button" onClick={() => setSelectedAvatar(a)} className={`w-9 h-9 rounded-xl border flex items-center justify-center text-lg ${a === selectedAvatar ? 'bg-amber-400/25 border-amber-400' : 'bg-black/30 border-white/10'}`}>
                    {a}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PILGRIM CARD MODAL */}
      {showCardModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-md w-full p-6 space-y-4 relative border-2 border-amber-400/50">
            <button type="button" onClick={() => setShowCardModal(false)} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-stone-300">✕</button>
            <div className="text-center space-y-2">
              <div className="text-xs tracking-[0.25em] text-amber-400 uppercase font-display">✦ Carte du Pèlerin ✦</div>
              <div className="text-4xl">{currentProfile.avatar}</div>
              <h3 className="font-display text-xl text-amber-100 font-bold">{currentProfile.name}</h3>
              <div className="text-xs uppercase tracking-widest text-amber-300">{getRank(state.level)}</div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center bg-black/35 rounded-2xl p-3 border border-amber-400/20">
              <div><div className="font-bold text-amber-200">{state.level}</div><div className="text-[10px] text-stone-400 uppercase">{t('level')}</div></div>
              <div><div className="font-bold text-amber-200">{state.eclats}</div><div className="text-[10px] text-stone-400 uppercase">{t('sparks')}</div></div>
              <div><div className="font-bold text-emerald-300">{state.completed.length}/{allChapters.length}</div><div className="text-[10px] text-stone-400 uppercase">{t('chaptersLabel')}</div></div>
            </div>
            <div className="flex justify-center gap-2 flex-wrap text-2xl min-h-[32px]">
              {state.sceaux.length ? state.sceaux.map((s) => <span key={s.id} title={L(s.name)}>{s.emoji}</span>) : <span className="text-xs text-stone-400 italic">—</span>}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={copyPilgrimCard} className="gold-btn flex-1 py-3 rounded-xl font-display font-bold text-xs uppercase">{t('copyCard')}</button>
              {typeof navigator !== 'undefined' && navigator.share && (
                <button type="button" onClick={() => navigator.share({ title: 'Chroniques du Royaume', text: buildPilgrimText() }).catch(() => {})} className="px-4 py-3 rounded-xl bg-white/5 border border-amber-400/30 text-xs font-semibold text-amber-200">
                  {t('shareBtnLabel')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl glass-card border-amber-400/50 text-xs sm:text-sm font-medium text-amber-100 max-w-sm text-center">
          {toast}
        </div>
      )}
    </>
  );
}
