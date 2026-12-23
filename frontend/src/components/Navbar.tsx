import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, MessageCircle, Home, Star, GraduationCap, ScrollText, Bookmark, Compass, Heart, Atom, ListChecks } from 'lucide-react';
import { motion } from 'motion/react';
import { useGamification } from '../contexts/GamificationContext';
import LevelsAndAchievementsModal from './LevelsAndAchievementsModal';

const Navbar: React.FC = () => {
    const location = useLocation();
    const { points, level, streak, quranBookmarks, surahBookmarks, hadithBookmarks } = useGamification();
    const [isLevelsModalOpen, setIsLevelsModalOpen] = useState(false);

    const totalSaved = quranBookmarks.length + surahBookmarks.length + hadithBookmarks.length;

    const navItems = [
        {
            to: '/', icon: Home, label: 'Home',
            activeBg: 'bg-indigo-600', activeBorder: 'border-indigo-800', shadowColor: 'shadow-indigo-300/60',
            idleClass: 'bg-indigo-50/90 hover:bg-indigo-100 text-indigo-700 border-indigo-200',
        },
        {
            to: '/quran', icon: BookOpen, label: 'Quran',
            activeBg: 'bg-emerald-500', activeBorder: 'border-emerald-700', shadowColor: 'shadow-emerald-300/60',
            idleClass: 'bg-emerald-50/90 hover:bg-emerald-100 text-emerald-700 border-emerald-200',
        },
        {
            to: '/hadith', icon: Star, label: 'Hadith',
            activeBg: 'bg-amber-500', activeBorder: 'border-amber-700', shadowColor: 'shadow-amber-300/60',
            idleClass: 'bg-amber-50/90 hover:bg-amber-100 text-amber-700 border-amber-200',
        },
        {
            to: '/learn', icon: GraduationCap, label: 'Learn',
            activeBg: 'bg-purple-500', activeBorder: 'border-purple-700', shadowColor: 'shadow-purple-300/60',
            idleClass: 'bg-purple-50/90 hover:bg-purple-100 text-purple-700 border-purple-200',
        },
        {
            to: '/prophets', icon: ScrollText, label: 'Prophets',
            activeBg: 'bg-orange-500', activeBorder: 'border-orange-700', shadowColor: 'shadow-orange-300/60',
            idleClass: 'bg-orange-50/90 hover:bg-orange-100 text-orange-700 border-orange-200',
        },
        {
            to: '/discover', icon: Atom, label: 'Discover',
            activeBg: 'bg-indigo-600', activeBorder: 'border-indigo-800', shadowColor: 'shadow-indigo-300/60',
            idleClass: 'bg-indigo-50/90 hover:bg-indigo-100 text-indigo-700 border-indigo-200',
        },
        {
            to: '/practice', icon: ListChecks, label: 'Practice',
            activeBg: 'bg-cyan-600', activeBorder: 'border-cyan-800', shadowColor: 'shadow-cyan-300/60',
            idleClass: 'bg-cyan-50/90 hover:bg-cyan-100 text-cyan-700 border-cyan-200',
        },
        {
            to: '/bookmarks', icon: Bookmark, label: totalSaved > 0 ? `Saved (${totalSaved})` : 'Saved',
            activeBg: 'bg-rose-500', activeBorder: 'border-rose-700', shadowColor: 'shadow-rose-300/60',
            idleClass: 'bg-rose-50/90 hover:bg-rose-100 text-rose-700 border-rose-200',
        },
        {
            to: '/progress', icon: Compass, label: 'Progress',
            activeBg: 'bg-teal-600', activeBorder: 'border-teal-800', shadowColor: 'shadow-teal-300/60',
            idleClass: 'bg-teal-50/90 hover:bg-teal-100 text-teal-700 border-teal-200',
        },
        {
            to: '/chat', icon: MessageCircle, label: 'Ask AI',
            activeBg: 'bg-sky-500', activeBorder: 'border-sky-700', shadowColor: 'shadow-sky-300/60',
            idleClass: 'bg-sky-50/90 hover:bg-sky-100 text-sky-700 border-sky-200',
        },
    ];

    return (
        <>
            {/* Compact Top-Right Streak (Heart) + Level Badge */}
            <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
                <div
                    className="bg-white px-3 py-1.5 rounded-full shadow-[0_4px_0_#f43f5e] border-2 border-rose-200 flex items-center gap-1.5"
                    title="Daily streak"
                >
                    <Heart className="text-rose-500 fill-rose-500" size={16} />
                    <span className="font-black text-slate-800 text-xs sm:text-sm tabular-nums">{streak}</span>
                </div>

                <button
                    type="button"
                    onClick={() => setIsLevelsModalOpen(true)}
                    className="focus:outline-none cursor-pointer"
                    title="View Levels & Achievements"
                >
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white px-3 py-1.5 rounded-full shadow-[0_4px_0_#fbbf24] border-2 border-amber-200 flex items-center gap-1.5 active:shadow-none active:translate-y-[4px] transition-all"
                    >
                        <span className="text-[10px] font-black bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full uppercase">
                            Lvl {level}
                        </span>
                        <Star className="text-amber-400 fill-amber-400" size={16} strokeWidth={2.5} />
                        <span className="font-black text-slate-700 text-xs sm:text-sm tabular-nums">{points}</span>
                    </motion.div>
                </button>
            </div>

            <LevelsAndAchievementsModal
                isOpen={isLevelsModalOpen}
                onClose={() => setIsLevelsModalOpen(false)}
            />

            {/* Restored Original Friendly Floating Bottom Nav (distinct colors matching HomeScreen) */}
            <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white/98 backdrop-blur-2xl p-2 rounded-[2rem] shadow-[0_14px_36px_rgba(0,0,0,0.2)] border-2 border-slate-200/90 flex gap-1 sm:gap-2 z-50 max-w-[97vw] overflow-x-auto scrollbar-hide">
                {navItems.map(item => {
                    const isActive = item.to === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(item.to);
                    const Icon = item.icon;
                    return (
                        <Link key={item.to} to={item.to} className="relative group shrink-0">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`flex flex-col items-center justify-center w-11 h-12 sm:w-15 sm:h-14 md:w-[74px] md:h-16 rounded-2xl transition-all duration-200 border-b-4 active:border-b-0 active:translate-y-1 ${
                                    isActive
                                        ? `${item.activeBg} ${item.activeBorder} text-white shadow-lg ${item.shadowColor}`
                                        : item.idleClass
                                }`}
                            >
                                <Icon strokeWidth={2.6} className="w-4 h-4 sm:w-5 sm:h-5" />
                                <span className="text-[9px] sm:text-[10px] font-black mt-0.5 uppercase tracking-wide truncate max-w-full px-1">
                                    {item.label}
                                </span>
                            </motion.div>
                        </Link>
                    );
                })}
            </nav>
        </>
    );
};

export default Navbar;
