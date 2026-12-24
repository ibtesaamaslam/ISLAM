import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Atom,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FlaskConical,
  GraduationCap,
  Info,
  Leaf,
  Rocket,
  Search,
  ShieldAlert,
  Sparkles,
  Square,
  Stethoscope,
  Volume2,
  X,
} from 'lucide-react';
import {
  DISCOVER_CATEGORIES,
  DISCOVER_MODERN_TOPICS,
  type DiscoverCategory,
  type DiscoverModernTopic,
} from '../../data/discoverModernData';
import { playAiVoiceSequence, stopCurrentAiVoice } from '../../utils/aiVoice';

const BOOKMARKS_KEY = 'discover_modern_bookmarks_v1';

const CATEGORY_ICON_MAP: Record<
  Exclude<DiscoverCategory, 'All'>,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  'Space & Cosmos': Rocket,
  'Physics & Nature of Reality': Atom,
  'Earth & Environment': Leaf,
  'Human Body, Medicine & Cures': Stethoscope,
  'Mind & Psychology': Brain,
  'Technology & Machines': Cpu,
  'Golden Age & Muslim Scientists': GraduationCap,
  'Mysteries & Big Questions': Sparkles,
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
      const haystack = [
        topic.title,
        topic.titleUr,
        topic.category,
        topic.taglineEn,
        topic.taglineUr,
        topic.intro,
        topic.introUr,
        ...topic.layer1Science,
        ...topic.layer2Scriptures.map(
          s => `${s.arabic} ${s.translation} ${s.translationUr || ''} ${s.reference} ${s.grading || ''}`
        ),
        topic.layer2Note,
        ...topic.layer3Views.map(v => `${v.label} ${v.perspective}`),
        topic.reflectionPrompt,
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
    const segments: Array<{ text: string; lang: string }> = [
      { text: `${topic.titleUr}۔ ${topic.introUr}`, lang: 'ur-PK' },
    ];
    topic.layer2Scriptures.forEach(ref => {
      segments.push({ text: ref.arabic, lang: 'ar-SA' });
      if (ref.translationUr) {
        segments.push({ text: ref.translationUr, lang: 'ur-PK' });
      }
    });
    segments.push({
      text: 'مکمل سائنسی حقائق، قرآنی و حدیثی دلائل اور علمائے کرام کی آراء نیچے تین واضح حصوں میں دی گئی ہیں۔ ذاتی شرعی مسائل کے لیے ہمیشہ مستند عالمِ دین سے رجوع فرمائیں۔',
      lang: 'ur-PK',
    });
    playAiVoiceSequence(segments, {
      onEnd: () => setPlayingKey(null),
      onError: () => setPlayingKey(null),
    });
  };

  // DETAIL VIEW
  if (activeTopic) {
    const Icon = CATEGORY_ICON_MAP[activeTopic.category] || Atom;
    const isSaved = bookmarks.includes(activeTopic.id);
    const prevTopic = activeIndex > 0 ? DISCOVER_MODERN_TOPICS[activeIndex - 1] : null;
    const nextTopic =
      activeIndex >= 0 && activeIndex < DISCOVER_MODERN_TOPICS.length - 1
        ? DISCOVER_MODERN_TOPICS[activeIndex + 1]
        : null;

    return (
      <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 pb-32">
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-sky-200 shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={closeTopic}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm cursor-pointer transition-colors"
            >
              <ArrowLeft size={16} />
              <span>All Topics</span>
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

        <main className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
          {/* Header Banner */}
          <section className="bg-emerald-700 text-white rounded-3xl p-6 sm:p-8 border-4 border-yellow-300 shadow-[0_8px_0_rgba(0,0,0,0.14)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-12 h-12 rounded-2xl ${activeTopic.accentColor} border-2 border-white/80 flex items-center justify-center shadow-md`}
                >
                  <Icon size={24} className="text-white" />
                </div>
                <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 text-white">
                  {activeTopic.category}
                </span>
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
              <p className="font-nastaliq text-xl sm:text-2xl text-yellow-200 text-right mt-2" lang="ur">
                {activeTopic.titleUr}
              </p>
            </div>

            {/* Two-Box Intro: Urdu First, English Second */}
            <div className="space-y-3 pt-1">
              <div className="rounded-2xl bg-emerald-800/75 border border-yellow-200/40 p-4">
                <p className="font-nastaliq text-base sm:text-lg text-white text-right leading-[2.15]" dir="rtl" lang="ur">
                  {activeTopic.introUr}
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/25 p-4">
                <p className="text-sm sm:text-base text-emerald-50 font-semibold leading-relaxed">
                  {activeTopic.intro}
                </p>
              </div>
            </div>
          </section>

          {/* 3-Layer Guide Banner */}
          <div className="bg-white/95 rounded-2xl p-4 border-2 border-white shadow-sm flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700">
            <span className="inline-flex items-center gap-1.5 text-sky-800">
              <FlaskConical size={15} /> Layer 1: Scientific Facts
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-800">
              <BookOpen size={15} /> Layer 2: Quran &amp; Authentic Hadith
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-800">
              <ShieldAlert size={15} /> Layer 3: Scholarly Views &amp; Speculation
            </span>
          </div>

          {/* LAYER 1: Established Scientific / Contemporary Facts */}
          <section className="bg-white rounded-3xl p-6 sm:p-7 border-4 border-sky-200 shadow-[0_7px_0_rgba(14,165,233,0.16)]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
                <FlaskConical size={20} />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-sky-700">
                  Layer 1 · In-Depth Evidence
                </p>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Established Scientific &amp; Contemporary Facts
                </h2>
              </div>
            </div>
            <ul className="space-y-3">
              {activeTopic.layer1Science.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 bg-sky-50/80 border border-sky-100 rounded-2xl p-4 text-sm sm:text-base text-slate-800 font-semibold leading-relaxed"
                >
                  <span className="w-7 h-7 rounded-full bg-sky-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {i + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* LAYER 2: What the Quran & Authentic Hadith Actually Say */}
          <section className="bg-white rounded-3xl p-6 sm:p-7 border-4 border-emerald-200 shadow-[0_7px_0_rgba(16,185,129,0.16)]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <BookOpen size={20} />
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

            <div className="space-y-4">
              {activeTopic.layer2Scriptures.map((ref, i) => {
                const isQuran = ref.type === 'Quran';
                return (
                  <article
                    key={i}
                    className={`rounded-2xl p-5 border-2 space-y-3 ${
                      isQuran ? 'bg-blue-50/75 border-blue-200' : 'bg-emerald-50/75 border-emerald-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          isQuran ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {ref.type}
                      </span>
                      <span className="text-xs font-extrabold text-slate-700">
                        {ref.reference}
                        {ref.grading ? ` · ${ref.grading}` : ''}
                      </span>
                    </div>

                    <p
                      className="font-arabic text-2xl sm:text-3xl leading-[2.1] text-slate-900 text-right"
                      dir="rtl"
                      lang="ar"
                    >
                      {ref.arabic}
                    </p>

                    {ref.translationUr && (
                      <div className="rounded-xl bg-white/85 border border-emerald-200 p-3.5">
                        <p
                          className="font-nastaliq text-base sm:text-lg text-slate-900 text-right leading-[2.1]"
                          dir="rtl"
                          lang="ur"
                        >
                          {ref.translationUr}
                        </p>
                      </div>
                    )}

                    <div className="rounded-xl bg-white/85 border border-slate-200 p-3.5">
                      <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed italic">
                        &ldquo;{ref.translation}&rdquo;
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-2.5 text-sm font-semibold text-emerald-950 leading-relaxed">
              <Info size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <span>{activeTopic.layer2Note}</span>
            </div>
          </section>

          {/* LAYER 3: Classical & Contemporary Scholarly Views */}
          <section className="bg-white rounded-3xl p-6 sm:p-7 border-4 border-amber-200 shadow-[0_7px_0_rgba(245,158,11,0.16)]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                <ShieldAlert size={20} />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-amber-800">
                  Layer 3 · Interpretation &amp; Humility
                </p>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Classical &amp; Contemporary Scholarly Views
                </h2>
              </div>
            </div>

            <div className="space-y-3.5">
              {activeTopic.layer3Views.map((view, i) => (
                <div
                  key={i}
                  className={`rounded-2xl p-5 border-2 ${
                    view.isSpeculation
                      ? 'bg-amber-50 border-amber-400 border-dashed'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-base font-black text-slate-900">{view.label}</h3>
                    {view.isSpeculation && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-200 text-amber-950 text-[11px] font-black uppercase tracking-wide">
                        <ShieldAlert size={12} /> Speculation · Not an Islamic Ruling
                      </span>
                    )}
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed">
                    {view.perspective}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Reflection Prompt */}
          <section className="bg-purple-600 text-white rounded-3xl p-6 border-4 border-white shadow-[0_7px_0_rgba(0,0,0,0.12)]">
            <p className="text-xs font-black uppercase tracking-wider text-purple-200 mb-1">
              Pause &amp; Reflect
            </p>
            <p className="text-base sm:text-lg font-extrabold leading-relaxed">
              {activeTopic.reflectionPrompt}
            </p>
          </section>

          {/* Scholar Reminder */}
          <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border-2 border-amber-300 text-slate-800 flex items-start gap-3 shadow-sm">
            <Info size={20} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1.5 flex-1">
              <p className="font-nastaliq text-sm sm:text-base text-slate-800 text-right leading-[2]" dir="rtl" lang="ur">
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
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    Previous Topic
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
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    Next Topic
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
          <p className="font-nastaliq text-xl sm:text-2xl text-yellow-200 text-right mb-3" lang="ur">
            اسلام، سائنس اور جدید دنیا — حقائق، وحی اور علمی اعتدال
          </p>
          <p className="text-sm sm:text-base font-semibold text-indigo-100 max-w-3xl leading-relaxed">
            Explore space, physics, Earth, medicine, psychology, technology, Muslim scientists, and big questions — every topic clearly separates verified scientific facts, authentic Quran and Hadith, and scholarly opinions from speculation.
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
              const Icon = CATEGORY_ICON_MAP[topic.category] || Atom;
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
                    <p className="font-nastaliq text-base text-slate-700 text-right mb-2" lang="ur">
                      {topic.titleUr}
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
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Scholar Consultation Footer */}
        <div className="mt-8 bg-white/95 rounded-2xl p-4 sm:p-5 border-2 border-amber-300 text-slate-800 flex items-start gap-3 shadow-sm">
          <Info size={20} className="text-amber-600 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm font-bold leading-relaxed">
            Every topic separates verified scientific knowledge, authentic revelation, and scholarly opinion — labeling speculative ideas explicitly so they are never confused with Islamic rulings. Consult a qualified scholar for personal religious guidance.
          </p>
        </div>
      </div>
    </div>
  );
}
