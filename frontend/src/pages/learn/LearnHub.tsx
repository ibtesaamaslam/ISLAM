import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
    ArrowLeft, CheckCircle2, XCircle, AlertTriangle, Smile, GraduationCap, Play, Square,
    RotateCcw, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Award, Search, MessageCircle,
    HelpCircle, X, BookOpen, Shield, Swords, Sparkles, Clock, ScrollText, Sun, ListOrdered
} from 'lucide-react';
import { SEERAH_ERAS, QuizItem } from '../../data/seerahExpandedData';
import { SEERAH_ERAS_URDU, SEERAH_SUB_URDU } from '../../data/seerahUrduMap';
import { buildSeerahEventQuiz, BilingualQuizQuestion } from '../../data/seerahEventQuizBuilder';
import { FIQH_CHAPTERS } from '../../data/fiqhExpandedData';
import { MORALS_LIFE_TOPICS, MORALS_LIFE_CATEGORIES } from '../../data/moralsWayOfLifeData';
import { WAY_OF_LIFE_ROUTINES } from '../../data/learningModulesData';
import { useGamification } from '../../contexts/GamificationContext';
import BilingualEventQuizModal from '../../components/BilingualEventQuizModal';
import RichNarrativeText from '../../components/RichNarrativeText';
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
    const {
        completedLessons,
        markLessonCompleted,
        quizRecords,
        recordQuizResult,
        islamicIQ,
        lastReadLearn,
        setLastReadLearn,
    } = useGamification();

    // Seerah filters & Table of Contents state
    const [selectedEraId, setSelectedEraId] = useState<string>('all');
    const [activeSeerahEventId, setActiveSeerahEventId] = useState<string | null>(null);
    const [seerahQuery, setSeerahQuery] = useState('');
    const [seerahLang, setSeerahLang] = useState<'en' | 'ur' | 'both'>('both');
    const playSessionRef = useRef(0);

    // Full-screen 20-question bilingual quiz modal for any of the 181 Seerah events
    const [activeEventQuiz, setActiveEventQuiz] = useState<{
        shId: string;
        titleEn: string;
        titleUr: string;
        subtitleEn: string;
        subtitleUr: string;
        questions: BilingualQuizQuestion[];
    } | null>(null);

    // Fiqh filters
    const [expandedFiqh, setExpandedFiqh] = useState<string | null>(FIQH_CHAPTERS[0].id);
    const [fiqhQuery, setFiqhQuery] = useState('');

    // Morals & Way of Life filters
    const [moralsCategory, setMoralsCategory] = useState<string>('All');
    const [moralsQuery, setMoralsQuery] = useState('');
    const [expandedMoralId, setExpandedMoralId] = useState<string | null>(null);

    // Master Quiz Hub filter
    const [quizSectionFilter, setQuizSectionFilter] = useState<string>('All');

    // Inline / Modal Quiz Player State (for Era / Fiqh / Morals / Sunnah quizzes)
    const [modalQuiz, setModalQuiz] = useState<UnifiedQuiz | null>(null);
    const [qIndex, setQIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [quizFinished, setQuizFinished] = useState(false);
    const [showModalExitConfirm, setShowModalExitConfirm] = useState(false);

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
        setActiveSeerahEventId(null);
        setSearchParams({ tab });
    };

    const resumeToLearnItem = (target: { id: string; tab: 'seerah' | 'fiqh' | 'morals' | 'sunnah'; eraId?: string }) => {
        stopVoice();
        setActiveTab(target.tab);
        if (target.tab === 'seerah') {
            setSeerahQuery('');
            setSelectedEraId(target.eraId || 'all');
            setActiveSeerahEventId(target.id);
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
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        setShowModalExitConfirm(false);
    };

    const normalizeSearchText = (text: string): string =>
        text
            .toLowerCase()
            .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
            .replace(/['’‘`´]/g, '')
            .replace(/[^\p{L}\p{M}\p{N}\s]+/gu, ' ')
            .replace(/\s+/g, ' ')
            .trim();

    const matchesAllTokens = (rawQuery: string, fields: Array<string | undefined | null>): boolean => {
        const tokens = normalizeSearchText(rawQuery).split(' ').filter(Boolean);
        if (tokens.length === 0) return true;
        const haystack = normalizeSearchText(fields.filter(Boolean).join(' '));
        return tokens.every(token => haystack.includes(token));
    };

    const filteredEras = useMemo(() => {
        const rawQ = seerahQuery.trim();
        const isSearching = rawQ.length > 0;
        return SEERAH_ERAS
            // While actively searching, search across ALL 10 eras automatically so no result is hidden
            .filter(era => isSearching || selectedEraId === 'all' || era.id === selectedEraId)
            .map(era => {
                const eraUr = SEERAH_ERAS_URDU[era.id];
                const matchingSubs = !isSearching ? era.subHeadings : era.subHeadings.filter(sh => {
                    const shUr = SEERAH_SUB_URDU[sh.id];
                    return matchesAllTokens(rawQ, [
                        sh.title,
                        sh.arabicLabel,
                        sh.adultDetail,
                        sh.kidsStory,
                        sh.category,
                        sh.year,
                        sh.reference,
                        ...(sh.storyPoints || []),
                        ...(sh.lessons || []),
                        shUr?.title,
                        shUr?.detail,
                        ...(shUr?.storyPoints || []),
                        ...(shUr?.lessons || []),
                    ]);
                });
                // If query didn't match any individual event's own context, allow matching the era heading itself
                const eraHeadingMatch = isSearching && matchingSubs.length === 0 && matchesAllTokens(rawQ, [
                    era.title,
                    era.shortLabel,
                    era.span,
                    era.arabicTitle,
                    eraUr?.title,
                    eraUr?.shortLabel,
                ]);
                return {
                    ...era,
                    subHeadings: eraHeadingMatch ? era.subHeadings : matchingSubs,
                };
            })
            .filter(era => era.subHeadings.length > 0);
    }, [selectedEraId, seerahQuery]);

    const filteredFiqh = useMemo(() => {
        const rawQ = fiqhQuery.trim();
        if (!rawQ) return FIQH_CHAPTERS;
        return FIQH_CHAPTERS.filter(ch =>
            matchesAllTokens(rawQ, [
                ch.title,
                ch.subtitle,
                ch.arabicTerm,
                ch.evidence,
                ch.overviewAdult,
                ch.overviewKids,
                ...ch.subHeadings.flatMap(s => [
                    s.heading,
                    s.arabicSub,
                    s.adultDetail,
                    s.kidsNote,
                    ...s.bulletPoints,
                    s.schools?.hanafi,
                    s.schools?.maliki,
                    s.schools?.shafii,
                    s.schools?.hanbali,
                ]),
            ])
        );
    }, [fiqhQuery]);

    const filteredMorals = useMemo(() => {
        const rawQ = moralsQuery.trim();
        return MORALS_LIFE_TOPICS.filter(topic => {
            if (moralsCategory !== 'All' && topic.category !== moralsCategory) return false;
            if (!rawQ) return true;
            return matchesAllTokens(rawQ, [
                topic.title,
                topic.category,
                topic.arabicConcept,
                topic.adultGuide,
                topic.kidsGuide,
                topic.urduSummary,
                topic.evidence,
                topic.fiqhNote,
                topic.actionStep,
                ...topic.subHeadings.flatMap(sh => [sh.heading, sh.content]),
            ]);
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

    const tabs: {
        id: LearnTab;
        label: string;
        desc: string;
        icon: React.ReactNode;
        iconBg: string;
        activeRing: string;
        activeTitle: string;
    }[] = [
        {
            id: 'seerah',
            label: 'Seerah Timeline',
            desc: 'Prophetic eras, battles, treaties, Caliphs & Karbala.',
            icon: <ScrollText size={26} className="text-white" />,
            iconBg: 'bg-emerald-500',
            activeRing: 'border-emerald-500 ring-4 ring-emerald-200 bg-emerald-50/60',
            activeTitle: 'text-emerald-700',
        },
        {
            id: 'fiqh',
            label: 'Fiqh Basics',
            desc: 'Worship, Salah, Zakat, fasting & 4 Sunni schools.',
            icon: <Shield size={26} className="text-white" />,
            iconBg: 'bg-sky-500',
            activeRing: 'border-sky-500 ring-4 ring-sky-200 bg-sky-50/60',
            activeTitle: 'text-sky-700',
        },
        {
            id: 'morals',
            label: 'Morals & Way of Life',
            desc: 'Character, family, social ethics, career & daily choices.',
            icon: <Sparkles size={26} className="text-white" />,
            iconBg: 'bg-purple-500',
            activeRing: 'border-purple-500 ring-4 ring-purple-200 bg-purple-50/60',
            activeTitle: 'text-purple-700',
        },
        {
            id: 'sunnah',
            label: 'Daily Sunnah',
            desc: 'Morning, dining, greetings & sleeping prophetic habits.',
            icon: <Sun size={26} className="text-white" />,
            iconBg: 'bg-amber-500',
            activeRing: 'border-amber-500 ring-4 ring-amber-200 bg-amber-50/60',
            activeTitle: 'text-amber-700',
        },
        {
            id: 'quizzes',
            label: 'Islamic IQ Quizzes',
            desc: 'Era tests, chapter exams & full Islamic IQ mastery.',
            icon: <GraduationCap size={26} className="text-white" />,
            iconBg: 'bg-rose-500',
            activeRing: 'border-rose-500 ring-4 ring-rose-200 bg-rose-50/60',
            activeTitle: 'text-rose-700',
        },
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

                {/* 5 Distinct Colored Learn Boxes — Matching Home 5-Card Design */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {tabs.map(tab => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => switchTab(tab.id)}
                                className={`group text-left rounded-[2rem] p-5 border-4 transition-all duration-200 cursor-pointer flex flex-col gap-3 shadow-[0_8px_0_rgba(0,0,0,0.08)] hover:-translate-y-1 active:translate-y-0.5 active:shadow-[0_4px_0_rgba(0,0,0,0.08)] ${
                                    isActive
                                        ? tab.activeRing
                                        : 'bg-white border-white hover:border-slate-100'
                                }`}
                            >
                                <div className={`w-12 h-12 rounded-2xl ${tab.iconBg} flex items-center justify-center shadow-[0_4px_0_rgba(0,0,0,0.14)] shrink-0`}>
                                    {tab.icon}
                                </div>
                                <div className="space-y-1">
                                    <h2 className={`text-base sm:text-lg font-black leading-tight transition-colors ${
                                        isActive ? tab.activeTitle : 'text-slate-900 group-hover:text-slate-700'
                                    }`}>
                                        {tab.label}
                                    </h2>
                                    <p className="text-xs font-bold text-slate-600 leading-relaxed">
                                        {tab.desc}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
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
                                        onChange={(e) => {
                                            setSeerahQuery(e.target.value);
                                            setActiveSeerahEventId(null);
                                        }}
                                        placeholder="Search Badr, Uhud, Khandaq, Karbala, Hudaybiyyah, Tabuk, Abu Bakr, Umar, Uthman, Ali, یا اردو میں تلاش کریں..."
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
                                        setActiveSeerahEventId(null);
                                        setSeerahQuery('');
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
                                                setActiveSeerahEventId(null);
                                                setSeerahQuery('');
                                                const urduEraSpeech = eraUr ? `${eraUr.title}۔ ${eraUr.summary}` : undefined;
                                                const englishEraSpeech = `${era.title}. ${era.summary}`;
                                                handlePlayText(`era-banner-${era.id}`, era.arabicTitle, urduEraSpeech, englishEraSpeech, {
                                                    tab: 'seerah',
                                                    title: era.title,
                                                    sectionLabel: era.shortLabel,
                                                    eraId: era.id,
                                                    snippet: era.summary.slice(0, 120),
                                                }, 'ur');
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
                            return (
                                <section key={era.id} className="space-y-4">
                                    {/* Distinct Era Banner Sub-Heading — Clicking banner ALWAYS plays Urdu; English button stays available */}
                                    <div
                                        id={eraBannerAudioId}
                                        onClick={() => handlePlayText(eraBannerAudioId, era.arabicTitle, eraUrduSpeech, eraEnglishSpeech, {
                                            tab: 'seerah',
                                            title: era.title,
                                            sectionLabel: era.shortLabel,
                                            eraId: era.id,
                                            snippet: era.summary.slice(0, 120),
                                        }, 'ur')}
                                        className={`bg-gradient-to-r from-emerald-700 to-teal-600 text-white rounded-[2rem] p-6 border-4 transition-all duration-300 space-y-3 scroll-mt-24 cursor-pointer ${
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

                                            <div className="flex flex-wrap items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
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

                                        {seerahLang !== 'en' && eraUr && (
                                            <div className="space-y-1" dir="rtl" lang="ur">
                                                <h2 className="font-nastaliq text-2xl sm:text-3xl text-amber-100 leading-[2.1] text-right">
                                                    {eraUr.title}
                                                </h2>
                                                <p className="font-nastaliq text-base sm:text-lg text-emerald-50 leading-[2.2] text-right">
                                                    {eraUr.summary}
                                                </p>
                                            </div>
                                        )}
                                        {seerahLang !== 'ur' && (
                                            <div className={`space-y-1 ${seerahLang === 'both' && eraUr ? 'pt-2 border-t border-white/20' : ''}`}>
                                                <h2 className="text-2xl sm:text-3xl font-black">{era.title}</h2>
                                                <p className="text-xs sm:text-sm font-bold text-emerald-50">{era.summary}</p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Table of Contents Buttons OR Single Opened Event Card */}
                                    {(() => {
                                        const activeSubIdx = activeSeerahEventId
                                            ? era.subHeadings.findIndex(item => item.id === activeSeerahEventId)
                                            : -1;
                                        const activeSub = activeSubIdx >= 0 ? era.subHeadings[activeSubIdx] : null;
                                        const prevSub = activeSubIdx > 0 ? era.subHeadings[activeSubIdx - 1] : null;
                                        const nextSub = activeSubIdx >= 0 && activeSubIdx + 1 < era.subHeadings.length
                                            ? era.subHeadings[activeSubIdx + 1]
                                            : null;

                                        // TABLE OF CONTENTS VIEW (Default when entering any Era — NO full stories shown until clicked!)
                                        if (!activeSub) {
                                            return (
                                                <div className="bg-white/95 rounded-[2rem] p-5 sm:p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-4">
                                                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
                                                        <div className="flex items-center gap-2">
                                                            <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                                                                <ListOrdered size={18} />
                                                            </span>
                                                            <div>
                                                                <p className="text-sm font-black text-slate-900">
                                                                    Table of Contents · {era.subHeadings.length} Events
                                                                </p>
                                                                <p className="text-[11px] font-bold text-slate-500">
                                                                    Click any card below to read the full bilingual story &amp; take its 20-question quiz
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <p className="font-nastaliq text-lg text-emerald-900 leading-relaxed" dir="rtl">
                                                            پڑھنے کے لیے کسی بھی عنوان پر کلک کریں
                                                        </p>
                                                    </div>

                                                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                                        {era.subHeadings.map((sh, idx) => {
                                                            const shUr = SEERAH_SUB_URDU[sh.id];
                                                            const done = completedLessons.includes(sh.id);
                                                            const evQuizRec = quizRecords[`quiz-ev-${sh.id}`];
                                                            const isKarbala = sh.id === 'gt-karbala';
                                                            const paraCount = sh.adultDetail.split(/\n\s*\n+/).map(p => p.trim()).filter(Boolean).length;

                                                            return (
                                                                <button
                                                                    key={sh.id}
                                                                    type="button"
                                                                    onClick={() => {
                                                                        stopVoice();
                                                                        setSelectedEraId(era.id);
                                                                        setActiveSeerahEventId(sh.id);
                                                                        setLastReadLearn({
                                                                            id: sh.id,
                                                                            tab: 'seerah',
                                                                            title: sh.title,
                                                                            sectionLabel: era.shortLabel,
                                                                            eraId: era.id,
                                                                            snippet: sh.adultDetail.slice(0, 120),
                                                                        });
                                                                        window.setTimeout(() => {
                                                                            document.getElementById(`learn-card-${sh.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                                                        }, 80);
                                                                    }}
                                                                    className={`group text-left rounded-3xl p-4 border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 hover:-translate-y-0.5 hover:shadow-md ${
                                                                        isKarbala
                                                                            ? 'bg-rose-50/90 border-rose-300 hover:border-rose-500'
                                                                            : done
                                                                            ? 'bg-emerald-50/60 border-emerald-300 hover:border-emerald-500'
                                                                            : 'bg-sky-50/50 border-sky-200 hover:bg-white hover:border-emerald-400'
                                                                    }`}
                                                                >
                                                                    <div className="space-y-2 w-full">
                                                                        <div className="flex items-center justify-between gap-2">
                                                                            <div className="flex items-center gap-1.5 flex-wrap">
                                                                                <span className={`inline-flex items-center justify-center min-w-[26px] h-6 px-1.5 rounded-full text-[11px] font-black text-white ${
                                                                                    isKarbala ? 'bg-rose-600' : done ? 'bg-emerald-600' : 'bg-slate-800'
                                                                                }`}>
                                                                                    {idx + 1}
                                                                                </span>
                                                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                                                                    isKarbala
                                                                                        ? 'bg-rose-600 text-white'
                                                                                        : (SEERAH_BADGE_STYLES[sh.category] || 'bg-slate-100 text-slate-700')
                                                                                }`}>
                                                                                    {isKarbala ? 'Special' : sh.category}
                                                                                </span>
                                                                                {paraCount >= 15 && (
                                                                                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black">
                                                                                        {paraCount} paras
                                                                                    </span>
                                                                                )}
                                                                            </div>
                                                                            {done ? (
                                                                                <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                                                                            ) : (
                                                                                <ChevronRight size={16} className="text-slate-400 group-hover:text-emerald-600 shrink-0" />
                                                                            )}
                                                                        </div>

                                                                        {seerahLang !== 'en' && shUr && (
                                                                            <p className="font-nastaliq text-lg sm:text-xl text-emerald-950 text-right leading-[2.05]" dir="rtl">
                                                                                {shUr.title}
                                                                            </p>
                                                                        )}
                                                                        {seerahLang !== 'ur' && (
                                                                            <p className="text-sm font-black text-slate-900 leading-snug">
                                                                                {sh.title}
                                                                            </p>
                                                                        )}
                                                                    </div>

                                                                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70 w-full">
                                                                        <span className="text-[11px] font-black text-amber-800">{sh.year}</span>
                                                                        {evQuizRec ? (
                                                                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-black tabular-nums">
                                                                                Quiz: {evQuizRec.bestScore}/{evQuizRec.total}
                                                                            </span>
                                                                        ) : (
                                                                            <span className="text-[10px] font-black text-sky-700 group-hover:text-emerald-700">
                                                                                Read + 20-Q Quiz →
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            );
                                        }

                                        // SINGLE OPENED EVENT VIEW (ALL URDU ON TOP, DIVIDER, ALL ENGLISH BELOW)
                                        const sh = activeSub;
                                        const shUr = SEERAH_SUB_URDU[sh.id];
                                        const done = completedLessons.includes(sh.id);
                                        const isPlaying = playingId === sh.id;
                                        const enText = sh.adultDetail;
                                        const enParagraphs = enText.split(/\n\s*\n+/).map(p => p.trim()).filter(Boolean);
                                        const urParagraphs = shUr ? shUr.detail.split(/\n\s*\n+/).map(p => p.trim()).filter(Boolean) : [];
                                        const enPoints = sh.storyPoints || [];
                                        const urPoints = shUr?.storyPoints || [];
                                        const isKarbala = sh.id === 'gt-karbala';
                                        const evQuizRec = quizRecords[`quiz-ev-${sh.id}`];

                                        const urduSpeech = shUr
                                            ? [shUr.title, shUr.detail.replace(/\n\s*\n+/g, '۔ '), ...urPoints].filter(Boolean).join('۔ ')
                                            : undefined;
                                        const englishSpeech = [sh.title, enText.replace(/\n\s*\n+/g, '. '), ...enPoints].filter(Boolean).join('. ');
                                        const totalPointsCount = Math.max(enPoints.length, urPoints.length);

                                        const launchEventQuiz = () => {
                                            stopVoice();
                                            const qs = buildSeerahEventQuiz(era, sh, shUr, SEERAH_SUB_URDU);
                                            setActiveEventQuiz({
                                                shId: sh.id,
                                                titleEn: sh.title,
                                                titleUr: shUr?.title || sh.title,
                                                subtitleEn: `${era.shortLabel} · ${sh.year}`,
                                                subtitleUr: SEERAH_ERAS_URDU[era.id]?.shortLabel || era.shortLabel,
                                                questions: qs,
                                            });
                                        };

                                        const jumpToEvent = (targetId: string) => {
                                            stopVoice();
                                            setActiveSeerahEventId(targetId);
                                            window.setTimeout(() => {
                                                document.getElementById(`learn-card-${targetId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                            }, 60);
                                        };

                                        const NavBar = (
                                            <div className="flex flex-wrap items-center justify-between gap-2 bg-white/95 rounded-2xl px-4 py-3 border-2 border-sky-200 shadow-sm">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        stopVoice();
                                                        setActiveSeerahEventId(null);
                                                        window.setTimeout(() => {
                                                            document.getElementById(eraBannerAudioId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                                        }, 50);
                                                    }}
                                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs cursor-pointer"
                                                >
                                                    <ArrowLeft size={14} /> Back to Table of Contents ({era.subHeadings.length} Events)
                                                </button>
                                                <div className="flex items-center gap-2">
                                                    {prevSub && (
                                                        <button
                                                            type="button"
                                                            onClick={() => jumpToEvent(prevSub.id)}
                                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 font-black text-xs cursor-pointer"
                                                        >
                                                            <ChevronLeft size={14} /> Prev
                                                        </button>
                                                    )}
                                                    <span className="text-xs font-black text-slate-600 tabular-nums px-1">
                                                        {activeSubIdx + 1} / {era.subHeadings.length}
                                                    </span>
                                                    {nextSub && (
                                                        <button
                                                            type="button"
                                                            onClick={() => jumpToEvent(nextSub.id)}
                                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-black text-xs cursor-pointer"
                                                        >
                                                            Next <ChevronRight size={14} />
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        );

                                        return (
                                            <div className="space-y-4">
                                                {NavBar}
                                                <article
                                                    id={`learn-card-${sh.id}`}
                                                    key={sh.id}
                                                    className={`bg-white rounded-[2rem] p-6 sm:p-8 border-4 transition-all duration-300 space-y-6 scroll-mt-24 ${
                                                        isPlaying
                                                            ? 'border-purple-500 ring-4 ring-purple-300 shadow-[0_0_26px_rgba(168,85,247,0.4)]'
                                                            : isKarbala
                                                            ? 'border-rose-400 ring-2 ring-rose-200 shadow-[0_8px_0_rgba(190,18,60,0.12)]'
                                                            : 'border-white shadow-[0_8px_0_rgba(0,0,0,0.08)]'
                                                    }`}
                                                >
                                                    {/* Top Action & Meta Bar */}
                                                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-slate-100">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[11px] font-black">
                                                                Event {activeSubIdx + 1} of {era.subHeadings.length}
                                                            </span>
                                                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase ${
                                                                isKarbala
                                                                    ? 'bg-rose-600 text-white'
                                                                    : (SEERAH_BADGE_STYLES[sh.category] || 'bg-slate-100 text-slate-700')
                                                            }`}>
                                                                {sh.category === 'Battle' && <Swords size={11} className="inline mr-1 -mt-0.5" />}
                                                                {isKarbala ? 'Special · Battle of Karbala' : sh.category}
                                                            </span>
                                                            <span className="text-xs font-black text-amber-700">{sh.year}</span>
                                                            {enParagraphs.length >= 15 && (
                                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                                                    isKarbala ? 'bg-rose-100 text-rose-900' : 'bg-amber-100 text-amber-900'
                                                                }`}>
                                                                    {enParagraphs.length} Paragraphs · Full Chronicle
                                                                </span>
                                                            )}
                                                            {totalPointsCount > 0 && (
                                                                <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 text-[10px] font-black">
                                                                    {totalPointsCount} Detailed Points
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                                            {seerahLang !== 'en' && (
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
                                                            )}
                                                            {seerahLang !== 'ur' && (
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
                                                            )}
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

                                                    {/* Highlight Color Key */}
                                                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-black text-slate-600">
                                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-100 text-sky-950 border border-sky-300">
                                                            “...” Blue = Quranic Verse
                                                        </span>
                                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300">
                                                            “...” Green = Hadith / Authentic Saying
                                                        </span>
                                                    </div>

                                                    {/* ================= SECTION 1: ALL URDU ON TOP ================= */}
                                                    {seerahLang !== 'en' && shUr && (
                                                        <div className="space-y-4" dir="rtl">
                                                            <div className="flex flex-wrap items-start justify-between gap-3 bg-amber-50/70 rounded-2xl p-4 border-2 border-amber-200">
                                                                <h3 className="font-nastaliq text-2xl sm:text-3xl text-emerald-950 text-right leading-[2.2] flex-1">
                                                                    {shUr.title}
                                                                </h3>
                                                                <span className="font-arabic text-xl sm:text-2xl text-emerald-700 shrink-0 pt-1">
                                                                    {sh.arabicLabel}
                                                                </span>
                                                            </div>

                                                            {/* Urdu Context Paragraphs */}
                                                            <div className="bg-amber-50/50 rounded-2xl p-5 border-2 border-amber-200/80 space-y-4">
                                                                {urParagraphs.map((para, pIdx) => (
                                                                    <RichNarrativeText
                                                                        key={pIdx}
                                                                        lang="ur"
                                                                        text={para}
                                                                        className="font-nastaliq text-lg sm:text-xl text-slate-900 text-right leading-[2.5]"
                                                                    />
                                                                ))}
                                                            </div>

                                                            {/* Urdu Bullet Points */}
                                                            {urPoints.length > 0 && (
                                                                <div className="bg-sky-50/70 rounded-2xl p-5 border-2 border-sky-200/80 space-y-2.5">
                                                                    <p className="font-nastaliq text-lg text-sky-950 text-right">
                                                                        واقعہ کی تفصیل نکات کی صورت میں
                                                                    </p>
                                                                    <ul className="space-y-2 font-nastaliq text-base sm:text-lg text-slate-800 text-right leading-[2.3] pr-1">
                                                                        {urPoints.map((pt, idx) => (
                                                                            <li key={idx} className="flex items-start gap-2.5">
                                                                                <span className="font-sans inline-flex items-center justify-center w-5 h-5 rounded-full bg-sky-600 text-white text-[10px] font-black shrink-0 mt-2">
                                                                                    {idx + 1}
                                                                                </span>
                                                                                <span>{pt}</span>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            )}

                                                            {/* Urdu Key Takeaways */}
                                                            {shUr.lessons.length > 0 && (
                                                                <div className="bg-emerald-50/80 rounded-2xl p-5 border-2 border-emerald-200 space-y-2">
                                                                    <p className="font-nastaliq text-lg text-emerald-950 text-right">
                                                                        اہم اسباق و نصیحتیں
                                                                    </p>
                                                                    <ul className="space-y-1.5 font-nastaliq text-base sm:text-lg text-slate-800 text-right leading-[2.25] pr-2">
                                                                        {shUr.lessons.map((l, idx) => (
                                                                            <li key={idx}>• {l}</li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}

                                                    {/* Clean visual breathing room between Urdu above and English below (no dashed boundary) */}
                                                    {seerahLang === 'both' && shUr && <div className="pt-2" />}

                                                    {/* ================= SECTION 2: ALL ENGLISH BELOW ================= */}
                                                    {seerahLang !== 'ur' && (
                                                        <div className="space-y-4">
                                                            <div className="flex flex-wrap items-start justify-between gap-3 bg-sky-50/70 rounded-2xl p-4 border-2 border-sky-200">
                                                                <h3 className="text-xl sm:text-2xl font-black text-slate-900 flex-1 min-w-[220px]">
                                                                    {sh.title}
                                                                </h3>
                                                                {(seerahLang === 'en' || !shUr) && (
                                                                    <span className="font-arabic text-xl sm:text-2xl text-emerald-700 shrink-0" dir="rtl">
                                                                        {sh.arabicLabel}
                                                                    </span>
                                                                )}
                                                            </div>

                                                            {/* English Context Paragraphs */}
                                                            <div className="space-y-3.5">
                                                                {enParagraphs.map((para, pIdx) => (
                                                                    <RichNarrativeText
                                                                        key={pIdx}
                                                                        lang="en"
                                                                        text={para}
                                                                        className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed"
                                                                    />
                                                                ))}
                                                            </div>

                                                            {/* English Bullet Points */}
                                                            {enPoints.length > 0 && (
                                                                <div className="bg-sky-50/80 rounded-2xl p-5 border-2 border-sky-200/80 space-y-2.5">
                                                                    <p className="text-xs font-black uppercase text-sky-900 tracking-wide">
                                                                        Detailed Event Breakdown (Point by Point)
                                                                    </p>
                                                                    <ul className="space-y-2 text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
                                                                        {enPoints.map((pt, idx) => (
                                                                            <li key={idx} className="flex items-start gap-2.5">
                                                                                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-sky-600 text-white text-[10px] font-black shrink-0 mt-0.5">
                                                                                    {idx + 1}
                                                                                </span>
                                                                                <span>{pt}</span>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            )}

                                                            {/* English Key Takeaways */}
                                                            <div className="bg-emerald-50/80 rounded-2xl p-5 border-2 border-emerald-200 space-y-2">
                                                                <p className="text-xs font-black uppercase text-emerald-900 tracking-wide">
                                                                    Key Lessons &amp; Takeaways
                                                                </p>
                                                                <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm font-bold text-slate-800">
                                                                    {sh.lessons.map((l, idx) => (
                                                                        <li key={idx}>{l}</li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Bottom Reference + 20-Question Bilingual Event Quiz Callout */}
                                                    <div className="pt-4 border-t-2 border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                        <div className="space-y-0.5">
                                                            <p className="text-[11px] font-black uppercase text-slate-400">Authentic References</p>
                                                            <span className="text-xs sm:text-sm font-bold text-slate-600">{sh.reference}</span>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={launchEventQuiz}
                                                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-sm shadow-[0_4px_0_#b45309] active:translate-y-0.5 cursor-pointer shrink-0"
                                                        >
                                                            <HelpCircle size={18} />
                                                            <span>
                                                                {evQuizRec ? (
                                                                    `Retake 20-Q Quiz (${evQuizRec.bestScore}/${evQuizRec.total})`
                                                                ) : (
                                                                    <span className="inline-flex items-center gap-2">
                                                                        <span>Take 20-Question Quiz</span>
                                                                        <span>·</span>
                                                                        <span className="font-nastaliq text-base leading-none" lang="ur">کوئز دیں</span>
                                                                    </span>
                                                                )}
                                                            </span>
                                                        </button>
                                                    </div>
                                                </article>
                                                {NavBar}
                                            </div>
                                        );
                                    })()}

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
                                                            {chapter.overviewAdult}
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
                                                                                onClick={() => handlePlayText(sub.id, sub.arabicSub, undefined, `${sub.heading}. ${sub.adultDetail} ${sub.bulletPoints.join('. ')}`, {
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
                                                                        {sub.adultDetail}
                                                                    </p>
                                                                    <ul className="space-y-1.5 bg-emerald-50/60 p-4 rounded-2xl border border-emerald-100">
                                                                        {sub.bulletPoints.map((bp, i) => (
                                                                            <li key={i} className="text-xs sm:text-sm font-bold text-slate-800 flex items-start gap-2">
                                                                                <span className="text-emerald-600 font-black mt-0.5">•</span>
                                                                                <span>{bp}</span>
                                                                            </li>
                                                                        ))}
                                                                    </ul>

                                                                    {sub.schools && (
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
                                                        onClick={() => handlePlayText(topic.id, topic.arabicConcept, topic.urduSummary, `${topic.title}. ${topic.adultGuide}`, {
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
                                                        onClick={() => handlePlayText(topic.id, topic.arabicConcept, topic.urduSummary, `${topic.title}. ${topic.adultGuide}`, {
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
                                            <p className="font-arabic text-2xl text-emerald-800 text-right leading-[2.1]" dir="rtl" lang="ar">
                                                {topic.arabicConcept}
                                            </p>
                                            <p className="font-nastaliq text-lg text-slate-800 text-right bg-amber-50/70 p-3 rounded-2xl border border-amber-200 leading-[2.3]" dir="rtl" lang="ur">
                                                {topic.urduSummary}
                                            </p>
                                            <h2 className="text-xl font-black text-slate-900 leading-snug">{topic.title}</h2>
                                            <p className="text-sm font-bold text-slate-700 leading-relaxed">
                                                {topic.adultGuide}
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
                                        {r.adultNotes}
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

            {/* ==================== FULL-SCREEN QUIZ VIEW (Era / Fiqh / Morals / Sunnah) ==================== */}
            {modalQuiz && (
                <div className="fixed inset-0 z-[120] bg-gradient-to-b from-sky-100 via-white to-emerald-50 overflow-y-auto flex flex-col">
                    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b-4 border-sky-200 shadow-sm">
                        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
                            <button
                                type="button"
                                onClick={() => {
                                    if (quizFinished) {
                                        setModalQuiz(null);
                                        setShowModalExitConfirm(false);
                                    } else {
                                        setShowModalExitConfirm(true);
                                    }
                                }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-xs sm:text-sm border-2 border-slate-200 cursor-pointer shrink-0"
                            >
                                <ArrowLeft size={16} /> Back
                            </button>
                            <div className="min-w-0 text-center flex-1">
                                <p className="text-[10px] font-black uppercase tracking-wider text-purple-700">
                                    {modalQuiz.section}
                                </p>
                                <h2 className="text-sm sm:text-base font-black text-slate-900 truncate">{modalQuiz.title}</h2>
                            </div>
                            <span className="shrink-0 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-black text-xs tabular-nums">
                                {score} / {modalQuiz.questions.length}
                            </span>
                        </div>
                        {!quizFinished && (
                            <div className="h-2 bg-slate-200 w-full">
                                <div
                                    className="h-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-300"
                                    style={{ width: `${Math.round(((qIndex + (selectedOption !== null ? 1 : 0)) / modalQuiz.questions.length) * 100)}%` }}
                                />
                            </div>
                        )}
                    </header>

                    <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col justify-center">
                        <div className="bg-white rounded-[2.5rem] border-4 border-white shadow-[0_12px_0_rgba(0,0,0,0.08)] p-6 sm:p-10 space-y-6">
                            {!quizFinished ? (
                                <div className="space-y-5">
                                    <div className="flex justify-between text-xs font-black text-slate-500 tabular-nums border-b-2 border-slate-100 pb-3">
                                        <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900">
                                            Question {qIndex + 1} of {modalQuiz.questions.length}
                                        </span>
                                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">
                                            Score: {score}
                                        </span>
                                    </div>
                                    <p className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                                        {modalQuiz.questions[qIndex].question}
                                    </p>
                                    <div className="space-y-3">
                                        {modalQuiz.questions[qIndex].options.map((opt, idx) => {
                                            const picked = selectedOption === idx;
                                            const correct = idx === modalQuiz.questions[qIndex].correctIndex;
                                            let cls = 'bg-slate-50 border-slate-200 text-slate-900 hover:bg-sky-50 hover:border-sky-300';
                                            if (selectedOption !== null) {
                                                if (correct) cls = 'bg-emerald-100 border-emerald-600 text-emerald-950 ring-2 ring-emerald-300';
                                                else if (picked) cls = 'bg-rose-100 border-rose-600 text-rose-950 ring-2 ring-rose-300';
                                                else cls = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                                            }
                                            return (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    disabled={selectedOption !== null}
                                                    onClick={() => {
                                                        if (selectedOption !== null) return;
                                                        setSelectedOption(idx);
                                                        if (idx === modalQuiz.questions[qIndex].correctIndex) setScore(s => s + 1);
                                                    }}
                                                    className={`w-full flex items-center gap-3 text-left p-4 rounded-2xl border-2 font-bold text-sm sm:text-base cursor-pointer disabled:cursor-default transition-colors ${cls}`}
                                                >
                                                    <span className="w-7 h-7 rounded-full bg-white border-2 border-current flex items-center justify-center text-xs font-black shrink-0">
                                                        {String.fromCharCode(65 + idx)}
                                                    </span>
                                                    <span className="flex-1">{opt}</span>
                                                    {selectedOption !== null && correct && <CheckCircle2 size={20} className="text-emerald-700 shrink-0" />}
                                                    {selectedOption !== null && picked && !correct && <XCircle size={20} className="text-rose-700 shrink-0" />}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    {selectedOption !== null && (
                                        <div className={`p-5 rounded-2xl border-2 space-y-3 ${
                                            selectedOption === modalQuiz.questions[qIndex].correctIndex
                                                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                                : 'bg-rose-50 border-rose-400 text-rose-950'
                                        }`}>
                                            <p className="text-sm font-black flex items-center gap-2">
                                                {selectedOption === modalQuiz.questions[qIndex].correctIndex
                                                    ? <><CheckCircle2 size={18} className="text-emerald-700" /> Correct! Well done.</>
                                                    : <><XCircle size={18} className="text-rose-700" /> Incorrect — correct answer highlighted in green above.</>}
                                            </p>
                                            <p className="text-sm font-bold text-slate-800 leading-relaxed">
                                                {modalQuiz.questions[qIndex].explanation}
                                            </p>
                                            <div className="flex justify-end">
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
                                                    className="px-6 py-2.5 rounded-full bg-emerald-600 text-white font-black text-sm shadow-[0_3px_0_#047857] cursor-pointer"
                                                >
                                                    {qIndex + 1 < modalQuiz.questions.length ? 'Next Question →' : 'Finish Quiz'}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center py-6 space-y-5">
                                    <Award size={54} className="mx-auto text-amber-500" />
                                    <h3 className="text-3xl font-black text-slate-900">Masha&apos;Allah! Quiz Complete</h3>
                                    <p className="text-2xl font-black text-emerald-700 tabular-nums">
                                        {score} / {modalQuiz.questions.length} · Islamic IQ: {islamicIQ}
                                    </p>
                                    <div className="flex flex-wrap items-center justify-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => { setQIndex(0); setSelectedOption(null); setScore(0); setQuizFinished(false); }}
                                            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 text-white font-black text-sm shadow-[0_3px_0_#047857] cursor-pointer"
                                        >
                                            <RotateCcw size={15} /> Retake Quiz
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setModalQuiz(null)}
                                            className="px-5 py-3 rounded-full bg-slate-900 text-white font-black text-sm shadow-[0_3px_0_#0f172a] cursor-pointer"
                                        >
                                            Back to Lesson
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </main>

                    {showModalExitConfirm && (
                        <div className="fixed inset-0 z-[140] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                            <div className="bg-white rounded-[2rem] max-w-md w-full p-6 sm:p-7 border-4 border-amber-300 shadow-2xl space-y-4 text-center">
                                <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-700 mx-auto flex items-center justify-center">
                                    <AlertTriangle size={28} />
                                </div>
                                <h3 className="text-xl font-black text-slate-900">Are you sure you want to leave?</h3>
                                <p className="text-sm font-bold text-slate-600">
                                    Your quiz is in progress (Question {qIndex + 1}/{modalQuiz.questions.length}). Leaving now will lose your current attempt.
                                </p>
                                <div className="flex flex-wrap justify-center gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setShowModalExitConfirm(false)}
                                        className="px-5 py-2.5 rounded-full bg-emerald-600 text-white font-black text-xs sm:text-sm shadow-[0_3px_0_#047857] cursor-pointer"
                                    >
                                        Continue Quiz
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowModalExitConfirm(false);
                                            setModalQuiz(null);
                                        }}
                                        className="px-5 py-2.5 rounded-full bg-rose-600 text-white font-black text-xs sm:text-sm shadow-[0_3px_0_#be123c] cursor-pointer"
                                    >
                                        Yes, Leave Quiz
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Full-Screen 20-Question Bilingual Quiz for ALL 181 Seerah Events */}
            {activeEventQuiz && (
                <BilingualEventQuizModal
                    titleEn={activeEventQuiz.titleEn}
                    titleUr={activeEventQuiz.titleUr}
                    subtitleEn={activeEventQuiz.subtitleEn}
                    subtitleUr={activeEventQuiz.subtitleUr}
                    questions={activeEventQuiz.questions}
                    onClose={() => setActiveEventQuiz(null)}
                    onComplete={(finalScore, total) => {
                        recordQuizResult(`quiz-ev-${activeEventQuiz.shId}`, finalScore, total);
                        if (total > 0 && finalScore / total >= 0.7) {
                            markLessonCompleted(activeEventQuiz.shId);
                        }
                    }}
                />
            )}
        </div>
    );
}
