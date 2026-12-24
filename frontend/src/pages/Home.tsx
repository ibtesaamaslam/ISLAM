import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
    BookOpen, MessageCircle, Star, ChevronRight,
    Heart, GraduationCap, Sparkles, ScrollText, Atom, ListChecks
} from 'lucide-react';
import DailyDhikrWidget from '../components/DailyDhikrWidget';
import PrayerTimesWidget from '../components/PrayerTimesWidget';
import DailyWisdom from '../components/DailyWisdom';
import { useGamification } from '../contexts/GamificationContext';

const Home = () => {
    const { streak, lastReadHadith, lastReadQuran, lastReadLearn, lastReadDua } = useGamification();

    const scrollToZikrWisdom = () => {
        document.getElementById('daily-zikr-wisdom')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 font-sans selection:bg-yellow-300 selection:text-blue-900 pb-40 md:pb-28 overflow-x-hidden">

            {/* Original Fun Background Blobs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-300/40 rounded-full blur-[80px]" />
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-pink-300/40 rounded-full blur-[60px]" />
                <div className="absolute top-[40%] left-[20%] w-[20%] h-[20%] bg-lime-300/30 rounded-full blur-[50px]" />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-6">

                {/* Header / Brand Pill — stacked cleanly below score badge on mobile with zero overlap */}
                <div className="flex flex-col items-start gap-3 pt-12 sm:pt-0 mb-6 sm:mb-8 sm:pr-44">
                    <motion.header
                        initial={{ y: -30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="inline-flex items-center w-full sm:w-auto bg-white/95 backdrop-blur-md p-3 pr-4 sm:p-3.5 sm:pr-7 rounded-3xl sm:rounded-full shadow-lg border-4 border-white"
                    >
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="relative w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-gradient-to-br from-rose-500 to-orange-400 rounded-2xl rotate-3 flex items-center justify-center shadow-[0_4px_0_rgba(0,0,0,0.1)] border-4 border-white">
                                <Heart className="text-white fill-white/20 w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.5} />
                            </div>
                            <div className="flex flex-col leading-none min-w-0">
                                <span className="text-lg sm:text-2xl font-black tracking-tight text-slate-800 whitespace-nowrap">
                                    RECLAIM <span className="text-rose-500">YOUR HEART</span>
                                </span>
                                <span className="text-xs sm:text-sm font-bold text-slate-700 italic mt-1 leading-snug">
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
                        <button
                            type="button"
                            onClick={scrollToZikrWisdom}
                            className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 bg-white hover:bg-amber-50 active:translate-y-[3px] active:shadow-none rounded-full font-black text-slate-800 text-sm shadow-[0_4px_0_rgba(0,0,0,0.12)] border-2 border-white transition-all cursor-pointer"
                        >
                            <Sparkles size={16} className="text-amber-500 fill-amber-300/60" />
                            <span>Daily Zikr &amp; Wisdom</span>
                        </button>
                    </div>
                </motion.div>

                {/* Primary Feature Cards — 2x2 compact grid on mobile, 5 across on desktop */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <FeatureCard
                        to="/quran"
                        icon={<BookOpen className="w-5 h-5 sm:w-7 sm:h-7 text-white" />}
                        urduTitle="قرآنِ مجید"
                        title="Holy Quran"
                        desc="The eternal Word of Allah — guidance, mercy, and light for the soul."
                        color="bg-emerald-500"
                        urduColor="text-emerald-800"
                        hoverText="group-hover:text-emerald-600"
                    />
                    <FeatureCard
                        to="/hadith"
                        icon={<Star className="w-5 h-5 sm:w-7 sm:h-7 text-white" />}
                        urduTitle="کتبِ احادیث"
                        title="Hadith Books"
                        desc="Bukhari, Muslim, Abu Dawood & Tirmidhi with chapter exams."
                        color="bg-amber-500"
                        urduColor="text-amber-800"
                        hoverText="group-hover:text-amber-600"
                    />
                    <FeatureCard
                        to="/learn"
                        icon={<GraduationCap className="w-5 h-5 sm:w-7 sm:h-7 text-white" />}
                        urduTitle="طریقۂ زندگی سیکھیں"
                        title="Learn the Way of Life"
                        desc="Seerah, Fiqh, Morals, Social Life, Career & Quizzes."
                        color="bg-purple-500"
                        urduColor="text-purple-800"
                        hoverText="group-hover:text-purple-600"
                    />
                    <FeatureCard
                        to="/prophets"
                        icon={<ScrollText className="w-5 h-5 sm:w-7 sm:h-7 text-white" />}
                        urduTitle="قصص الانبیاء"
                        title="Life of Prophets"
                        desc="Complete detailed timelines from Adam (AS) to Muhammad ﷺ."
                        color="bg-orange-500"
                        urduColor="text-orange-800"
                        hoverText="group-hover:text-orange-600"
                    />
                    <div className="col-span-2 lg:col-span-1">
                        <FeatureCard
                            to="/chat"
                            icon={<MessageCircle className="w-5 h-5 sm:w-7 sm:h-7 text-white" />}
                            urduTitle="موضوع کے لحاظ سے پوچھیں"
                            title="Ask by Topic"
                            desc="Grounded references: Quran, Hadith & Fiqh perspective."
                            color="bg-sky-500"
                            urduColor="text-sky-800"
                            hoverText="group-hover:text-sky-600"
                        />
                    </div>
                </div>

                {/* Discover & Practice Companion Row — compact 2-by-2 side-by-side on mobile */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-7">
                    <Link
                        to="/discover"
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4 p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.09)] sm:shadow-[0_8px_0_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all group h-full"
                    >
                        <div className="w-10 h-10 sm:w-14 sm:h-14 bg-indigo-600 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 shadow-[0_3px_0_rgba(0,0,0,0.18)] sm:shadow-[0_4px_0_rgba(0,0,0,0.18)]">
                            <Atom className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                        </div>
                        <div className="min-w-0 flex-1 w-full">
                            <p className="font-nastaliq text-lg sm:text-xl text-indigo-800 text-right mb-1" dir="rtl" lang="ur">
                                اسلام اور جدید دنیا
                            </p>
                            <h3 className="text-sm sm:text-xl font-black text-slate-800 group-hover:text-indigo-700 transition-colors leading-tight mb-0.5">
                                Discover
                            </h3>
                            <p className="text-slate-600 font-bold text-[11px] sm:text-sm leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                                Science, space, aliens, AI, bioethics, climate &amp; finance — facts, revelation &amp; scholarly clarity.
                            </p>
                        </div>
                        <ChevronRight size={20} className="hidden sm:block text-indigo-600 shrink-0" />
                    </Link>

                    <Link
                        to="/practice"
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4 p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.09)] sm:shadow-[0_8px_0_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all group h-full"
                    >
                        <div className="w-10 h-10 sm:w-14 sm:h-14 bg-teal-600 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 shadow-[0_3px_0_rgba(0,0,0,0.18)] sm:shadow-[0_4px_0_rgba(0,0,0,0.18)]">
                            <ListChecks className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                        </div>
                        <div className="min-w-0 flex-1 w-full">
                            <p className="font-nastaliq text-lg sm:text-xl text-teal-800 text-right mb-1" dir="rtl" lang="ur">
                                عبادات کا طریقہ
                            </p>
                            <h3 className="text-sm sm:text-xl font-black text-slate-800 group-hover:text-teal-700 transition-colors leading-tight mb-0.5">
                                Practice
                            </h3>
                            <p className="text-slate-600 font-bold text-[11px] sm:text-sm leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                                Step-by-step Wudu, Ghusl, Tayammum, Salah, Jumu’ah, Eid, Janazah, Fasting, Zakat &amp; Hajj.
                            </p>
                        </div>
                        <ChevronRight size={20} className="hidden sm:block text-teal-600 shrink-0" />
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
                <div id="daily-zikr-wisdom" className="scroll-mt-6 grid lg:grid-cols-2 gap-6 mb-8 items-stretch">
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

const FeatureCard = ({
    to,
    icon,
    urduTitle,
    title,
    desc,
    color,
    urduColor,
    hoverText,
}: {
    to: string;
    icon: React.ReactNode;
    urduTitle: string;
    title: string;
    desc: string;
    color: string;
    urduColor: string;
    hoverText: string;
}) => (
    <Link
        to={to}
        className="block h-full p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.09)] sm:shadow-[0_8px_0_rgba(0,0,0,0.1)] hover:-translate-y-1.5 transition-all duration-200 group overflow-hidden relative"
    >
        <div className={`w-10 h-10 sm:w-14 sm:h-14 ${color} rounded-xl sm:rounded-2xl flex items-center justify-center mb-2 sm:mb-3 shadow-[0_3px_0_rgba(0,0,0,0.18)] sm:shadow-[0_4px_0_rgba(0,0,0,0.18)]`}>
            {icon}
        </div>
        <p className={`font-nastaliq text-lg sm:text-xl ${urduColor} text-right mb-1`} dir="rtl" lang="ur">
            {urduTitle}
        </p>
        <h3 className={`text-sm sm:text-xl font-black text-slate-800 mb-0.5 sm:mb-1 leading-tight ${hoverText} transition-colors`}>
            {title}
        </h3>
        <p className="text-slate-600 font-bold text-[11px] sm:text-sm leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
            {desc}
        </p>
    </Link>
);

export default Home;
