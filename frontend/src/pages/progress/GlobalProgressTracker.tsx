import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Heart, Bookmark, CheckCircle2, Search, Award, Brain, ScrollText } from 'lucide-react';
import { useGamification } from '../../contexts/GamificationContext';
import surahListData from '../../data/surahList.json';
import { HADITH_TOPICS_A_TO_Z } from '../../data/hadithLibrary';
import { HADITH_BOOK_LIST } from '../../utils/hadithApi';
import MasteryQuizModal from '../../components/MasteryQuizModal';
import { GRAND_ISLAMIC_IQ_100 } from '../../data/grandIslamicIQ100';

const BOOK_BAR_COLORS: Record<string, string> = {
    bukhari: 'bg-amber-500',
    muslim: 'bg-sky-500',
    abudawud: 'bg-purple-500',
    tirmidhi: 'bg-rose-500',
};

export const GlobalProgressTracker: React.FC = () => {
    const {
        streak,
        islamicIQ,
        passedSurahTests,
        passedHadithChapters,
        completedProphets,
        surahProgressPercent,
        totalSurahs,
        completedLessons,
        quizRecords,
        recordQuizResult,
        quranBookmarks,
        surahBookmarks,
        hadithBookmarks,
    } = useGamification();

    const [searchQuery, setSearchQuery] = useState('');
    const [grandExamOpen, setGrandExamOpen] = useState(false);

    const totalSaved = quranBookmarks.length + surahBookmarks.length + hadithBookmarks.length;
    const grandIqRec = quizRecords['grand-islamic-iq-100'];

    const filteredSurahs = surahListData.filter(s => {
        const q = searchQuery.trim().toLowerCase();
        return !q || s.englishName.toLowerCase().includes(q) || s.name.includes(searchQuery.trim()) || String(s.number).includes(q);
    });

    const getIqRank = (score: number): string => {
        if (score >= 90) return 'Grand Scholar Tier';
        if (score >= 75) return 'Advanced Student of Knowledge';
        if (score >= 55) return 'Committed Researcher';
        if (score >= 30) return 'Growing Seeker';
        if (score > 0) return 'Beginning Learner';
        return 'Take a quiz to earn IQ';
    };

    return (
        <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 font-sans pb-36 pt-6 px-4 sm:px-6 lg:px-10">
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-4 border-white shadow-sm font-black text-slate-800 text-sm">
                        <ArrowLeft size={16} /> Home
                    </Link>
                    <Link to="/bookmarks" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-500 text-white font-black text-xs shadow-sm">
                        <Bookmark size={14} /> Saved ({totalSaved})
                    </Link>
                </div>

                {/* Top Stats Header */}
                <header className="bg-white/95 rounded-[2.5rem] p-6 sm:p-8 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.08)]">
                    <h1 className="text-3xl sm:text-5xl font-black text-slate-900">Progress &amp; Islamic IQ</h1>
                    <p className="text-xs sm:text-sm font-bold text-slate-600 mt-1">
                        Your Islamic IQ starts at 0 and grows strictly from real quizzes and mastery exams you take and pass.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
                        <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
                            <p className="text-xs font-black text-emerald-700 uppercase">Islamic IQ</p>
                            <p className="text-3xl font-black text-emerald-900 tabular-nums">{islamicIQ}</p>
                            <p className="text-[10px] font-bold text-emerald-700 mt-0.5">{getIqRank(islamicIQ)}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-200">
                            <p className="text-xs font-black text-rose-700 uppercase">Streak</p>
                            <p className="text-3xl font-black text-rose-900 flex items-center gap-1.5 tabular-nums">
                                <Heart size={22} className="fill-rose-500 text-rose-500" /> {streak}d
                            </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200">
                            <p className="text-xs font-black text-amber-800 uppercase">Lessons Read</p>
                            <p className="text-3xl font-black text-amber-900 tabular-nums">{completedLessons.length}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-sky-50 border-2 border-sky-200">
                            <p className="text-xs font-black text-sky-800 uppercase">Quizzes Taken</p>
                            <p className="text-3xl font-black text-sky-900 tabular-nums">{Object.keys(quizRecords).length}</p>
                        </div>
                    </div>
                </header>

                {/* 100-Question Hardest Islamic IQ Grand Exam Banner */}
                <section className="bg-gradient-to-br from-slate-900 via-teal-950 to-emerald-950 text-white rounded-[2.5rem] p-6 sm:p-8 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.14)] flex flex-wrap items-center justify-between gap-5">
                    <div className="space-y-2 flex-1 min-w-[250px]">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black uppercase">
                            <Brain size={13} /> Hardest Challenge · 100 Questions
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black">
                            Grand Islamic IQ Assessment Exam
                        </h2>
                        <p className="text-xs sm:text-sm font-bold text-teal-100 leading-relaxed max-w-2xl">
                            Test the true depth of your knowledge across Quran Sciences, Hadith Methodology, Seerah &amp; Ghazawat, Fiqh &amp; the Four Sunni Schools, all Previous Prophets, and the Rightly Guided Caliphs. Every answer displays red/green feedback with its exact scholarly reference.
                        </p>
                        {grandIqRec && (
                            <p className="text-xs font-black text-amber-300 tabular-nums">
                                Best Official Exam Score: {grandIqRec.bestScore} / 100 ({grandIqRec.bestScore}%)
                            </p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={() => setGrandExamOpen(true)}
                        className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shadow-[0_4px_0_#b45309] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer shrink-0"
                    >
                        <Award size={19} />
                        <span>{grandIqRec ? 'Retake 100-Q IQ Exam' : 'Start 100-Q IQ Exam'}</span>
                    </button>
                </section>

                {/* Quran + 4 Distinct Hadith Books + Prophets Progress Bars */}
                <section className="bg-white rounded-[2rem] p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-100 pb-3">
                        <h2 className="text-xl font-black text-slate-900">Mastery Progress Bars</h2>
                        <span className="text-xs font-bold text-slate-500">
                            Surahs &amp; Hadith chapters tick green after passing their 50-question exam (70%+)
                        </span>
                    </div>

                    {/* Quran Surahs */}
                    <div>
                        <div className="flex justify-between text-xs font-black mb-1.5">
                            <span className="text-emerald-900">Quran Surahs Passed ({passedSurahTests.length}/{totalSurahs})</span>
                            <span className="text-emerald-700 tabular-nums">{surahProgressPercent}%</span>
                        </div>
                        <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${surahProgressPercent}%` }} />
                        </div>
                    </div>

                    {/* 4 Distinct Hadith Books Bars */}
                    <div className="grid sm:grid-cols-2 gap-4 pt-2">
                        {HADITH_BOOK_LIST.map(book => {
                            const passedInBook = passedHadithChapters.filter(k => k.startsWith(`${book.slug}:`)).length;
                            const pct = Math.min(100, Math.round((passedInBook / Math.max(1, book.totalBooks)) * 100));
                            return (
                                <Link
                                    key={book.slug}
                                    to="/hadith"
                                    className="block p-4 rounded-2xl bg-slate-50 border-2 border-slate-200/80 hover:border-amber-400 transition-colors"
                                >
                                    <div className="flex items-center justify-between text-xs font-black mb-1.5 gap-2">
                                        <span className="text-slate-900 truncate">{book.name}</span>
                                        <span className="text-slate-600 tabular-nums shrink-0">
                                            {passedInBook}/{book.totalBooks} ch · {pct}%
                                        </span>
                                    </div>
                                    <div className="h-3 bg-white rounded-full overflow-hidden border border-slate-200">
                                        <div
                                            className={`h-full rounded-full transition-all ${BOOK_BAR_COLORS[book.slug] || 'bg-amber-500'}`}
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-500 mt-1.5">
                                        {book.arabicName} · {book.totalHadiths.toLocaleString()} total narrations
                                    </p>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Prophets Progress */}
                    <div className="pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between text-xs font-black mb-1.5">
                            <Link to="/prophets" className="text-orange-900 hover:underline inline-flex items-center gap-1.5">
                                <ScrollText size={14} className="text-orange-600" />
                                Prophets Stories Read ({completedProphets.length}/25)
                            </Link>
                            <span className="text-orange-700 tabular-nums">
                                {Math.min(100, Math.round((completedProphets.length / 25) * 100))}%
                            </span>
                        </div>
                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-orange-500 rounded-full transition-all"
                                style={{ width: `${Math.min(100, Math.round((completedProphets.length / 25) * 100))}%` }}
                            />
                        </div>
                    </div>
                </section>

                {/* 114 Surahs Completion Tracker (Ticks strictly on passing 50-Q Surah Exam) */}
                <section className="bg-white rounded-[2rem] p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-xl font-black text-slate-900">114 Surahs Exam Tracker</h2>
                            <p className="text-xs font-bold text-slate-500">
                                Open any Surah and pass its 50-question end-of-Surah exam (70%+) to earn its green tick.
                            </p>
                        </div>
                        <div className="relative">
                            <Search size={14} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Search Surah..."
                                className="pl-8 pr-3 py-1.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-xs"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5 max-h-72 overflow-y-auto">
                        {filteredSurahs.map(s => {
                            const done = passedSurahTests.includes(s.number);
                            return (
                                <Link
                                    key={s.number}
                                    to={`/quran?sura=${s.number}`}
                                    className={`p-3 rounded-2xl border-2 text-left transition-colors ${done ? 'bg-emerald-50 border-emerald-400' : 'bg-white border-slate-200 hover:border-emerald-300'}`}
                                >
                                    <div className="flex justify-between text-[11px] font-black">
                                        <span>{s.number}</span>
                                        {done && <CheckCircle2 size={13} className="text-emerald-600" />}
                                    </div>
                                    <p className="text-xs font-black text-slate-900 truncate mt-1">{s.englishName}</p>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                <section className="bg-white rounded-[2rem] p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-3">
                    <h2 className="text-xl font-black text-slate-900">A–Z Hadith Topics</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {HADITH_TOPICS_A_TO_Z.map(t => (
                            <Link key={t} to={`/hadith?topic=${encodeURIComponent(t)}`} className="p-3 rounded-2xl border-2 border-amber-200 bg-amber-50/60 font-bold text-xs text-slate-800 hover:bg-amber-100 truncate">
                                {t}
                            </Link>
                        ))}
                    </div>
                </section>
            </div>

            <MasteryQuizModal
                isOpen={grandExamOpen}
                onClose={() => setGrandExamOpen(false)}
                quizTitle="100-Question Hardest Islamic IQ Exam"
                quizSubtitle="Quran · Hadith Sciences · Seerah · Fiqh · Prophets · Caliphs & Islamic History"
                badgeLabel="Official 100-Q Islamic IQ Assessment"
                passPercent={70}
                staticQuestions={GRAND_ISLAMIC_IQ_100}
                onComplete={(score, total) => {
                    recordQuizResult('grand-islamic-iq-100', score, total);
                }}
            />
        </div>
    );
};

export default GlobalProgressTracker;
