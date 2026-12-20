import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Lock, Award, Search, Heart } from 'lucide-react';
import { useGamification } from '../../contexts/GamificationContext';
import { generateFocusedBadges, GalleryBadge } from '../../data/badgesCatalog';

export default function AchievementGallery() {
    const {
        streak,
        exploredSurahs,
        exploredHadiths,
        quranBookmarks,
        surahBookmarks,
        hadithBookmarks,
        completedLessons,
        quizRecords,
        askTopicCount,
        islamicIQ,
        unlockedAchievements,
    } = useGamification();

    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState<string>('');

    const badges = useMemo<GalleryBadge[]>(() => {
        const list = generateFocusedBadges({
            streak,
            exploredSurahsCount: exploredSurahs.length,
            exploredHadithsCount: exploredHadiths.length,
            quranBookmarksCount: quranBookmarks.length + surahBookmarks.length,
            hadithBookmarksCount: hadithBookmarks.length,
            completedLessonsCount: completedLessons.length,
            quizzesCompleted: Object.keys(quizRecords).length,
            askTopicCount,
            islamicIQ,
        });
        return list.map(b => ({
            ...b,
            unlocked: unlockedAchievements.includes(b.id) || b.progressCurrent >= b.progressTarget,
        }));
    }, [
        streak,
        exploredSurahs.length,
        exploredHadiths.length,
        quranBookmarks.length,
        surahBookmarks.length,
        hadithBookmarks.length,
        completedLessons.length,
        quizRecords,
        askTopicCount,
        islamicIQ,
        unlockedAchievements,
    ]);

    const filteredBadges = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return badges.filter(b => {
            if (selectedCategory !== 'all' && b.category !== selectedCategory) return false;
            if (!q) return true;
            return (
                b.title.toLowerCase().includes(q) ||
                b.description.toLowerCase().includes(q) ||
                b.quote.toLowerCase().includes(q)
            );
        });
    }, [badges, selectedCategory, searchQuery]);

    const unlockedCount = badges.filter(b => b.unlocked).length;

    const categories = [
        { id: 'all', label: 'All' },
        { id: 'consistency', label: 'Consistency' },
        { id: 'quran', label: 'Quran' },
        { id: 'hadith', label: 'Hadith' },
        { id: 'learning', label: 'Islamic IQ' },
        { id: 'inquiry', label: 'Ask by Topic' },
    ];

    return (
        <div className="min-h-screen bg-sky-300 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed pb-32 pt-20 sm:pt-24 px-4 sm:px-6 font-sans text-slate-900">
            <div className="max-w-5xl mx-auto space-y-6">
                <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 text-sky-800 font-black text-sm shadow-sm hover:bg-white transition-colors"
                >
                    <ArrowLeft size={16} />
                    <span>Home</span>
                </Link>

                <header className="bg-white rounded-[2.5rem] p-6 sm:p-8 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.08)] flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black uppercase tracking-wider">
                            <Award size={14} /> Focused Milestones
                        </span>
                        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 mt-2">
                            Learning Badges
                        </h1>
                        <p className="text-sm sm:text-base font-bold text-slate-600 mt-1">
                            Milestones tied directly to Quran study, Hadith reading, Way of Life lessons, and Islamic IQ quizzes.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 tabular-nums">
                        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-700 font-black">
                            <Heart size={18} className="fill-rose-500 text-rose-500" />
                            <span>{streak}</span>
                            <span className="text-xs font-bold text-rose-600">days</span>
                        </div>
                        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-800 font-black">
                            <Award size={18} className="text-emerald-600" />
                            <span>{unlockedCount} / {badges.length}</span>
                            <span className="text-xs font-bold text-emerald-700">earned</span>
                        </div>
                    </div>
                </header>

                {/* Search & Filter */}
                <div className="bg-white rounded-[2rem] p-4 sm:p-5 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
                                    selectedCategory === cat.id
                                        ? 'bg-sky-500 text-white shadow-[0_3px_0_#0284c7]'
                                        : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full sm:w-64">
                        <Search size={16} className="text-sky-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Filter badges..."
                            className="w-full pl-10 pr-4 py-2 rounded-full border-2 border-sky-100 bg-sky-50/60 text-sm font-bold text-slate-800 focus:outline-none focus:border-sky-400"
                        />
                    </div>
                </div>

                {/* Badges Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredBadges.map(badge => {
                        const pct = Math.min(100, Math.round((badge.progressCurrent / badge.progressTarget) * 100));
                        return (
                            <article
                                key={badge.id}
                                className={`bg-white rounded-[2rem] p-5 border-4 shadow-[0_8px_0_rgba(0,0,0,0.08)] flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5 ${
                                    badge.unlocked ? 'border-emerald-300' : 'border-white'
                                }`}
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${
                                            badge.unlocked
                                                ? 'bg-emerald-100 text-emerald-800'
                                                : 'bg-slate-100 text-slate-500'
                                        }`}>
                                            {badge.unlocked ? <CheckCircle2 size={14} /> : <Lock size={13} />}
                                            <span>{badge.unlocked ? 'Earned' : 'In Progress'}</span>
                                        </span>
                                        <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black tabular-nums">
                                            +{badge.xpReward} XP
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                                            badge.unlocked ? 'bg-emerald-100 text-emerald-700' : 'bg-sky-50 text-sky-300'
                                        }`}>
                                            <Award size={22} />
                                        </div>
                                        <div>
                                            <h2 className="text-lg font-black text-slate-900 leading-snug">{badge.title}</h2>
                                            <p className="text-xs sm:text-sm font-bold text-slate-600 leading-relaxed mt-1">{badge.description}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2 pt-3 border-t-2 border-slate-100">
                                    <div className="flex justify-between text-xs font-black text-slate-600 tabular-nums">
                                        <span>Progress</span>
                                        <span>{badge.progressCurrent} / {badge.progressTarget}</span>
                                    </div>
                                    <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all ${badge.unlocked ? 'bg-emerald-500' : 'bg-sky-500'}`}
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                    <p className="text-xs italic font-bold text-slate-500 line-clamp-2">“{badge.quote}”</p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
