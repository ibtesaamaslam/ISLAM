import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
    BookOpen, MessageCircle, Star, ChevronRight,
    Heart, GraduationCap, Bookmark, ScrollText, Atom, ListChecks
} from 'lucide-react';
import DailyDhikrWidget from '../components/DailyDhikrWidget';
import PrayerTimesWidget from '../components/PrayerTimesWidget';
import DailyWisdom from '../components/DailyWisdom';
import { useGamification } from '../contexts/GamificationContext';

const Home = () => {
    const { streak, lastReadHadith, lastReadQuran, lastReadLearn, lastReadDua, quranBookmarks, surahBookmarks, hadithBookmarks } = useGamification();
    const totalSaved = quranBookmarks.length + surahBookmarks.length + hadithBookmarks.length;

    return (
        <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 font-sans selection:bg-yellow-300 selection:text-blue-900 pb-28 overflow-x-hidden">

            {/* Original Fun Background Blobs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-300/40 rounded-full blur-[80px]" />
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-pink-300/40 rounded-full blur-[60px]" />
                <div className="absolute top-[40%] left-[20%] w-[20%] h-[20%] bg-lime-300/30 rounded-full blur-[50px]" />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-6">

                {/* Original Header / Brand Pill */}
                <div className="flex flex-col items-start gap-3 mb-8 pr-28 sm:pr-44">
                    <motion.header
                        initial={{ y: -30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="inline-flex items-center bg-white/90 backdrop-blur-md p-3 pr-6 rounded-full shadow-lg border-4 border-white"
                    >
                        <div className="flex items-center gap-3">
                            <div className="relative w-12 h-12 bg-gradient-to-br from-rose-500 to-orange-400 rounded-2xl rotate-3 flex items-center justify-center shadow-[0_4px_0_rgba(0,0,0,0.1)] border-4 border-white">
                                <Heart className="text-white fill-white/20" size={24} strokeWidth={2.5} />
                            </div>
                            <div className="flex flex-col leading-none">
                                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-800">
                                    RECLAIM <span className="text-rose-500">YOUR HEART</span>
                                </span>
                                <span className="text-[10px] sm:text-xs font-medium text-slate-500 italic mt-0.5">
                                    "Verily, in the remembrance of Allah do hearts find rest."
                                </span>
                            </div>
                        </div>
                    </motion.header>
                </div>

                {/* Compact Original Hero */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.05 }}
                    className="text-center max-w-4xl mx-auto mb-8"
                >
                    <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border-2 border-yellow-400 text-rose-500 font-black text-xs uppercase tracking-wide mb-4 shadow-sm">
                        <Heart size={14} className="fill-rose-500" /> {streak} Day Streak
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black leading-tight mb-3 text-white drop-shadow-[0_4px_0_rgba(0,0,0,0.12)]">
                        Learn Islam the <span className="text-yellow-300">Inspiring Way!</span>
                    </h1>

                    <p className="text-base md:text-lg text-blue-950 font-bold mb-6 leading-relaxed max-w-2xl mx-auto bg-white/60 px-5 py-3.5 rounded-3xl backdrop-blur-sm border-2 border-white/80">
                        Read the Quran, explore true stories from the Prophet (ﷺ), learn kind manners, and grow your Islamic IQ every day.
                    </p>

                    <div className="flex flex-wrap gap-3 justify-center">
                        <Link
                            to="/quran"
                            className="group inline-flex items-center gap-2 px-7 py-3 bg-[#ff6e00] hover:bg-[#ff7700] rounded-full font-black text-white text-base shadow-[0_5px_0_#c2410c,0_8px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 active:translate-y-[4px] active:shadow-none transition-all border-t border-white/30"
                        >
                            <span>Start the Adventure</span>
                            <ChevronRight size={20} strokeWidth={3.5} className="transition-transform group-hover:translate-x-0.5" />
                        </Link>
                        <Link
                            to="/bookmarks"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-amber-50 rounded-full font-black text-slate-800 text-sm shadow-[0_4px_0_rgba(0,0,0,0.12)] border-2 border-white"
                        >
                            <Bookmark size={16} className="text-rose-500" />
                            <span>Bookmarks ({totalSaved})</span>
                        </Link>
                    </div>
                </motion.div>

                {/* Primary Feature Cards Directly Below Start the Adventure */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
                    <FeatureCard
                        to="/quran"
                        icon={<BookOpen size={28} className="text-white" />}
                        title="Holy Quran"
                        desc="The eternal Word of Allah — guidance, mercy, and light for the soul."
                        color="bg-emerald-500"
                        hoverText="group-hover:text-emerald-600"
                    />
                    <FeatureCard
                        to="/hadith"
                        icon={<Star size={28} className="text-white" />}
                        title="Hadith Books"
                        desc="Bukhari, Muslim, Abu Dawood & Tirmidhi with chapter exams."
                        color="bg-amber-500"
                        hoverText="group-hover:text-amber-600"
                    />
                    <FeatureCard
                        to="/learn"
                        icon={<GraduationCap size={28} className="text-white" />}
                        title="Learn the Way of Life"
                        desc="Seerah, Fiqh, Morals, Social Life, Career & Quizzes."
                        color="bg-purple-500"
                        hoverText="group-hover:text-purple-600"
                    />
                    <FeatureCard
                        to="/prophets"
                        icon={<ScrollText size={28} className="text-white" />}
                        title="Life of Prophets"
                        desc="Complete detailed timelines from Adam (AS) to Muhammad ﷺ."
                        color="bg-orange-500"
                        hoverText="group-hover:text-orange-600"
                    />
                    <FeatureCard
                        to="/chat"
                        icon={<MessageCircle size={28} className="text-white" />}
                        title="Ask by Topic"
                        desc="Grounded references: Quran, Hadith & Fiqh perspective."
                        color="bg-sky-500"
                        hoverText="group-hover:text-sky-600"
                    />
                </div>

                {/* Discover & Practice Companion Row */}
                <div className="grid sm:grid-cols-2 gap-4 mb-7">
                    <Link
                        to="/discover"
                        className="flex items-center gap-4 p-5 rounded-3xl bg-white border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all group"
                    >
                        <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shrink-0 shadow-[0_4px_0_rgba(0,0,0,0.18)]">
                            <Atom size={28} className="text-white" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="text-xl font-black text-slate-800 group-hover:text-indigo-700 transition-colors">Discover</h3>
                                <span className="font-nastaliq text-base text-indigo-800 shrink-0" lang="ur">اسلام اور جدید دنیا</span>
                            </div>
                            <p className="text-slate-600 font-bold text-xs sm:text-sm leading-relaxed">
                                Science, space, aliens, AI, bioethics, climate &amp; finance — facts, revelation &amp; scholarly clarity.
                            </p>
                        </div>
                        <ChevronRight size={20} className="text-indigo-600 shrink-0" />
                    </Link>

                    <Link
                        to="/practice"
                        className="flex items-center gap-4 p-5 rounded-3xl bg-white border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all group"
                    >
                        <div className="w-14 h-14 bg-teal-600 rounded-2xl flex items-center justify-center shrink-0 shadow-[0_4px_0_rgba(0,0,0,0.18)]">
                            <ListChecks size={28} className="text-white" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="text-xl font-black text-slate-800 group-hover:text-teal-700 transition-colors">Practice</h3>
                                <span className="font-nastaliq text-base text-teal-800 shrink-0" lang="ur">عبادات کا طریقہ</span>
                            </div>
                            <p className="text-slate-600 font-bold text-xs sm:text-sm leading-relaxed">
                                Step-by-step Wudu, Ghusl, Tayammum, Salah, Jumu’ah, Eid, Janazah, Fasting, Zakat &amp; Hajj.
                            </p>
                        </div>
                        <ChevronRight size={20} className="text-teal-600 shrink-0" />
                    </Link>
                </div>

                {/* Recent Reading Quick Resume Strip */}
                {(lastReadQuran || lastReadHadith || lastReadLearn || lastReadDua) && (
                    <div className="mb-7 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {lastReadQuran && (
                            <Link
                                to="/quran?resume=1"
                                className="flex items-center justify-between gap-2 bg-emerald-50/95 px-4 py-3 rounded-2xl border-4 border-white shadow-[0_5px_0_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all"
                            >
                                <div className="min-w-0">
                                    <span className="text-[10px] font-black uppercase text-emerald-800 block">Resume Quran</span>
                                    <p className="text-xs font-black text-slate-800 truncate">{lastReadQuran.surahName} · Ayah {lastReadQuran.ayah}</p>
                                </div>
                                <ChevronRight size={16} className="text-emerald-700 shrink-0" />
                            </Link>
                        )}
                        {lastReadHadith && (
                            <Link
                                to="/hadith?resume=1"
                                className="flex items-center justify-between gap-2 bg-amber-50/95 px-4 py-3 rounded-2xl border-4 border-white shadow-[0_5px_0_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all"
                            >
                                <div className="min-w-0">
                                    <span className="text-[10px] font-black uppercase text-amber-800 block">Resume Hadith</span>
                                    <p className="text-xs font-black text-slate-800 truncate">{lastReadHadith.header} #{lastReadHadith.hadithNumber}</p>
                                </div>
                                <ChevronRight size={16} className="text-amber-700 shrink-0" />
                            </Link>
                        )}
                        {lastReadLearn && (
                            <Link
                                to={`/learn?tab=${lastReadLearn.tab}&resume=${encodeURIComponent(lastReadLearn.id)}`}
                                className="flex items-center justify-between gap-2 bg-purple-50/95 px-4 py-3 rounded-2xl border-4 border-white shadow-[0_5px_0_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all"
                            >
                                <div className="min-w-0">
                                    <span className="text-[10px] font-black uppercase text-purple-800 block">Resume {lastReadLearn.sectionLabel}</span>
                                    <p className="text-xs font-black text-slate-800 truncate">{lastReadLearn.title}</p>
                                </div>
                                <ChevronRight size={16} className="text-purple-700 shrink-0" />
                            </Link>
                        )}
                        {lastReadDua && (
                            <Link
                                to={`/duas?resume=${encodeURIComponent(lastReadDua.id)}`}
                                className="flex items-center justify-between gap-2 bg-rose-50/95 px-4 py-3 rounded-2xl border-4 border-white shadow-[0_5px_0_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all"
                            >
                                <div className="min-w-0">
                                    <span className="text-[10px] font-black uppercase text-rose-800 block">Resume Dua</span>
                                    <p className="text-xs font-black text-slate-800 truncate">{lastReadDua.title}</p>
                                </div>
                                <ChevronRight size={16} className="text-rose-700 shrink-0" />
                            </Link>
                        )}
                    </div>
                )}

                {/* Compact 6-Prayer Strip (includes Jummah) */}
                <div className="mb-7">
                    <PrayerTimesWidget />
                </div>

                {/* Compact Daily Zikr & Daily Wisdom Side by Side */}
                <div className="grid lg:grid-cols-2 gap-6 mb-8 items-stretch">
                    <DailyDhikrWidget />
                    <DailyWisdom />
                </div>

                {/* Clean Quick Links Footer */}
                <footer className="mt-10 bg-white/75 backdrop-blur-sm rounded-3xl p-5 border-2 border-white flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-700">
                    <span>Reclaim Your Heart — Authentic Quran, Complete Hadith &amp; Lifelong Islamic IQ</span>
                    <div className="flex items-center gap-4">
                        <Link to="/learn?tab=prospects" className="hover:text-emerald-700">Way of Life</Link>
                        <Link to="/progress" className="hover:text-emerald-700">Progress</Link>
                        <Link to="/achievements" className="hover:text-emerald-700">Badges</Link>
                        <Link to="/bookmarks" className="hover:text-emerald-700">Bookmarks</Link>
                    </div>
                </footer>
            </div>
        </div>
    );
};

const FeatureCard = ({ to, icon, title, desc, color, hoverText }: { to: string; icon: React.ReactNode; title: string; desc: string; color: string; hoverText: string }) => (
    <Link
        to={to}
        className="block h-full p-5 rounded-3xl bg-white border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.1)] hover:-translate-y-1.5 transition-all duration-200 group overflow-hidden relative"
    >
        <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-3 shadow-[0_4px_0_rgba(0,0,0,0.18)]`}>
            {icon}
        </div>
        <h3 className={`text-xl font-black text-slate-800 mb-1 ${hoverText} transition-colors`}>{title}</h3>
        <p className="text-slate-600 font-bold text-xs sm:text-sm leading-relaxed">{desc}</p>
    </Link>
);

export default Home;
