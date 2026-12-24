import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  ListChecks,
  Scale,
  Search,
  ShieldAlert,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  PRACTICE_CATEGORIES,
  PRACTICE_GUIDES,
  type PracticeCategory,
  type PracticeGuide,
} from '../../data/practiceGuidesData';
import PracticeStepDiagram from '../../components/PracticeStepDiagram';
import { playAiVoiceSequence, stopCurrentAiVoice } from '../../utils/aiVoice';

function readChecklist(guideId: string): number[] {
  try {
    const raw = localStorage.getItem(`practice_checklist_${guideId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((n): n is number => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export default function PracticeHub() {
  const [selectedCategory, setSelectedCategory] = useState<PracticeCategory>('All');
  const [query, setQuery] = useState('');
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [checkedMap, setCheckedMap] = useState<Record<string, number[]>>(() => {
    const initial: Record<string, number[]> = {};
    PRACTICE_GUIDES.forEach(g => {
      initial[g.id] = readChecklist(g.id);
    });
    return initial;
  });

  useEffect(() => {
    return () => {
      stopCurrentAiVoice();
    };
  }, []);

  const stopAudio = () => {
    stopCurrentAiVoice();
    setPlayingKey(null);
  };

  const toggleCheck = (guideId: string, idx: number) => {
    setCheckedMap(prev => {
      const current = prev[guideId] || [];
      const next = current.includes(idx) ? current.filter(i => i !== idx) : [...current, idx];
      try {
        localStorage.setItem(`practice_checklist_${guideId}`, JSON.stringify(next));
      } catch {}
      return { ...prev, [guideId]: next };
    });
  };

  const resetChecklist = (guideId: string) => {
    setCheckedMap(prev => ({ ...prev, [guideId]: [] }));
    try {
      localStorage.removeItem(`practice_checklist_${guideId}`);
    } catch {}
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PRACTICE_GUIDES.length };
    PRACTICE_GUIDES.forEach(g => {
      counts[g.category] = (counts[g.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRACTICE_GUIDES.filter(guide => {
      if (selectedCategory !== 'All' && guide.category !== selectedCategory) return false;
      if (!q) return true;
      const haystack = [
        guide.title,
        guide.titleUr,
        guide.arabicTitle,
        guide.category,
        guide.summaryUr,
        guide.summaryEn,
        ...guide.steps.map(
          s =>
            `${s.heading} ${s.headingUr} ${s.instructionUr} ${s.instructionEn} ${s.arabic || ''} ${s.transliteration || ''} ${s.translationEn || ''} ${s.translationUr || ''} ${s.reference || ''}`
        ),
        ...guide.references,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, query]);

  const activeIndex = useMemo(
    () => (activeGuideId ? PRACTICE_GUIDES.findIndex(g => g.id === activeGuideId) : -1),
    [activeGuideId]
  );
  const activeGuide = activeIndex >= 0 ? PRACTICE_GUIDES[activeIndex] : null;

  const openGuide = (id: string) => {
    stopAudio();
    setActiveGuideId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeGuide = () => {
    stopAudio();
    setActiveGuideId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const playStepAudio = (guide: PracticeGuide, stepIdx: number, langMode: 'en' | 'ur') => {
    const step = guide.steps[stepIdx];
    const key = `${guide.id}-${stepIdx}-${langMode}`;
    if (playingKey === key) {
      stopAudio();
      return;
    }
    stopAudio();
    setPlayingKey(key);
    const segments: Array<{ text: string; lang: string }> = [];
    if (langMode === 'ur') {
      segments.push({
        text: `قدم نمبر ${step.stepNumber}۔ ${step.headingUr}۔ ${step.instructionUr}`,
        lang: 'ur-PK',
      });
      if (step.arabic) {
        segments.push({ text: step.arabic, lang: 'ar-SA' });
      }
      if (step.translationUr) {
        segments.push({ text: step.translationUr, lang: 'ur-PK' });
      }
    } else {
      segments.push({
        text: `Step ${step.stepNumber}. ${step.heading}. ${step.instructionEn}`,
        lang: 'en-GB',
      });
      if (step.arabic) {
        segments.push({ text: step.arabic, lang: 'ar-SA' });
      }
      if (step.translationEn) {
        segments.push({ text: `Meaning: ${step.translationEn}`, lang: 'en-GB' });
      }
    }
    playAiVoiceSequence(segments, {
      onEnd: () => setPlayingKey(null),
      onError: () => setPlayingKey(null),
    });
  };

  // DETAIL VIEW
  if (activeGuide) {
    const prevGuide = activeIndex > 0 ? PRACTICE_GUIDES[activeIndex - 1] : null;
    const nextGuide =
      activeIndex >= 0 && activeIndex < PRACTICE_GUIDES.length - 1
        ? PRACTICE_GUIDES[activeIndex + 1]
        : null;
    const checked = checkedMap[activeGuide.id] || [];
    const doneCount = checked.length;
    const totalChecklist = activeGuide.checklist.length;
    const pct = totalChecklist > 0 ? Math.round((doneCount / totalChecklist) * 100) : 0;

    return (
      <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 pb-32">
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-sky-200 shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={closeGuide}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm cursor-pointer transition-colors"
            >
              <ArrowLeft size={16} />
              <span>All Guides</span>
            </button>

            <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-black text-emerald-900 tabular-nums">
              Guide {activeIndex + 1} / {PRACTICE_GUIDES.length}
            </span>
          </div>
        </div>

        <main className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
          {/* Green Hero Card */}
          <section className="bg-emerald-700 text-white rounded-3xl p-6 sm:p-8 border-4 border-yellow-300 shadow-[0_8px_0_rgba(0,0,0,0.14)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/20">
                {activeGuide.category} · {activeGuide.estimatedTime}
              </span>
              <span className="font-arabic text-2xl sm:text-3xl text-yellow-200" dir="rtl" lang="ar">
                {activeGuide.arabicTitle}
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-4xl font-black leading-tight">{activeGuide.title}</h1>
              <p className="font-nastaliq text-xl sm:text-2xl text-yellow-200 text-right mt-2" lang="ur">
                {activeGuide.titleUr}
              </p>
            </div>

            {/* Two-Box Summary: Urdu FIRST, English SECOND */}
            <div className="space-y-3">
              <div className="rounded-2xl bg-emerald-800/75 border border-yellow-200/40 p-4">
                <p
                  className="font-nastaliq text-base sm:text-lg text-white text-right leading-[2.15]"
                  dir="rtl"
                  lang="ur"
                >
                  {activeGuide.summaryUr}
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/25 p-4">
                <p className="text-sm sm:text-base text-emerald-50 font-semibold leading-relaxed">
                  {activeGuide.summaryEn}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-2">
              <PracticeStepDiagram diagramKey={activeGuide.diagramKey} />
            </div>
          </section>

          {/* Daily Prayer Rak'ahs Breakdown Table (with Timing + Nafal!) */}
          {activeGuide.rakahTable && (
            <section className="bg-white rounded-3xl p-5 sm:p-6 border-4 border-emerald-200 shadow-[0_6px_0_rgba(16,185,129,0.14)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-black text-slate-900">
                  Daily Prayer Rak’ahs Breakdown
                </h2>
                <span className="font-nastaliq text-base text-emerald-800" lang="ur">
                  پانچوں نمازوں کی رکعات، وقت اور نوافل
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-emerald-50 text-emerald-950 border-b-2 border-emerald-200">
                      <th className="p-3 font-black whitespace-nowrap">Prayer</th>
                      <th className="p-3 font-black whitespace-nowrap">Timing</th>
                      <th className="p-3 font-black whitespace-nowrap">Sunnah Before</th>
                      <th className="p-3 font-black whitespace-nowrap">Fard</th>
                      <th className="p-3 font-black whitespace-nowrap">Sunnah After</th>
                      <th className="p-3 font-black whitespace-nowrap">Witr</th>
                      <th className="p-3 font-black whitespace-nowrap bg-emerald-100/80 text-emerald-900">
                        Nafl
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeGuide.rakahTable.map(row => (
                      <tr
                        key={row.prayer}
                        className="border-b border-slate-100 font-semibold text-slate-800 align-top"
                      >
                        <td className="p-3 whitespace-nowrap">
                          <div className="font-black text-slate-900">{row.prayer}</div>
                          <div className="font-nastaliq text-sm text-emerald-800" lang="ur">
                            {row.prayerUr}
                          </div>
                        </td>
                        <td className="p-3 text-slate-600 text-xs min-w-[140px]">{row.timing}</td>
                        <td className="p-3">{row.sunnahBefore}</td>
                        <td className="p-3 font-black text-emerald-700 text-base">{row.fard}</td>
                        <td className="p-3">{row.sunnahAfter}</td>
                        <td className="p-3">{row.witr || '—'}</td>
                        <td className="p-3 bg-emerald-50/70 text-emerald-950 font-bold text-xs min-w-[130px]">
                          {row.nafl}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {activeGuide.rakahTableNote && (
                <div className="rounded-2xl bg-emerald-50/90 border border-emerald-200 p-4 flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-emerald-950 leading-relaxed">
                  <Info size={17} className="text-emerald-700 shrink-0 mt-0.5" />
                  <span>{activeGuide.rakahTableNote}</span>
                </div>
              )}
            </section>
          )}

          {/* Numbered Steps Walkthrough — Clear Two-Box Urdu-First + English-Second */}
          <section className="space-y-5">
            <h2 className="text-2xl font-black text-slate-900 bg-white/95 inline-block px-5 py-2 rounded-full border-2 border-white shadow-sm">
              Step-by-Step Walkthrough ({activeGuide.steps.length} Steps)
            </h2>

            {activeGuide.steps.map((step, idx) => {
              const enKey = `${activeGuide.id}-${idx}-en`;
              const urKey = `${activeGuide.id}-${idx}-ur`;
              return (
                <article
                  key={step.stepNumber}
                  className="bg-white rounded-3xl p-5 sm:p-6 border-4 border-white shadow-[0_7px_0_rgba(0,0,0,0.09)] space-y-4"
                >
                  {/* Step Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-10 h-10 rounded-2xl ${activeGuide.accentColor} text-white font-black text-base flex items-center justify-center shrink-0 shadow-sm tabular-nums`}
                      >
                        {step.stepNumber}
                      </span>
                      <div>
                        <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                          {step.heading}
                        </h3>
                        <p
                          className="font-nastaliq text-lg text-emerald-800 text-right mt-0.5"
                          lang="ur"
                        >
                          {step.headingUr}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => playStepAudio(activeGuide, idx, 'ur')}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black cursor-pointer transition-colors ${
                          playingKey === urKey
                            ? 'bg-amber-400 text-slate-900'
                            : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
                        }`}
                      >
                        {playingKey === urKey ? (
                          <Square size={12} fill="currentColor" />
                        ) : (
                          <Volume2 size={13} />
                        )}
                        <span>Urdu</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => playStepAudio(activeGuide, idx, 'en')}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black cursor-pointer transition-colors ${
                          playingKey === enKey
                            ? 'bg-amber-400 text-slate-900'
                            : 'bg-sky-50 text-sky-900 hover:bg-sky-100 border border-sky-200'
                        }`}
                      >
                        {playingKey === enKey ? (
                          <Square size={12} fill="currentColor" />
                        ) : (
                          <Volume2 size={13} />
                        )}
                        <span>English</span>
                      </button>
                    </div>
                  </div>

                  {/* Crisp Generated Illustration or Sequence Diagram */}
                  {step.diagramKey && <PracticeStepDiagram diagramKey={step.diagramKey} />}

                  {/* BOX 1: URDU FIRST */}
                  <div className="rounded-2xl p-4 sm:p-5 bg-emerald-50/85 border-2 border-emerald-200 space-y-1.5">
                    <div className="flex items-center justify-end">
                      <span className="font-nastaliq text-sm font-bold text-emerald-800 px-2.5 py-0.5 rounded-full bg-white border border-emerald-200" lang="ur">
                        اردو وضاحت
                      </span>
                    </div>
                    <p
                      className="font-nastaliq text-base sm:text-lg text-slate-900 text-right leading-[2.2]"
                      dir="rtl"
                      lang="ur"
                    >
                      {step.instructionUr}
                    </p>
                  </div>

                  {/* BOX 2: ENGLISH SECOND */}
                  <div className="rounded-2xl p-4 sm:p-5 bg-sky-50/85 border-2 border-sky-200 space-y-1.5">
                    <span className="inline-block text-[10px] font-black uppercase tracking-wider text-sky-800 px-2.5 py-0.5 rounded-full bg-white border border-sky-200">
                      English Guide
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">
                      {step.instructionEn}
                    </p>
                  </div>

                  {/* Arabic Recitation / Dua Card (Urdu Translation FIRST, English SECOND, Reference inside) */}
                  {step.arabic ? (
                    <div className="rounded-2xl p-4 sm:p-5 bg-slate-50 border-2 border-emerald-300 space-y-3">
                      <p
                        className="font-arabic text-2xl sm:text-3xl leading-[2.2] text-slate-900 text-right"
                        dir="rtl"
                        lang="ar"
                      >
                        {step.arabic}
                      </p>

                      {step.translationUr && (
                        <div className="rounded-xl bg-emerald-50/90 border border-emerald-200 p-3.5">
                          <p
                            className="font-nastaliq text-base sm:text-lg text-slate-900 text-right leading-[2.15]"
                            dir="rtl"
                            lang="ur"
                          >
                            {step.translationUr}
                          </p>
                        </div>
                      )}

                      {(step.transliteration || step.translationEn) && (
                        <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-1">
                          {step.transliteration && (
                            <p className="text-xs sm:text-sm font-extrabold text-emerald-900 tracking-wide">
                              {step.transliteration}
                            </p>
                          )}
                          {step.translationEn && (
                            <p className="text-xs sm:text-sm font-semibold text-slate-700 italic leading-relaxed">
                              &ldquo;{step.translationEn}&rdquo;
                            </p>
                          )}
                        </div>
                      )}

                      {step.reference && (
                        <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-black text-emerald-800 uppercase tracking-wide inline-flex items-center gap-1.5">
                            <BookOpen size={13} /> Reference
                          </span>
                          <span className="text-xs font-bold text-slate-600 text-right">
                            {step.reference}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    step.reference && (
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-black text-emerald-800 uppercase tracking-wide inline-flex items-center gap-1.5">
                          <BookOpen size={13} /> Reference
                        </span>
                        <span className="text-xs font-bold text-slate-600 text-right">
                          {step.reference}
                        </span>
                      </div>
                    )
                  )}
                </article>
              );
            })}
          </section>

          {/* Interactive Quick-Reference Checklist (localStorage persisted) */}
          <section className="bg-white rounded-3xl p-6 border-4 border-emerald-300 shadow-[0_7px_0_rgba(16,185,129,0.16)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <ListChecks size={22} className="text-emerald-700" />
                <div>
                  <h2 className="text-xl font-black text-slate-900">
                    Quick-Reference Practice Checklist
                  </h2>
                  <p className="text-xs font-bold text-slate-500">
                    Saved automatically on this device
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black tabular-nums">
                  {doneCount} / {totalChecklist} ({pct}%)
                </span>
                {doneCount > 0 && (
                  <button
                    type="button"
                    onClick={() => resetChecklist(activeGuide.id)}
                    className="text-xs font-black text-rose-600 hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
                style={{ width: `${pct}%` }}
              />
            </div>

            <ul className="space-y-2.5">
              {activeGuide.checklist.map((item, idx) => {
                const isDone = checked.includes(idx);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleCheck(activeGuide.id, idx)}
                      className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                        isDone
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-emerald-50/40'
                      }`}
                    >
                      <CheckCircle2
                        size={20}
                        className={
                          isDone
                            ? 'text-emerald-600 fill-emerald-100 shrink-0'
                            : 'text-slate-300 shrink-0'
                        }
                      />
                      <span className={`text-sm font-bold ${isDone ? 'line-through opacity-80' : ''}`}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Common Mistakes + Conditions / Invalidators */}
          <div className="grid md:grid-cols-2 gap-5">
            <section className="bg-white rounded-3xl p-6 border-4 border-rose-200 shadow-[0_6px_0_rgba(244,63,94,0.12)]">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={20} className="text-rose-600" />
                <h2 className="text-lg font-black text-slate-900">Common Mistakes to Avoid</h2>
              </div>
              <ul className="space-y-2.5 text-sm font-semibold text-slate-700 leading-relaxed">
                {activeGuide.commonMistakes.map((m, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-rose-500 font-black mt-0.5">•</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-white rounded-3xl p-6 border-4 border-amber-200 shadow-[0_6px_0_rgba(245,158,11,0.14)] space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <ShieldAlert size={20} className="text-amber-600" />
                  <h2 className="text-lg font-black text-slate-900">Conditions &amp; Invalidators</h2>
                </div>
                <p className="text-[11px] font-black uppercase text-emerald-800 mb-1.5">
                  Key Conditions
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm font-semibold text-slate-700">
                  {activeGuide.conditions.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-black">✓</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 border-t border-slate-100">
                <p className="text-[11px] font-black uppercase text-rose-700 mb-1.5">
                  What Invalidates It
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm font-semibold text-slate-700">
                  {activeGuide.invalidators.map((inv, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-500 font-black">✕</span>
                      <span>{inv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Respectful 4-School Fiqh Differences */}
          <section className="bg-white rounded-3xl p-6 border-4 border-indigo-200 shadow-[0_7px_0_rgba(99,102,241,0.14)]">
            <div className="flex items-center gap-2.5 mb-3">
              <Scale size={21} className="text-indigo-700" />
              <div>
                <h2 className="text-xl font-black text-slate-900">
                  Respectful 4-School Fiqh Differences
                </h2>
                <p className="text-xs font-bold text-slate-500">
                  All four classical Sunni schools are valid paths rooted in Prophetic Sunnah.
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {(
                [
                  {
                    label: 'Hanafi',
                    text: activeGuide.fiqhDifferences.hanafi,
                    cls: 'bg-sky-50 border-sky-200',
                  },
                  {
                    label: 'Maliki',
                    text: activeGuide.fiqhDifferences.maliki,
                    cls: 'bg-amber-50 border-amber-200',
                  },
                  {
                    label: 'Shafi‘i',
                    text: activeGuide.fiqhDifferences.shafii,
                    cls: 'bg-emerald-50 border-emerald-200',
                  },
                  {
                    label: 'Hanbali',
                    text: activeGuide.fiqhDifferences.hanbali,
                    cls: 'bg-purple-50 border-purple-200',
                  },
                ] as const
              ).map(s => (
                <div key={s.label} className={`rounded-2xl p-4 border-2 ${s.cls}`}>
                  <h3 className="text-sm font-black uppercase tracking-wide text-slate-900 mb-1">
                    {s.label}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* References */}
          <section className="bg-white rounded-3xl p-6 border-4 border-white shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={18} className="text-emerald-700" />
              <h2 className="text-lg font-black text-slate-900">Authentic References</h2>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm font-semibold text-slate-700">
              {activeGuide.references.map((r, i) => (
                <li key={i}>• {r}</li>
              ))}
            </ul>
          </section>

          {/* Scholar Reminder */}
          <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border-2 border-amber-300 text-slate-800 flex items-start gap-3 shadow-sm">
            <Info size={20} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1.5 flex-1">
              <p
                className="font-nastaliq text-sm sm:text-base text-slate-800 text-right leading-[2]"
                dir="rtl"
                lang="ur"
              >
                یاد دہانی: ذاتی شرعی مسائل، عذر یا فقہی تفصیلات کے لیے ہمیشہ اپنے علاقے کے مستند عالمِ دین یا امام صاحب سے رہنمائی لیں۔
              </p>
              <p className="text-xs sm:text-sm font-bold leading-relaxed text-slate-700">
                This walkthrough is a helpful educational guide. Because personal situations (illness, travel, missed prayers, debts, or madhhab details) vary, always consult a qualified local scholar or Imam for personal religious rulings.
              </p>
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            {prevGuide ? (
              <button
                type="button"
                onClick={() => openGuide(prevGuide.id)}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.1)] hover:-translate-y-0.5 transition-all text-left cursor-pointer"
              >
                <ChevronLeft size={22} className="text-emerald-700 shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    Previous Guide
                  </span>
                  <span className="text-sm font-black text-slate-900 truncate block">
                    {prevGuide.title}
                  </span>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextGuide && (
              <button
                type="button"
                onClick={() => openGuide(nextGuide.id)}
                className="flex items-center justify-end gap-3 p-4 rounded-2xl bg-white border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.1)] hover:-translate-y-0.5 transition-all text-right cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    Next Guide
                  </span>
                  <span className="text-sm font-black text-slate-900 truncate block">
                    {nextGuide.title}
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

          <span className="px-4 py-2 rounded-full bg-white/90 border-2 border-white text-xs font-black text-emerald-900 shadow-sm tabular-nums">
            {PRACTICE_CATEGORIES.length - 1} Categories · {PRACTICE_GUIDES.length} Authentic Guides
          </span>
        </div>

        {/* Hero Banner */}
        <div className="bg-emerald-700 text-white rounded-3xl p-6 sm:p-8 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.12)] mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-yellow-200 text-xs font-black uppercase tracking-wider mb-3">
            <ListChecks size={14} /> Step-by-Step Authentic Worship Guides
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-2">Practice</h1>
          <p className="font-nastaliq text-xl sm:text-2xl text-yellow-200 text-right mb-3" lang="ur">
            وضو، غسل، تیمم، نماز (رفع الیدین و نوافل سمیت)، جمعہ، عیدین، جنازہ، روزہ، زکوٰۃ اور حج و عمرہ
          </p>
          <p className="text-sm sm:text-base font-semibold text-emerald-50 max-w-3xl leading-relaxed">
            Complete Hadith-referenced walkthroughs with clear visual illustrations, Urdu-first and English two-box instructions, Arabic recitations, daily Rak’ah &amp; Nafal timings, 4-school fiqh differences, and saved checklists.
          </p>
        </div>

        {/* Search + Category Filter Tabs */}
        <div className="bg-white/95 rounded-3xl p-4 sm:p-5 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] mb-6 space-y-4">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search Wudu, Ghusl, Salah, Raf' al-Yadayn, Nafal, Jumuah, Janazah, Zakat, Hajj..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-bold text-slate-800"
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

          <div className="flex flex-wrap gap-2">
            {PRACTICE_CATEGORIES.map(cat => {
              const count = categoryCounts[cat] || 0;
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-black border-2 transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50'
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
        {filteredGuides.length === 0 ? (
          <div className="bg-white/95 rounded-3xl p-10 text-center border-4 border-white shadow-sm">
            <p className="text-lg font-black text-slate-800 mb-2">No guides matched your search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2.5 rounded-full bg-emerald-700 text-white text-xs font-black cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGuides.map(guide => {
              const done = (checkedMap[guide.id] || []).length;
              const total = guide.checklist.length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              return (
                <article
                  key={guide.id}
                  className="bg-white rounded-3xl border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all flex flex-col overflow-hidden"
                >
                  <div className={`p-5 ${guide.cardBg} border-b-2 flex-1 space-y-3`}>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${guide.badgeClass}`}
                      >
                        {guide.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 shrink-0">
                        <Clock size={12} /> {guide.estimatedTime}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-xl font-black text-slate-900 leading-snug">
                        {guide.title}
                      </h2>
                      <p
                        className="font-nastaliq text-lg text-slate-700 text-right mt-0.5"
                        lang="ur"
                      >
                        {guide.titleUr}
                      </p>
                    </div>

                    <PracticeStepDiagram diagramKey={guide.diagramKey} compact />

                    <p
                      className="font-nastaliq text-sm text-emerald-950 text-right leading-[2] line-clamp-2"
                      dir="rtl"
                      lang="ur"
                    >
                      {guide.summaryUr}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed line-clamp-2">
                      {guide.summaryEn}
                    </p>
                  </div>

                  <div className="p-4 bg-white flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black text-emerald-700 tabular-nums">
                      {done > 0 ? `Checklist: ${done}/${total} (${pct}%)` : `${guide.steps.length} Steps`}
                    </span>
                    <button
                      type="button"
                      onClick={() => openGuide(guide.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full ${guide.accentColor} text-white text-xs font-black cursor-pointer hover:opacity-95 transition-opacity`}
                    >
                      <span>Open Guide</span>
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
            Every guide respects all four Sunni schools of jurisprudence (Hanafi, Maliki, Shafi‘i, and Hanbali). For personal questions on illness, travel, missed worship, or Zakat assets, consult a qualified local scholar.
          </p>
        </div>
      </div>
    </div>
  );
}
