import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Star, Compass, ChevronRight, Sparkles, Trophy } from 'lucide-react';
import { useGamification } from '../contexts/GamificationContext';
import { playAiVoice, stopCurrentAiVoice, VoicePlaybackController } from '../utils/aiVoice';
import PlayExplainBar from './PlayExplainBar';

export const GlobalProgressWidget: React.FC = () => {
    const { 
        exploredSurahs, 
        exploredHadiths, 
        surahProgressPercent, 
        hadithProgressPercent, 
        overallProgressPercent,
        totalSurahs,
        targetHadiths,
        points,
        level 
    } = useGamification();

    const [isPlaying, setIsPlaying] = useState(false);
    const [showExplain, setShowExplain] = useState(false);
    const activeVoiceRef = React.useRef<VoicePlaybackController | null>(null);

    const stopVoice = () => {
        if (activeVoiceRef.current) {
            try { activeVoiceRef.current.stop(); } catch {}
            activeVoiceRef.current = null;
        }
        stopCurrentAiVoice();
        setIsPlaying(false);
    };

    // Unified voice sequence: [Arabic -> Urdu -> English]
    const handlePlay = async () => {
        if (isPlaying) {
            stopVoice();
            return;
        }

        stopVoice();
        setIsPlaying(true);

        try {
            // 1. Arabic
            const c1 = playAiVoice('وَقُل رَّبِّ زِدْنِي عِلْمًا', { lang: 'ar-SA' });
            activeVoiceRef.current = c1;
            await c1.promise;

            // 2. Urdu Translation
            const c2 = playAiVoice('اردو ترجمہ: اور دعا کرو کہ اے میرے رب! میرے علم میں اضافہ فرما۔', { lang: 'ur-PK' });
            activeVoiceRef.current = c2;
            await c2.promise;

            // 3. English Translation
            const c3 = playAiVoice('English translation: And say: My Lord, increase me in knowledge.', { lang: 'en-US' });
            activeVoiceRef.current = c3;
            await c3.promise;
        } catch {
            stopVoice();
        } finally {
            setIsPlaying(false);
            activeVoiceRef.current = null;
        }
    };

    return (
        <section className="mb-12">
            <div className="bg-gradient-to-br from-white via-teal-50/40 to-emerald-50/40 rounded-[2.5rem] p-6 sm:p-8 md:p-10 border-4 border-white shadow-[0_12px_24px_rgba(0,0,0,0.06)] relative overflow-hidden">
                
                {/* Header with Title and Unified Action Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-teal-100 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-white flex items-center justify-center shadow-md shadow-teal-500/20">
                            <Compass size={24} className="animate-spin duration-[15000ms]" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
                                    Global Progress Tracker
                                </h3>
                                <span className="text-[10px] font-black uppercase bg-teal-100 text-teal-800 border border-teal-300 px-2.5 py-0.5 rounded-full">
                                    Level {level}
                                </span>
                            </div>
                            <p className="text-xs font-bold text-slate-500 mt-0.5">
                                Track your exploration across Quran Surahs and Prophetic Hadiths
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                        {/* UNIFIED ACTION BAR: [▶ Play] & [✨ Explain] */}
                        <PlayExplainBar
                            isPlaying={isPlaying}
                            onPlay={handlePlay}
                            isExplaining={showExplain}
                            onExplain={() => setShowExplain(!showExplain)}
                        />

                        <Link 
                            to="/progress"
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-black rounded-full shadow-xs transition-all cursor-pointer"
                        >
                            <span>Open Tracker</span>
                            <ChevronRight size={14} />
                        </Link>
                    </div>
                </div>

                {/* Explain Drawer */}
                <AnimatePresence>
                    {showExplain && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mb-6 p-5 sm:p-6 rounded-2xl bg-amber-50/90 border-2 border-amber-300 shadow-xs text-left overflow-hidden"
                        >
                            <div className="flex items-center justify-between mb-3 border-b border-amber-200 pb-2">
                                <div className="flex items-center gap-2">
                                    <Sparkles className="text-amber-500 fill-amber-500" size={18} />
                                    <h4 className="font-black text-amber-950 text-sm sm:text-base">
                                        The Sacred Journey of Knowledge (علم کی برکت)
                                    </h4>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setShowExplain(false)}
                                    className="text-xs font-bold text-amber-800 hover:text-amber-950 bg-amber-100 hover:bg-amber-200 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
                                >
                                    ✕ Close
                                </button>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-2">
                                Every Surah and Hadith you explore is logged in your spiritual journey. Continue exploring daily to advance your Seeker Rank and earn radiant rewards.
                            </p>
                            <div dir="rtl" className="bg-white/80 p-3 rounded-xl border border-amber-200 text-right">
                                <p className="text-xs sm:text-sm text-slate-800 leading-[2] font-medium" style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}>
                                    ہر سورت اور حدیث کا مطالعہ دل کو منور اور نیکیوں کے میزان کو بھاری کرتا ہے۔
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Progress Bars & Metrics Grid */}
                <div className="grid md:grid-cols-2 gap-6 items-center">
                    
                    {/* 1. Surahs Progress Bar */}
                    <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-emerald-100 shadow-xs space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-sm font-black text-emerald-900">
                                <BookOpen size={18} className="text-emerald-600" />
                                Quran Surahs Explored
                            </span>
                            <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                                {exploredSurahs.length} / {totalSurahs} ({surahProgressPercent}%)
                            </span>
                        </div>

                        <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${surahProgressPercent}%` }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                            />
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 pt-1">
                            <span>114 Total Surahs</span>
                            <Link to="/quran" className="text-emerald-700 hover:text-emerald-900 font-black flex items-center gap-1">
                                <span>Read in Quran Quest</span>
                                <ChevronRight size={12} />
                            </Link>
                        </div>
                    </div>

                    {/* 2. Hadith Progress Bar */}
                    <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-amber-100 shadow-xs space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-sm font-black text-amber-900">
                                <Star size={18} className="text-amber-500 fill-amber-500" />
                                Hadith Gems Explored
                            </span>
                            <span className="text-xs font-black text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                                {exploredHadiths.length} / {targetHadiths} ({hadithProgressPercent}%)
                            </span>
                        </div>

                        <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${hadithProgressPercent}%` }}
                                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                                className="h-full bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full"
                            />
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 pt-1">
                            <span>{targetHadiths} Curated Topics</span>
                            <Link to="/hadith" className="text-amber-700 hover:text-amber-900 font-black flex items-center gap-1">
                                <span>Explore Hadiths</span>
                                <ChevronRight size={12} />
                            </Link>
                        </div>
                    </div>

                </div>

                {/* ALL IN ONE SACRED BOX (ARABIC, URDU, ENGLISH) */}
                <div className="mt-6 bg-gradient-to-br from-amber-50/70 via-white to-teal-50/50 p-6 rounded-2xl border-2 border-amber-200/80 shadow-xs text-center space-y-3">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 bg-amber-100/80 px-3 py-1 rounded-full inline-block">
                        ✨ Prayer for Divine Knowledge (دعا برائے علم)
                    </span>
                    
                    {/* Arabic */}
                    <p 
                        className="text-2xl sm:text-3xl font-serif text-slate-900 leading-[2.1]"
                        dir="rtl"
                        style={{ fontFamily: 'Traditional Arabic, serif' }}
                    >
                        وَقُل رَّبِّ زِدْنِي عِلْمًا
                    </p>

                    {/* Urdu Translation */}
                    <p 
                        className="text-lg sm:text-xl text-slate-800 leading-[2.1] font-medium pt-1 border-t border-amber-200/50"
                        dir="rtl"
                        style={{ fontFamily: 'Noto Nastaliq Urdu, serif' }}
                    >
                        اور دعا کرو کہ اے میرے پروردگار! میرے علم میں اضافہ فرما۔
                    </p>

                    {/* English Translation */}
                    <p className="text-xs sm:text-sm font-bold text-slate-600 italic pt-1 border-t border-slate-100">
                        "And say: My Lord, increase me in knowledge." (Surah Ta-Ha 20:114)
                    </p>
                </div>

            </div>
        </section>
    );
};

export default GlobalProgressWidget;
