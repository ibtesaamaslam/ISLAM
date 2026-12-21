import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sun } from 'lucide-react';
import { dailyWisdomList, getTodayWisdom, DailyWisdomItem } from '../data/dailyWisdomData';
import { playAiVoice, stopCurrentAiVoice, waitVoicePause, VoicePlaybackController } from '../utils/aiVoice';
import PlayExplainBar from './PlayExplainBar';

export const DailyWisdom: React.FC = () => {
    const todayData = useRef(getTodayWisdom()).current;
    const [currentIndex, setCurrentIndex] = useState(todayData.index);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showExplanation, setShowExplanation] = useState(false);
    const activeControllerRef = useRef<VoicePlaybackController | null>(null);
    const playSessionRef = useRef(0);

    const currentItem: DailyWisdomItem = dailyWisdomList[currentIndex] || todayData.item;

    const stopAudio = () => {
        playSessionRef.current += 1;
        if (activeControllerRef.current) {
            try { activeControllerRef.current.stop(); } catch {}
            activeControllerRef.current = null;
        }
        stopCurrentAiVoice();
        setIsPlaying(false);
    };

    useEffect(() => {
        const handleGlobalStop = () => stopAudio();
        window.addEventListener('app:stop_all_audio', handleGlobalStop);
        return () => {
            window.removeEventListener('app:stop_all_audio', handleGlobalStop);
            stopAudio();
        };
    }, []);

    const handlePlay = async () => {
        if (isPlaying) {
            stopAudio();
            return;
        }
        stopAudio();
        const session = playSessionRef.current;
        setIsPlaying(true);
        try {
            const c1 = playAiVoice(currentItem.arabic, { lang: 'ar-SA' });
            activeControllerRef.current = c1;
            await c1.promise;
            if (playSessionRef.current !== session) return;
            await waitVoicePause(380);
            if (playSessionRef.current !== session) return;

            const c2 = playAiVoice('اردو ترجمہ: ' + currentItem.urdu, { lang: 'ur-PK' });
            activeControllerRef.current = c2;
            await c2.promise;
            if (playSessionRef.current !== session) return;
            await waitVoicePause(380);
            if (playSessionRef.current !== session) return;

            const c3 = playAiVoice('English translation: ' + currentItem.english, { lang: 'en-GB' });
            activeControllerRef.current = c3;
            await c3.promise;
        } finally {
            if (playSessionRef.current === session) {
                setIsPlaying(false);
                activeControllerRef.current = null;
            }
        }
    };

    const step = (delta: number) => {
        stopAudio();
        setCurrentIndex(prev => (prev + delta + dailyWisdomList.length) % dailyWisdomList.length);
    };

    return (
        <section className="h-full bg-white rounded-[2rem] p-5 sm:p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center">
                        <Sun size={18} />
                    </div>
                    <div>
                        <h2 className="text-xl font-black text-slate-800 leading-none">Daily Wisdom</h2>
                        <p className="text-[11px] font-bold text-amber-700 mt-0.5">{currentItem.title}</p>
                    </div>
                </div>
                <div className="flex items-center gap-1 bg-slate-100 rounded-full p-1">
                    <button type="button" onClick={() => step(-1)} className="p-1 text-slate-700 cursor-pointer" aria-label="Previous">
                        <ChevronLeft size={14} />
                    </button>
                    <span className="text-[11px] font-black text-slate-600 px-1 tabular-nums">
                        {currentIndex + 1}/{dailyWisdomList.length}
                    </span>
                    <button type="button" onClick={() => step(1)} className="p-1 text-slate-700 cursor-pointer" aria-label="Next">
                        <ChevronRight size={14} />
                    </button>
                </div>
            </div>

            <div className="flex-1 bg-gradient-to-br from-amber-50/80 via-white to-sky-50/60 p-4 rounded-3xl border-2 border-amber-200/80 flex flex-col justify-center space-y-3">
                <p className="font-arabic text-2xl sm:text-3xl text-slate-900 text-right leading-[2.2]" dir="rtl">
                    {currentItem.arabic}
                </p>
                <p className="font-nastaliq text-lg sm:text-xl text-slate-800 text-right border-t border-amber-200/70 pt-2.5 leading-[2.3]" dir="rtl">
                    {currentItem.urdu}
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-700 italic border-t border-slate-200/70 pt-2.5">
                    “{currentItem.english}”
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
                <PlayExplainBar
                    isPlaying={isPlaying}
                    onPlay={handlePlay}
                    isExplaining={showExplanation}
                    onExplain={() => setShowExplanation(p => !p)}
                />
                <span className="text-xs font-black text-slate-500">{currentItem.reference}</span>
            </div>

            <AnimatePresence>
                {showExplanation && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 space-y-2">
                            <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                                {currentItem.explanation.lesson}
                            </p>
                            <p className="text-xs font-black text-emerald-700">
                                Action: {currentItem.explanation.actionItem}
                            </p>
                            <p className="font-nastaliq text-lg text-slate-800 text-right border-t border-amber-200 pt-2 leading-[2.3]" dir="rtl">
                                {currentItem.explanation.urduTafseer}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default DailyWisdom;
