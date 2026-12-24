import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ScrollText, Search, Play, Pause, CheckCircle2, BookOpen,
    Sparkles, Award, ChevronLeft, ChevronRight, MapPin, Users,
    ExternalLink, ShieldCheck
} from 'lucide-react';
import {
    PROPHETS_LIST,
    PROPHET_CATEGORIES,
    ProphetCategory,
    ProphetStory,
} from '../../data/prophetsData';
import { PROPHET_QURAN_VERSES } from '../../data/prophetQuranVerses';
import { useGamification } from '../../contexts/GamificationContext';
import {
    playAiVoiceSequence,
    prefetchAiVoiceSequence,
    stopCurrentAiVoice,
    VoicePlaybackController,
    VoiceSequenceSegment,
} from '../../utils/aiVoice';
import MasteryQuizModal from '../../components/MasteryQuizModal';

type PlayLangMode = 'ur' | 'en';

const URDU_NUMBERS: Record<number, string> = {
    1: 'ایک',
    2: 'دو',
    3: 'تین',
    4: 'چار',
    5: 'پانچ',
    6: 'چھ',
    7: 'سات',
    8: 'آٹھ',
    9: 'نو',
    10: 'دس',
    11: 'گیارہ',
    12: 'بارہ',
    13: 'تیرہ',
    14: 'چودہ',
    15: 'پندرہ',
    16: 'سولہ',
    17: 'سترہ',
    18: 'اٹھارہ',
    19: 'انیس',
    20: 'بیس',
    21: 'اکیس',
    22: 'بائیس',
    23: 'تئیس',
    24: 'چوبیس',
    25: 'پچیس',
    26: 'چھبیس',
    27: 'ستائیس',
    28: 'اٹھائیس',
    29: 'انتیس',
    30: 'تیس',
};

function toUrduCounting(num: number): string {
    return URDU_NUMBERS[num] || String(num);
}

const SURAH_NAMES_URDU: Record<string, string> = {
    'Al-Fatihah': 'الفاتحہ',
    'Al-Baqarah': 'البقرہ',
    'Aal ‘Imran': 'آل عمران',
    "Aal 'Imran": 'آل عمران',
    "Al-'Imran": 'آل عمران',
    'An-Nisa': 'النساء',
    'Al-Ma’idah': 'المائدہ',
    "Al-Ma'idah": 'المائدہ',
    'Al-An’am': 'الانعام',
    "Al-An'am": 'الانعام',
    'Al-A’raf': 'الاعراف',
    "Al-A'raf": 'الاعراف',
    'Al-Anfal': 'الانفال',
    'At-Tawbah': 'التوبہ',
    'Yunus': 'یونس',
    'Hud': 'ہود',
    'Yusuf': 'یوسف',
    'Ar-Ra’d': 'الرعد',
    'Ibrahim': 'ابراہیم',
    'Al-Hijr': 'الحجر',
    'An-Nahl': 'النحل',
    'Al-Isra': 'الاسراء',
    'Al-Kahf': 'الکہف',
    'Maryam': 'مریم',
    'Ta-Ha': 'طہٰ',
    'Al-Anbiya': 'الانبیاء',
    'Al-Hajj': 'الحج',
    'Al-Mu’minun': 'المومنون',
    "Al-Mu'minun": 'المومنون',
    'An-Nur': 'النور',
    'Al-Furqan': 'الفرقان',
    'Ash-Shu’ara': 'الشعراء',
    "Ash-Shu'ara": 'الشعراء',
    'An-Naml': 'النمل',
    'Al-Qasas': 'القصص',
    'Al-Ankabut': 'العنکبوت',
    'Ar-Rum': 'الروم',
    'Luqman': 'لقمان',
    'As-Sajdah': 'السجدہ',
    'Al-Ahzab': 'الاحزاب',
    'Saba': 'سبا',
    'Fatir': 'فاطر',
    'Ya-Sin': 'یسٰ',
    'As-Saffat': 'الصافات',
    'Sad': 'ص',
    'Az-Zumar': 'الزمر',
    'Ghafir': 'غافر',
    'Fussilat': 'فصلت',
    'Ash-Shura': 'الشوریٰ',
    'Az-Zukhruf': 'الزخرف',
    'Ad-Dukhan': 'الدخان',
    'Al-Jathiyah': 'الجاثیہ',
    'Al-Ahqaf': 'الاحقاف',
    'Muhammad': 'محمد',
    'Al-Fath': 'الفتح',
    'Al-Hujurat': 'الحجرات',
    'Qaf': 'ق',
    'Adh-Dhariyat': 'الذاریات',
    'At-Tur': 'الطور',
    'An-Najm': 'النجم',
    'Al-Qamar': 'القمر',
    'Ar-Rahman': 'الرحمٰن',
    'Al-Waqi’ah': 'الواقعہ',
    'Al-Hadid': 'الحدید',
    'Al-Mujadilah': 'المجادلہ',
    'As-Saff': 'الصف',
    'Al-Jumu’ah': 'الجمعہ',
    'At-Taghabun': 'التغابن',
    'At-Talaq': 'الطلاق',
    'At-Tahrim': 'التحریم',
    'Al-Mulk': 'الملک',
    'Al-Qalam': 'القلم',
    'Nuh': 'نوح',
    'Al-Jinn': 'الجن',
    'Al-Muzzammil': 'المزمل',
    'Al-Muddaththir': 'المدثر',
    'Ad-Duha': 'الضحیٰ',
    'Ash-Sharh': 'الم نشرح',
    'Al-Alaq': 'العلق',
    'Al-Qadr': 'القدر',
    'Al-Kawthar': 'الکوثر',
    'Al-Ikhlas': 'الاخلاص',
};

function formatQuranRefForSpeech(rawRef: string, mode: PlayLangMode): string {
    // e.g. "Surah Yusuf 12:23" -> EN: "Surah Yusuf Ayat 23" | UR: "سورہ یوسف آیت 23"
    const m = rawRef.match(/Surah\s+(.+?)\s+(\d+):(\d+)(?:[–\-](\d+))?/i);
    if (!m) return rawRef;
    const surahNameEn = m[1].trim();
    const v1 = m[3];
    const v2 = m[4];
    if (mode === 'ur') {
        const urName = SURAH_NAMES_URDU[surahNameEn] || surahNameEn;
        return v2 ? `سورہ ${urName}، آیت ${v1} تا ${v2}` : `سورہ ${urName}، آیت ${v1}`;
    }
    return v2 ? `Surah ${surahNameEn} Ayat ${v1} to ${v2}` : `Surah ${surahNameEn} Ayat ${v1}`;
}

export default function ProphetsPage() {
    const {
        completedProphets,
        markProphetCompleted,
        quizRecords,
        recordQuizResult,
    } = useGamification();

    const [activeCategory, setActiveCategory] = useState<ProphetCategory>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedId, setSelectedId] = useState<string>(PROPHETS_LIST[0].id);

    // Unified playback state (exact same AI voice agents on main AND every stage button)
    const [playingTargetId, setPlayingTargetId] = useState<string | null>(null);
    const [playingMode, setPlayingMode] = useState<PlayLangMode | null>(null);
    const [activeHighlightStepId, setActiveHighlightStepId] = useState<string | null>(null);
    const [playingStepLabel, setPlayingStepLabel] = useState('');
    const [quizModalProphet, setQuizModalProphet] = useState<ProphetStory | null>(null);

    const activeCtrlRef = useRef<VoicePlaybackController | null>(null);
    const playSessionRef = useRef(0);
    const detailRef = useRef<HTMLDivElement | null>(null);
    const scrollTimerRef = useRef<number | null>(null);
    const lastScrolledDomIdRef = useRef<string | null>(null);

    const stopVoice = () => {
        playSessionRef.current += 1;
        if (scrollTimerRef.current !== null) {
            window.clearTimeout(scrollTimerRef.current);
            scrollTimerRef.current = null;
        }
        lastScrolledDomIdRef.current = null;
        if (activeCtrlRef.current) {
            activeCtrlRef.current.stop();
            activeCtrlRef.current = null;
        }
        stopCurrentAiVoice();
        setPlayingTargetId(null);
        setPlayingMode(null);
        setActiveHighlightStepId(null);
        setPlayingStepLabel('');
    };

    useEffect(() => {
        return () => stopVoice();
    }, []);

    // Scroll ONCE per active card so tall multi-paragraph cards always start cleanly
    // right below the sticky top navbar and never drift or jump ahead mid-point.
    const scrollToElementById = (elId: string, force = false) => {
        if (!force && lastScrolledDomIdRef.current === elId) return;
        lastScrolledDomIdRef.current = elId;
        if (scrollTimerRef.current !== null) {
            window.clearTimeout(scrollTimerRef.current);
        }
        scrollTimerRef.current = window.setTimeout(() => {
            scrollTimerRef.current = null;
            const el = document.getElementById(elId);
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const topOffset = 92; // clean breathing room below sticky header
            const targetTop = Math.max(0, window.scrollY + rect.top - topOffset);
            window.scrollTo({ top: targetTop, behavior: 'smooth' });
        }, 80);
    };

    const filteredProphets = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return PROPHETS_LIST.filter(p => {
            const catMatch =
                activeCategory === 'All' || p.categories.includes(activeCategory);
            if (!catMatch) return false;
            if (!q) return true;
            return (
                p.nameEnglish.toLowerCase().includes(q) ||
                p.nameArabic.includes(q) ||
                p.nameUrdu.includes(q) ||
                p.titleEnglish.toLowerCase().includes(q) ||
                p.nation.toLowerCase().includes(q) ||
                p.summaryEnglish.toLowerCase().includes(q)
            );
        });
    }, [activeCategory, searchQuery]);

    const activeProphet = useMemo(() => {
        return (
            PROPHETS_LIST.find(p => p.id === selectedId) ||
            filteredProphets[0] ||
            PROPHETS_LIST[0]
        );
    }, [selectedId, filteredProphets]);

    const activeIndex = PROPHETS_LIST.findIndex(p => p.id === activeProphet.id);
    const prevProphet = activeIndex > 0 ? PROPHETS_LIST[activeIndex - 1] : null;
    const nextProphet =
        activeIndex < PROPHETS_LIST.length - 1
            ? PROPHETS_LIST[activeIndex + 1]
            : null;

    // Quietly pre-save the active prophet's Arabic + Urdu intro into local IndexedDB cache
    useEffect(() => {
        const timer = window.setTimeout(() => {
            void prefetchAiVoiceSequence([
                { text: `${activeProphet.nameArabic}، ${activeProphet.titleArabic}`, lang: 'ar-SA' },
                { text: `${activeProphet.nameUrdu}۔ ${activeProphet.titleUrdu}۔ ${activeProphet.summaryUrdu}`, lang: 'ur-PK' },
            ]);
        }, 700);
        return () => window.clearTimeout(timer);
    }, [activeProphet.id, activeProphet.nameArabic, activeProphet.titleArabic, activeProphet.nameUrdu, activeProphet.titleUrdu, activeProphet.summaryUrdu]);

    const handleSelectProphet = (prophet: ProphetStory, scrollToStory = true) => {
        stopVoice();
        setSelectedId(prophet.id);
        if (scrollToStory && detailRef.current) {
            setTimeout(() => {
                detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 60);
        }
    };

    // Main Prophet Play (Urdu or English) — ALWAYS reads Arabic first, then steps through every stage
    // with automatic smooth scrolling & glowing boundary highlight on the active stage!
    const handlePlayProphet = async (prophet: ProphetStory, mode: PlayLangMode) => {
        const targetId = `prophet-${prophet.id}`;
        if (playingTargetId === targetId && playingMode === mode) {
            stopVoice();
            return;
        }
        stopVoice();
        const session = playSessionRef.current;
        setPlayingTargetId(targetId);
        setPlayingMode(mode);
        setActiveHighlightStepId(`prophet-hero-${prophet.id}`);
        scrollToElementById(`prophet-hero-${prophet.id}`);

        const segments: VoiceSequenceSegment[] = [];
        const segmentMeta: Array<{ highlightId: string; label: string }> = [];

        // 1. Arabic introduction first (always!)
        segments.push({ text: `${prophet.nameArabic}، ${prophet.titleArabic}`, lang: 'ar-SA' });
        segmentMeta.push({ highlightId: `prophet-hero-${prophet.id}`, label: 'Arabic' });

        // 2. Prophet summary in requested language
        if (mode === 'ur') {
            segments.push({
                text: `${prophet.nameUrdu}۔ ${prophet.titleUrdu}۔ ${prophet.summaryUrdu}`,
                lang: 'ur-PK',
            });
            segmentMeta.push({ highlightId: `prophet-hero-${prophet.id}`, label: 'Urdu Intro' });
        } else {
            segments.push({
                text: `${prophet.nameEnglish}. ${prophet.titleEnglish}. ${prophet.summaryEnglish}`,
                lang: 'en-GB',
            });
            segmentMeta.push({ highlightId: `prophet-hero-${prophet.id}`, label: 'English Intro' });
        }

        // 3. Each chronological stage — auto-scroll + highlight + Quranic Ayah (Arabic -> Urdu/English)!
        prophet.timeline.forEach(step => {
            const stepDomId = `prophet-step-card-${prophet.id}-${step.stepNumber}`;
            const verse = PROPHET_QURAN_VERSES[`${prophet.id}-${step.stepNumber}`];

            if (verse) {
                segments.push({ text: verse.arabic, lang: 'ar-SA' });
                segmentMeta.push({ highlightId: stepDomId, label: `Point ${step.stepNumber} · Arabic Ayah` });
            }

            if (mode === 'ur') {
                const spokenRef = verse ? formatQuranRefForSpeech(verse.ref, 'ur') : '';
                const textUr = [
                    `نمبر ${toUrduCounting(step.stepNumber)}۔ ${step.headingUrdu}۔ ${step.detailUrdu.replace(/\n\s*\n+/g, '۔ ').replace(/\n+/g, ' ')}`,
                    verse ? `قرآنی آیت کا ترجمہ، ${spokenRef}: ${verse.urdu}` : '',
                ]
                    .filter(Boolean)
                    .join(' ');
                segments.push({ text: textUr, lang: 'ur-PK' });
                segmentMeta.push({ highlightId: stepDomId, label: `Point ${step.stepNumber} · Urdu` });
            } else {
                const spokenRef = verse ? formatQuranRefForSpeech(verse.ref, 'en') : '';
                const textEn = [
                    `Point number ${step.stepNumber}. ${step.heading}. ${step.detailEnglish.replace(/\n\s*\n+/g, '. ').replace(/\n+/g, ' ')}`,
                    verse ? `Reference: ${spokenRef}. Allah reveals: ${verse.english}` : '',
                ]
                    .filter(Boolean)
                    .join(' ');
                segments.push({ text: textEn, lang: 'en-GB' });
                segmentMeta.push({ highlightId: stepDomId, label: `Point ${step.stepNumber} · English` });
            }
        });

        try {
            if (segmentMeta[0]) setPlayingStepLabel(segmentMeta[0].label);
            const ctrl = playAiVoiceSequence(segments, {
                onSegmentStart: idx => {
                    if (playSessionRef.current !== session) return;
                    const meta = segmentMeta[idx];
                    if (meta) {
                        setPlayingStepLabel(meta.label);
                        setActiveHighlightStepId(meta.highlightId);
                        scrollToElementById(meta.highlightId);
                    }
                },
            });
            activeCtrlRef.current = ctrl;
            await ctrl.promise;
        } finally {
            if (playSessionRef.current === session) {
                setPlayingTargetId(null);
                setPlayingMode(null);
                setActiveHighlightStepId(null);
                setPlayingStepLabel('');
                activeCtrlRef.current = null;
            }
        }
    };

    // Individual Stage Play (Urdu or English) — uses the EXACT SAME voice agents!
    // ALWAYS reads Arabic first (Prophet Arabic / Quranic Ayah Arabic), then Urdu or English!
    const handlePlayStep = async (prophet: ProphetStory, stepNumber: number, mode: PlayLangMode) => {
        const step = prophet.timeline.find(t => t.stepNumber === stepNumber);
        if (!step) return;
        const targetId = `${prophet.id}-step-${stepNumber}`;
        const stepDomId = `prophet-step-card-${prophet.id}-${step.stepNumber}`;
        if (playingTargetId === targetId && playingMode === mode) {
            stopVoice();
            return;
        }
        stopVoice();
        const session = playSessionRef.current;
        setPlayingTargetId(targetId);
        setPlayingMode(mode);
        setActiveHighlightStepId(stepDomId);
        scrollToElementById(stepDomId);

        const verse = PROPHET_QURAN_VERSES[`${prophet.id}-${step.stepNumber}`];
        const segments: VoiceSequenceSegment[] = [
            {
                text: verse ? `${prophet.nameArabic}۔ ${verse.arabic}` : prophet.nameArabic,
                lang: 'ar-SA',
            },
        ];
        const labels = [verse ? 'Arabic Ayah' : 'Arabic'];

        if (mode === 'ur') {
            const spokenRef = verse ? formatQuranRefForSpeech(verse.ref, 'ur') : '';
            const urduSpeech = [
                `نمبر ${toUrduCounting(step.stepNumber)}۔ ${step.headingUrdu}۔ ${step.detailUrdu.replace(/\n\s*\n+/g, '۔ ').replace(/\n+/g, ' ')}`,
                verse ? `قرآنی آیت کا ترجمہ، ${spokenRef}: ${verse.urdu}` : '',
            ]
                .filter(Boolean)
                .join(' ');
            segments.push({ text: urduSpeech, lang: 'ur-PK' });
            labels.push(`Point ${step.stepNumber} · Urdu`);
        } else {
            const spokenRef = verse ? formatQuranRefForSpeech(verse.ref, 'en') : '';
            const englishSpeech = [
                `Point number ${step.stepNumber}. ${step.heading}. ${step.detailEnglish.replace(/\n\s*\n+/g, '. ').replace(/\n+/g, ' ')}`,
                verse ? `Reference: ${spokenRef}. ${verse.english}` : '',
            ]
                .filter(Boolean)
                .join(' ');
            segments.push({ text: englishSpeech, lang: 'en-GB' });
            labels.push(`Point ${step.stepNumber} · English`);
        }

        try {
            setPlayingStepLabel(labels[0]);
            const ctrl = playAiVoiceSequence(segments, {
                onSegmentStart: idx => {
                    if (playSessionRef.current === session && labels[idx]) {
                        setPlayingStepLabel(labels[idx]);
                    }
                },
            });
            activeCtrlRef.current = ctrl;
            await ctrl.promise;
        } finally {
            if (playSessionRef.current === session) {
                setPlayingTargetId(null);
                setPlayingMode(null);
                setActiveHighlightStepId(null);
                setPlayingStepLabel('');
                activeCtrlRef.current = null;
            }
        }
    };

    const isCompleted = completedProphets.includes(activeProphet.id);
    const completionPct = Math.round(
        (completedProphets.length / PROPHETS_LIST.length) * 100
    );
    const heroHighlighted = activeHighlightStepId === `prophet-hero-${activeProphet.id}`;

    return (
        <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 font-sans pb-36 md:pb-28 overflow-x-hidden">
            {/* Soft Background Accents */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[38%] h-[38%] bg-orange-300/35 rounded-full blur-[90px]" />
                <div className="absolute bottom-[10%] left-[-5%] w-[32%] h-[32%] bg-amber-300/35 rounded-full blur-[70px]" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
                {/* Page Header */}
                <header className="bg-white/95 backdrop-blur-md rounded-[2.2rem] p-5 sm:p-7 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.08)] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-[0_5px_0_#c2410c] border-2 border-white shrink-0">
                            <ScrollText className="text-white" size={30} strokeWidth={2.4} />
                        </div>
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[10px] font-black uppercase tracking-wider">
                                    Qisas al-Anbiya · 25 Quranic Prophets
                                </span>
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black tabular-nums">
                                    {completedProphets.length} / {PROPHETS_LIST.length} Completed ({completionPct}%)
                                </span>
                            </div>
                            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
                                Stories of the <span className="text-orange-600">Prophets</span>
                            </h1>
                            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-1">
                                Complete chronological timelines with authentic Quranic Ayat (Arabic, Urdu &amp; English) — Play Urdu or Play English reads Arabic first and auto-scrolls stage by stage.
                            </p>
                        </div>
                    </div>

                    <div className="w-full sm:w-56 space-y-1.5">
                        <div className="flex justify-between text-[11px] font-black text-slate-700">
                            <span>Prophet Journey</span>
                            <span className="tabular-nums text-orange-600">{completedProphets.length}/25</span>
                        </div>
                        <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-0.5">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500"
                                style={{ width: `${completionPct}%` }}
                            />
                        </div>
                    </div>
                </header>

                {/* Category Filter & Search */}
                <section className="bg-white/95 rounded-[2rem] p-4 sm:p-5 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.07)] space-y-4">
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                        <div className="relative flex-1">
                            <Search size={18} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Search prophet by English, Arabic, Urdu name, nation, or miracle..."
                                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm text-slate-800 focus:outline-none focus:border-orange-500"
                            />
                        </div>
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-xs font-black text-slate-700 cursor-pointer"
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {PROPHET_CATEGORIES.map(cat => {
                            const active = activeCategory === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={`px-3.5 py-2 rounded-2xl text-xs font-black border-2 transition-all cursor-pointer ${
                                        active
                                            ? 'bg-orange-500 text-white border-orange-700 shadow-[0_3px_0_#9a3412]'
                                            : 'bg-orange-50/80 text-orange-900 border-orange-200 hover:bg-orange-100'
                                    }`}
                                >
                                    {cat.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Grid Selector of Prophets */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                        {filteredProphets.map(p => {
                            const selected = p.id === activeProphet.id;
                            const done = completedProphets.includes(p.id);
                            return (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => handleSelectProphet(p)}
                                    className={`text-left p-3 rounded-2xl border-2 transition-all cursor-pointer relative ${
                                        selected
                                            ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white border-orange-700 shadow-[0_4px_0_#9a3412]'
                                            : done
                                            ? 'bg-emerald-50 text-slate-900 border-emerald-300 hover:border-emerald-500'
                                            : 'bg-sky-50/70 text-slate-800 border-sky-200 hover:border-orange-400 hover:bg-white'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-1 mb-1">
                                        <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full tabular-nums ${
                                            selected ? 'bg-white/25 text-white' : 'bg-white text-slate-700'
                                        }`}>
                                            #{p.order}
                                        </span>
                                        {done && (
                                            <CheckCircle2
                                                size={15}
                                                className={selected ? 'text-white' : 'text-emerald-600'}
                                            />
                                        )}
                                        {!done && p.isUlulAzm && (
                                            <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase ${
                                                selected ? 'bg-yellow-300 text-orange-950' : 'bg-amber-200 text-amber-950'
                                            }`}>
                                                Azm
                                            </span>
                                        )}
                                    </div>
                                    <p className={`font-nastaliq text-sm leading-[1.8] text-right truncate ${
                                        selected ? 'text-yellow-100' : 'text-emerald-900'
                                    }`} dir="rtl" lang="ur">
                                        {p.nameUrdu}
                                    </p>
                                    <p className="text-xs font-black leading-tight truncate">
                                        {p.nameEnglish.replace('Prophet ', '')}
                                    </p>
                                    <p className={`font-arabic text-xs mt-0.5 truncate ${
                                        selected ? 'text-amber-100' : 'text-slate-600'
                                    }`} dir="rtl" lang="ar">
                                        {p.nameArabic}
                                    </p>
                                </button>
                            );
                        })}
                        {filteredProphets.length === 0 && (
                            <div className="col-span-full text-center py-6 text-sm font-bold text-slate-600">
                                No prophets matched "{searchQuery}". Try searching another name!
                            </div>
                        )}
                    </div>
                </section>

                {/* Active Prophet Detailed Story Card */}
                <div ref={detailRef} className="space-y-6 scroll-mt-6">
                    {/* Hero Banner */}
                    <section
                        id={`prophet-hero-${activeProphet.id}`}
                        className={`rounded-[2.4rem] p-6 sm:p-8 text-white border-4 shadow-[0_12px_0_rgba(0,0,0,0.12)] bg-gradient-to-br transition-all duration-300 ${activeProphet.themeColor} ${
                            heroHighlighted ? 'border-yellow-300 ring-4 ring-yellow-300/80 shadow-[0_0_28px_rgba(253,224,71,0.55)]' : 'border-white'
                        }`}
                    >
                        {/* Top Header Controls: Play Urdu + Play English + Mark Read */}
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-black uppercase tracking-wider">
                                    Prophet #{activeProphet.order} of 25
                                </span>
                                {activeProphet.isUlulAzm && (
                                    <span className="px-3 py-1 rounded-full bg-yellow-300 text-slate-950 text-xs font-black uppercase">
                                        Ulul-Azm Messenger
                                    </span>
                                )}
                                <span className="px-3 py-1 rounded-full bg-black/20 text-white text-xs font-black">
                                    {activeProphet.eraApprox}
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => handlePlayProphet(activeProphet, 'ur')}
                                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-black text-xs shadow-[0_3px_0_rgba(0,0,0,0.18)] active:translate-y-[2px] active:shadow-none cursor-pointer ${
                                        playingTargetId === `prophet-${activeProphet.id}` && playingMode === 'ur'
                                            ? 'bg-emerald-400 text-slate-950 ring-2 ring-white'
                                            : 'bg-white text-emerald-900 hover:bg-emerald-50'
                                    }`}
                                    title="Reads Arabic first, then Urdu across all stages"
                                >
                                    {playingTargetId === `prophet-${activeProphet.id}` && playingMode === 'ur' ? (
                                        <>
                                            <Pause size={13} />
                                            <span>Stop ({playingStepLabel})</span>
                                        </>
                                    ) : (
                                        <>
                                            <Play size={13} className="fill-emerald-700 text-emerald-700" />
                                            <span>Play Urdu</span>
                                        </>
                                    )}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handlePlayProphet(activeProphet, 'en')}
                                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-black text-xs shadow-[0_3px_0_rgba(0,0,0,0.18)] active:translate-y-[2px] active:shadow-none cursor-pointer ${
                                        playingTargetId === `prophet-${activeProphet.id}` && playingMode === 'en'
                                            ? 'bg-yellow-300 text-slate-950 ring-2 ring-white'
                                            : 'bg-white text-sky-900 hover:bg-sky-50'
                                    }`}
                                    title="Reads Arabic first, then English documentary narrator across all stages"
                                >
                                    {playingTargetId === `prophet-${activeProphet.id}` && playingMode === 'en' ? (
                                        <>
                                            <Pause size={13} />
                                            <span>Stop ({playingStepLabel})</span>
                                        </>
                                    ) : (
                                        <>
                                            <Play size={13} className="fill-sky-700 text-sky-700" />
                                            <span>Play English</span>
                                        </>
                                    )}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => markProphetCompleted(activeProphet.id)}
                                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-black text-xs shadow-[0_3px_0_rgba(0,0,0,0.18)] cursor-pointer ${
                                        isCompleted
                                            ? 'bg-emerald-500 text-white'
                                            : 'bg-black/25 hover:bg-black/40 text-white'
                                    }`}
                                >
                                    <CheckCircle2 size={14} />
                                    <span>{isCompleted ? 'Read ✓' : 'Mark Read'}</span>
                                </button>
                            </div>
                        </div>

                        {/* Arabic prominently at Top Right */}
                        <div className="text-right mb-3" dir="rtl">
                            <p className="font-arabic text-3xl sm:text-5xl text-yellow-200 leading-relaxed drop-shadow-sm">
                                {activeProphet.nameArabic}
                            </p>
                            <p className="font-arabic text-lg sm:text-2xl text-white/95">
                                {activeProphet.titleArabic}
                            </p>
                        </div>

                        {/* Urdu Heading + Summary (FIRST) */}
                        <div className="border-t border-white/25 pt-4 text-right space-y-1.5" dir="rtl" lang="ur">
                            <p className="font-nastaliq text-2xl sm:text-3xl text-yellow-200 leading-[2.05]">
                                {activeProphet.nameUrdu} — {activeProphet.titleUrdu}
                            </p>
                            <p className="font-nastaliq text-lg sm:text-xl text-white leading-[2.35]">
                                {activeProphet.summaryUrdu}
                            </p>
                        </div>

                        {/* English Heading + Summary (SECOND) */}
                        <div className="mt-4 pt-4 border-t border-white/25 space-y-2">
                            <h2 className="text-2xl sm:text-4xl font-black leading-tight">
                                {activeProphet.nameEnglish}
                            </h2>
                            <p className="text-base sm:text-lg font-extrabold text-amber-100">
                                {activeProphet.titleEnglish}
                            </p>
                            <p className="text-sm sm:text-base font-semibold text-white/95 leading-relaxed pt-1">
                                {activeProphet.summaryEnglish}
                            </p>
                        </div>

                        {activeProphet.seerahLink && (
                            <div className="mt-5 pt-4 border-t border-white/25 flex flex-wrap items-center justify-between gap-3">
                                <p className="text-xs sm:text-sm font-bold text-yellow-100">
                                    Explore all 6 detailed Seerah eras, Ghazawat &amp; Era Quizzes inside the Learn section!
                                </p>
                                <Link
                                    to="/learn?tab=seerah"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-yellow-300 hover:bg-yellow-200 text-slate-950 font-black text-xs sm:text-sm shadow-[0_4px_0_rgba(0,0,0,0.2)]"
                                >
                                    <Sparkles size={15} />
                                    <span>Open Complete 6-Era Seerah</span>
                                    <ExternalLink size={14} />
                                </Link>
                            </div>
                        )}
                    </section>

                    {/* Quick Fact Cards */}
                    <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="bg-white rounded-3xl p-4 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.06)]">
                            <div className="flex items-center gap-1.5 text-[11px] font-black uppercase text-orange-600 mb-1">
                                <Users size={14} /> Nation Sent To
                            </div>
                            <p className="text-xs sm:text-sm font-black text-slate-800 leading-snug">{activeProphet.nation}</p>
                        </div>
                        <div className="bg-white rounded-3xl p-4 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.06)]">
                            <div className="flex items-center gap-1.5 text-[11px] font-black uppercase text-sky-600 mb-1">
                                <MapPin size={14} /> Region &amp; Journey
                            </div>
                            <p className="text-xs sm:text-sm font-black text-slate-800 leading-snug">{activeProphet.region}</p>
                        </div>
                        <div className="bg-white rounded-3xl p-4 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.06)]">
                            <div className="flex items-center gap-1.5 text-[11px] font-black uppercase text-emerald-600 mb-1">
                                <BookOpen size={14} /> Quranic Mentions
                            </div>
                            <p className="text-xs sm:text-sm font-black text-slate-800 leading-snug">{activeProphet.quranMentions}</p>
                        </div>
                        <div className="bg-white rounded-3xl p-4 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.06)]">
                            <div className="flex items-center gap-1.5 text-[11px] font-black uppercase text-purple-600 mb-1">
                                <ShieldCheck size={14} /> Noble Lineage
                            </div>
                            <p className="text-xs sm:text-sm font-black text-slate-800 leading-snug">{activeProphet.lineage}</p>
                        </div>
                    </section>

                    {/* Scripture & Miracles */}
                    <section className="bg-white rounded-[2rem] p-5 sm:p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.07)]">
                        <h3 className="text-sm font-black uppercase tracking-wider text-orange-700 mb-3 flex items-center gap-2">
                            <Sparkles size={16} /> Key Miracles, Scriptures &amp; Unique Honors
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-2.5">
                            {activeProphet.scriptureOrMiracles.map((m, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 bg-amber-50/80 border-2 border-amber-200/70 rounded-2xl p-3">
                                    <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                                        {idx + 1}
                                    </span>
                                    <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">{m}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Complete Chronological Story Timeline — All Steps Fully Expanded */}
                    <section className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                            <h3 className="text-xl sm:text-2xl font-black text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.18)]">
                                Complete Chronological Story Timeline ({activeProphet.timeline.length} Detailed Stages)
                            </h3>
                            <span className="px-3 py-1 rounded-full bg-white text-orange-700 text-xs font-black shadow-sm">
                                Auto-Scroll &amp; Quranic Ayat Included
                            </span>
                        </div>

                        <div className="space-y-4">
                            {activeProphet.timeline.map(step => {
                                const stepDomId = `prophet-step-card-${activeProphet.id}-${step.stepNumber}`;
                                const stepPlayId = `${activeProphet.id}-step-${step.stepNumber}`;
                                const isStepHighlighted = activeHighlightStepId === stepDomId;
                                const isStepUrdu = playingTargetId === stepPlayId && playingMode === 'ur';
                                const isStepEnglish = playingTargetId === stepPlayId && playingMode === 'en';
                                const verse = PROPHET_QURAN_VERSES[`${activeProphet.id}-${step.stepNumber}`];

                                return (
                                    <article
                                        key={step.stepNumber}
                                        id={stepDomId}
                                        className={`bg-white rounded-[2rem] p-5 sm:p-6 border-4 transition-all duration-300 space-y-4 scroll-mt-24 ${
                                            isStepHighlighted
                                                ? 'border-orange-500 ring-4 ring-orange-300 shadow-[0_0_28px_rgba(249,115,22,0.42)] scale-[1.01]'
                                                : 'border-white shadow-[0_8px_0_rgba(0,0,0,0.08)]'
                                        }`}
                                    >
                                        {/* Top Row: Stage Number + Play Urdu + Play English */}
                                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className={`w-10 h-10 rounded-2xl text-white font-black text-lg flex items-center justify-center shadow-[0_3px_0_#c2410c] shrink-0 tabular-nums ${
                                                    isStepHighlighted ? 'bg-gradient-to-br from-orange-600 to-rose-500 animate-pulse' : 'bg-gradient-to-br from-orange-500 to-amber-500'
                                                }`}>
                                                    {step.stepNumber}
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="text-[10px] font-black uppercase tracking-wider text-orange-600">
                                                            {step.eraLabel}
                                                        </span>
                                                        {isStepHighlighted && (
                                                            <span className="px-2 py-0.5 rounded-full bg-orange-500 text-white text-[9px] font-black uppercase">
                                                                Playing Now · {playingStepLabel}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="font-nastaliq text-base sm:text-lg text-emerald-900 leading-[1.9] text-right" dir="rtl" lang="ur">
                                                        {step.headingUrdu}
                                                    </p>
                                                    <h4 className="text-base sm:text-xl font-black text-slate-900 leading-tight">
                                                        {step.heading}
                                                    </h4>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                                                <button
                                                    type="button"
                                                    onClick={() => handlePlayStep(activeProphet, step.stepNumber, 'ur')}
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border-2 cursor-pointer ${
                                                        isStepUrdu
                                                            ? 'bg-emerald-600 text-white border-emerald-700'
                                                            : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                                                    }`}
                                                    title="Reads Arabic first, then Urdu"
                                                >
                                                    {isStepUrdu ? <Pause size={12} /> : <Play size={12} className="fill-emerald-700 text-emerald-700" />}
                                                    <span>{isStepUrdu ? 'Stop Urdu' : 'Play Urdu'}</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handlePlayStep(activeProphet, step.stepNumber, 'en')}
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border-2 cursor-pointer ${
                                                        isStepEnglish
                                                            ? 'bg-sky-600 text-white border-sky-700'
                                                            : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
                                                    }`}
                                                    title="Reads Arabic first, then English documentary narrator"
                                                >
                                                    {isStepEnglish ? <Pause size={12} /> : <Play size={12} className="fill-sky-700 text-sky-700" />}
                                                    <span>{isStepEnglish ? 'Stop English' : 'Play English'}</span>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Urdu Detailed Story Box (FIRST — multi-paragraph) */}
                                        <div className="bg-amber-50/80 border-2 border-amber-200/90 rounded-2xl p-4 sm:p-5 text-right space-y-2.5" dir="rtl" lang="ur">
                                            <p className="font-nastaliq text-lg sm:text-xl font-bold text-amber-950 leading-[2]">
                                                {step.stepNumber}۔ {step.headingUrdu}
                                            </p>
                                            <div className="space-y-3">
                                                {step.detailUrdu.split(/\n\s*\n/).map((para, pIdx) => (
                                                    <p key={pIdx} className="font-nastaliq text-base sm:text-lg text-slate-800 leading-[2.4]">
                                                        {para.trim()}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Verified Quranic Ayat Block (Arabic + Urdu + English) */}
                                        {verse && (
                                            <div className="bg-gradient-to-br from-emerald-50 via-teal-50/70 to-sky-50 border-2 border-emerald-300 rounded-2xl p-4 sm:p-5 space-y-3">
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider">
                                                        <BookOpen size={12} /> Quranic Ayat · {formatQuranRefForSpeech(verse.ref, 'en')}
                                                    </span>
                                                    <span className="font-nastaliq text-sm text-emerald-900 font-bold" dir="rtl" lang="ur">
                                                        قرآنِ مجید سے براہِ راست حوالہ
                                                    </span>
                                                </div>

                                                <p className="font-arabic text-2xl sm:text-3xl text-emerald-950 text-right leading-[2.3]" dir="rtl" lang="ar">
                                                    ﴿ {verse.arabic} ﴾
                                                </p>

                                                <div className="pt-2.5 border-t border-emerald-200/80 text-right" dir="rtl" lang="ur">
                                                    <p className="font-nastaliq text-base sm:text-lg text-slate-800 leading-[2.35]">
                                                        {verse.urdu}
                                                    </p>
                                                </div>

                                                <div className="pt-2.5 border-t border-emerald-200/80">
                                                    <p className="text-xs sm:text-sm font-bold text-emerald-950 italic leading-relaxed">
                                                        “{verse.english}” — <span className="not-italic font-black">{formatQuranRefForSpeech(verse.ref, 'en')}</span>
                                                    </p>
                                                    {verse.contextNote && (
                                                        <p className="text-xs font-semibold text-slate-600 mt-1">
                                                            {verse.contextNote}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {/* English Detailed Story (SECOND — multi-paragraph) */}
                                        <div className="space-y-3">
                                            {step.detailEnglish.split(/\n\s*\n/).map((para, pIdx) => (
                                                <p key={pIdx} className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">
                                                    {para.trim()}
                                                </p>
                                            ))}
                                        </div>

                                        {/* Verified Reference */}
                                        <div className="flex items-center justify-between flex-wrap gap-2 pt-1 text-xs font-black text-emerald-800">
                                            <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                                                <BookOpen size={13} />
                                                Authentic References: {step.reference}
                                            </span>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </section>

                    {/* Key Lessons & Takeaways (Urdu FIRST) */}
                    <section className="bg-emerald-50 rounded-[2rem] p-5 sm:p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.07)] space-y-4">
                        <div className="text-right space-y-1.5" dir="rtl" lang="ur">
                            <p className="font-nastaliq text-xl font-bold text-emerald-950">اہم اسباق و نصیحتیں</p>
                            {activeProphet.keyLessonsUrdu.map((u, i) => (
                                <p key={i} className="font-nastaliq text-base sm:text-lg text-slate-800 leading-[2.25]">
                                    • {u}
                                </p>
                            ))}
                        </div>
                        <div className="pt-3 border-t border-emerald-200/80 space-y-2">
                            <h3 className="text-sm font-black uppercase tracking-wider text-emerald-900">
                                Key Lessons &amp; Timeless Takeaways
                            </h3>
                            <ul className="space-y-2">
                                {activeProphet.keyLessonsEnglish.map((lesson, i) => (
                                    <li key={i} className="flex items-start gap-2.5 text-sm font-bold text-slate-800">
                                        <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                                        <span>{lesson}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <p className="text-xs font-black text-slate-600 pt-2 border-t border-emerald-200/70">
                            Primary Sources: {activeProphet.primaryReferences}
                        </p>
                    </section>

                    {/* Bottom Prophet Quiz Card */}
                    <section className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-[2rem] p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] flex flex-wrap items-center justify-between gap-4">
                        <div className="space-y-1 flex-1 min-w-[230px]">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-orange-200 text-orange-950 text-[11px] font-black uppercase">
                                    <Award size={13} /> Prophet Knowledge Check
                                </span>
                                {quizRecords[`prophet-quiz-${activeProphet.id}`] && (
                                    <span className="text-xs font-black text-emerald-800 tabular-nums">
                                        Best: {quizRecords[`prophet-quiz-${activeProphet.id}`].bestScore}/{quizRecords[`prophet-quiz-${activeProphet.id}`].total}
                                    </span>
                                )}
                            </div>
                            <h3 className="text-lg sm:text-xl font-black text-slate-900">
                                Test Your Understanding of {activeProphet.nameEnglish}
                            </h3>
                            <p className="text-xs sm:text-sm font-bold text-slate-600">
                                Opens full-screen with red/green grading and verified Quran or Hadith references.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setQuizModalProphet(activeProphet)}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-400 text-white font-black text-sm shadow-[0_4px_0_#c2410c] cursor-pointer shrink-0"
                        >
                            <Award size={17} />
                            <span>Take {activeProphet.nameEnglish.replace('Prophet ', '')} Quiz</span>
                        </button>
                    </section>

                    {/* Previous / Next Prophet Navigation */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        {prevProphet ? (
                            <button
                                type="button"
                                onClick={() => handleSelectProphet(prevProphet)}
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-orange-50 text-slate-800 font-black text-xs sm:text-sm border-2 border-white shadow-[0_4px_0_rgba(0,0,0,0.08)] cursor-pointer"
                            >
                                <ChevronLeft size={16} />
                                <span>#{prevProphet.order} {prevProphet.nameEnglish.replace('Prophet ', '')}</span>
                            </button>
                        ) : <div />}

                        {nextProphet && (
                            <button
                                type="button"
                                onClick={() => handleSelectProphet(nextProphet)}
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-orange-500 hover:bg-orange-400 text-white font-black text-xs sm:text-sm border-2 border-orange-600 shadow-[0_4px_0_#9a3412] cursor-pointer"
                            >
                                <span>Next: #{nextProphet.order} {nextProphet.nameEnglish.replace('Prophet ', '')}</span>
                                <ChevronRight size={16} />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {quizModalProphet && (
                <MasteryQuizModal
                    isOpen={!!quizModalProphet}
                    onClose={() => setQuizModalProphet(null)}
                    quizTitle={`${quizModalProphet.nameEnglish} Quiz`}
                    quizSubtitle={`Test with verified Quran & Hadith references · ${quizModalProphet.quiz.length} questions`}
                    badgeLabel="Prophet Timeline Check"
                    passPercent={70}
                    staticQuestions={quizModalProphet.quiz}
                    onComplete={(score, total, passed) => {
                        recordQuizResult(`prophet-quiz-${quizModalProphet.id}`, score, total);
                        if (passed) {
                            markProphetCompleted(quizModalProphet.id);
                        }
                    }}
                />
            )}
        </div>
    );
}
