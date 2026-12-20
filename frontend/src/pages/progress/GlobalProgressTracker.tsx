import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Heart, Bookmark, CheckCircle2, Search } from 'lucide-react';
import { useGamification } from '../../contexts/GamificationContext';
import surahListData from '../../data/surahList.json';
import { HADITH_TOPICS_A_TO_Z } from '../../data/hadithLibrary';

export const GlobalProgressTracker: React.FC = () => {
    const {
        streak,
        islamicIQ,
        exploredSurahs,
        exploredHadiths,
        markSurahExplored,
        surahProgressPercent,
        hadithProgressPercent,
        totalSurahs,
        targetHadiths,
        completedLessons,
        quizRecords,
        quranBookmarks,
        surahBookmarks,
        hadithBookmarks,
    } = useGamification();

    const [searchQuery, setSearchQuery] = useState('');
    const totalSaved = quranBookmarks.length + surahBookmarks.length + hadithBookmarks.length;

    const filteredSurahs = surahListData.filter(s => {
        const q = searchQuery.trim().toLowerCase();
        return !q || s.englishName.toLowerCase().includes(q) || s.name.includes(searchQuery.trim()) || String(s.number).includes(q);
    });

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

                <header className="bg-white/95 rounded-[2.5rem] p-6 sm:p-8 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.08)]">
                    <h1 className="text-3xl sm:text-5xl font-black text-slate-900">Progress &amp; Islamic IQ</h1>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
                        <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
                            <p className="text-xs font-black text-emerald-700 uppercase">Islamic IQ</p>
                            <p className="text-3xl font-black text-emerald-900 tabular-nums">{islamicIQ}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-200">
                            <p className="text-xs font-black text-rose-700 uppercase">Streak</p>
                            <p className="text-3xl font-black text-rose-900 flex items-center gap-1.5 tabular-nums">
                                <Heart size={22} className="fill-rose-500 text-rose-500" /> {streak}d
                            </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200">
                            <p className="text-xs font-black text-amber-800 uppercase">Lessons</p>
                            <p className="text-3xl font-black text-amber-900 tabular-nums">{completedLessons.length}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-sky-50 border-2 border-sky-200">
                            <p className="text-xs font-black text-sky-800 uppercase">Quizzes</p>
                            <p className="text-3xl font-black text-sky-900 tabular-nums">{Object.keys(quizRecords).length}</p>
                        </div>
                    </div>
                </header>

                <section className="bg-white rounded-[2rem] p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-5">
                    <div>
                        <div className="flex justify-between text-xs font-black mb-1.5">
                            <span>Quran Surahs ({exploredSurahs.length}/{totalSurahs})</span>
                            <span>{surahProgressPercent}%</span>
                        </div>
                        <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${surahProgressPercent}%` }} />
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-xs font-black mb-1.5">
                            <span>Hadith Studied ({exploredHadiths.length}/{targetHadiths})</span>
                            <span>{hadithProgressPercent}%</span>
                        </div>
                        <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500 rounded-full" style={{ width: `${hadithProgressPercent}%` }} />
                        </div>
                    </div>
                </section>

                <section className="bg-white rounded-[2rem] p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-xl font-black text-slate-900">114 Surahs Tracker</h2>
                        <div className="relative">
                            <Search size={14} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search Surah..." className="pl-8 pr-3 py-1.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-xs" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5 max-h-72 overflow-y-auto">
                        {filteredSurahs.map(s => {
                            const done = exploredSurahs.includes(s.number);
                            return (
                                <button key={s.number} type="button" onClick={() => markSurahExplored(s.number)} className={`p-3 rounded-2xl border-2 text-left cursor-pointer ${done ? 'bg-emerald-50 border-emerald-400' : 'bg-white border-slate-200'}`}>
                                    <div className="flex justify-between text-[11px] font-black">
                                        <span>{s.number}</span>
                                        {done && <CheckCircle2 size={13} className="text-emerald-600" />}
                                    </div>
                                    <p className="text-xs font-black text-slate-900 truncate mt-1">{s.englishName}</p>
                                </button>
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
        </div>
    );
};

export default GlobalProgressTracker;
