import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
    Search, Bookmark, BookmarkCheck, ArrowLeft, BookOpen,
    Clock, Check, CheckCircle2, Share2, RotateCcw, Sparkles, GraduationCap,
    Smile, ChevronLeft, ChevronRight, Loader2, Star, Hash, Award
} from 'lucide-react';
import {
    hadithLibrary,
    HADITH_TOPICS_A_TO_Z,
    HADITH_COLLECTIONS,
    HADITH_ALPHABET,
    AuthenticHadith,
    HadithGrading,
} from '../../data/hadithLibrary';
import {
    HADITH_BOOK_LIST,
    HADITH_BOOKS_INDEX,
    HadithBookSlug,
    LiveHadithEntry,
    fetchBookSection,
    fetchSingleHadith,
} from '../../utils/hadithApi';
import { useGamification } from '../../contexts/GamificationContext';
import { useAudience } from '../../contexts/AudienceContext';
import { playAiVoiceSequence, stopCurrentAiVoice, VoicePlaybackController } from '../../utils/aiVoice';
import PlayExplainBar from '../../components/PlayExplainBar';
import MasteryQuizModal from '../../components/MasteryQuizModal';

const PAGE_SIZE = 15;

export default function HadithViewer() {
    const [searchParams] = useSearchParams();
    const {
        exploredHadiths,
        markHadithExplored,
        hadithBookmarks,
        toggleHadithBookmark,
        isHadithBookmarked,
        lastReadHadith,
        setLastReadHadith,
        passedHadithChapters,
        markHadithChapterPassed,
        quizRecords,
    } = useGamification();
    const [chapterTestOpen, setChapterTestOpen] = useState(false);
    const { setAudience, isKids } = useAudience();

    const initialTopic = searchParams.get('topic');
    const [mode, setMode] = useState<'books' | 'topics'>(initialTopic ? 'topics' : 'books');

    // --- Complete 4 Books State ---
    const [activeBook, setActiveBook] = useState<HadithBookSlug>('bukhari');
    const [activeSection, setActiveSection] = useState<number>(1);
    const [chapterHadiths, setChapterHadiths] = useState<LiveHadithEntry[]>([]);
    const [loadingChapter, setLoadingChapter] = useState<boolean>(false);
    const [chapterError, setChapterError] = useState<string>('');
    const [chapterPage, setChapterPage] = useState<number>(1);
    const [chapterSearch, setChapterSearch] = useState<string>('');
    const [jumpNumber, setJumpNumber] = useState<string>('');
    const [jumpResult, setJumpResult] = useState<LiveHadithEntry | null>(null);
    const [jumpLoading, setJumpLoading] = useState<boolean>(false);

    // --- Curated A-Z Topics State ---
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
    const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic || 'ALL');
    const [selectedCollection, setSelectedCollection] = useState<string>('All Collections');
    const [selectedGrading, setSelectedGrading] = useState<'ALL' | HadithGrading>('ALL');
    const [showOnlySaved, setShowOnlySaved] = useState<boolean>(false);

    // --- Shared Voice / Explain / Copy State ---
    const [playingId, setPlayingId] = useState<string | null>(null);
    const [speakingStep, setSpeakingStep] = useState<string>('');
    const [expandedExplainId, setExpandedExplainId] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const activeControllerRef = useRef<VoicePlaybackController | null>(null);
    const playSessionRef = useRef(0);
    const hasAutoResumedRef = useRef(false);

    const bookMeta = HADITH_BOOKS_INDEX[activeBook];

    const stopVoice = () => {
        playSessionRef.current += 1;
        if (activeControllerRef.current) {
            try { activeControllerRef.current.stop(); } catch {}
            activeControllerRef.current = null;
        }
        stopCurrentAiVoice();
        setPlayingId(null);
        setPlayingLang(null);
        setSpeakingStep('');
    };

    useEffect(() => {
        const handleStop = () => stopVoice();
        window.addEventListener('app:stop_all_audio', handleStop);
        return () => {
            window.removeEventListener('app:stop_all_audio', handleStop);
            stopVoice();
        };
    }, []);

    // Fetch live section whenever active book or chapter changes
    useEffect(() => {
        if (mode !== 'books') return;
        let cancelled = false;
        setLoadingChapter(true);
        setChapterError('');
        setChapterPage(1);
        setJumpResult(null);

        fetchBookSection(activeBook, activeSection)
            .then(items => {
                if (!cancelled) {
                    setChapterHadiths(items);
                    setLoadingChapter(false);
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setChapterError('Could not load this chapter right now. Please try another chapter or check your connection.');
                    setLoadingChapter(false);
                }
            });

        return () => { cancelled = true; };
    }, [activeBook, activeSection, mode]);

    const handleSelectBook = (slug: HadithBookSlug) => {
        stopVoice();
        setActiveBook(slug);
        setActiveSection(HADITH_BOOKS_INDEX[slug].books[0]?.number || 1);
        setChapterSearch('');
        setJumpResult(null);
    };

    const handleJumpSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const num = parseInt(jumpNumber.trim(), 10);
        if (isNaN(num) || num < 1 || num > bookMeta.totalHadiths) {
            setChapterError(`Please enter a valid Hadith number between 1 and ${bookMeta.totalHadiths}.`);
            return;
        }
        setChapterError('');
        setJumpLoading(true);
        stopVoice();
        try {
            const single = await fetchSingleHadith(activeBook, num);
            if (!single) {
                setChapterError(`Hadith #${num} was not found in ${bookMeta.name}.`);
                setJumpResult(null);
            } else {
                setJumpResult(single);
            }
        } catch {
            setChapterError(`Unable to fetch Hadith #${num} right now.`);
        } finally {
            setJumpLoading(false);
        }
    };

    const [playingLang, setPlayingLang] = useState<'ur' | 'en' | null>(null);

    const playWithLang = async (id: string, arabic: string, urdu: string, english: string, mode: 'ur' | 'en', onRecord: () => void) => {
        if (playingId === id && playingLang === mode) {
            stopVoice();
            setPlayingLang(null);
            return;
        }
        stopVoice();
        const session = playSessionRef.current;
        onRecord();
        setPlayingId(id);
        setPlayingLang(mode);

        window.setTimeout(() => {
            document.getElementById(`hadith-card-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 60);

        const segments: Array<{ text: string; lang: string; label: string }> = [];
        if (arabic) segments.push({ text: arabic, lang: 'ar-SA', label: 'Arabic (عربی)' });
        if (mode === 'ur' && urdu) {
            segments.push({ text: 'اردو ترجمہ: ' + urdu, lang: 'ur-PK', label: 'Urdu (اردو ترجمہ)' });
        } else if (mode === 'en' && english) {
            segments.push({ text: english, lang: 'en-GB', label: 'English' });
        }

        try {
            if (segments.length > 0) setSpeakingStep(segments[0].label);
            const ctrl = playAiVoiceSequence(
                segments.map(s => ({ text: s.text, lang: s.lang })),
                {
                    onSegmentStart: (idx) => {
                        if (playSessionRef.current === session && segments[idx]) {
                            setSpeakingStep(segments[idx].label);
                        }
                    },
                }
            );
            activeControllerRef.current = ctrl;
            await ctrl.promise;
        } finally {
            if (playSessionRef.current === session) {
                setPlayingId(null);
                setPlayingLang(null);
                setSpeakingStep('');
                activeControllerRef.current = null;
            }
        }
    };

    const resumeLastReadHadith = () => {
        if (!lastReadHadith) return;
        stopVoice();
        if (lastReadHadith.id.startsWith('live-')) {
            const match = lastReadHadith.id.match(/^live-(.+)-(\d+)$/);
            if (match) {
                const slug = match[1] as HadithBookSlug;
                const num = match[2];
                setMode('books');
                setActiveBook(slug);
                setJumpNumber(num);
                fetchSingleHadith(slug, Number(num)).then(res => {
                    if (res) setJumpResult(res);
                });
            }
        } else {
            setMode('topics');
            setSelectedTopic(lastReadHadith.topic);
            setSelectedLetter('ALL');
            setShowOnlySaved(false);
        }
    };

    useEffect(() => {
        if (searchParams.get('resume') === '1' && lastReadHadith && !hasAutoResumedRef.current) {
            hasAutoResumedRef.current = true;
            resumeLastReadHadith();
        }
    }, [searchParams, lastReadHadith]);

    const recordLiveRead = (h: LiveHadithEntry) => {
        const chapterTitle = bookMeta.books.find(b => b.number === activeSection)?.title || h.bookName;
        markHadithExplored(`${h.bookName} #${h.hadithNumber}`);
        setLastReadHadith({
            id: `live-${h.bookSlug}-${h.hadithNumber}`,
            topic: chapterTitle,
            header: h.bookName,
            hadithNumber: String(h.hadithNumber),
            narrator: h.bookName,
            englishSnippet: (h.english || h.urdu || h.arabic).slice(0, 140),
            arabicSnippet: h.arabic.slice(0, 180),
        });
    };

    const recordTopicRead = (h: AuthenticHadith) => {
        markHadithExplored(h.topic);
        setLastReadHadith({
            id: h.id,
            topic: h.topic,
            header: h.collection,
            hadithNumber: h.hadithNumber,
            narrator: h.narrator,
            englishSnippet: h.english.slice(0, 140),
            arabicSnippet: h.arabic,
        });
    };

    const handleCopy = async (id: string, text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 2000);
        } catch {}
    };

    // Filtered live chapter hadiths
    const filteredChapterHadiths = useMemo(() => {
        const q = chapterSearch.trim().toLowerCase();
        const base = jumpResult ? [jumpResult] : chapterHadiths;
        if (!q) return base;
        return base.filter(h =>
            String(h.hadithNumber).includes(q) ||
            h.english.toLowerCase().includes(q) ||
            h.urdu.includes(chapterSearch.trim()) ||
            h.arabic.includes(chapterSearch.trim())
        );
    }, [chapterHadiths, chapterSearch, jumpResult]);

    const totalPages = Math.max(1, Math.ceil(filteredChapterHadiths.length / PAGE_SIZE));
    const pagedChapterHadiths = filteredChapterHadiths.slice((chapterPage - 1) * PAGE_SIZE, chapterPage * PAGE_SIZE);

    // Filtered curated A-Z hadiths
    const filteredTopics = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return hadithLibrary.filter(h => {
            if (showOnlySaved && !isHadithBookmarked(h.id)) return false;
            if (selectedLetter !== 'ALL' && h.letter !== selectedLetter) return false;
            if (selectedTopic !== 'ALL' && h.topic !== selectedTopic) return false;
            if (selectedCollection !== 'All Collections' && h.collection !== selectedCollection) return false;
            if (selectedGrading !== 'ALL' && h.grading !== selectedGrading) return false;
            if (!q) return true;
            return (
                h.topic.toLowerCase().includes(q) ||
                h.english.toLowerCase().includes(q) ||
                h.urdu.includes(searchQuery.trim()) ||
                h.arabic.includes(searchQuery.trim()) ||
                h.narrator.toLowerCase().includes(q) ||
                h.collection.toLowerCase().includes(q) ||
                h.hadithNumber.includes(q)
            );
        });
    }, [searchQuery, selectedLetter, selectedTopic, selectedCollection, selectedGrading, showOnlySaved, isHadithBookmarked]);

    const sectionIdx = bookMeta.books.findIndex(b => b.number === activeSection);
    const currentSectionMeta = bookMeta.books[sectionIdx] || bookMeta.books[0];

    return (
        <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 font-sans pb-36 pt-6 px-4 sm:px-6 lg:px-10">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-4 border-white shadow-[0_4px_0_rgba(0,0,0,0.08)] font-black text-slate-800 text-sm hover:-translate-y-0.5 transition-all"
                    >
                        <ArrowLeft size={16} />
                        <span>Home</span>
                    </Link>

                    <div className="flex items-center gap-2.5 flex-wrap">
                        <Link
                            to="/bookmarks"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400 text-slate-900 font-black text-xs shadow-[0_3px_0_#b45309]"
                        >
                            <Bookmark size={14} />
                            <span>Saved ({hadithBookmarks.length})</span>
                        </Link>
                    </div>
                </div>

                {/* Hero Banner */}
                <header className="bg-white/95 rounded-[2.5rem] p-6 sm:p-8 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.08)] space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 font-black text-xs uppercase tracking-wider mb-2">
                                <Star size={14} className="fill-amber-500 text-amber-500" />
                                <span>24,356 Complete Authentic Hadiths</span>
                            </div>
                            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
                                Hadith Library
                            </h1>
                            <p className="text-sm sm:text-base font-bold text-slate-600 mt-1 max-w-2xl">
                                Read every Hadith from #1 to the very end across Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawood, and Jami’ at-Tirmidhi — or explore A–Z life topics.
                            </p>
                        </div>
                        <div className="flex gap-2 bg-slate-100 p-1.5 rounded-2xl">
                            <button
                                type="button"
                                onClick={() => { stopVoice(); setMode('books'); }}
                                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                                    mode === 'books'
                                        ? 'bg-emerald-600 text-white shadow-md'
                                        : 'text-slate-600 hover:bg-white'
                                }`}
                            >
                                Complete 4 Books
                            </button>
                            <button
                                type="button"
                                onClick={() => { stopVoice(); setMode('topics'); }}
                                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                                    mode === 'topics'
                                        ? 'bg-amber-500 text-white shadow-md'
                                        : 'text-slate-600 hover:bg-white'
                                }`}
                            >
                                A–Z Life Topics
                            </button>
                        </div>
                    </div>

                    {speakingStep && playingId && (
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 text-sky-900 font-bold text-xs">
                            <span>Speaking: {speakingStep}</span>
                        </div>
                    )}
                </header>

                {/* Recent Reading Hadith Quick Resume */}
                {lastReadHadith && (
                    <div className="bg-amber-50 rounded-3xl p-4 sm:p-5 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                            <p className="text-xs font-black text-amber-800 flex items-center gap-1.5">
                                <Clock size={14} /> Recent Reading: {lastReadHadith.header} #{lastReadHadith.hadithNumber} · {lastReadHadith.topic}
                            </p>
                            <p className="text-sm font-bold text-slate-800 truncate mt-0.5">
                                “{lastReadHadith.englishSnippet}”
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={resumeLastReadHadith}
                            className="shrink-0 px-4 py-2 rounded-full bg-emerald-600 text-white font-black text-xs shadow-[0_3px_0_#065f46] cursor-pointer hover:bg-emerald-500 transition-colors"
                        >
                            Resume Reading →
                        </button>
                    </div>
                )}

                {/* ==================== MODE 1: COMPLETE 4 BOOKS (#1 TO END) ==================== */}
                {mode === 'books' && (
                    <div className="space-y-6">
                        {/* 4 Book Selector Cards */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {HADITH_BOOK_LIST.map(book => {
                                const isActive = activeBook === book.slug;
                                const passedCount = passedHadithChapters.filter(k => k.startsWith(`${book.slug}:`)).length;
                                return (
                                    <button
                                        key={book.slug}
                                        type="button"
                                        onClick={() => handleSelectBook(book.slug)}
                                        className={`text-left p-5 rounded-3xl border-4 transition-all cursor-pointer shadow-[0_6px_0_rgba(0,0,0,0.08)] ${
                                            isActive
                                                ? 'bg-emerald-600 text-white border-emerald-300 -translate-y-1'
                                                : 'bg-white text-slate-900 border-white hover:-translate-y-1'
                                        }`}
                                    >
                                        <p className={`font-arabic text-2xl text-right ${isActive ? 'text-emerald-100' : 'text-emerald-700'}`} dir="rtl">
                                            {book.arabicName}
                                        </p>
                                        <h2 className="text-lg font-black mt-1">{book.name}</h2>
                                        <p className={`text-xs font-bold mt-1 tabular-nums ${isActive ? 'text-emerald-100' : 'text-slate-500'}`}>
                                            {passedCount}/{book.totalBooks} Chapters Passed · #{book.totalHadiths.toLocaleString()} Hadiths
                                        </p>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Chapter Picker + Jump to Exact # + Search */}
                        <section className="bg-white rounded-3xl p-5 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-4">
                            <div className="grid md:grid-cols-12 gap-3 items-center">
                                <div className="md:col-span-6">
                                    <label className="block text-[11px] font-black uppercase text-slate-500 mb-1">
                                        Chapter / Book ({bookMeta.totalBooks} Total)
                                    </label>
                                    <select
                                        value={activeSection}
                                        onChange={(e) => { setActiveSection(Number(e.target.value)); setJumpResult(null); }}
                                        className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm text-slate-800 focus:outline-none focus:border-emerald-500"
                                    >
                                        {bookMeta.books.map(b => {
                                            const chPassed = passedHadithChapters.includes(`${activeBook}:${b.number}`);
                                            return (
                                                <option key={b.number} value={b.number}>
                                                    {chPassed ? '✓ ' : ''}{b.number}. {b.title} (#{b.first}–#{b.last})
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>

                                <form onSubmit={handleJumpSubmit} className="md:col-span-3">
                                    <label className="block text-[11px] font-black uppercase text-slate-500 mb-1">
                                        Jump to Hadith # (1–{bookMeta.totalHadiths})
                                    </label>
                                    <div className="flex gap-1.5">
                                        <div className="relative flex-1">
                                            <Hash size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="number"
                                                min={1}
                                                max={bookMeta.totalHadiths}
                                                value={jumpNumber}
                                                onChange={(e) => setJumpNumber(e.target.value)}
                                                placeholder="e.g. 1"
                                                className="w-full pl-8 pr-2 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm focus:outline-none focus:border-emerald-500"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={jumpLoading}
                                            className="px-4 py-2 rounded-2xl bg-amber-400 text-slate-900 font-black text-xs shadow-[0_3px_0_#b45309] cursor-pointer"
                                        >
                                            {jumpLoading ? '...' : 'Go'}
                                        </button>
                                    </div>
                                </form>

                                <div className="md:col-span-3">
                                    <label className="block text-[11px] font-black uppercase text-slate-500 mb-1">
                                        Search This Chapter
                                    </label>
                                    <div className="relative">
                                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="text"
                                            value={chapterSearch}
                                            onChange={(e) => { setChapterSearch(e.target.value); setChapterPage(1); }}
                                            placeholder="Filter text..."
                                            className="w-full pl-8 pr-3 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm focus:outline-none focus:border-emerald-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                                <div className="text-xs font-bold text-slate-600">
                                    {jumpResult ? (
                                        <span className="inline-flex items-center gap-2 text-emerald-700">
                                            Showing exact Hadith #{jumpResult.hadithNumber} from {bookMeta.name}
                                            <button
                                                type="button"
                                                onClick={() => setJumpResult(null)}
                                                className="underline text-amber-700 cursor-pointer"
                                            >
                                                Back to full chapter
                                            </button>
                                        </span>
                                    ) : (
                                        <span>
                                            Book {currentSectionMeta?.number}: <strong>{currentSectionMeta?.title}</strong> ({chapterHadiths.length} hadiths loaded)
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        disabled={sectionIdx <= 0}
                                        onClick={() => setActiveSection(bookMeta.books[sectionIdx - 1].number)}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 font-black text-xs text-slate-700 disabled:opacity-40 cursor-pointer"
                                    >
                                        <ChevronLeft size={14} /> Prev Book
                                    </button>
                                    <button
                                        type="button"
                                        disabled={sectionIdx >= bookMeta.books.length - 1}
                                        onClick={() => setActiveSection(bookMeta.books[sectionIdx + 1].number)}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 font-black text-xs text-slate-700 disabled:opacity-40 cursor-pointer"
                                    >
                                        Next Book <ChevronRight size={14} />
                                    </button>
                                </div>
                            </div>
                        </section>

                        {chapterError && (
                            <div className="bg-rose-50 border-2 border-rose-200 text-rose-800 rounded-2xl p-4 text-sm font-bold">
                                {chapterError}
                            </div>
                        )}

                        {loadingChapter ? (
                            <div className="bg-white rounded-3xl p-12 border-4 border-white text-center space-y-3 shadow-md">
                                <Loader2 className="mx-auto animate-spin text-emerald-600" size={32} />
                                <p className="font-black text-slate-700">Loading {bookMeta.name} Chapter {activeSection} in Arabic, Urdu &amp; English...</p>
                            </div>
                        ) : (
                            <div className="space-y-5">
                                {pagedChapterHadiths.map(h => {
                                    const id = `live-${h.bookSlug}-${h.hadithNumber}`;
                                    const saved = isHadithBookmarked(id);
                                    const isPlaying = playingId === id;
                                    const isExplaining = expandedExplainId === id;
                                    const gradeLabel = h.grades?.[0]?.grade || (h.bookSlug === 'bukhari' || h.bookSlug === 'muslim' ? 'Sahih' : 'Graded');

                                    return (
                                        <article
                                            key={id}
                                            id={`hadith-card-${id}`}
                                            className={`bg-white rounded-[2rem] p-6 sm:p-7 border-4 transition-all duration-300 space-y-5 scroll-mt-24 ${
                                                isPlaying
                                                    ? 'border-amber-500 ring-4 ring-amber-300 shadow-[0_0_26px_rgba(245,158,11,0.4)] scale-[1.01]'
                                                    : 'border-white shadow-[0_8px_0_rgba(0,0,0,0.08)]'
                                            }`}
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-slate-100">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-black text-xs">
                                                        {h.bookName} #{h.hadithNumber}
                                                    </span>
                                                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-black text-xs">
                                                        {gradeLabel}
                                                    </span>
                                                    {isPlaying && (
                                                        <span className="px-2.5 py-1 rounded-full bg-amber-500 text-white font-black text-[10px] uppercase">
                                                            Playing · {speakingStep}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <PlayExplainBar
                                                        isPlayingUrdu={isPlaying && playingLang === 'ur'}
                                                        onPlayUrdu={() => playWithLang(id, h.arabic, h.urdu, h.english, 'ur', () => recordLiveRead(h))}
                                                        isPlayingEnglish={isPlaying && playingLang === 'en'}
                                                        onPlayEnglish={() => playWithLang(id, h.arabic, h.urdu, h.english, 'en', () => recordLiveRead(h))}
                                                        isExplaining={isExplaining}
                                                        onExplain={() => {
                                                            recordLiveRead(h);
                                                            setExpandedExplainId(prev => (prev === id ? null : id));
                                                        }}
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleHadithBookmark({
                                                            id,
                                                            topic: currentSectionMeta?.title || h.bookName,
                                                            header: h.bookName,
                                                            hadithNumber: String(h.hadithNumber),
                                                            narrator: h.bookName,
                                                            englishSnippet: (h.english || h.urdu).slice(0, 140),
                                                            arabicSnippet: h.arabic.slice(0, 180),
                                                        })}
                                                        className={`p-2 rounded-full border-2 cursor-pointer ${
                                                            saved ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-500'
                                                        }`}
                                                        title={saved ? 'Remove bookmark' : 'Bookmark Hadith'}
                                                    >
                                                        {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleCopy(id, `${h.arabic}\n\n${h.urdu}\n\n${h.english}\n— ${h.bookName} #${h.hadithNumber}`)}
                                                        className="p-2 rounded-full border-2 border-slate-200 text-slate-600 hover:text-slate-900 cursor-pointer"
                                                        title="Copy Hadith"
                                                    >
                                                        {copiedId === id ? <Check size={16} className="text-emerald-600" /> : <Share2 size={16} />}
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Unified Box: Arabic, Urdu, English */}
                                            <div className="bg-gradient-to-br from-amber-50/70 via-white to-sky-50/50 rounded-3xl p-5 sm:p-6 border-2 border-amber-200/80 space-y-4">
                                                <div className="flex items-center justify-between flex-wrap gap-2" dir="rtl">
                                                    <span className="font-nastaliq text-base text-emerald-900 bg-emerald-100 px-3 py-0.5 rounded-full">
                                                        حدیث مبارکہ
                                                    </span>
                                                    <span className="font-nastaliq text-base text-amber-900 bg-amber-100 px-3 py-0.5 rounded-full">
                                                        فضیلت و ثواب
                                                    </span>
                                                </div>

                                                {h.arabic && (
                                                    <p className="font-arabic text-2xl sm:text-3xl text-slate-900 text-right leading-[2.3]" dir="rtl">
                                                        {h.arabic}
                                                    </p>
                                                )}

                                                {h.urdu && (
                                                    <div className="pt-4 border-t border-amber-200/70 text-right" dir="rtl">
                                                        <p className="font-nastaliq text-xl sm:text-2xl text-slate-800 leading-[2.4]">
                                                            {h.urdu}
                                                        </p>
                                                    </div>
                                                )}

                                                {h.english && (
                                                    <div className="pt-4 border-t border-slate-200/70">
                                                        <p className="text-sm sm:text-base font-bold text-slate-800 leading-relaxed">
                                                            {h.english}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>

                                            <AnimatePresence>
                                                {isExplaining && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border-2 border-amber-200 space-y-2">
                                                            <p className="text-xs font-black text-amber-900 flex items-center gap-1.5">
                                                                <Sparkles size={14} /> Reflection &amp; Source Details
                                                            </p>
                                                            <p className="text-sm font-medium text-slate-700 leading-relaxed">
                                                                This narration is from <strong>{h.bookName}</strong> (Book {currentSectionMeta?.number}: {currentSectionMeta?.title}), Hadith #{h.hadithNumber}, graded <strong>{gradeLabel}</strong>. Tap <strong>Play</strong> to listen in Arabic, Urdu, and English accents, or ask about its Fiqh context inside <strong>Ask by Topic</strong>.
                                                            </p>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </article>
                                    );
                                })}

                                {/* Pagination */}
                                {!jumpResult && totalPages > 1 && (
                                    <div className="flex items-center justify-center gap-3 pt-2">
                                        <button
                                            type="button"
                                            disabled={chapterPage <= 1}
                                            onClick={() => { setChapterPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                            className="px-4 py-2 rounded-full bg-white border-2 border-white shadow-sm font-black text-xs text-slate-800 disabled:opacity-40 cursor-pointer"
                                        >
                                            ← Previous Page
                                        </button>
                                        <span className="px-4 py-2 rounded-full bg-emerald-600 text-white font-black text-xs tabular-nums">
                                            Page {chapterPage} / {totalPages}
                                        </span>
                                        <button
                                            type="button"
                                            disabled={chapterPage >= totalPages}
                                            onClick={() => { setChapterPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                            className="px-4 py-2 rounded-full bg-white border-2 border-white shadow-sm font-black text-xs text-slate-800 disabled:opacity-40 cursor-pointer"
                                        >
                                            Next Page →
                                        </button>
                                    </div>
                                )}
                                {/* End-of-Chapter 50-Question Hard Mastery Test */}
                                {!jumpResult && currentSectionMeta && (() => {
                                    const chKey = `${activeBook}:${currentSectionMeta.number}`;
                                    const chPassed = passedHadithChapters.includes(chKey);
                                    const chRec = quizRecords[`hadith-ch-test-${chKey}`];
                                    return (
                                        <section className={`rounded-[2rem] p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] flex flex-wrap items-center justify-between gap-4 mt-4 ${
                                            chPassed ? 'bg-emerald-50' : 'bg-gradient-to-br from-amber-50 to-orange-50'
                                        }`}>
                                            <div className="space-y-1 flex-1 min-w-[230px]">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-black uppercase ${
                                                        chPassed ? 'bg-emerald-600 text-white' : 'bg-amber-200 text-amber-950'
                                                    }`}>
                                                        {chPassed ? <><CheckCircle2 size={13} /> Chapter Completed ✓</> : <><Award size={13} /> 50-Question Chapter Exam</>}
                                                    </span>
                                                    {chRec && (
                                                        <span className="text-xs font-black text-slate-700 tabular-nums">
                                                            Best: {chRec.bestScore}/{chRec.total}
                                                        </span>
                                                    )}
                                                </div>
                                                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                                                    {bookMeta.name} — Ch. {currentSectionMeta.number}: {currentSectionMeta.title}
                                                </h3>
                                                <p className="text-xs font-bold text-slate-600">
                                                    Pass with at least 70% (35/50) to tick this chapter completed on your {bookMeta.name} progress bar and raise your Islamic IQ.
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setChapterTestOpen(true)}
                                                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm shadow-[0_4px_0_#065f46] cursor-pointer shrink-0"
                                            >
                                                <Award size={16} />
                                                <span>{chPassed ? 'Retake 50-Q Exam' : 'Take 50-Q Test'}</span>
                                            </button>
                                        </section>
                                    );
                                })()}
                            </div>
                        )}
                    </div>
                )}

                {/* ==================== MODE 2: A-Z CURATED LIFE TOPICS ==================== */}
                {mode === 'topics' && (
                    <div className="space-y-5">
                        <section className="bg-white rounded-3xl p-5 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-4">
                            <div className="flex flex-col md:flex-row gap-3">
                                <div className="relative flex-1">
                                    <Search size={16} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search topic, Arabic, Urdu, English, narrator..."
                                        className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <select
                                    value={selectedTopic}
                                    onChange={(e) => setSelectedTopic(e.target.value)}
                                    className="px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm"
                                >
                                    <option value="ALL">All Topics ({HADITH_TOPICS_A_TO_Z.length})</option>
                                    {HADITH_TOPICS_A_TO_Z.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                                <select
                                    value={selectedCollection}
                                    onChange={(e) => setSelectedCollection(e.target.value)}
                                    className="px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm"
                                >
                                    {HADITH_COLLECTIONS.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>

                            {/* All 32 Topic Boxes */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                                        Browse All {HADITH_TOPICS_A_TO_Z.length} Life Topics
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => { setSelectedLetter('ALL'); setSelectedTopic('ALL'); }}
                                        className={`px-3 py-2 rounded-2xl text-xs font-black border-2 text-center transition-all cursor-pointer ${
                                            selectedTopic === 'ALL'
                                                ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                                                : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                                        }`}
                                    >
                                        All Topics ({HADITH_TOPICS_A_TO_Z.length})
                                    </button>
                                    {HADITH_TOPICS_A_TO_Z.map(topicName => (
                                        <button
                                            key={topicName}
                                            type="button"
                                            onClick={() => {
                                                setSelectedLetter('ALL');
                                                setSelectedTopic(prev => (prev === topicName ? 'ALL' : topicName));
                                            }}
                                            className={`px-3 py-2 rounded-2xl text-xs font-black border-2 text-left transition-all cursor-pointer truncate ${
                                                selectedTopic === topicName
                                                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                                                    : 'bg-sky-50/70 text-slate-800 border-sky-200/80 hover:bg-sky-100 hover:border-sky-300'
                                            }`}
                                            title={topicName}
                                        >
                                            {topicName}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                                <div className="flex items-center gap-2 text-xs font-black">
                                    {(['ALL', 'Sahih', 'Hasan'] as const).map(g => (
                                        <button
                                            key={g}
                                            type="button"
                                            onClick={() => setSelectedGrading(g)}
                                            className={`px-3 py-1 rounded-full cursor-pointer ${
                                                selectedGrading === g ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                                            }`}
                                        >
                                            {g === 'ALL' ? 'All Grades' : g}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setShowOnlySaved(p => !p)}
                                        className={`px-3 py-1 rounded-full text-xs font-black border-2 cursor-pointer ${
                                            showOnlySaved ? 'bg-amber-400 border-amber-500 text-slate-900' : 'bg-white border-slate-200 text-slate-600'
                                        }`}
                                    >
                                        Bookmarked Only ({hadithBookmarks.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchQuery('');
                                            setSelectedLetter('ALL');
                                            setSelectedTopic('ALL');
                                            setSelectedCollection('All Collections');
                                            setSelectedGrading('ALL');
                                            setShowOnlySaved(false);
                                        }}
                                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
                                    >
                                        <RotateCcw size={13} /> Reset
                                    </button>
                                </div>
                            </div>
                        </section>

                        <div className="space-y-5">
                            {filteredTopics.map(hadith => {
                                const saved = isHadithBookmarked(hadith.id);
                                const isPlaying = playingId === hadith.id;
                                const isExplaining = expandedExplainId === hadith.id;
                                return (
                                    <article
                                        key={hadith.id}
                                        id={`hadith-card-${hadith.id}`}
                                        className={`bg-white rounded-[2rem] p-6 sm:p-7 border-4 transition-all duration-300 space-y-4 scroll-mt-24 ${
                                            isPlaying
                                                ? 'border-amber-500 ring-4 ring-amber-300 shadow-[0_0_26px_rgba(245,158,11,0.4)] scale-[1.01]'
                                                : 'border-white shadow-[0_8px_0_rgba(0,0,0,0.08)]'
                                        }`}
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-slate-100">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2 text-xs font-black">
                                                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">{hadith.topic}</span>
                                                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">{hadith.grading}</span>
                                                    <span className="text-slate-600">{hadith.collection} #{hadith.hadithNumber}</span>
                                                    {isPlaying && (
                                                        <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] uppercase">
                                                            Playing · {speakingStep}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xs font-bold text-slate-500 mt-1">Narrated by {hadith.narrator}</p>
                                            </div>
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <PlayExplainBar
                                                    isPlayingUrdu={isPlaying && playingLang === 'ur'}
                                                    onPlayUrdu={() => playWithLang(hadith.id, hadith.arabic, hadith.urdu, hadith.english, 'ur', () => recordTopicRead(hadith))}
                                                    isPlayingEnglish={isPlaying && playingLang === 'en'}
                                                    onPlayEnglish={() => playWithLang(hadith.id, hadith.arabic, hadith.urdu, hadith.english, 'en', () => recordTopicRead(hadith))}
                                                    isExplaining={isExplaining}
                                                    onExplain={() => {
                                                        recordTopicRead(hadith);
                                                        setExpandedExplainId(prev => (prev === hadith.id ? null : hadith.id));
                                                    }}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => toggleHadithBookmark({
                                                        id: hadith.id,
                                                        topic: hadith.topic,
                                                        header: hadith.collection,
                                                        hadithNumber: hadith.hadithNumber,
                                                        narrator: hadith.narrator,
                                                        englishSnippet: hadith.english.slice(0, 140),
                                                        arabicSnippet: hadith.arabic,
                                                    })}
                                                    className={`p-2 rounded-full border-2 cursor-pointer ${
                                                        saved ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200'
                                                    }`}
                                                >
                                                    {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                                                </button>
                                            </div>
                                        </div>

                                        <div className="bg-gradient-to-br from-amber-50/70 via-white to-sky-50/50 rounded-3xl p-5 sm:p-6 border-2 border-amber-200/80 space-y-4">
                                            <div className="flex items-center justify-between" dir="rtl">
                                                <span className="font-nastaliq text-base text-emerald-900 bg-emerald-100 px-3 py-0.5 rounded-full">
                                                    حدیث مبارکہ
                                                </span>
                                                <span className="font-nastaliq text-base text-amber-900 bg-amber-100 px-3 py-0.5 rounded-full">
                                                    فضیلت و ثواب
                                                </span>
                                            </div>
                                            <p className="font-arabic text-2xl sm:text-3xl text-slate-900 text-right leading-[2.3]" dir="rtl">
                                                {hadith.arabic}
                                            </p>
                                            <p className="font-nastaliq text-xl sm:text-2xl text-slate-800 text-right border-t border-amber-200/70 pt-3 leading-[2.4]" dir="rtl">
                                                {hadith.urdu}
                                            </p>
                                            <p className="text-sm sm:text-base font-bold text-slate-800 border-t border-slate-200/70 pt-3">
                                                “{hadith.english}”
                                            </p>
                                        </div>

                                        <AnimatePresence>
                                            {isExplaining && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 space-y-1.5">
                                                        <p className="text-xs font-black text-amber-900">
                                                            {isKids ? 'Simple Lesson for Kids' : 'Scholarly Reflection'}
                                                        </p>
                                                        <p className="text-sm font-bold text-slate-700 leading-relaxed">
                                                            {isKids ? hadith.kidsNote : hadith.adultNote}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </article>
                                );
                            })}
                            {filteredTopics.length === 0 && (
                                <div className="bg-white rounded-3xl p-10 text-center border-4 border-white font-bold text-slate-600">
                                    No curated hadiths match that filter. Explored {exploredHadiths.length} items so far.
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {currentSectionMeta && (
                <MasteryQuizModal
                    isOpen={chapterTestOpen}
                    onClose={() => setChapterTestOpen(false)}
                    quizTitle={`${bookMeta.name} · Ch. ${currentSectionMeta.number}`}
                    quizSubtitle={`${currentSectionMeta.title} (#${currentSectionMeta.first}–#${currentSectionMeta.last}) · Pass with 70% (35/50)`}
                    badgeLabel="50-Question Hard Hadith Chapter Exam"
                    passPercent={70}
                    fetchConfig={{
                        cacheKey: `hadith_${activeBook}_ch_${currentSectionMeta.number}_v1`,
                        type: 'hadith_chapter',
                        title: `${bookMeta.name} — Book/Chapter ${currentSectionMeta.number}: ${currentSectionMeta.title}`,
                        subtitle: `Hadith range #${currentSectionMeta.first} to #${currentSectionMeta.last}`,
                        contextSnippet: chapterHadiths
                            .slice(0, 12)
                            .map(h => `#${h.hadithNumber}: ${(h.english || h.urdu || h.arabic).slice(0, 260)}`)
                            .join('\n'),
                        totalCount: 50,
                    }}
                    onComplete={(score, total, passed) => {
                        if (passed) {
                            markHadithChapterPassed(activeBook, currentSectionMeta.number, score, total);
                        }
                    }}
                />
            )}
        </div>
    );
}
