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
import { getPracticeUrdu } from '../../data/practiceUrduData';
import PracticeStepDiagram from '../../components/PracticeStepDiagram';
import { playAiVoiceSequence, stopCurrentAiVoice } from '../../utils/aiVoice';

const PRACTICE_CATEGORY_URDU: Record<PracticeCategory, string> = {
  All: 'تمام رہنمائیاں',
  'Purification (Taharah)': 'طہارت اور پاکیزگی',
  'Prayer (Salah)': 'نماز اور عبادات',
  'Fasting, Charity & Pilgrimage': 'روزہ، زکوٰۃ اور حج',
  'Daily Life & Muslim Conduct': 'روزمرہ زندگی اور اخلاق',
};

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

/** Detects inline numbered sequences like "1) ... 2) ..." or "1. ... · 2. ..." and splits them into crisp list items. */
function parseInlineNumberedList(text: string): Array<{ num: string; content: string }> | null {
  const matches = [...text.matchAll(/(?:^|[•·\s])(\d{1,2})\s*[).]\s+/g)];
  if (matches.length < 3) return null;

  // Require strictly starting with 1 and ascending to avoid false positives on dates/citations
  const firstNum = Number(matches[0][1]);
  if (firstNum !== 1) return null;

  const items: Array<{ num: string; content: string }> = [];
  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const startIdx = (match.index ?? 0) + match[0].length;
    const endIdx = i + 1 < matches.length ? matches[i + 1].index ?? text.length : text.length;
    const raw = text.slice(startIdx, endIdx).replace(/[•·.\-۔]+$/g, '').trim();
    if (!raw) continue;
    items.push({ num: match[1], content: raw });
  }
  return items.length >= 3 ? items : null;
}

function FormattedBilingualText({
  text,
  isUrdu,
}: {
  text: string;
  isUrdu: boolean;
}) {
  const listItems = useMemo(() => parseInlineNumberedList(text), [text]);

  if (listItems) {
    return (
      <ul
        className={`grid sm:grid-cols-2 gap-2.5 ${isUrdu ? 'text-right' : 'text-left'}`}
        dir={isUrdu ? 'rtl' : 'ltr'}
      >
        {listItems.map(item => (
          <li
            key={`${item.num}-${item.content.slice(0, 12)}`}
            className={`flex items-start gap-2.5 rounded-xl bg-white/95 border ${
              isUrdu ? 'border-emerald-200 p-3' : 'border-sky-200 p-3'
            }`}
          >
            <span
              className={`w-7 h-7 rounded-full shrink-0 text-white text-xs font-black flex items-center justify-center tabular-nums mt-0.5 ${
                isUrdu ? 'bg-emerald-600' : 'bg-sky-600'
              }`}
            >
              {item.num}
            </span>
            <span
              className={
                isUrdu
                  ? 'font-nastaliq text-base sm:text-lg text-slate-900 leading-[2.1] flex-1'
                  : 'text-sm sm:text-base font-bold text-slate-800 leading-snug flex-1'
              }
              lang={isUrdu ? 'ur' : undefined}
            >
              {item.content}
            </span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p
      className={
        isUrdu
          ? 'font-nastaliq text-lg sm:text-xl text-slate-900 text-right leading-[2.3]'
          : 'text-sm sm:text-base font-semibold text-slate-800 leading-relaxed'
      }
      dir={isUrdu ? 'rtl' : 'ltr'}
      lang={isUrdu ? 'ur' : undefined}
    >
      {text}
    </p>
  );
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
      const ur = getPracticeUrdu(guide.id);
      const haystack = [
        guide.title,
        guide.titleUr,
        guide.arabicTitle,
        guide.category,
        PRACTICE_CATEGORY_URDU[guide.category],
        guide.summaryUr,
        guide.summaryEn,
        ...guide.steps.map(
          s =>
            `${s.heading} ${s.headingUr} ${s.instructionUr} ${s.instructionEn} ${s.arabic || ''} ${s.transliteration || ''} ${s.translationEn || ''} ${s.translationUr || ''} ${s.reference || ''}`
        ),
        ...(ur?.commonMistakesUr || []),
        ...(ur?.conditionsUr || []),
        ...(ur?.invalidatorsUr || []),
        ...(ur?.checklistUr || []),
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
    const urData = getPracticeUrdu(activeGuide.id);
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
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={closeGuide}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm cursor-pointer transition-colors"
            >
              <ArrowLeft size={16} />
              <span>All Guides</span>
              <span className="font-nastaliq text-sm text-slate-600 hidden sm:inline" lang="ur">
                تمام رہنمائیاں
              </span>
            </button>

            <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-black text-emerald-900 tabular-nums">
              Guide {activeIndex + 1} / {PRACTICE_GUIDES.length}
            </span>
          </div>
        </div>

        <main className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
          {/* Green Hero Card */}
          <section className="bg-emerald-700 text-white rounded-3xl p-6 sm:p-8 border-4 border-yellow-300 shadow-[0_8px_0_rgba(0,0,0,0.14)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/20">
                  {activeGuide.category} · {activeGuide.estimatedTime}
                </span>
                <span className="font-nastaliq text-base text-yellow-200" lang="ur">
                  {PRACTICE_CATEGORY_URDU[activeGuide.category]}
                </span>
              </div>
              <span className="font-arabic text-2xl sm:text-3xl text-yellow-200" dir="rtl" lang="ar">
                {activeGuide.arabicTitle}
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-4xl font-black leading-tight">{activeGuide.title}</h1>
              <p className="font-nastaliq text-2xl sm:text-3xl text-yellow-200 text-right mt-2 leading-[2]" dir="rtl" lang="ur">
                {activeGuide.titleUr}
              </p>
            </div>

            {/* Two-Box Summary: Urdu FIRST, English SECOND */}
            <div className="space-y-3">
              <div className="rounded-2xl bg-emerald-800/80 border border-yellow-200/45 p-5">
                <p
                  className="font-nastaliq text-lg sm:text-xl text-white text-right leading-[2.25]"
                  dir="rtl"
                  lang="ur"
                >
                  {activeGuide.summaryUr}
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 border border-white/25 p-5">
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
            <section className="bg-white rounded-3xl p-5 sm:p-7 border-4 border-emerald-200 shadow-[0_6px_0_rgba(16,185,129,0.14)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Daily Prayer Rak’ahs Breakdown
                </h2>
                <span className="font-nastaliq text-lg sm:text-xl text-emerald-900" lang="ur">
                  پانچوں نمازوں کی رکعات، وقت اور نوافل
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-emerald-50 text-emerald-950 border-b-2 border-emerald-200">
                      <th className="p-3 font-black whitespace-nowrap">Prayer / نماز</th>
                      <th className="p-3 font-black whitespace-nowrap">Timing / وقت</th>
                      <th className="p-3 font-black whitespace-nowrap">Sunnah Before</th>
                      <th className="p-3 font-black whitespace-nowrap">Fard / فرض</th>
                      <th className="p-3 font-black whitespace-nowrap">Sunnah After</th>
                      <th className="p-3 font-black whitespace-nowrap">Witr / وتر</th>
                      <th className="p-3 font-black whitespace-nowrap bg-emerald-100/80 text-emerald-900">
                        Nafl / نفل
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
                          <div className="font-nastaliq text-base text-emerald-800" lang="ur">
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

          {/* Numbered Steps Walkthrough — Clear Two-Box Urdu-First + English-Second with Smart List Detection */}
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-white/95 px-5 py-3 rounded-2xl border-2 border-white shadow-sm">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Step-by-Step Walkthrough ({activeGuide.steps.length} Steps)
              </h2>
              <span className="font-nastaliq text-lg sm:text-xl text-emerald-900" lang="ur">
                قدم بہ قدم مکمل طریقہ
              </span>
            </div>

            {activeGuide.steps.map((step, idx) => {
              const enKey = `${activeGuide.id}-${idx}-en`;
              const urKey = `${activeGuide.id}-${idx}-ur`;
              return (
                <article
                  key={step.stepNumber}
                  className="bg-white rounded-3xl p-5 sm:p-7 border-4 border-white shadow-[0_7px_0_rgba(0,0,0,0.09)] space-y-4"
                >
                  {/* Step Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-11 h-11 rounded-2xl ${activeGuide.accentColor} text-white font-black text-lg flex items-center justify-center shrink-0 shadow-sm tabular-nums`}
                      >
                        {step.stepNumber}
                      </span>
                      <div>
                        <h3 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug">
                          {step.heading}
                        </h3>
                        <p
                          className="font-nastaliq text-xl text-emerald-800 text-right mt-1"
                          dir="rtl"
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
                        className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-black cursor-pointer transition-colors ${
                          playingKey === urKey
                            ? 'bg-amber-400 text-slate-900'
                            : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
                        }`}
                      >
                        {playingKey === urKey ? (
                          <Square size={12} fill="currentColor" />
                        ) : (
                          <Volume2 size={14} />
                        )}
                        <span>Urdu</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => playStepAudio(activeGuide, idx, 'en')}
                        className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-black cursor-pointer transition-colors ${
                          playingKey === enKey
                            ? 'bg-amber-400 text-slate-900'
                            : 'bg-sky-50 text-sky-900 hover:bg-sky-100 border border-sky-200'
                        }`}
                      >
                        {playingKey === enKey ? (
                          <Square size={12} fill="currentColor" />
                        ) : (
                          <Volume2 size={14} />
                        )}
                        <span>English</span>
                      </button>
                    </div>
                  </div>

                  {/* Crisp Generated Illustration or Sequence Diagram */}
                  {step.diagramKey && <PracticeStepDiagram diagramKey={step.diagramKey} />}

                  {/* BOX 1: URDU FIRST (auto-renders numbered sequences as a clean vertical/grid list!) */}
                  <div className="rounded-2xl p-5 sm:p-6 bg-emerald-50/85 border-2 border-emerald-200 space-y-3">
                    <div className="flex items-center justify-end">
                      <span
                        className="font-nastaliq text-base font-bold text-emerald-900 px-3 py-0.5 rounded-full bg-white border border-emerald-200"
                        lang="ur"
                      >
                        اردو وضاحت
                      </span>
                    </div>
                    <FormattedBilingualText text={step.instructionUr} isUrdu />
                  </div>

                  {/* BOX 2: ENGLISH SECOND (auto-renders numbered sequences as a clean list!) */}
                  <div className="rounded-2xl p-5 sm:p-6 bg-sky-50/85 border-2 border-sky-200 space-y-3">
                    <span className="inline-block text-[11px] font-black uppercase tracking-wider text-sky-900 px-3 py-1 rounded-full bg-white border border-sky-200">
                      English Guide
                    </span>
                    <FormattedBilingualText text={step.instructionEn} isUrdu={false} />
                  </div>

                  {/* Arabic Recitation / Dua Card (Urdu Translation FIRST, English SECOND, Reference inside) */}
                  {step.arabic ? (
                    <div className="rounded-2xl p-5 sm:p-6 bg-slate-50 border-2 border-emerald-300 space-y-3.5">
                      <p
                        className="font-arabic text-2xl sm:text-3xl leading-[2.2] text-slate-900 text-right"
                        dir="rtl"
                        lang="ar"
                      >
                        {step.arabic}
                      </p>

                      {step.translationUr && (
                        <div className="rounded-xl bg-emerald-50/90 border border-emerald-200 p-4">
                          <p
                            className="font-nastaliq text-lg sm:text-xl text-slate-900 text-right leading-[2.25]"
                            dir="rtl"
                            lang="ur"
                          >
                            {step.translationUr}
                          </p>
                        </div>
                      )}

                      {(step.transliteration || step.translationEn) && (
                        <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1.5">
                          {step.transliteration && (
                            <p className="text-sm font-extrabold text-emerald-900 tracking-wide">
                              {step.transliteration}
                            </p>
                          )}
                          {step.translationEn && (
                            <p className="text-sm font-semibold text-slate-700 italic leading-relaxed">
                              &ldquo;{step.translationEn}&rdquo;
                            </p>
                          )}
                        </div>
                      )}

                      {step.reference && (
                        <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-black text-emerald-800 uppercase tracking-wide inline-flex items-center gap-1.5">
                            <BookOpen size={14} /> Reference · حوالہ
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-slate-600 text-right">
                            {step.reference}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    step.reference && (
                      <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-black text-emerald-800 uppercase tracking-wide inline-flex items-center gap-1.5">
                          <BookOpen size={14} /> Reference · حوالہ
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-slate-600 text-right">
                          {step.reference}
                        </span>
                      </div>
                    )
                  )}
                </article>
              );
            })}
          </section>

          {/* Interactive Quick-Reference Checklist — BIGGER & URDU + ENGLISH */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-emerald-300 shadow-[0_7px_0_rgba(16,185,129,0.16)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <ListChecks size={24} />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    Quick-Reference Practice Checklist
                  </h2>
                  <p className="font-nastaliq text-base sm:text-lg text-emerald-900" lang="ur">
                    فوری مشق کی چیک لسٹ (اس ڈیوائس پر خودکار محفوظ)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs sm:text-sm font-black tabular-nums">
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

            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
                style={{ width: `${pct}%` }}
              />
            </div>

            <ul className="space-y-3">
              {activeGuide.checklist.map((item, idx) => {
                const isDone = checked.includes(idx);
                const itemUr = urData?.checklistUr?.[idx];
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleCheck(activeGuide.id, idx)}
                      className={`w-full flex items-center gap-4 p-4 sm:p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                        isDone
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-900 hover:bg-emerald-50/40'
                      }`}
                    >
                      <CheckCircle2
                        size={26}
                        className={
                          isDone
                            ? 'text-emerald-600 fill-emerald-100 shrink-0'
                            : 'text-slate-300 shrink-0'
                        }
                      />
                      <div className="flex-1 space-y-1">
                        {itemUr && (
                          <p
                            className={`font-nastaliq text-lg sm:text-xl text-right leading-[2.1] ${
                              isDone ? 'line-through opacity-75' : ''
                            }`}
                            dir="rtl"
                            lang="ur"
                          >
                            {itemUr}
                          </p>
                        )}
                        <p
                          className={`text-sm sm:text-base font-bold ${
                            isDone ? 'line-through opacity-75' : ''
                          }`}
                        >
                          {item}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Common Mistakes to Avoid — FULL-WIDTH BIGGER URDU + ENGLISH BOX */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-rose-200 shadow-[0_7px_0_rgba(244,63,94,0.14)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                  <AlertTriangle size={24} />
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Common Mistakes to Avoid
                </h2>
              </div>
              <span className="font-nastaliq text-lg sm:text-xl text-rose-900 bg-rose-50 px-4 py-1.5 rounded-2xl border border-rose-200" lang="ur">
                عام غلطیاں جن سے بچنا ضروری ہے
              </span>
            </div>

            <ul className="space-y-3.5">
              {activeGuide.commonMistakes.map((m, i) => {
                const mUr = urData?.commonMistakesUr?.[i];
                return (
                  <li
                    key={i}
                    className="rounded-2xl bg-rose-50/75 border-2 border-rose-200 p-4 sm:p-5 space-y-2"
                  >
                    {mUr && (
                      <p
                        className="font-nastaliq text-lg sm:text-xl text-slate-900 text-right leading-[2.25]"
                        dir="rtl"
                        lang="ur"
                      >
                        • {mUr}
                      </p>
                    )}
                    <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed flex items-start gap-2">
                      <span className="text-rose-600 font-black mt-0.5 shrink-0">•</span>
                      <span>{m}</span>
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Conditions & Invalidators — FULL-WIDTH BIGGER URDU + ENGLISH BOX */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-200 shadow-[0_7px_0_rgba(245,158,11,0.16)] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                  <ShieldAlert size={24} />
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Conditions &amp; Invalidators
                </h2>
              </div>
              <span className="font-nastaliq text-lg sm:text-xl text-amber-950 bg-amber-50 px-4 py-1.5 rounded-2xl border border-amber-200" lang="ur">
                اہم شرائط اور مفسدات (توڑنے والی چیزیں)
              </span>
            </div>

            <div className="grid lg:grid-cols-2 gap-5">
              {/* Conditions Column */}
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200">
                  <span className="text-xs font-black uppercase text-emerald-900">
                    Key Conditions
                  </span>
                  <span className="font-nastaliq text-base text-emerald-900" lang="ur">اہم شرائط</span>
                </div>
                <ul className="space-y-3">
                  {activeGuide.conditions.map((c, i) => {
                    const cUr = urData?.conditionsUr?.[i];
                    return (
                      <li
                        key={i}
                        className="rounded-2xl bg-emerald-50/70 border-2 border-emerald-200 p-4 space-y-2"
                      >
                        {cUr && (
                          <p
                            className="font-nastaliq text-lg text-slate-900 text-right leading-[2.2]"
                            dir="rtl"
                            lang="ur"
                          >
                            ✓ {cUr}
                          </p>
                        )}
                        <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed flex items-start gap-2">
                          <span className="text-emerald-600 font-black shrink-0">✓</span>
                          <span>{c}</span>
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Invalidators Column */}
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-rose-50 px-4 py-2 rounded-xl border border-rose-200">
                  <span className="text-xs font-black uppercase text-rose-800">
                    What Invalidates It
                  </span>
                  <span className="font-nastaliq text-base text-rose-900" lang="ur">توڑنے والی چیزیں</span>
                </div>
                <ul className="space-y-3">
                  {activeGuide.invalidators.map((inv, i) => {
                    const invUr = urData?.invalidatorsUr?.[i];
                    return (
                      <li
                        key={i}
                        className="rounded-2xl bg-rose-50/70 border-2 border-rose-200 p-4 space-y-2"
                      >
                        {invUr && (
                          <p
                            className="font-nastaliq text-lg text-slate-900 text-right leading-[2.2]"
                            dir="rtl"
                            lang="ur"
                          >
                            ✕ {invUr}
                          </p>
                        )}
                        <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed flex items-start gap-2">
                          <span className="text-rose-600 font-black shrink-0">✕</span>
                          <span>{inv}</span>
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </section>

          {/* Respectful 4-School Fiqh Differences — BIGGER READABLE URDU + ENGLISH BOXES */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-indigo-200 shadow-[0_7px_0_rgba(99,102,241,0.16)] space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <Scale size={24} />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    Respectful 4-School Fiqh Differences
                  </h2>
                  <p className="text-xs sm:text-sm font-bold text-slate-500">
                    All four classical Sunni schools are valid paths rooted in Prophetic Sunnah.
                  </p>
                </div>
              </div>
              <span className="font-nastaliq text-lg sm:text-xl text-indigo-950 bg-indigo-50 px-4 py-1.5 rounded-2xl border border-indigo-200" lang="ur">
                چاروں فقہی مذاہب کا باادب تقابل
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
              {(
                [
                  {
                    label: 'Hanafi',
                    labelUr: 'فقہ حنفی',
                    text: activeGuide.fiqhDifferences.hanafi,
                    textUr: urData?.fiqhDifferencesUr.hanafi,
                    cls: 'bg-sky-50/85 border-sky-300',
                    badgeCls: 'bg-sky-600 text-white',
                  },
                  {
                    label: 'Maliki',
                    labelUr: 'فقہ مالکی',
                    text: activeGuide.fiqhDifferences.maliki,
                    textUr: urData?.fiqhDifferencesUr.maliki,
                    cls: 'bg-amber-50/85 border-amber-300',
                    badgeCls: 'bg-amber-600 text-white',
                  },
                  {
                    label: 'Shafi‘i',
                    labelUr: 'فقہ شافعی',
                    text: activeGuide.fiqhDifferences.shafii,
                    textUr: urData?.fiqhDifferencesUr.shafii,
                    cls: 'bg-emerald-50/85 border-emerald-300',
                    badgeCls: 'bg-emerald-600 text-white',
                  },
                  {
                    label: 'Hanbali',
                    labelUr: 'فقہ حنبلی',
                    text: activeGuide.fiqhDifferences.hanbali,
                    textUr: urData?.fiqhDifferencesUr.hanbali,
                    cls: 'bg-purple-50/85 border-purple-300',
                    badgeCls: 'bg-purple-600 text-white',
                  },
                ] as const
              ).map(s => (
                <div key={s.label} className={`rounded-2xl p-5 sm:p-6 border-2 space-y-3 ${s.cls}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide ${s.badgeCls}`}>
                      {s.label}
                    </span>
                    <span className="font-nastaliq text-xl font-bold text-slate-900" lang="ur">
                      {s.labelUr}
                    </span>
                  </div>

                  {s.textUr && (
                    <div className="rounded-xl bg-white/90 border border-slate-200 p-4">
                      <p
                        className="font-nastaliq text-lg sm:text-xl text-slate-900 text-right leading-[2.25]"
                        dir="rtl"
                        lang="ur"
                      >
                        {s.textUr}
                      </p>
                    </div>
                  )}

                  <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* References */}
          <section className="bg-white rounded-3xl p-6 sm:p-7 border-4 border-white shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen size={20} className="text-emerald-700" />
                <h2 className="text-lg sm:text-xl font-black text-slate-900">Authentic References</h2>
              </div>
              <span className="font-nastaliq text-lg text-emerald-900" lang="ur">مستند احادیث و قرآنی حوالے</span>
            </div>
            <ul className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-slate-700">
              {activeGuide.references.map((r, i) => (
                <li key={i} className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
                  • {r}
                </li>
              ))}
            </ul>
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
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    Previous Guide · پچھلی رہنمائی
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
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    Next Guide · اگلی رہنمائی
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
            <span className="font-nastaliq text-sm text-slate-600" lang="ur">ہوم</span>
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
          <p className="font-nastaliq text-2xl sm:text-3xl text-yellow-200 text-right mb-3" dir="rtl" lang="ur">
            وضو، غسل، تیمم، نماز (رفع الیدین و نوافل سمیت)، جمعہ، عیدین، جنازہ، روزہ، زکوٰۃ اور حج و عمرہ
          </p>
          <p className="text-sm sm:text-base font-semibold text-emerald-50 max-w-3xl leading-relaxed">
            Complete Hadith-referenced walkthroughs with clear illustrations, Urdu-first and English two-box instructions, Arabic recitations, daily Rak’ah &amp; Nafal timings, bilingual 4-school fiqh differences, mistakes, conditions, and saved checklists.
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
            <p className="font-nastaliq text-lg text-slate-600 mb-4" lang="ur">
              کوئی رہنمائی نہیں ملی، براہِ کرم فلٹر صاف کریں۔
            </p>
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
                        className="font-nastaliq text-lg text-slate-800 text-right mt-0.5 leading-[1.9]"
                        dir="rtl"
                        lang="ur"
                      >
                        {guide.titleUr}
                      </p>
                    </div>

                    <PracticeStepDiagram diagramKey={guide.diagramKey} compact />

                    <p
                      className="font-nastaliq text-base text-emerald-950 text-right leading-[2.05] line-clamp-2"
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
                      <span className="font-nastaliq text-xs" lang="ur">کھولیں</span>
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
              ہر رہنمائی چاروں فقہی مذاہب (حنفی، مالکی، شافعی اور حنبلی) کے احترام کے ساتھ تیار کی گئی ہے۔ ذاتی عذر، سفر یا زکوٰۃ کے مسائل کے لیے مستند مقامی عالم سے رجوع فرمائیں۔
            </p>
            <p className="text-xs sm:text-sm font-bold leading-relaxed text-slate-700">
              Every guide respects all four Sunni schools of jurisprudence (Hanafi, Maliki, Shafi‘i, and Hanbali). For personal questions on illness, travel, missed worship, or Zakat assets, consult a qualified local scholar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
