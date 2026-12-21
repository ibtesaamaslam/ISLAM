import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { dhikrList, getDhikrOfTheDay, DhikrItem } from '../data/dhikrData';
import { playAiVoice, stopCurrentAiVoice, waitVoicePause, VoicePlaybackController } from '../utils/aiVoice';
import PlayExplainBar from './PlayExplainBar';

export const DailyDhikrWidget: React.FC = () => {
    const [selectedDhikr, setSelectedDhikr] = useState<DhikrItem>(() => getDhikrOfTheDay());
    const [showExplain, setShowExplain] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const activeVoiceRef = useRef<VoicePlaybackController | null>(null);
    const playSessionRef = useRef(0);

    const stopVoice = () => {
        playSessionRef.current += 1;
        if (activeVoiceRef.current) {
            try { activeVoiceRef.current.stop(); } catch {}
            activeVoiceRef.current = null;
        }
        stopCurrentAiVoice();
        setIsPlaying(false);
    };

    useEffect(() => {
        const handleStop = () => stopVoice();
        window.addEventListener('app:stop_all_audio', handleStop);
        return () => {
            window.removeEventListener('app:stop_all_audio', handleStop);
            stopVoice();
        };
    }, []);

    const handlePlay = async () => {
        if (isPlaying) {
            stopVoice();
            return;
        }
        stopVoice();
        const session = playSessionRef.current;
        setIsPlaying(true);
        try {
            const c1 = playAiVoice(selectedDhikr.arabic, { lang: 'ar-SA' });
            activeVoiceRef.current = c1;
            await c1.promise;
            if (playSessionRef.current !== session) return;
            await waitVoicePause(380);
            if (playSessionRef.current !== session) return;

            const c2 = playAiVoice('اردو ترجمہ: ' + selectedDhikr.urduMeaning, { lang: 'ur-PK' });
            activeVoiceRef.current = c2;
            await c2.promise;
            if (playSessionRef.current !== session) return;
            await waitVoicePause(380);
            if (playSessionRef.current !== session) return;

            const c3 = playAiVoice('English translation: ' + selectedDhikr.englishMeaning, { lang: 'en-GB' });
            activeVoiceRef.current = c3;
            await c3.promise;
        } finally {
            if (playSessionRef.current === session) {
                setIsPlaying(false);
                activeVoiceRef.current = null;
            }
        }
    };

    const currentIdx = dhikrList.findIndex(d => d.id === selectedDhikr.id);

    return (
        <section className="h-full bg-white rounded-[2rem] p-5 sm:p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <Sparkles size={18} />
                    </div>
                    <div>
                        <h2 className="text-xl font-black text-slate-800 leading-none">Daily Zikr</h2>
                        <p className="text-[11px] font-bold text-emerald-700 mt-0.5">{selectedDhikr.category || 'Remembrance'}</p>
                    </div>
                </div>
                <div className="flex items-center gap-1 bg-slate-100 rounded-full p-1">
                    <button
                        type="button"
                        onClick={() => {
                            stopVoice();
                            const i = dhikrList.findIndex(d => d.id === selectedDhikr.id);
                            setSelectedDhikr(dhikrList[(i - 1 + dhikrList.length) % dhikrList.length]);
                        }}
                        className="p-1 text-slate-700 cursor-pointer"
                        aria-label="Previous Zikr"
                    >
                        <ChevronLeft size={14} />
                    </button>
                    <span className="text-[11px] font-black text-slate-600 px-1 tabular-nums">
                        {currentIdx + 1}/{dhikrList.length}
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            stopVoice();
                            const i = dhikrList.findIndex(d => d.id === selectedDhikr.id);
                            setSelectedDhikr(dhikrList[(i + 1) % dhikrList.length]);
                        }}
                        className="p-1 text-slate-700 cursor-pointer"
                        aria-label="Next Zikr"
                    >
                        <ChevronRight size={14} />
                    </button>
                </div>
            </div>

            {/* All-in-One Box: Arabic + Nastaliq Urdu + English (flex-1 keeps exact equal height) */}
            <div className="flex-1 bg-gradient-to-br from-amber-50/80 via-white to-sky-50/60 p-4 rounded-3xl border-2 border-amber-200/80 flex flex-col justify-center space-y-3">
                <p className="font-arabic text-2xl sm:text-3xl text-slate-900 text-right leading-[2.2]" dir="rtl">
                    {selectedDhikr.arabic}
                </p>
                <p className="font-nastaliq text-lg sm:text-xl text-slate-800 text-right border-t border-amber-200/70 pt-2.5 leading-[2.3]" dir="rtl">
                    {selectedDhikr.urduMeaning}
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-700 border-t border-slate-200/70 pt-2.5">
                    {selectedDhikr.englishMeaning}
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
                <PlayExplainBar
                    isPlaying={isPlaying}
                    onPlay={handlePlay}
                    isExplaining={showExplain}
                    onExplain={() => setShowExplain(p => !p)}
                />
                <span className="text-xs font-black text-slate-500">{selectedDhikr.reference}</span>
            </div>

            {/* Virtue Card with EXACT Noto Nastaliq Urdu Font on "فضیلت و ثواب" and "حدیث مبارکہ" */}
            <AnimatePresence>
                {showExplain && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-4 rounded-2xl bg-emerald-50/70 border-2 border-emerald-200 space-y-3">
                            <div className="flex items-center justify-between flex-wrap gap-2" dir="rtl">
                                <span className="font-nastaliq text-lg text-emerald-900 bg-emerald-100 px-3 py-0.5 rounded-full">
                                    فضیلت و ثواب
                                </span>
                                <span className="font-nastaliq text-lg text-amber-900 bg-amber-100 px-3 py-0.5 rounded-full">
                                    حدیث مبارکہ
                                </span>
                            </div>
                            <p className="font-nastaliq text-lg sm:text-xl text-emerald-950 text-right leading-[2.4]" dir="rtl">
                                {selectedDhikr.urduVirtue}
                            </p>
                            <p className="text-xs sm:text-sm font-bold text-slate-800 border-t border-emerald-200 pt-2">
                                {selectedDhikr.virtue}
                            </p>
                            <p className="text-[11px] font-black text-amber-800">{selectedDhikr.reference}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default DailyDhikrWidget;
