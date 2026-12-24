import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  Atom,
  Bird,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Bot,
  Brain,
  ChevronLeft,
  ChevronRight,
  CloudLightning,
  CloudMoon,
  Cog,
  Compass,
  Cpu,
  Dna,
  Eye,
  Flame,
  FlaskConical,
  Globe2,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  HelpCircle,
  Hexagon,
  Hourglass,
  Infinity as InfinityIcon,
  Info,
  Layers,
  Leaf,
  Library,
  Link2,
  MoonStar,
  Mountain,
  Orbit,
  Radio,
  Rocket,
  Scale,
  Search,
  Share2,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Square,
  Star,
  Stethoscope,
  SunMedium,
  Syringe,
  Telescope,
  ThermometerSun,
  Volume2,
  Waves,
  X,
  Zap,
} from 'lucide-react';
import {
  DISCOVER_CATEGORIES,
  DISCOVER_MODERN_TOPICS,
  type DiscoverCategory,
  type DiscoverModernTopic,
} from '../../data/discoverModernData';
import { getDiscoverUrdu } from '../../data/discoverUrduData';
import { playAiVoiceSequence, stopCurrentAiVoice } from '../../utils/aiVoice';

const BOOKMARKS_KEY = 'discover_modern_bookmarks_v1';

type IconComp = React.ComponentType<{ size?: number; className?: string }>;

/** Every single one of the 42 Discover topics has its own unique sign/icon. */
const TOPIC_ICON_MAP: Record<string, IconComp> = {
  'big-bang-expansion': Orbit,
  'stars-supernovae-black-holes': Star,
  'sun-solar-system-moon-tides': SunMedium,
  'planets-asteroids-comets-meteors': Globe2,
  'galaxies-dark-matter-energy': Sparkles,
  'seven-heavens-cosmology': Layers,
  'multiverse-seven-earths': InfinityIcon,
  'exoplanets-habitable-zone': Telescope,
  'aliens-extraterrestrial-life': Radio,
  'space-travel-isra-miraj': Rocket,
  'time-relativity-dilation': Hourglass,
  'quantum-physics-uncertainty': Atom,
  'atoms-matter-dharrah': Hexagon,
  'light-energy-gravity-forces': Zap,
  'origins-life-evolution-debate': Dna,
  'water-mountains-iron-signs': Mountain,
  'earth-layers-tectonics-pegs': Compass,
  'oceans-rain-cycle-deep-seas': Waves,
  'climate-pollution-khilafah': ThermometerSun,
  'biodiversity-animal-rights': Bird,
  'natural-disasters-earthquakes-floods': CloudLightning,
  'embryology-brain-heart-dna': HeartPulse,
  'immune-sleep-nutrition-fasting': MoonStar,
  'prophetic-medicine-evidence': Leaf,
  'modern-medicine-bioethics-fiqh': Syringe,
  'muslim-medical-pioneers': Stethoscope,
  'brain-memory-habits-emotions': Brain,
  'anxiety-depression-coping': HeartHandshake,
  'mindfulness-vs-muraqabah': Eye,
  'nafs-three-stages': Flame,
  'social-psychology-addiction-screens': Smartphone,
  'artificial-intelligence-ethics': Bot,
  'robotics-automation-future-work': Cog,
  'internet-social-media-digital-ethics': Share2,
  'blockchain-crypto-islamic-finance': Link2,
  'quantum-biotech-nanotech-energy': Cpu,
  'transhumanism-bci-ethics': Activity,
  'golden-age-pioneers': GraduationCap,
  'faith-science-islamic-history': Library,
  'jinn-unseen-dreams-afterlife': CloudMoon,
  'why-universe-consciousness-qadar': HelpCircle,
  'science-vs-religion-myths': Scale,
};

const CATEGORY_URDU_MAP: Record<DiscoverCategory, string> = {
  All: 'تمام موضوعات',
  'Space & Cosmos': 'خلا اور کائنات',
  'Physics & Nature of Reality': 'طبیعیات اور حقیقت',
  'Earth & Environment': 'زمین اور ماحولیات',
  'Human Body, Medicine & Cures': 'انسانی جسم اور طب',
  'Mind & Psychology': 'ذہن اور نفسیات',
  'Technology & Machines': 'ٹیکنالوجی اور مشینیں',
  'Golden Age & Muslim Scientists': 'سنہری دور اور مسلم سائنسدان',
  'Mysteries & Big Questions': 'اسرار اور بڑے سوالات',
};

function readBookmarks(): string[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function DiscoverIslam() {
  const [selectedCategory, setSelectedCategory] = useState<DiscoverCategory>('All');
  const [query, setQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>(() => readBookmarks());
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  useEffect(() => {
    return () => {
      stopCurrentAiVoice();
    };
  }, []);

  const toggleBookmark = (id: string) => {
    setBookmarks(prev => (prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]));
  };

  const stopAudio = () => {
    stopCurrentAiVoice();
    setPlayingKey(null);
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: DISCOVER_MODERN_TOPICS.length };
    DISCOVER_MODERN_TOPICS.forEach(t => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISCOVER_MODERN_TOPICS.filter(topic => {
      if (showSavedOnly && !bookmarks.includes(topic.id)) return false;
      if (selectedCategory !== 'All' && topic.category !== selectedCategory) return false;
      if (!q) return true;
      const ur = getDiscoverUrdu(topic.id);
      const haystack = [
        topic.title,
        topic.titleUr,
        topic.category,
        CATEGORY_URDU_MAP[topic.category],
        topic.taglineEn,
        topic.taglineUr,
        topic.intro,
        topic.introUr,
        ...topic.layer1Science,
        ...(ur?.layer1ScienceUr || []),
        ...topic.layer2Scriptures.map(
          s => `${s.arabic} ${s.translation} ${s.translationUr || ''} ${s.reference} ${s.grading || ''}`
        ),
        topic.layer2Note,
        ur?.layer2NoteUr || '',
        ...topic.layer3Views.map(v => `${v.label} ${v.perspective}`),
        ...(ur?.layer3ViewsUr.map(v => `${v.labelUr} ${v.perspectiveUr}`) || []),
        topic.reflectionPrompt,
        ur?.reflectionPromptUr || '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedCategory, showSavedOnly, bookmarks]);

  const activeIndex = useMemo(
    () => (selectedTopicId ? DISCOVER_MODERN_TOPICS.findIndex(t => t.id === selectedTopicId) : -1),
    [selectedTopicId]
  );
  const activeTopic = activeIndex >= 0 ? DISCOVER_MODERN_TOPICS[activeIndex] : null;

  const openTopic = (id: string) => {
    stopAudio();
    setSelectedTopicId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeTopic = () => {
    stopAudio();
    setSelectedTopicId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const playTopicEnglish = (topic: DiscoverModernTopic) => {
    const key = `${topic.id}-en`;
    if (playingKey === key) {
      stopAudio();
      return;
    }
    stopAudio();
    setPlayingKey(key);
    const segments: Array<{ text: string; lang: string }> = [
      { text: `${topic.title}. ${topic.intro}`, lang: 'en-GB' },
      {
        text: `Layer one. Established scientific and contemporary facts. ${topic.layer1Science.join(' ')}`,
        lang: 'en-GB',
      },
    ];
    topic.layer2Scriptures.forEach(ref => {
      segments.push({ text: ref.arabic, lang: 'ar-SA' });
      segments.push({
        text: `${ref.translation}. Reference: ${ref.reference}.${ref.grading ? ` Grading: ${ref.grading}.` : ''}`,
        lang: 'en-GB',
      });
    });
    segments.push({
      text: `Layer three. Classical and contemporary scholarly views. ${topic.layer3Views
        .map(v => `${v.isSpeculation ? 'Speculation, not an Islamic ruling: ' : ''}${v.label}. ${v.perspective}`)
        .join(' ')}`,
      lang: 'en-GB',
    });
    playAiVoiceSequence(segments, {
      onEnd: () => setPlayingKey(null),
      onError: () => setPlayingKey(null),
    });
  };

  const playTopicUrdu = (topic: DiscoverModernTopic) => {
    const key = `${topic.id}-ur`;
    if (playingKey === key) {
      stopAudio();
      return;
    }
    stopAudio();
    setPlayingKey(key);
    const ur = getDiscoverUrdu(topic.id);
    const segments: Array<{ text: string; lang: string }> = [
      { text: `${topic.titleUr}۔ ${topic.introUr}`, lang: 'ur-PK' },
    ];
    if (ur?.layer1ScienceUr?.length) {
      segments.push({
        text: `حصہ اول۔ مصدقہ سائنسی اور معاصر حقائق۔ ${ur.layer1ScienceUr.join(' ')}`,
        lang: 'ur-PK',
      });
    }
    topic.layer2Scriptures.forEach(ref => {
      segments.push({ text: ref.arabic, lang: 'ar-SA' });
      if (ref.translationUr) {
        segments.push({ text: ref.translationUr, lang: 'ur-PK' });
      }
    });
    if (ur?.layer3ViewsUr?.length) {
      segments.push({
        text: `حصہ سوم۔ علمائے کرام کی آراء۔ ${ur.layer3ViewsUr
          .map(v => `${v.labelUr}۔ ${v.perspectiveUr}`)
          .join(' ')}`,
        lang: 'ur-PK',
      });
    }
    playAiVoiceSequence(segments, {
      onEnd: () => setPlayingKey(null),
      onError: () => setPlayingKey(null),
    });
  };

  // DETAIL VIEW
  if (activeTopic) {
    const Icon = TOPIC_ICON_MAP[activeTopic.id] || Atom;
    const isSaved = bookmarks.includes(activeTopic.id);
    const urData = getDiscoverUrdu(activeTopic.id);
    const prevTopic = activeIndex > 0 ? DISCOVER_MODERN_TOPICS[activeIndex - 1] : null;
    const nextTopic =
      activeIndex >= 0 && activeIndex < DISCOVER_MODERN_TOPICS.length - 1
        ? DISCOVER_MODERN_TOPICS[activeIndex + 1]
        : null;

    return (
      <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 pb-32">
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-sky-200 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={closeTopic}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm cursor-pointer transition-colors"
            >
              <ArrowLeft size={16} />
              <span>All Topics</span>
              <span className="font-nastaliq text-sm text-slate-600 hidden sm:inline" lang="ur">
                تمام موضوعات
              </span>
            </button>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block text-xs font-black text-slate-500 tabular-nums">
                {activeIndex + 1} / {DISCOVER_MODERN_TOPICS.length}
              </span>
              <button
                type="button"
                onClick={() => toggleBookmark(activeTopic.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-black border-2 transition-all cursor-pointer ${
                  isSaved
                    ? 'bg-rose-500 border-rose-600 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-rose-50'
                }`}
              >
                {isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>
        </div>

        <main className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
          {/* Header Banner */}
          <section className="bg-emerald-700 text-white rounded-3xl p-6 sm:p-8 border-4 border-yellow-300 shadow-[0_8px_0_rgba(0,0,0,0.14)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 flex-wrap">
                <div
                  className={`w-14 h-14 rounded-2xl ${activeTopic.accentColor} border-2 border-white/80 flex items-center justify-center shadow-md`}
                >
                  <Icon size={28} className="text-white" />
                </div>
                <div className="space-y-0.5">
                  <span className="inline-block text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 text-white">
                    {activeTopic.category}
                  </span>
                  <div className="font-nastaliq text-base text-yellow-200 px-1" lang="ur">
                    {CATEGORY_URDU_MAP[activeTopic.category]}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => playTopicUrdu(activeTopic)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black cursor-pointer transition-all shadow-sm ${
                    playingKey === `${activeTopic.id}-ur`
                      ? 'bg-yellow-300 text-slate-900'
                      : 'bg-white text-emerald-900 hover:bg-amber-50'
                  }`}
                >
                  {playingKey === `${activeTopic.id}-ur` ? (
                    <Square size={13} fill="currentColor" />
                  ) : (
                    <Volume2 size={14} />
                  )}
                  <span>{playingKey === `${activeTopic.id}-ur` ? 'Stop Urdu' : 'Play Urdu'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => playTopicEnglish(activeTopic)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-black cursor-pointer transition-all shadow-sm ${
                    playingKey === `${activeTopic.id}-en`
                      ? 'bg-yellow-300 text-slate-900'
                      : 'bg-emerald-900/60 text-white border border-white/40 hover:bg-emerald-900/80'
                  }`}
                >
                  {playingKey === `${activeTopic.id}-en` ? (
                    <Square size={13} fill="currentColor" />
                  ) : (
                    <Volume2 size={14} />
                  )}
                  <span>{playingKey === `${activeTopic.id}-en` ? 'Stop English' : 'Play English'}</span>
                </button>
              </div>
            </div>

            <div>
              <h1 className="text-2xl sm:text-4xl font-black leading-tight">{activeTopic.title}</h1>
              <p className="font-nastaliq text-2xl sm:text-3xl text-yellow-200 text-right mt-2 leading-[2]" dir="rtl" lang="ur">
                {activeTopic.titleUr}
              </p>
            </div>

            {/* Two-Box Intro: Urdu First, English Second */}
            <div className="space-y-3 pt-1">
              <div className="rounded-2xl bg-emerald-800/80 border border-yellow-200/45 p-5">
                <p className="font-nastaliq text-lg sm:text-xl text-white text-right leading-[2.25]" dir="rtl" lang="ur">
                  {activeTopic.introUr}
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/25 p-5">
                <p className="text-sm sm:text-base text-emerald-50 font-semibold leading-relaxed">
                  {activeTopic.intro}
                </p>
              </div>
            </div>
          </section>

          {/* 3-Layer Guide Banner */}
          <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border-2 border-white shadow-sm grid sm:grid-cols-3 gap-3 text-xs sm:text-sm font-bold text-slate-700">
            <div className="flex items-center gap-2 text-sky-900 bg-sky-50 rounded-xl p-3 border border-sky-100">
              <FlaskConical size={18} className="shrink-0" />
              <div>
                <div>Layer 1: Scientific Facts</div>
                <div className="font-nastaliq text-sm text-sky-800" lang="ur">مصدقہ سائنسی حقائق</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-emerald-900 bg-emerald-50 rounded-xl p-3 border border-emerald-100">
              <BookOpen size={18} className="shrink-0" />
              <div>
                <div>Layer 2: Quran &amp; Hadith</div>
                <div className="font-nastaliq text-sm text-emerald-800" lang="ur">قرآن و صحیح حدیث</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-amber-900 bg-amber-50 rounded-xl p-3 border border-amber-100">
              <ShieldAlert size={18} className="shrink-0" />
              <div>
                <div>Layer 3: Scholarly Views</div>
                <div className="font-nastaliq text-sm text-amber-800" lang="ur">علمائے کرام کی آراء</div>
              </div>
            </div>
          </div>

          {/* LAYER 1: Established Scientific / Contemporary Facts (URDU + ENGLISH, Bigger Boxes) */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-sky-200 shadow-[0_7px_0_rgba(14,165,233,0.16)] space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0">
                  <FlaskConical size={24} />
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-wider text-sky-700">
                    Layer 1 · In-Depth Research Evidence
                  </p>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    Established Scientific &amp; Contemporary Facts
                  </h2>
                </div>
              </div>
              <span className="font-nastaliq text-lg sm:text-xl text-sky-900 bg-sky-50 px-4 py-1.5 rounded-2xl border border-sky-200" lang="ur">
                مصدقہ سائنسی اور معاصر تحقیقی حقائق
              </span>
            </div>

            <ul className="space-y-4">
              {activeTopic.layer1Science.map((point, i) => {
                const pointUr = urData?.layer1ScienceUr?.[i];
                return (
                  <li
                    key={i}
                    className="rounded-2xl bg-sky-50/85 border-2 border-sky-200 p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-9 h-9 rounded-full bg-sky-600 text-white font-black text-sm flex items-center justify-center shrink-0 tabular-nums shadow-sm">
                        {i + 1}
                      </span>
                      <span className="font-nastaliq text-sm text-sky-800 bg-white px-3 py-0.5 rounded-full border border-sky-200" lang="ur">
                        تحقیقی نکتہ {i + 1}
                      </span>
                    </div>

                    {pointUr && (
                      <div className="rounded-xl bg-white/90 border border-sky-200 p-4">
                        <p
                          className="font-nastaliq text-lg sm:text-xl text-slate-900 text-right leading-[2.3]"
                          dir="rtl"
                          lang="ur"
                        >
                          {pointUr}
                        </p>
                      </div>
                    )}

                    <p className="text-sm sm:text-base text-slate-800 font-semibold leading-relaxed pl-1">
                      {point}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* LAYER 2: What the Quran & Authentic Hadith Actually Say */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-emerald-200 shadow-[0_7px_0_rgba(16,185,129,0.16)] space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <BookOpen size={24} />
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-wider text-emerald-700">
                    Layer 2 · Primary Revelation
                  </p>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    What Quran &amp; Authentic Hadith Actually Say
                  </h2>
                </div>
              </div>
              <span className="font-nastaliq text-lg sm:text-xl text-emerald-900 bg-emerald-50 px-4 py-1.5 rounded-2xl border border-emerald-200" lang="ur">
                قرآن و صحیح حدیث کے اصل دلائل
              </span>
            </div>

            <div className="space-y-4">
              {activeTopic.layer2Scriptures.map((ref, i) => {
                const isQuran = ref.type === 'Quran';
                return (
                  <article
                    key={i}
                    className={`rounded-2xl p-5 sm:p-6 border-2 space-y-3.5 ${
                      isQuran ? 'bg-blue-50/80 border-blue-200' : 'bg-emerald-50/80 border-emerald-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full ${
                          isQuran ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {isQuran ? 'Quran · قرآن' : 'Hadith · حدیث'}
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold text-slate-700">
                        {ref.reference}
                        {ref.grading ? ` · ${ref.grading}` : ''}
                      </span>
                    </div>

                    <p
                      className="font-arabic text-2xl sm:text-3xl leading-[2.2] text-slate-900 text-right"
                      dir="rtl"
                      lang="ar"
                    >
                      {ref.arabic}
                    </p>

                    {ref.translationUr && (
                      <div className="rounded-xl bg-white/95 border border-emerald-200 p-4">
                        <p
                          className="font-nastaliq text-lg sm:text-xl text-slate-900 text-right leading-[2.25]"
                          dir="rtl"
                          lang="ur"
                        >
                          {ref.translationUr}
                        </p>
                      </div>
                    )}

                    <div className="rounded-xl bg-white/90 border border-slate-200 p-4">
                      <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed italic">
                        &ldquo;{ref.translation}&rdquo;
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-start gap-2.5">
                <Info size={20} className="text-emerald-700 shrink-0 mt-1" />
                <div className="flex-1 space-y-2.5">
                  {urData?.layer2NoteUr && (
                    <p
                      className="font-nastaliq text-base sm:text-lg text-emerald-950 text-right leading-[2.25]"
                      dir="rtl"
                      lang="ur"
                    >
                      {urData.layer2NoteUr}
                    </p>
                  )}
                  <p className="text-sm sm:text-base font-semibold text-emerald-950 leading-relaxed">
                    {activeTopic.layer2Note}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* LAYER 3: Classical & Contemporary Scholarly Views (URDU + ENGLISH, Bigger Boxes) */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-200 shadow-[0_7px_0_rgba(245,158,11,0.16)] space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                  <ShieldAlert size={24} />
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-wider text-amber-800">
                    Layer 3 · Interpretation &amp; Research Humility
                  </p>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    Classical &amp; Contemporary Scholarly Views
                  </h2>
                </div>
              </div>
              <span className="font-nastaliq text-lg sm:text-xl text-amber-950 bg-amber-50 px-4 py-1.5 rounded-2xl border border-amber-200" lang="ur">
                کلاسیکی اور معاصر علما کی تحقیقی آراء
              </span>
            </div>

            <div className="space-y-4">
              {activeTopic.layer3Views.map((view, i) => {
                const viewUr = urData?.layer3ViewsUr?.[i];
                return (
                  <div
                    key={i}
                    className={`rounded-2xl p-5 sm:p-6 border-2 space-y-3 ${
                      view.isSpeculation
                        ? 'bg-amber-50 border-amber-400 border-dashed'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base sm:text-lg font-black text-slate-900">{view.label}</h3>
                      {view.isSpeculation && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-200 text-amber-950 text-xs font-black uppercase tracking-wide">
                          <ShieldAlert size={13} />
                          <span>Speculation · Not a Ruling</span>
                          <span className="font-nastaliq text-sm normal-case" lang="ur">
                            (قیاس آرائی)
                          </span>
                        </span>
                      )}
                    </div>

                    {viewUr && (
                      <div className="rounded-xl bg-white/95 border border-amber-200 p-4 space-y-1.5">
                        <p
                          className="font-nastaliq text-lg font-bold text-amber-950 text-right leading-[2]"
                          dir="rtl"
                          lang="ur"
                        >
                          {viewUr.labelUr}
                        </p>
                        <p
                          className="font-nastaliq text-base sm:text-lg text-slate-900 text-right leading-[2.25]"
                          dir="rtl"
                          lang="ur"
                        >
                          {viewUr.perspectiveUr}
                        </p>
                      </div>
                    )}

                    <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed pl-1">
                      {view.perspective}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Reflection Prompt */}
          <section className="bg-purple-700 text-white rounded-3xl p-6 sm:p-7 border-4 border-white shadow-[0_7px_0_rgba(0,0,0,0.12)] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-black uppercase tracking-wider text-purple-200">
                Pause &amp; Reflect
              </p>
              <span className="font-nastaliq text-base text-yellow-200" lang="ur">
                غور و فکر کا لمحہ
              </span>
            </div>
            {urData?.reflectionPromptUr && (
              <p
                className="font-nastaliq text-xl sm:text-2xl text-white text-right leading-[2.2]"
                dir="rtl"
                lang="ur"
              >
                {urData.reflectionPromptUr}
              </p>
            )}
            <p className="text-base sm:text-lg font-extrabold leading-relaxed text-purple-100">
              {activeTopic.reflectionPrompt}
            </p>
          </section>

          {/* Scholar Reminder */}
          <div className="bg-white/95 rounded-2xl p-5 sm:p-6 border-2 border-amber-300 text-slate-800 flex items-start gap-3 shadow-sm">
            <Info size={22} className="text-amber-600 shrink-0 mt-1" />
            <div className="space-y-2 flex-1">
              <p
                className="font-nastaliq text-base sm:text-lg text-slate-900 text-right leading-[2.2]"
                dir="rtl"
                lang="ur"
              >
                یاد دہانی: یہ رہنمائی صرف تعلیم و آگہی کے لیے ہے؛ ذاتی شرعی مسائل کے لیے ہمیشہ کسی مستند عالمِ دین سے رجوع فرمائیں۔
              </p>
              <p className="text-xs sm:text-sm font-bold leading-relaxed text-slate-700">
                Reminder: This guide is for curiosity and education. Always consult a qualified, trustworthy Islamic scholar for personal religious rulings (fatwas) and relevant specialists for medical or financial decisions.
              </p>
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            {prevTopic ? (
              <button
                type="button"
                onClick={() => openTopic(prevTopic.id)}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.1)] hover:-translate-y-0.5 transition-all text-left cursor-pointer"
              >
                <ChevronLeft size={22} className="text-emerald-700 shrink-0" />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    Previous Topic · پچھلا موضوع
                  </span>
                  <span className="text-sm font-black text-slate-900 truncate block">
                    {prevTopic.title}
                  </span>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextTopic && (
              <button
                type="button"
                onClick={() => openTopic(nextTopic.id)}
                className="flex items-center justify-end gap-3 p-4 rounded-2xl bg-white border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.1)] hover:-translate-y-0.5 transition-all text-right cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    Next Topic · اگلا موضوع
                  </span>
                  <span className="text-sm font-black text-slate-900 truncate block">
                    {nextTopic.title}
                  </span>
                </div>
                <ChevronRight size={22} className="text-emerald-700 shrink-0" />
              </button>
            )}
          </div>
        </main>
      </div>
    );
  }

  // GRID VIEW
  return (
    <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 text-slate-800 font-black text-xs sm:text-sm shadow-[0_4px_0_rgba(0,0,0,0.1)] border-2 border-white hover:bg-amber-50 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Home</span>
            <span className="font-nastaliq text-sm text-slate-600" lang="ur">ہوم</span>
          </Link>

          <span className="px-4 py-2 rounded-full bg-white/90 border-2 border-white text-xs font-black text-indigo-900 shadow-sm tabular-nums">
            {DISCOVER_CATEGORIES.length - 1} Categories · {DISCOVER_MODERN_TOPICS.length} In-Depth Topics
          </span>
        </div>

        {/* Hero Banner */}
        <div className="bg-indigo-700 text-white rounded-3xl p-6 sm:p-8 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.12)] mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-yellow-200 text-xs font-black uppercase tracking-wider mb-3">
            <Atom size={14} /> Islam &amp; the Modern World
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-2">Discover</h1>
          <p className="font-nastaliq text-2xl sm:text-3xl text-yellow-200 text-right mb-3" dir="rtl" lang="ur">
            اسلام، سائنس اور جدید دنیا — حقائق، وحی اور علمی اعتدال
          </p>
          <p className="text-sm sm:text-base font-semibold text-indigo-100 max-w-3xl leading-relaxed">
            Explore space, physics, Earth, medicine, psychology, technology, Muslim scientists, and big questions — every topic clearly separates verified scientific facts, authentic Quran and Hadith, and scholarly opinions from speculation in both Urdu and English.
          </p>
        </div>

        {/* Search + Category Controls */}
        <div className="bg-white/95 rounded-3xl p-4 sm:p-5 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search any topic, scientist, Quran verse, Urdu word, or modern issue..."
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-bold text-slate-800"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowSavedOnly(prev => !prev)}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black border-2 transition-all cursor-pointer shrink-0 ${
                showSavedOnly
                  ? 'bg-rose-500 border-rose-600 text-white shadow-sm'
                  : 'bg-rose-50 border-rose-200 text-rose-800 hover:bg-rose-100'
              }`}
            >
              <Bookmark size={16} />
              <span>Saved ({bookmarks.length})</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {DISCOVER_CATEGORIES.map(cat => {
              const count = categoryCounts[cat] || 0;
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-black transition-all cursor-pointer border-2 inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] tabular-nums ${
                      isSelected ? 'bg-white/25 text-white' : 'bg-slate-200/80 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        {filteredTopics.length === 0 ? (
          <div className="bg-white/95 rounded-3xl p-10 text-center border-4 border-white shadow-sm">
            <p className="text-lg font-black text-slate-800 mb-2">No topics matched your filter.</p>
            <p className="font-nastaliq text-lg text-slate-600 mb-4" lang="ur">
              کوئی موضوع نہیں ملا، براہِ کرم فلٹر صاف کریں۔
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
                setShowSavedOnly(false);
              }}
              className="px-5 py-2.5 rounded-full bg-indigo-600 text-white text-xs font-black cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTopics.map(topic => {
              const Icon = TOPIC_ICON_MAP[topic.id] || Atom;
              const isSaved = bookmarks.includes(topic.id);
              return (
                <article
                  key={topic.id}
                  className="bg-white rounded-3xl border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all flex flex-col overflow-hidden"
                >
                  <div className={`p-5 ${topic.cardBg} border-b-2 flex-1`}>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div
                        className={`w-12 h-12 rounded-2xl ${topic.accentColor} text-white flex items-center justify-center shadow-[0_4px_0_rgba(0,0,0,0.18)] shrink-0`}
                      >
                        <Icon size={24} />
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(topic.id)}
                        aria-label={isSaved ? 'Remove bookmark' : 'Save topic'}
                        className={`p-2 rounded-xl border-2 cursor-pointer transition-colors ${
                          isSaved
                            ? 'bg-rose-500 border-rose-600 text-white'
                            : 'bg-white/90 border-white text-slate-500 hover:text-rose-600'
                        }`}
                      >
                        {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                      </button>
                    </div>

                    <span
                      className={`inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 ${topic.badgeClass}`}
                    >
                      {topic.category}
                    </span>
                    <h2 className="text-xl font-black text-slate-900 leading-snug mb-1">
                      {topic.title}
                    </h2>
                    <p className="font-nastaliq text-lg text-slate-800 text-right mb-2 leading-[1.9]" dir="rtl" lang="ur">
                      {topic.titleUr}
                    </p>
                    <p className="font-nastaliq text-sm text-slate-700 text-right mb-2 leading-[1.9]" dir="rtl" lang="ur">
                      {topic.taglineUr}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
                      {topic.taglineEn}
                    </p>
                  </div>

                  <div className="p-4 bg-white flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-slate-500">
                      3 Layers · {topic.layer2Scriptures.length} Refs
                    </span>
                    <button
                      type="button"
                      onClick={() => openTopic(topic.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black cursor-pointer transition-colors"
                    >
                      <span>Explore</span>
                      <span className="font-nastaliq text-xs" lang="ur">پڑھیں</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Scholar Consultation Footer */}
        <div className="mt-8 bg-white/95 rounded-2xl p-5 border-2 border-amber-300 text-slate-800 flex items-start gap-3 shadow-sm">
          <Info size={20} className="text-amber-600 shrink-0 mt-1" />
          <div className="space-y-1.5 flex-1">
            <p className="font-nastaliq text-base text-slate-900 text-right leading-[2]" dir="rtl" lang="ur">
              ہر موضوع میں مصدقہ سائنس، قرآن و صحیح حدیث اور علمائے کرام کی آراء کو الگ الگ واضح کیا گیا ہے؛ ذاتی دینی رہنمائی کے لیے مستند عالمِ دین سے رجوع فرمائیں۔
            </p>
            <p className="text-xs sm:text-sm font-bold leading-relaxed text-slate-700">
              Every topic separates verified scientific knowledge, authentic revelation, and scholarly opinion — labeling speculative ideas explicitly so they are never confused with Islamic rulings. Consult a qualified scholar for personal religious guidance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
