import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, MessageCircle, Home, Star, GraduationCap, ScrollText, Bookmark, Compass, Atom, ListChecks } from 'lucide-react';
import { motion } from 'motion/react';
import { useGamification } from '../contexts/GamificationContext';
import LevelsAndAchievementsModal from './LevelsAndAchievementsModal';

const Navbar: React.FC = () => {
    const location = useLocation();
    const { points, level, quranBookmarks, surahBookmarks, hadithBookmarks } = useGamification();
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
            to: '/bookmarks', icon: Bookmark, label: 'Saved', badge: totalSaved > 0 ? totalSaved : undefined,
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
            {/* Compact Top-Right Level & Score Badge (streak already shown on Home hero) */}
            <div className="fixed top-2.5 right-3 sm:top-4 sm:right-4 z-50 flex items-center">
                <button
                    type="button"
                    onClick={() => setIsLevelsModalOpen(true)}
                    className="focus:outline-none cursor-pointer"
                    title="View Levels & Achievements"
                >
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-[0_4px_0_#fbbf24] border-2 border-amber-200 flex items-center gap-1.5 active:shadow-none active:translate-y-[4px] transition-all"
                    >
                        <span className="text-[10px] font-black bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full uppercase">
                            Lvl {level}
                        </span>
                        <Star className="text-amber-400 fill-amber-400" size={15} strokeWidth={2.5} />
                        <span className="font-black text-slate-700 text-xs sm:text-sm tabular-nums">{points}</span>
                    </motion.div>
                </button>
            </div>

            <LevelsAndAchievementsModal
                isOpen={isLevelsModalOpen}
                onClose={() => setIsLevelsModalOpen(false)}
            />

            {/* Bottom Nav: full-width edge-to-edge 2x5 large readable grid on mobile; centered floating row on desktop */}
            <nav className="fixed bottom-0 left-0 right-0 w-full max-w-none bg-white/98 backdrop-blur-2xl px-1.5 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] rounded-t-2xl rounded-b-none border-t-2 border-x-0 border-b-0 border-slate-200 shadow-[0_-8px_28px_rgba(0,0,0,0.14)] z-50 grid grid-cols-5 gap-1 md:bottom-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-auto md:max-w-[98vw] md:p-2 md:rounded-[2rem] md:border-2 md:shadow-[0_14px_36px_rgba(0,0,0,0.2)] md:flex md:flex-nowrap md:gap-1.5 lg:gap-2">
                {navItems.map(item => {
                    const isActive = item.to === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(item.to);
                    const Icon = item.icon;
                    return (
                        <Link key={item.to} to={item.to} className="relative group block md:shrink-0">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`relative flex flex-col items-center justify-center w-full h-14 md:w-[68px] md:h-15 lg:w-[74px] lg:h-16 px-0.5 rounded-xl md:rounded-2xl transition-all duration-200 border-b-[3px] md:border-b-4 active:border-b-0 active:translate-y-0.5 ${
                                    isActive
                                        ? `${item.activeBg} ${item.activeBorder} text-white shadow-lg ${item.shadowColor}`
                                        : item.idleClass
                                }`}
                            >
                                {'badge' in item && item.badge !== undefined && (
                                    <span className="absolute -top-1 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-rose-600 text-white text-[9px] font-black leading-[17px] text-center shadow-sm tabular-nums">
                                        {item.badge}
                                    </span>
                                )}
                                <Icon strokeWidth={2.5} className="w-5 h-5 shrink-0" />
                                <span className="text-[10px] sm:text-[11px] md:text-[10px] font-black mt-1 leading-tight tracking-tight whitespace-nowrap">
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
