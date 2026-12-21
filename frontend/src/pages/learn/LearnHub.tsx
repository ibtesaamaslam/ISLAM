import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
    ArrowLeft, CheckCircle2, Smile, GraduationCap, Play, Square,
    RotateCcw, ChevronDown, ChevronUp, Award, Search, MessageCircle,
    HelpCircle, X, BookOpen, Shield, Swords, Sparkles, Clock
} from 'lucide-react';
import { SEERAH_ERAS, QuizItem } from '../../data/seerahExpandedData';
import { SEERAH_ERAS_URDU, SEERAH_SUB_URDU } from '../../data/seerahUrduMap';
import { FIQH_CHAPTERS } from '../../data/fiqhExpandedData';
import { MORALS_LIFE_TOPICS, MORALS_LIFE_CATEGORIES } from '../../data/moralsWayOfLifeData';
import { WAY_OF_LIFE_ROUTINES } from '../../data/learningModulesData';
import { useAudience } from '../../contexts/AudienceContext';
import { useGamification } from '../../contexts/GamificationContext';
import { playAiVoiceSequence, stopCurrentAiVoice, VoicePlaybackController } from '../../utils/aiVoice';

type LearnTab = 'seerah' | 'fiqh' | 'morals' | 'sunnah' | 'quizzes';

interface UnifiedQuiz {
    id: string;
    section: 'Seerah' | 'Fiqh' | 'Morals & Life' | 'Daily Sunnah';
    title: string;
    subtitle: string;
    questions: QuizItem[];
}

const DAILY_SUNNAH_QUIZ: QuizItem[] = [
    {
        id: 'qsn-1',
        question: 'What is the very first thing to say upon waking up according to Sahih al-Bukhari 6312?',
        options: ['Check phone immediately', 'Alhamdulillahilladhi ahyana ba’da ma amatana...', 'Complain about sleep', 'Rush out silently'],
        correctIndex: 1,
        explanation: 'Opening the day with gratitude anchors emotional calm before anything else.',
    },
    {
        id: 'qsn-2',
        question: 'According to Sahih Muslim 54, what spreads love and peace across the community?',
        options: ['Ignoring strangers', 'Spreading Salam (greetings of peace)', 'Arguing online', 'Hiding indoors'],
        correctIndex: 1,
        explanation: 'Greeting others with Assalamu Alaikum softens hearts and builds brotherhood.',
    },
    {
        id: 'qsn-3',
        question: 'Which Prophetic habit prepares the heart for peaceful rest before sleeping?',
        options: ['Watching angry debates', 'Reciting Ayat al-Kursi & the 3 Quls and forgiving everyone', 'Eating heavy meals', 'Skipping wudu'],
        correctIndex: 1,
        explanation: 'Entering sleep with remembrance and forgiveness grants tranquility.',
    },
];

const SEERAH_BADGE_STYLES: Record<string, string> = {
    Heritage: 'bg-amber-100 text-amber-900',
    Story: 'bg-sky-100 text-sky-900',
    Prophethood: 'bg-purple-100 text-purple-900',
    Battle: 'bg-rose-100 text-rose-900',
    Diplomacy: 'bg-emerald-100 text-emerald-900',
    Governance: 'bg-indigo-100 text-indigo-900',
    Trial: 'bg-orange-100 text-orange-900',
    Passing: 'bg-slate-200 text-slate-800',
};

export default function LearnHub() {
    const [searchParams, setSearchParams] = useSearchParams();
    const rawTab = searchParams.get('tab') || 'seerah';
    const normalizedTab: LearnTab =
        rawTab === 'prospects' ? 'morals' :
        (['seerah', 'fiqh', 'morals', 'sunnah', 'quizzes'].includes(rawTab) ? (rawTab as LearnTab) : 'seerah');

    const [activeTab, setActiveTab] = useState<LearnTab>(normalizedTab);
    const { setAudience, isKids } = useAudience();
    const {
        completedLessons,
        markLessonCompleted,
        quizRecords,
        recordQuizResult,
        islamicIQ,
        lastReadLearn,
        setLastReadLearn,
    } = useGamification();

    // Seerah filters
    const [selectedEraId, setSelectedEraId] = useState<string>('all');
    const [seerahQuery, setSeerahQuery] = useState('');
    const [seerahLang, setSeerahLang] = useState<'en' | 'ur' | 'both'>('both');
    const playSessionRef = useRef(0);

    // Fiqh filters
    const [expandedFiqh, setExpandedFiqh] = useState<string | null>(FIQH_CHAPTERS[0].id);
    const [fiqhQuery, setFiqhQuery] = useState('');

    // Morals & Way of Life filters
    const [moralsCategory, setMoralsCategory] = useState<string>('All');
    const [moralsQuery, setMoralsQuery] = useState('');
    const [expandedMoralId, setExpandedMoralId] = useState<string | null>(null);

    // Master Quiz Hub filter
    const [quizSectionFilter, setQuizSectionFilter] = useState<string>('All');

    // Inline / Modal Quiz Player State
    const [modalQuiz, setModalQuiz] = useState<UnifiedQuiz | null>(null);
    const [qIndex, setQIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [quizFinished, setQuizFinished] = useState(false);

    // Audio
    const [playingId, setPlayingId] = useState<string | null>(null);
    const [playingLang, setPlayingLang] = useState<'ur' | 'en' | null>(null);
    const activeVoiceRef = useRef<VoicePlaybackController | null>(null);

    const stopVoice = () => {
        playSessionRef.current += 1;
        if (activeVoiceRef.current) {
            try { activeVoiceRef.current.stop(); } catch {}
            activeVoiceRef.current = null;
        }
        stopCurrentAiVoice();
        setPlayingId(null);
        setPlayingLang(null);
    };

    useEffect(() => {
        const handleGlobalStop = () => stopVoice();
        window.addEventListener('app:stop_all_audio', handleGlobalStop);
        return () => {
            window.removeEventListener('app:stop_all_audio', handleGlobalStop);
            stopVoice();
        };
    }, []);

    const switchTab = (tab: LearnTab) => {
        stopVoice();
        setActiveTab(tab);
        setSearchParams({ tab });
    };

    const resumeToLearnItem = (target: { id: string; tab: 'seerah' | 'fiqh' | 'morals' | 'sunnah'; eraId?: string }) => {
        stopVoice();
        setActiveTab(target.tab);
        if (target.tab === 'seerah') {
            setSeerahQuery('');
            setSelectedEraId(target.eraId || 'all');
        } else if (target.tab === 'fiqh') {
            setFiqhQuery('');
            const ownerChapter = FIQH_CHAPTERS.find(ch => ch.subHeadings.some(s => s.id === target.id));
            if (ownerChapter) setExpandedFiqh(ownerChapter.id);
        } else if (target.tab === 'morals') {
            setMoralsQuery('');
            setMoralsCategory('All');
            setExpandedMoralId(target.id);
        }
        window.setTimeout(() => {
            const el = document.getElementById(`learn-card-${target.id}`);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 180);
    };

    useEffect(() => {
        const resumeId = searchParams.get('resume');
        if (!resumeId) return;
        for (const era of SEERAH_ERAS) {
            if (era.subHeadings.some(sh => sh.id === resumeId)) {
                resumeToLearnItem({ id: resumeId, tab: 'seerah', eraId: era.id });
                return;
            }
        }
        for (const ch of FIQH_CHAPTERS) {
            if (ch.subHeadings.some(s => s.id === resumeId)) {
                resumeToLearnItem({ id: resumeId, tab: 'fiqh' });
                return;
            }
        }
        if (MORALS_LIFE_TOPICS.some(t => t.id === resumeId)) {
            resumeToLearnItem({ id: resumeId, tab: 'morals' });
            return;
        }
        if (WAY_OF_LIFE_ROUTINES.some(r => r.id === resumeId)) {
            resumeToLearnItem({ id: resumeId, tab: 'sunnah' });
        }
    }, [searchParams]);

    interface LearnMeta {
        tab: 'seerah' | 'fiqh' | 'morals' | 'sunnah';
        title: string;
        sectionLabel: string;
        eraId?: string;
        snippet?: string;
    }

    const handlePlayText = async (
        id: string,
        arabic?: string,
        urdu?: string,
        english?: string,
        meta?: LearnMeta,
        mode: 'ur' | 'en' = 'en'
    ) => {
        if (playingId === id && playingLang === mode) {
            stopVoice();
            return;
        }
        stopVoice();
        if (meta) {
            setLastReadLearn({ id, ...meta });
        }
        const session = playSessionRef.current;
        setPlayingId(id);
        setPlayingLang(mode);

        window.setTimeout(() => {
            const el = document.getElementById(`learn-card-${id}`) || document.getElementById(id);
            el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 60);

        const segments: Array<{ text: string; lang: string }> = [];
        if (arabic) segments.push({ text: arabic, lang: 'ar-SA' });
        if (mode === 'ur' && urdu) {
            segments.push({ text: urdu, lang: 'ur-PK' });
        } else if (mode === 'en' && english) {
            segments.push({ text: english, lang: 'en-GB' });
        } else if (urdu) {
            segments.push({ text: urdu, lang: 'ur-PK' });
        } else if (english) {
            segments.push({ text: english, lang: 'en-GB' });
        }

        try {
            const ctrl = playAiVoiceSequence(segments);
            activeVoiceRef.current = ctrl;
            await ctrl.promise;
        } finally {
            if (playSessionRef.current === session) {
                setPlayingId(null);
                setPlayingLang(null);
                activeVoiceRef.current = null;
            }
        }
    };

    // Build ALL quizzes across every sub-heading & topic
    const ALL_QUIZZES = useMemo<UnifiedQuiz[]>(() => {
        const list: UnifiedQuiz[] = [];
        SEERAH_ERAS.forEach(era => {
            list.push({
                id: `quiz-${era.id}`,
                section: 'Seerah',
                title: `${era.shortLabel} Quiz`,
                subtitle: era.title,
                questions: era.quiz,
            });
        });
        FIQH_CHAPTERS.forEach(ch => {
            list.push({
                id: `quiz-${ch.id}`,
                section: 'Fiqh',
                title: `${ch.title} Quiz`,
                subtitle: ch.subtitle,
                questions: ch.quiz,
            });
        });
        MORALS_LIFE_TOPICS.forEach(topic => {
            list.push({
                id: `quiz-${topic.id}`,
                section: 'Morals & Life',
                title: `${topic.title} Quiz`,
                subtitle: topic.category,
                questions: topic.quiz,
            });
        });
        list.push({
            id: 'quiz-daily-sunnah',
            section: 'Daily Sunnah',
            title: 'Daily Sunnah & Etiquette Quiz',
            subtitle: 'Morning, dining, greetings, and sleep routines',
            questions: DAILY_SUNNAH_QUIZ,
        });
        return list;
    }, []);

    const openQuiz = (quiz: UnifiedQuiz) => {
        stopVoice();
        setModalQuiz(quiz);
        setQIndex(0);
        setSelectedOption(null);
        setScore(0);
        setQuizFinished(false);
    };

    const filteredEras = useMemo(() => {
        const rawQ = seerahQuery.trim();
        const q = rawQ.toLowerCase();
        return SEERAH_ERAS
            .filter(era => selectedEraId === 'all' || era.id === selectedEraId)
            .map(era => {
                const eraUr = SEERAH_ERAS_URDU[era.id];
                return {
                    ...era,
                    subHeadings: !q ? era.subHeadings : era.subHeadings.filter(sh => {
                        const shUr = SEERAH_SUB_URDU[sh.id];
                        return (
                            sh.title.toLowerCase().includes(q) ||
                            sh.adultDetail.toLowerCase().includes(q) ||
                            sh.kidsStory.toLowerCase().includes(q) ||
                            sh.category.toLowerCase().includes(q) ||
                            sh.year.toLowerCase().includes(q) ||
                            Boolean(sh.storyPoints?.some(pt => pt.toLowerCase().includes(q))) ||
                            era.title.toLowerCase().includes(q) ||
                            Boolean(eraUr && (eraUr.title.includes(rawQ) || eraUr.summary.includes(rawQ))) ||
                            Boolean(shUr && (shUr.title.includes(rawQ) || shUr.detail.includes(rawQ) || shUr.storyPoints?.some(pt => pt.includes(rawQ))))
                        );
                    }),
                };
            })
            .filter(era => era.subHeadings.length > 0);
    }, [selectedEraId, seerahQuery]);

    const filteredFiqh = useMemo(() => {
        const q = fiqhQuery.trim().toLowerCase();
        if (!q) return FIQH_CHAPTERS;
        return FIQH_CHAPTERS.filter(ch =>
            ch.title.toLowerCase().includes(q) ||
            ch.subtitle.toLowerCase().includes(q) ||
            ch.overviewAdult.toLowerCase().includes(q) ||
            ch.subHeadings.some(s =>
                s.heading.toLowerCase().includes(q) ||
                s.adultDetail.toLowerCase().includes(q) ||
                s.bulletPoints.some(bp => bp.toLowerCase().includes(q))
            )
        );
    }, [fiqhQuery]);

    const filteredMorals = useMemo(() => {
        const q = moralsQuery.trim().toLowerCase();
        return MORALS_LIFE_TOPICS.filter(topic => {
            if (moralsCategory !== 'All' && topic.category !== moralsCategory) return false;
            if (!q) return true;
            return (
                topic.title.toLowerCase().includes(q) ||
                topic.category.toLowerCase().includes(q) ||
                topic.adultGuide.toLowerCase().includes(q) ||
                topic.kidsGuide.toLowerCase().includes(q) ||
                topic.urduSummary.includes(moralsQuery.trim()) ||
                topic.subHeadings.some(sh => sh.heading.toLowerCase().includes(q) || sh.content.toLowerCase().includes(q))
            );
        });
    }, [moralsCategory, moralsQuery]);

    const filteredQuizzes = useMemo(() => {
        if (quizSectionFilter === 'All') return ALL_QUIZZES;
        return ALL_QUIZZES.filter(q => q.section === quizSectionFilter);
    }, [ALL_QUIZZES, quizSectionFilter]);

    const totalLessons =
        SEERAH_ERAS.reduce((acc, e) => acc + e.subHeadings.length, 0) +
        FIQH_CHAPTERS.reduce((acc, c) => acc + c.subHeadings.length, 0) +
        MORALS_LIFE_TOPICS.length +
        WAY_OF_LIFE_ROUTINES.length;

    const tabs: { id: LearnTab; label: string }[] = [
        { id: 'seerah', label: 'Seerah Timeline' },
        { id: 'fiqh', label: 'Fiqh Basics' },
        { id: 'morals', label: 'Morals & Way of Life' },
        { id: 'sunnah', label: 'Daily Sunnah' },
        { id: 'quizzes', label: 'Islamic IQ Quizzes' },
    ];

    return (
        <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 font-sans pb-36 pt-6 px-4 sm:px-6 lg:px-10">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-4 border-white shadow-[0_4px_0_rgba(0,0,0,0.08)] font-black text-slate-800 text-sm"
                    >
                        <ArrowLeft size={16} /> Home
                    </Link>
                </div>

                {/* Hero Header */}
                <header className="bg-white/95 rounded-[2.5rem] p-6 sm:p-8 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.08)] space-y-3">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-purple-100 text-purple-900 font-black text-xs uppercase tracking-wider">
                        Complete Islamic Learning &amp; IQ Hub
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
                        Seerah, Fiqh, Morals &amp; Way of Life
                    </h1>
                    <p className="text-sm sm:text-base font-bold text-slate-600 max-w-4xl">
                        Detailed Seerah from before birth through all 4 Rightly Guided Caliphs, comprehensive Fiqh across the 4 Sunni schools, 20+ structured life topics, and dedicated quizzes for every single sub-heading.
                    </p>
                    <p className="text-xs font-black text-emerald-700 tabular-nums">
                        {completedLessons.length} / {totalLessons} sub-lessons read • {Object.keys(quizRecords).length} / {ALL_QUIZZES.length} quizzes completed
                    </p>
                </header>

                {/* Primary Section Tabs */}
                <div className="flex flex-wrap gap-2">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => switchTab(tab.id)}
                            className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-black border-2 transition-all cursor-pointer shadow-sm ${
                                activeTab === tab.id
                                    ? 'bg-emerald-600 text-white border-emerald-400'
                                    : 'bg-white text-slate-700 border-white hover:bg-amber-50'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Recent Reading Resume Button */}
                {lastReadLearn && (
                    <button
                        type="button"
                        onClick={() => resumeToLearnItem(lastReadLearn)}
                        className="w-full flex flex-wrap items-center justify-between gap-3 bg-white/95 hover:bg-purple-50 transition-colors rounded-3xl px-5 py-3.5 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] cursor-pointer text-left"
                    >
                        <div className="min-w-0">
                            <p className="text-[11px] font-black uppercase text-purple-800 flex items-center gap-1.5">
                                <Clock size={13} /> Recent Reading · {lastReadLearn.sectionLabel}
                            </p>
                            <p className="text-sm font-black text-slate-900 truncate">{lastReadLearn.title}</p>
                        </div>
                        <span className="shrink-0 px-4 py-1.5 rounded-full bg-purple-600 text-white font-black text-xs shadow-[0_3px_0_#6b21a8]">
                            Resume Lesson →
                        </span>
                    </button>
                )}

                {/* ==================== TAB 1: DETAILED SEERAH + 4 CALIPHS ==================== */}
                {activeTab === 'seerah' && (
                    <div className="space-y-6">
                        {/* Search + Language Toggle + Era Topic Boxes */}
                        <div className="bg-white rounded-3xl p-5 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] space-y-4">
                            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                                <div className="relative flex-1">
                                    <Search size={16} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="text"
                                        value={seerahQuery}
                                        onChange={(e) => setSeerahQuery(e.target.value)}
                                        placeholder="Search Badr, Uhud, Khandaq, Hudaybiyyah, Tabuk, Abu Bakr, Umar, Uthman, Ali, یا اردو میں تلاش کریں..."
                                        className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm focus:outline-none focus:border-emerald-500"
                                    />
                                </div>
                                <div className="inline-flex rounded-2xl bg-sky-50 p-1 border-2 border-sky-200 self-start sm:self-auto shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => setSeerahLang('en')}
                                        className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                                            seerahLang === 'en' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                                        }`}
                                    >
                                        English
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSeerahLang('ur')}
                                        className={`px-3.5 py-1.5 rounded-xl font-nastaliq text-sm leading-tight transition-all cursor-pointer ${
                                            seerahLang === 'ur' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-700 hover:text-slate-900'
                                        }`}
                                    >
                                        اردو
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSeerahLang('both')}
                                        className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                                            seerahLang === 'both' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                                        }`}
                                    >
                                        Both
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        stopVoice();
                                        setSelectedEraId('all');
                                    }}
                                    className={`px-3 py-2.5 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                                        selectedEraId === 'all'
                                            ? 'bg-slate-900 text-white border-slate-900 shadow-[0_3px_0_rgba(15,23,42,0.3)]'
                                            : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-sky-50 hover:border-sky-300'
                                    }`}
                                >
                                    <span className="text-xs font-black leading-tight">All {SEERAH_ERAS.length} Eras</span>
                                    <span className={`text-[10px] font-bold ${selectedEraId === 'all' ? 'text-slate-300' : 'text-slate-500'}`}>
                                        {SEERAH_ERAS.reduce((acc, e) => acc + e.subHeadings.length, 0)} events
                                    </span>
                                </button>
                                {SEERAH_ERAS.map((era, idx) => {
                                    const eraUr = SEERAH_ERAS_URDU[era.id];
                                    const active = selectedEraId === era.id;
                                    return (
                                        <button
                                            key={era.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedEraId(era.id);
                                                const urduEraSpeech = eraUr ? `${eraUr.title}۔ ${eraUr.summary}` : undefined;
                                                const englishEraSpeech = `${era.title}. ${era.summary}`;
                                                handlePlayText(`era-banner-${era.id}`, era.arabicTitle, urduEraSpeech, englishEraSpeech, {
                                                    tab: 'seerah',
                                                    title: era.title,
                                                    sectionLabel: era.shortLabel,
                                                    eraId: era.id,
                                                    snippet: era.summary.slice(0, 120),
                                                }, 'en');
                                            }}
                                            className={`px-3 py-2.5 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                                                active
                                                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-[0_3px_0_#047857]'
                                                    : 'bg-sky-50/70 text-sky-950 border-sky-200 hover:bg-emerald-50 hover:border-emerald-300'
                                            }`}
                                        >
                                            <span className="text-[11px] font-black leading-tight line-clamp-1">
                                                {idx + 1}. {era.shortLabel}
                                            </span>
                                            {seerahLang !== 'en' && eraUr && (
                                                <span className={`font-nastaliq text-xs leading-normal line-clamp-1 ${active ? 'text-emerald-50' : 'text-emerald-800'}`} dir="rtl">
                                                    {eraUr.shortLabel}
                                                </span>
                                            )}
                                            {seerahLang === 'en' && (
                                                <span className={`text-[10px] font-bold ${active ? 'text-emerald-100' : 'text-sky-700'}`}>
                                                    {era.subHeadings.length} events
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Distinct Era Sections */}
                        {filteredEras.map(era => {
                            const eraUr = SEERAH_ERAS_URDU[era.id];
                            const eraBannerAudioId = `era-banner-${era.id}`;
                            const isEraBannerPlaying = playingId === eraBannerAudioId;
                            const eraUrduSpeech = eraUr ? `${eraUr.title}۔ ${eraUr.summary}` : undefined;
                            const eraEnglishSpeech = `${era.title}. ${era.summary}`;
                            const eraQuizObj: UnifiedQuiz = {
                                id: `quiz-${era.id}`,
                                section: 'Seerah',
                                title: `${era.shortLabel} Quiz`,
                                subtitle: era.title,
                                questions: era.quiz,
                            };
                            const eraQuizRec = quizRecords[eraQuizObj.id];
                            return (
                                <section key={era.id} className="space-y-4">
                                    {/* Distinct Era Banner Sub-Heading */}
                                    <div
                                        id={eraBannerAudioId}
                                        className={`bg-gradient-to-r from-emerald-700 to-teal-600 text-white rounded-[2rem] p-6 border-4 transition-all duration-300 space-y-3 scroll-mt-24 ${
                                            isEraBannerPlaying
                                                ? 'border-yellow-300 ring-4 ring-yellow-300/80 shadow-[0_0_28px_rgba(253,224,71,0.5)]'
                                                : 'border-white shadow-[0_8px_0_rgba(0,0,0,0.1)]'
                                        }`}
                                    >
                                        {/* Top Row: Span Badge + Arabic Title + Play Urdu & Play English */}
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white font-black text-[11px] uppercase tracking-wider shrink-0">
                                                {era.span} • {era.subHeadings.length} detailed events
                                            </span>

                                            <span className="font-arabic text-2xl sm:text-3xl text-amber-200 leading-tight" dir="rtl">
                                                {era.arabicTitle}
                                            </span>

                                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                                                <button
                                                    type="button"
                                                    onClick={() => handlePlayText(eraBannerAudioId, era.arabicTitle, eraUrduSpeech, eraEnglishSpeech, {
                                                        tab: 'seerah',
                                                        title: era.title,
                                                        sectionLabel: era.shortLabel,
                                                        eraId: era.id,
                                                        snippet: era.summary.slice(0, 120),
                                                    }, 'ur')}
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-black text-xs shadow-[0_3px_0_rgba(0,0,0,0.18)] cursor-pointer transition-all ${
                                                        isEraBannerPlaying && playingLang === 'ur'
                                                            ? 'bg-emerald-400 text-slate-950 ring-2 ring-white'
                                                            : 'bg-white text-emerald-900 hover:bg-emerald-50'
                                                    }`}
                                                >
                                                    {isEraBannerPlaying && playingLang === 'ur' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                                                    <span>{isEraBannerPlaying && playingLang === 'ur' ? 'Stop Urdu' : 'Play Urdu'}</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handlePlayText(eraBannerAudioId, era.arabicTitle, eraUrduSpeech, eraEnglishSpeech, {
                                                        tab: 'seerah',
                                                        title: era.title,
                                                        sectionLabel: era.shortLabel,
                                                        eraId: era.id,
                                                        snippet: era.summary.slice(0, 120),
                                                    }, 'en')}
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-black text-xs shadow-[0_3px_0_rgba(0,0,0,0.18)] cursor-pointer transition-all ${
                                                        isEraBannerPlaying && playingLang === 'en'
                                                            ? 'bg-yellow-300 text-slate-950 ring-2 ring-white'
                                                            : 'bg-white text-sky-900 hover:bg-sky-50'
                                                    }`}
                                                >
                                                    {isEraBannerPlaying && playingLang === 'en' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                                                    <span>{isEraBannerPlaying && playingLang === 'en' ? 'Stop English' : 'Play English'}</span>
                                                </button>
                                            </div>
                                        </div>

                                        {seerahLang !== 'ur' && (
                                            <div className="space-y-1">
                                                <h2 className="text-2xl sm:text-3xl font-black">{era.title}</h2>
                                                <p className="text-xs sm:text-sm font-bold text-emerald-50">{era.summary}</p>
                                            </div>
                                        )}
                                        {seerahLang !== 'en' && eraUr && (
                                            <div className={`space-y-1 ${seerahLang === 'both' ? 'pt-2 border-t border-white/20' : ''}`} dir="rtl">
                                                <h2 className="font-nastaliq text-2xl sm:text-3xl text-amber-100 leading-[2.1] text-right">
                                                    {eraUr.title}
                                                </h2>
                                                <p className="font-nastaliq text-base sm:text-lg text-emerald-50 leading-[2.2] text-right">
                                                    {eraUr.summary}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Sub-Heading Cards Inside This Era — Always Fully Open */}
                                    <div className="space-y-4">
                                        {era.subHeadings.map(sh => {
                                            const shUr = SEERAH_SUB_URDU[sh.id];
                                            const done = completedLessons.includes(sh.id);
                                            const isPlaying = playingId === sh.id;
                                            const enText = isKids ? sh.kidsStory : sh.adultDetail;
                                            const enPoints = sh.storyPoints || [];
                                            const urPoints = shUr?.storyPoints || [];

                                            // 1 -> Arabic label, 2 -> Urdu title + full Urdu detail + points, 3 -> English title + full English detail + points
                                            const urduSpeech = seerahLang !== 'en' && shUr
                                                ? [shUr.title, shUr.detail, ...urPoints].filter(Boolean).join('۔ ')
                                                : undefined;
                                            const englishSpeech = seerahLang !== 'ur'
                                                ? [sh.title, enText, ...enPoints].filter(Boolean).join('. ')
                                                : undefined;
                                            const totalPointsCount = Math.max(enPoints.length, urPoints.length);

                                            return (
                                                <article
                                                    id={`learn-card-${sh.id}`}
                                                    key={sh.id}
                                                    className={`bg-white rounded-[2rem] p-6 border-4 transition-all duration-300 space-y-3 scroll-mt-24 ${
                                                        isPlaying
                                                            ? 'border-purple-500 ring-4 ring-purple-300 shadow-[0_0_26px_rgba(168,85,247,0.4)] scale-[1.01]'
                                                            : 'border-white shadow-[0_8px_0_rgba(0,0,0,0.08)]'
                                                    }`}
                                                >
                                                    <div className="space-y-2">
                                                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                                                            <div className="flex flex-wrap items-center gap-2">
                                                                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase ${SEERAH_BADGE_STYLES[sh.category] || 'bg-slate-100 text-slate-700'}`}>
                                                                    {sh.category === 'Battle' && <Swords size={11} className="inline mr-1 -mt-0.5" />}
                                                                    {sh.category}
                                                                </span>
                                                                <span className="text-xs font-black text-amber-700">{sh.year}</span>
                                                                {totalPointsCount > 0 && (
                                                                    <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 text-[10px] font-black">
                                                                        {totalPointsCount} Detailed Points
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handlePlayText(sh.id, sh.arabicLabel, urduSpeech, englishSpeech, {
                                                                        tab: 'seerah',
                                                                        title: sh.title,
                                                                        sectionLabel: era.shortLabel,
                                                                        eraId: era.id,
                                                                        snippet: enText.slice(0, 120),
                                                                    }, 'ur')}
                                                                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 font-black text-xs cursor-pointer ${
                                                                        isPlaying && playingLang === 'ur'
                                                                            ? 'bg-emerald-600 text-white border-emerald-700'
                                                                            : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                                                                    }`}
                                                                >
                                                                    {isPlaying && playingLang === 'ur' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                                                                    <span>{isPlaying && playingLang === 'ur' ? 'Stop Urdu' : 'Play Urdu'}</span>
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handlePlayText(sh.id, sh.arabicLabel, urduSpeech, englishSpeech, {
                                                                        tab: 'seerah',
                                                                        title: sh.title,
                                                                        sectionLabel: era.shortLabel,
                                                                        eraId: era.id,
                                                                        snippet: enText.slice(0, 120),
                                                                    }, 'en')}
                                                                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 font-black text-xs cursor-pointer ${
                                                                        isPlaying && playingLang === 'en'
                                                                            ? 'bg-sky-600 text-white border-sky-700'
                                                                            : 'bg-sky-50 border-sky-200 text-sky-900 hover:bg-sky-100'
                                                                    }`}
                                                                >
                                                                    {isPlaying && playingLang === 'en' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                                                                    <span>{isPlaying && playingLang === 'en' ? 'Stop English' : 'Play English'}</span>
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => {
                                                                        markLessonCompleted(sh.id);
                                                                        setLastReadLearn({
                                                                            id: sh.id,
                                                                            tab: 'seerah',
                                                                            title: sh.title,
                                                                            sectionLabel: era.shortLabel,
                                                                            eraId: era.id,
                                                                            snippet: enText.slice(0, 120),
                                                                        });
                                                                    }}
                                                                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black border-2 cursor-pointer ${
                                                                        done ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200'
                                                                    }`}
                                                                >
                                                                    <CheckCircle2 size={13} /> {done ? 'Read' : 'Mark Read'}
                                                                </button>
                                                            </div>
                                                        </div>
                                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                                            <div className="space-y-1 flex-1 min-w-[220px]">
                                                                {seerahLang !== 'ur' && (
                                                                    <h3 className="text-xl sm:text-2xl font-black text-slate-900">{sh.title}</h3>
                                                                )}
                                                                {seerahLang !== 'en' && shUr && (
                                                                    <h3 className="font-nastaliq text-xl sm:text-2xl text-emerald-950 text-right leading-[2.1] pt-0.5" dir="rtl">
                                                                        {shUr.title}
                                                                    </h3>
                                                                )}
                                                            </div>
                                                            <span className="font-arabic text-xl sm:text-2xl text-emerald-700 shrink-0" dir="rtl">
                                                                {sh.arabicLabel}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {seerahLang !== 'ur' && (
                                                        <p className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed">
                                                            {enText}
                                                        </p>
                                                    )}

                                                    {seerahLang !== 'ur' && enPoints.length > 0 && (
                                                        <div className="bg-sky-50/80 rounded-2xl p-4 border-2 border-sky-200/80 space-y-2">
                                                            <p className="text-xs font-black uppercase text-sky-900 tracking-wide">
                                                                Detailed Event Breakdown (Point by Point)
                                                            </p>
                                                            <ul className="space-y-2 text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
                                                                {enPoints.map((pt, idx) => (
                                                                    <li key={idx} className="flex items-start gap-2">
                                                                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-sky-600 text-white text-[10px] font-black shrink-0 mt-0.5">
                                                                            {idx + 1}
                                                                        </span>
                                                                        <span>{pt}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}

                                                    {seerahLang !== 'en' && shUr && (
                                                        <div className="bg-amber-50/70 rounded-2xl p-4 border-2 border-amber-200/80 space-y-3" dir="rtl">
                                                            <p className="font-nastaliq text-lg sm:text-xl text-slate-900 text-right leading-[2.45]">
                                                                {shUr.detail}
                                                            </p>
                                                            {urPoints.length > 0 && (
                                                                <div className="pt-3 border-t border-amber-300/70 space-y-2">
                                                                    <p className="font-nastaliq text-base text-amber-900 text-right">
                                                                        واقعہ کی تفصیل نکات کی صورت میں
                                                                    </p>
                                                                    <ul className="space-y-2 font-nastaliq text-base sm:text-lg text-slate-800 text-right leading-[2.3] pr-1">
                                                                        {urPoints.map((pt, idx) => (
                                                                            <li key={idx} className="flex items-start gap-2">
                                                                                <span className="font-sans inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] font-black shrink-0 mt-2">
                                                                                    {idx + 1}
                                                                                </span>
                                                                                <span>{pt}</span>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}

                                                    {/* Key Lessons Sub-Heading */}
                                                    <div className="bg-emerald-50/80 rounded-2xl p-4 border-2 border-emerald-100 space-y-2">
                                                        {seerahLang !== 'ur' && (
                                                            <div className="space-y-1.5">
                                                                <p className="text-xs font-black uppercase text-emerald-800 tracking-wide">
                                                                    Key Lessons &amp; Takeaways
                                                                </p>
                                                                <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm font-bold text-slate-800">
                                                                    {sh.lessons.map((l, idx) => (
                                                                        <li key={idx}>{l}</li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        )}
                                                        {seerahLang !== 'en' && shUr && shUr.lessons.length > 0 && (
                                                            <div className={`space-y-1.5 ${seerahLang === 'both' ? 'pt-2 border-t border-emerald-200/70' : ''}`} dir="rtl">
                                                                <p className="font-nastaliq text-base text-emerald-900 text-right">
                                                                    اہم اسباق و نصیحتیں
                                                                </p>
                                                                <ul className="space-y-1.5 font-nastaliq text-base sm:text-lg text-slate-800 text-right leading-[2.2] pr-2">
                                                                    {shUr.lessons.map((l, idx) => (
                                                                        <li key={idx}>• {l}</li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t-2 border-slate-100">
                                                        <span className="text-xs font-bold text-slate-500">{sh.reference}</span>
                                                    </div>
                                                </article>
                                            );
                                        })}
                                    </div>

                                    {/* Quiz Card at the Bottom of Every Era */}
                                    <div className="bg-amber-50/95 rounded-[2rem] p-5 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] flex flex-wrap items-center justify-between gap-4">
                                        <div className="space-y-0.5">
                                            <span className="text-[11px] font-black uppercase tracking-wider text-amber-800">
                                                Test Your Understanding
                                            </span>
                                            <h3 className="text-lg sm:text-xl font-black text-slate-900">
                                                {era.shortLabel} Quiz
                                            </h3>
                                            <p className="text-xs font-bold text-slate-600">
                                                {era.quiz.length} questions covering this entire era
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => openQuiz(eraQuizObj)}
                                            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-xs sm:text-sm shadow-[0_3px_0_#b45309] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer shrink-0"
                                        >
                                            <HelpCircle size={16} />
                                            <span>
                                                {eraQuizRec ? `Retake Quiz (${eraQuizRec.bestScore}/${eraQuizRec.total})` : `Take ${era.shortLabel} Quiz`}
                                            </span>
                                        </button>
                                    </div>
                                </section>
                            );
                        })}
                    </div>
                )}

                {/* ==================== TAB 2: DETAILED FIQH WITH SUB-HEADINGS ==================== */}
                {activeTab === 'fiqh' && (
                    <div className="space-y-5">
                        <div className="bg-amber-50 rounded-2xl p-4 border-2 border-amber-200 text-xs font-bold text-amber-950">
                            Scholarly differences among Hanafi, Maliki, Shafi&apos;i, and Hanbali schools are respected sources of mercy. For personal legal situations, always consult a qualified local scholar.
                        </div>

                        {/* Search Fiqh */}
                        <div className="bg-white rounded-3xl p-4 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)]">
                            <div className="relative">
                                <Search size={16} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    value={fiqhQuery}
                                    onChange={(e) => setFiqhQuery(e.target.value)}
                                    placeholder="Search Wudu, Tayammum, Sujud as-Sahw, Qasr, Zakat Nisab, Fasting, Hajj, Riba, Nikah..."
                                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm focus:outline-none focus:border-emerald-500"
                                />
                            </div>
                        </div>

                        {filteredFiqh.map(chapter => {
                            const open = expandedFiqh === chapter.id || Boolean(fiqhQuery.trim());
                            const chapterQuiz: UnifiedQuiz = {
                                id: `quiz-${chapter.id}`,
                                section: 'Fiqh',
                                title: `${chapter.title} Quiz`,
                                subtitle: chapter.subtitle,
                                questions: chapter.quiz,
                            };
                            const chQuizRec = quizRecords[chapterQuiz.id];
                            return (
                                <article
                                    key={chapter.id}
                                    className="bg-white rounded-[2rem] border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] overflow-hidden"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setExpandedFiqh(open && !fiqhQuery.trim() ? null : chapter.id)}
                                        className="w-full p-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-sky-50/40"
                                    >
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <Shield size={16} className="text-emerald-600 shrink-0" />
                                                <h2 className="text-xl sm:text-2xl font-black text-slate-900">{chapter.title}</h2>
                                            </div>
                                            <p className="text-xs sm:text-sm font-bold text-slate-600">{chapter.subtitle}</p>
                                            <p className="text-[11px] font-black text-amber-800">{chapter.evidence}</p>
                                        </div>
                                        <div className="flex items-center gap-3 shrink-0">
                                            <span className="font-arabic text-xl text-emerald-700 hidden sm:inline" dir="rtl">{chapter.arabicTerm}</span>
                                            {open ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {open && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden border-t-2 border-slate-100"
                                            >
                                                <div className="p-6 space-y-5 bg-slate-50/40">
                                                    <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border-2 border-sky-100">
                                                        <p className="text-sm font-bold text-slate-700 leading-relaxed flex-1">
                                                            {isKids ? chapter.overviewKids : chapter.overviewAdult}
                                                        </p>
                                                        <button
                                                            type="button"
                                                            onClick={() => openQuiz(chapterQuiz)}
                                                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400 text-slate-900 font-black text-xs shadow-[0_3px_0_#b45309] cursor-pointer shrink-0"
                                                        >
                                                            <HelpCircle size={14} />
                                                            <span>{chQuizRec ? `Retake Quiz (${chQuizRec.bestScore}/${chQuizRec.total})` : 'Take Chapter Quiz'}</span>
                                                        </button>
                                                    </div>

                                                    {/* Distinct Sub-Headings Inside This Fiqh Chapter */}
                                                    <div className="space-y-4">
                                                        {chapter.subHeadings.map(sub => {
                                                            const done = completedLessons.includes(sub.id);
                                                            const isPlaying = playingId === sub.id;
                                                            return (
                                                                <div
                                                                    id={`learn-card-${sub.id}`}
                                                                    key={sub.id}
                                                                    className={`bg-white rounded-3xl p-5 border-4 transition-all duration-300 space-y-3 scroll-mt-24 ${
                                                                        isPlaying
                                                                            ? 'border-purple-500 ring-4 ring-purple-300 shadow-[0_0_24px_rgba(168,85,247,0.38)]'
                                                                            : 'border-slate-200/80'
                                                                    }`}
                                                                >
                                                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                                                                        <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
                                                                            <BookOpen size={17} className="text-sky-600 shrink-0" />
                                                                            {sub.heading}
                                                                        </h3>
                                                                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                                                            {sub.arabicSub && (
                                                                                <span className="font-arabic text-lg text-emerald-700" dir="rtl">{sub.arabicSub}</span>
                                                                            )}
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => handlePlayText(sub.id, sub.arabicSub, undefined, `${sub.heading}. ${isKids ? sub.kidsNote : sub.adultDetail} ${sub.bulletPoints.join('. ')}`, {
                                                                                    tab: 'fiqh',
                                                                                    title: sub.heading,
                                                                                    sectionLabel: `Fiqh · ${chapter.title}`,
                                                                                    snippet: sub.adultDetail.slice(0, 120),
                                                                                }, 'en')}
                                                                                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 font-black text-xs cursor-pointer ${
                                                                                    isPlaying && playingLang === 'en'
                                                                                        ? 'bg-sky-600 text-white border-sky-700'
                                                                                        : 'bg-sky-50 border-sky-200 text-sky-900 hover:bg-sky-100'
                                                                                }`}
                                                                            >
                                                                                {isPlaying && playingLang === 'en' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                                                                                <span>{isPlaying && playingLang === 'en' ? 'Stop English' : 'Play English'}</span>
                                                                            </button>
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => {
                                                                                    markLessonCompleted(sub.id);
                                                                                    setLastReadLearn({
                                                                                        id: sub.id,
                                                                                        tab: 'fiqh',
                                                                                        title: sub.heading,
                                                                                        sectionLabel: `Fiqh · ${chapter.title}`,
                                                                                        snippet: sub.adultDetail.slice(0, 120),
                                                                                    });
                                                                                }}
                                                                                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black border-2 cursor-pointer ${
                                                                                    done ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200'
                                                                                }`}
                                                                            >
                                                                                <CheckCircle2 size={13} /> {done ? 'Read' : 'Mark Read'}
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                    <p className="text-sm font-bold text-slate-700 leading-relaxed">
                                                                        {isKids ? sub.kidsNote : sub.adultDetail}
                                                                    </p>
                                                                    <ul className="space-y-1.5 bg-emerald-50/60 p-4 rounded-2xl border border-emerald-100">
                                                                        {sub.bulletPoints.map((bp, i) => (
                                                                            <li key={i} className="text-xs sm:text-sm font-bold text-slate-800 flex items-start gap-2">
                                                                                <span className="text-emerald-600 font-black mt-0.5">•</span>
                                                                                <span>{bp}</span>
                                                                            </li>
                                                                        ))}
                                                                    </ul>

                                                                    {!isKids && sub.schools && (
                                                                        <div className="grid sm:grid-cols-2 gap-3 pt-1">
                                                                            {[
                                                                                { name: 'Hanafi', note: sub.schools.hanafi },
                                                                                { name: 'Maliki', note: sub.schools.maliki },
                                                                                { name: "Shafi'i", note: sub.schools.shafii },
                                                                                { name: 'Hanbali', note: sub.schools.hanbali },
                                                                            ].map(s => (
                                                                                <div key={s.name} className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200">
                                                                                    <p className="text-[11px] font-black uppercase text-amber-800 tracking-wide">{s.name} School</p>
                                                                                    <p className="text-xs font-bold text-slate-700 mt-1 leading-relaxed">{s.note}</p>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </article>
                            );
                        })}
                    </div>
                )}

                {/* ==================== TAB 3: MORALS & WAY OF LIFE (20 TOPICS + SUB-HEADINGS + SEARCH + FILTERS + QUIZZES) ==================== */}
                {activeTab === 'morals' && (
                    <div className="space-y-5">
                        <div className="bg-white rounded-3xl p-5 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] space-y-3">
                            <div className="flex flex-col sm:flex-row gap-3">
                                <div className="relative flex-1">
                                    <Search size={16} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="text"
                                        value={moralsQuery}
                                        onChange={(e) => setMoralsQuery(e.target.value)}
                                        placeholder="Search character, manners, parenting, marriage, business, food, health, music, AI, justice..."
                                        className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm focus:outline-none focus:border-emerald-500"
                                    />
                                </div>
                                <Link
                                    to="/chat"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-500 text-white font-black text-xs shadow-[0_3px_0_#0284c7] whitespace-nowrap"
                                >
                                    <MessageCircle size={15} /> Ask Any Other Life Topic
                                </Link>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                                {MORALS_LIFE_CATEGORIES.map(cat => {
                                    const active = moralsCategory === cat;
                                    const count = cat === 'All'
                                        ? MORALS_LIFE_TOPICS.length
                                        : MORALS_LIFE_TOPICS.filter(t => t.category === cat).length;
                                    return (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => setMoralsCategory(cat)}
                                            className={`px-3 py-2.5 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                                                active
                                                    ? 'bg-purple-600 text-white border-purple-500 shadow-[0_3px_0_#6b21a8]'
                                                    : 'bg-purple-50/60 text-purple-950 border-purple-200 hover:bg-purple-100/70'
                                            }`}
                                        >
                                            <span className="text-xs font-black leading-tight">{cat}</span>
                                            <span className={`text-[10px] font-bold ${active ? 'text-purple-100' : 'text-purple-700'}`}>
                                                {count} {count === 1 ? 'topic' : 'topics'}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-5">
                            {filteredMorals.map(topic => {
                                const done = completedLessons.includes(topic.id);
                                const isPlaying = playingId === topic.id;
                                const isOpen = expandedMoralId === topic.id || Boolean(moralsQuery.trim());
                                const topicQuiz: UnifiedQuiz = {
                                    id: `quiz-${topic.id}`,
                                    section: 'Morals & Life',
                                    title: `${topic.title} Quiz`,
                                    subtitle: topic.category,
                                    questions: topic.quiz,
                                };
                                const tQuizRec = quizRecords[topicQuiz.id];
                                return (
                                    <article
                                        id={`learn-card-${topic.id}`}
                                        key={topic.id}
                                        className={`bg-white rounded-[2rem] p-6 border-4 transition-all duration-300 flex flex-col justify-between gap-4 scroll-mt-24 ${
                                            isPlaying
                                                ? 'border-purple-500 ring-4 ring-purple-300 shadow-[0_0_26px_rgba(168,85,247,0.4)] scale-[1.01]'
                                                : 'border-white shadow-[0_8px_0_rgba(0,0,0,0.08)]'
                                        }`}
                                    >
                                        <div className="space-y-3">
                                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-900 font-black text-[11px] uppercase">
                                                        {topic.category}
                                                    </span>
                                                    <span className="font-nastaliq text-base text-emerald-900 bg-emerald-100 px-3 py-0.5 rounded-full" dir="rtl">
                                                        حدیث مبارکہ
                                                    </span>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                                    <button
                                                        type="button"
                                                        onClick={() => handlePlayText(topic.id, topic.arabicConcept, topic.urduSummary, `${topic.title}. ${isKids ? topic.kidsGuide : topic.adultGuide}`, {
                                                            tab: 'morals',
                                                            title: topic.title,
                                                            sectionLabel: topic.category,
                                                            snippet: topic.adultGuide.slice(0, 120),
                                                        }, 'ur')}
                                                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 font-black text-xs cursor-pointer ${
                                                            isPlaying && playingLang === 'ur'
                                                                ? 'bg-emerald-600 text-white border-emerald-700'
                                                                : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                                                        }`}
                                                    >
                                                        {isPlaying && playingLang === 'ur' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                                                        <span>{isPlaying && playingLang === 'ur' ? 'Stop Urdu' : 'Play Urdu'}</span>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handlePlayText(topic.id, topic.arabicConcept, topic.urduSummary, `${topic.title}. ${isKids ? topic.kidsGuide : topic.adultGuide}`, {
                                                            tab: 'morals',
                                                            title: topic.title,
                                                            sectionLabel: topic.category,
                                                            snippet: topic.adultGuide.slice(0, 120),
                                                        }, 'en')}
                                                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 font-black text-xs cursor-pointer ${
                                                            isPlaying && playingLang === 'en'
                                                                ? 'bg-sky-600 text-white border-sky-700'
                                                                : 'bg-sky-50 border-sky-200 text-sky-900 hover:bg-sky-100'
                                                        }`}
                                                    >
                                                        {isPlaying && playingLang === 'en' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                                                        <span>{isPlaying && playingLang === 'en' ? 'Stop English' : 'Play English'}</span>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            markLessonCompleted(topic.id);
                                                            setLastReadLearn({
                                                                id: topic.id,
                                                                tab: 'morals',
                                                                title: topic.title,
                                                                sectionLabel: topic.category,
                                                                snippet: topic.adultGuide.slice(0, 120),
                                                            });
                                                        }}
                                                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black border-2 cursor-pointer ${
                                                            done ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200'
                                                        }`}
                                                    >
                                                        <CheckCircle2 size={13} /> {done ? 'Done' : 'Read'}
                                                    </button>
                                                </div>
                                            </div>
                                            <h2 className="text-xl font-black text-slate-900 leading-snug">{topic.title}</h2>
                                            <p className="font-arabic text-2xl text-emerald-800 text-right leading-[2.1]" dir="rtl">
                                                {topic.arabicConcept}
                                            </p>
                                            <p className="font-nastaliq text-lg text-slate-800 text-right bg-amber-50/70 p-3 rounded-2xl border border-amber-200 leading-[2.3]" dir="rtl">
                                                {topic.urduSummary}
                                            </p>
                                            <p className="text-sm font-bold text-slate-700 leading-relaxed">
                                                {isKids ? topic.kidsGuide : topic.adultGuide}
                                            </p>

                                            {/* Distinct Sub-Headings */}
                                            <div className="space-y-2">
                                                {topic.subHeadings.slice(0, isOpen ? topic.subHeadings.length : 1).map((sh, i) => (
                                                    <div key={i} className="p-3 rounded-2xl bg-sky-50/80 border border-sky-200/80">
                                                        <p className="text-[11px] font-black uppercase text-sky-900 tracking-wide">{sh.heading}</p>
                                                        <p className="text-xs font-bold text-slate-700 mt-0.5 leading-relaxed">{sh.content}</p>
                                                    </div>
                                                ))}
                                                {!moralsQuery.trim() && topic.subHeadings.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => setExpandedMoralId(isOpen ? null : topic.id)}
                                                        className="text-xs font-black text-sky-700 hover:underline cursor-pointer"
                                                    >
                                                        {isOpen ? 'Show fewer sub-headings ▲' : `Show all ${topic.subHeadings.length} sub-headings ▼`}
                                                    </button>
                                                )}
                                            </div>

                                            <div className="text-xs font-bold text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-1">
                                                <p><strong className="text-slate-900">Source:</strong> {topic.evidence}</p>
                                                <p><strong className="text-emerald-800">Fiqh Note:</strong> {topic.fiqhNote}</p>
                                                <p><strong className="text-amber-800">Practice Today:</strong> {topic.actionStep}</p>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t-2 border-slate-100">
                                            <button
                                                type="button"
                                                onClick={() => openQuiz(topicQuiz)}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-400 text-slate-900 font-black text-xs cursor-pointer"
                                            >
                                                <HelpCircle size={12} /> {tQuizRec ? `${tQuizRec.bestScore}/${tQuizRec.total}` : 'Quiz'}
                                            </button>
                                            <Link
                                                to={`/chat?q=${encodeURIComponent(topic.askPrompt)}`}
                                                className="text-xs font-black text-amber-700 hover:underline"
                                            >
                                                Ask Deeper →
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* ==================== TAB 4: DAILY SUNNAH ==================== */}
                {activeTab === 'sunnah' && (
                    <div className="space-y-4">
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => openQuiz({
                                    id: 'quiz-daily-sunnah',
                                    section: 'Daily Sunnah',
                                    title: 'Daily Sunnah & Etiquette Quiz',
                                    subtitle: 'Morning, dining, greetings, and sleep routines',
                                    questions: DAILY_SUNNAH_QUIZ,
                                })}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400 text-slate-900 font-black text-xs shadow-[0_3px_0_#b45309] cursor-pointer"
                            >
                                <HelpCircle size={14} /> Take Daily Sunnah Quiz
                            </button>
                        </div>
                        {WAY_OF_LIFE_ROUTINES.map(r => {
                            const done = completedLessons.includes(r.id);
                            const isPlaying = playingId === r.id;
                            return (
                                <article
                                    id={`learn-card-${r.id}`}
                                    key={r.id}
                                    className={`bg-white rounded-[2rem] p-6 border-4 transition-all duration-300 space-y-3 scroll-mt-24 ${
                                        isPlaying
                                            ? 'border-purple-500 ring-4 ring-purple-300 shadow-[0_0_26px_rgba(168,85,247,0.4)] scale-[1.01]'
                                            : 'border-white shadow-[0_8px_0_rgba(0,0,0,0.08)]'
                                    }`}
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-2 pb-2 border-b border-slate-100">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="text-xs font-black uppercase text-amber-700">{r.timeSlot}</span>
                                                <span className="text-xs font-bold text-slate-500">· {r.source}</span>
                                            </div>
                                            <h2 className="text-2xl font-black text-slate-900">{r.title}</h2>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                            <button
                                                type="button"
                                                onClick={() => handlePlayText(r.id, r.arabicDua, r.urduMeaning, r.englishMeaning, {
                                                    tab: 'sunnah',
                                                    title: r.title,
                                                    sectionLabel: 'Daily Sunnah',
                                                    snippet: r.englishMeaning.slice(0, 120),
                                                }, 'ur')}
                                                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 font-black text-xs cursor-pointer ${
                                                    isPlaying && playingLang === 'ur'
                                                        ? 'bg-emerald-600 text-white border-emerald-700'
                                                        : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                                                }`}
                                            >
                                                {isPlaying && playingLang === 'ur' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                                                <span>{isPlaying && playingLang === 'ur' ? 'Stop Urdu' : 'Play Urdu'}</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handlePlayText(r.id, r.arabicDua, r.urduMeaning, r.englishMeaning, {
                                                    tab: 'sunnah',
                                                    title: r.title,
                                                    sectionLabel: 'Daily Sunnah',
                                                    snippet: r.englishMeaning.slice(0, 120),
                                                }, 'en')}
                                                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full border-2 font-black text-xs cursor-pointer ${
                                                    isPlaying && playingLang === 'en'
                                                        ? 'bg-sky-600 text-white border-sky-700'
                                                        : 'bg-sky-50 border-sky-200 text-sky-900 hover:bg-sky-100'
                                                }`}
                                            >
                                                {isPlaying && playingLang === 'en' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                                                <span>{isPlaying && playingLang === 'en' ? 'Stop English' : 'Play English'}</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    markLessonCompleted(r.id);
                                                    setLastReadLearn({
                                                        id: r.id,
                                                        tab: 'sunnah',
                                                        title: r.title,
                                                        sectionLabel: 'Daily Sunnah',
                                                        snippet: r.englishMeaning.slice(0, 120),
                                                    });
                                                }}
                                                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black border-2 cursor-pointer ${
                                                    done ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200'
                                                }`}
                                            >
                                                <CheckCircle2 size={13} /> {done ? 'Practiced' : 'Mark Read'}
                                            </button>
                                        </div>
                                    </div>
                                    <p className="font-arabic text-2xl sm:text-3xl text-slate-900 text-right leading-[2.2]" dir="rtl">{r.arabicDua}</p>
                                    <p className="font-nastaliq text-xl text-slate-800 text-right leading-[2.3]" dir="rtl">{r.urduMeaning}</p>
                                    <p className="text-sm font-bold text-slate-700 italic">“{r.englishMeaning}”</p>
                                    <p className="text-sm font-bold text-slate-800 bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
                                        {isKids ? r.kidsSteps : r.adultNotes}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                )}

                {/* ==================== TAB 5: MASTER QUIZ HUB (EVERY SUB-HEADING & TOPIC) ==================== */}
                {activeTab === 'quizzes' && (
                    <div className="space-y-5">
                        <div className="bg-white rounded-3xl p-5 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap gap-2">
                                {['All', 'Seerah', 'Fiqh', 'Morals & Life', 'Daily Sunnah'].map(sec => (
                                    <button
                                        key={sec}
                                        type="button"
                                        onClick={() => setQuizSectionFilter(sec)}
                                        className={`px-3.5 py-1.5 rounded-full text-xs font-black cursor-pointer ${
                                            quizSectionFilter === sec ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                        }`}
                                    >
                                        {sec}
                                    </button>
                                ))}
                            </div>
                            <span className="text-xs font-black text-amber-800 inline-flex items-center gap-1">
                                <Sparkles size={14} /> {filteredQuizzes.length} Quizzes Available
                            </span>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredQuizzes.map(qz => {
                                const rec = quizRecords[qz.id];
                                return (
                                    <button
                                        key={qz.id}
                                        type="button"
                                        onClick={() => openQuiz(qz)}
                                        className="text-left bg-white rounded-[2rem] p-5 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-transform flex flex-col justify-between gap-3 cursor-pointer"
                                    >
                                        <div className="space-y-1.5">
                                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900 font-black text-[10px] uppercase">
                                                {qz.section}
                                            </span>
                                            <h3 className="font-black text-lg text-slate-900 leading-snug">{qz.title}</h3>
                                            <p className="text-xs font-bold text-slate-500 line-clamp-2">{qz.subtitle}</p>
                                        </div>
                                        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                                            <span className="text-[11px] font-black text-slate-600">{qz.questions.length} Questions</span>
                                            {rec ? (
                                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black tabular-nums">
                                                    Best: {rec.bestScore}/{rec.total}
                                                </span>
                                            ) : (
                                                <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-900 text-[11px] font-black">
                                                    Start →
                                                </span>
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>

            {/* ==================== INLINE QUIZ MODAL ==================== */}
            <AnimatePresence>
                {modalQuiz && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setModalQuiz(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.94, y: 12 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.94, y: 12 }}
                            className="bg-white rounded-[2.5rem] border-4 border-white shadow-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-5"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-start justify-between gap-3 border-b-2 border-slate-100 pb-3">
                                <div>
                                    <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 font-black text-[10px] uppercase">
                                        {modalQuiz.section}
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{modalQuiz.title}</h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setModalQuiz(null)}
                                    className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
                                    aria-label="Close quiz"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {!quizFinished ? (
                                <div className="space-y-4">
                                    <div className="flex justify-between text-xs font-black text-slate-500 tabular-nums">
                                        <span>Question {qIndex + 1} of {modalQuiz.questions.length}</span>
                                        <span className="text-emerald-700">Score: {score}</span>
                                    </div>
                                    <p className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                                        {modalQuiz.questions[qIndex].question}
                                    </p>
                                    <div className="space-y-2.5">
                                        {modalQuiz.questions[qIndex].options.map((opt, idx) => {
                                            const picked = selectedOption === idx;
                                            const correct = idx === modalQuiz.questions[qIndex].correctIndex;
                                            let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-emerald-500';
                                            if (selectedOption !== null) {
                                                if (correct) cls = 'bg-emerald-100 border-emerald-500 text-emerald-950';
                                                else if (picked) cls = 'bg-rose-100 border-rose-500 text-rose-900';
                                            }
                                            return (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => {
                                                        if (selectedOption !== null) return;
                                                        setSelectedOption(idx);
                                                        if (idx === modalQuiz.questions[qIndex].correctIndex) setScore(s => s + 1);
                                                    }}
                                                    className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-sm cursor-pointer transition-colors ${cls}`}
                                                >
                                                    {opt}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    {selectedOption !== null && (
                                        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 space-y-3">
                                            <p className="text-sm font-bold text-slate-800">
                                                {modalQuiz.questions[qIndex].explanation}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (qIndex + 1 < modalQuiz.questions.length) {
                                                        setQIndex(i => i + 1);
                                                        setSelectedOption(null);
                                                    } else {
                                                        setQuizFinished(true);
                                                        recordQuizResult(modalQuiz.id, score, modalQuiz.questions.length);
                                                    }
                                                }}
                                                className="px-5 py-2 rounded-full bg-emerald-600 text-white font-black text-xs cursor-pointer"
                                            >
                                                {qIndex + 1 < modalQuiz.questions.length ? 'Next Question →' : 'Finish Quiz'}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center py-6 space-y-4">
                                    <Award size={48} className="mx-auto text-amber-500" />
                                    <h3 className="text-3xl font-black text-slate-900">Masha&apos;Allah! Quiz Complete</h3>
                                    <p className="text-base font-bold text-slate-700 tabular-nums">
                                        Score: {score} / {modalQuiz.questions.length} • Islamic IQ: {islamicIQ}
                                    </p>
                                    <div className="flex items-center justify-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => { setQIndex(0); setSelectedOption(null); setScore(0); setQuizFinished(false); }}
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 text-white font-black text-sm cursor-pointer"
                                        >
                                            <RotateCcw size={15} /> Retake
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setModalQuiz(null)}
                                            className="px-5 py-2.5 rounded-full bg-slate-100 text-slate-800 font-black text-sm cursor-pointer"
                                        >
                                            Back to Lesson
                                        </button>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
