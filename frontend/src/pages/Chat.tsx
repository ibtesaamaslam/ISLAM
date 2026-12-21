import React, { useState, useRef, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
    ArrowLeft, Search, BookOpen, Star, Scale, Play, Square,
    Smile, GraduationCap, Loader2, ShieldAlert
} from 'lucide-react';
import { useAudience } from '../contexts/AudienceContext';
import { useGamification } from '../contexts/GamificationContext';
import { playAiVoiceSequence, stopCurrentAiVoice, VoicePlaybackController } from '../utils/aiVoice';

interface StructuredAnswer {
    topic: string;
    summary: string;
    urduSummary?: string;
    quranRef: {
        surah: string;
        ayah: string;
        arabic: string;
        english: string;
        urdu: string;
    };
    hadithRefs: {
        collection: string;
        number: string;
        narrator: string;
        grading: string;
        arabic: string;
        english: string;
        urdu: string;
    }[];
    fiqhPerspective: {
        overview: string;
        schoolNotes: string;
    };
    disclaimer: string;
}

const SUGGESTED_TOPICS = [
    'Patience in hardship',
    'Honesty in career & business',
    'Music & halal entertainment',
    'Mental health & anxiety',
    'Social media & gossip',
    'Respecting parents',
    'Marriage & boundaries',
    'Halal investing & riba',
];

export default function Chat() {
    const [searchParams] = useSearchParams();
    const { audience, setAudience, isKids } = useAudience();
    const { incrementAskTopicCount } = useGamification();

    const [query, setQuery] = useState(searchParams.get('q') || '');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [result, setResult] = useState<StructuredAnswer | null>(null);
    const [langView, setLangView] = useState<'both' | 'en' | 'ur'>('both');
    const [playingKey, setPlayingKey] = useState<string | null>(null);
    const [playingLang, setPlayingLang] = useState<'ur' | 'en' | null>(null);
    const activeVoiceRef = useRef<VoicePlaybackController | null>(null);
    const playSessionRef = useRef(0);

    const stopVoice = () => {
        playSessionRef.current += 1;
        if (activeVoiceRef.current) {
            try { activeVoiceRef.current.stop(); } catch {}
            activeVoiceRef.current = null;
        }
        stopCurrentAiVoice();
        setPlayingKey(null);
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

    const handleSearch = async (topicInput?: string) => {
        const text = (topicInput ?? query).trim();
        if (!text || loading) return;
        stopVoice();
        if (topicInput) setQuery(topicInput);
        setLoading(true);
        setError('');
        setResult(null);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text, audience }),
            });
            const data = await res.json();
            if (!res.ok || !data?.structured) {
                throw new Error(data?.error || 'Could not load references.');
            }
            setResult(data.structured as StructuredAnswer);
            incrementAskTopicCount();
        } catch (err: any) {
            setError(err?.message || 'Unable to fetch grounded references right now.');
        } finally {
            setLoading(false);
        }
    };

    const handlePlaySequence = async (key: string, mode: 'ur' | 'en', arabic?: string, urdu?: string, english?: string) => {
        if (playingKey === key && playingLang === mode) {
            stopVoice();
            return;
        }
        stopVoice();
        const session = playSessionRef.current;
        setPlayingKey(key);
        setPlayingLang(mode);
        window.setTimeout(() => {
            document.getElementById(`chat-card-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 60);
        const segments: Array<{ text: string; lang: string }> = [];
        if (arabic) segments.push({ text: arabic, lang: 'ar-SA' });
        if (mode === 'ur' && urdu) {
            segments.push({ text: 'اردو ترجمہ: ' + urdu, lang: 'ur-PK' });
        } else if (mode === 'en' && english) {
            segments.push({ text: english, lang: 'en-GB' });
        } else if (urdu) {
            segments.push({ text: 'اردو ترجمہ: ' + urdu, lang: 'ur-PK' });
        } else if (english) {
            segments.push({ text: english, lang: 'en-GB' });
        }
        try {
            const ctrl = playAiVoiceSequence(segments);
            activeVoiceRef.current = ctrl;
            await ctrl.promise;
        } finally {
            if (playSessionRef.current === session) {
                setPlayingKey(null);
                setPlayingLang(null);
                activeVoiceRef.current = null;
            }
        }
    };

    return (
        <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 font-sans pb-36 pt-6 px-4 sm:px-6 lg:px-10">
            <div className="max-w-5xl mx-auto space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-4 border-white shadow-[0_4px_0_rgba(0,0,0,0.08)] font-black text-slate-800 text-sm"
                    >
                        <ArrowLeft size={16} /> Home
                    </Link>

                    <div className="inline-flex rounded-full bg-white p-1 border-2 border-white shadow-sm">
                        <button
                            type="button"
                            onClick={() => setAudience('kids')}
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black cursor-pointer ${
                                isKids ? 'bg-amber-400 text-slate-900' : 'text-slate-600'
                            }`}
                        >
                            <Smile size={13} /> Kids
                        </button>
                        <button
                            type="button"
                            onClick={() => setAudience('adults')}
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black cursor-pointer ${
                                !isKids ? 'bg-emerald-600 text-white' : 'text-slate-600'
                            }`}
                        >
                            <GraduationCap size={13} /> Adults
                        </button>
                    </div>
                </div>

                <header className="bg-white/95 rounded-[2.5rem] p-6 sm:p-8 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.08)]">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-sky-100 text-sky-900 font-black text-xs uppercase tracking-wider mb-2">
                        Grounded in Quran, Hadith &amp; Fiqh
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-black text-slate-900">Ask by Topic</h1>
                    <p className="text-sm sm:text-base font-bold text-slate-600 mt-1">
                        Ask about any life topic — social life, career, music, mental health, marriage, or worship — to receive 3–4 authentic references with a scholar note.
                    </p>
                </header>

                <form
                    onSubmit={(e) => { e.preventDefault(); handleSearch(); }}
                    className="bg-white rounded-3xl p-5 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-4"
                >
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search size={17} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="e.g. Honesty in business, music, anxiety, parents..."
                                className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm focus:outline-none focus:border-sky-500"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading || !query.trim()}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-sky-500 text-white font-black text-sm shadow-[0_4px_0_#0284c7] disabled:opacity-50 cursor-pointer"
                        >
                            {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
                            <span>{loading ? 'Researching...' : 'Search'}</span>
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {SUGGESTED_TOPICS.map(t => (
                            <button
                                key={t}
                                type="button"
                                onClick={() => handleSearch(t)}
                                className="px-3 py-1 rounded-full bg-sky-50 border-2 border-sky-100 text-xs font-black text-sky-900 hover:bg-sky-100 cursor-pointer"
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </form>

                {error && <div className="bg-rose-50 border-2 border-rose-200 text-rose-800 rounded-2xl p-4 font-bold text-sm">{error}</div>}
                {loading && (
                    <div className="bg-white rounded-3xl p-10 border-4 border-white text-center space-y-2 shadow-md">
                        <Loader2 size={28} className="mx-auto animate-spin text-sky-600" />
                        <p className="font-black text-slate-700">Gathering verified Quran, Hadith &amp; Fiqh references...</p>
                    </div>
                )}

                {result && !loading && (
                    <div className="space-y-5">
                        <section
                            id="chat-card-sum"
                            className={`bg-white rounded-[2rem] p-6 border-4 transition-all duration-300 shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-4 ${
                                playingKey === 'sum' ? 'border-sky-500 ring-4 ring-sky-300 shadow-[0_0_24px_rgba(14,165,233,0.38)]' : 'border-white'
                            }`}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
                                <h2 className="text-2xl font-black text-slate-900">{result.topic}</h2>
                                <div className="flex items-center gap-2 flex-wrap">
                                    <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-xs font-black">
                                        {(['both', 'en', 'ur'] as const).map(m => (
                                            <button key={m} type="button" onClick={() => setLangView(m)} className={`px-2.5 py-1 rounded-full cursor-pointer ${langView === m ? 'bg-sky-600 text-white' : 'text-slate-600'}`}>
                                                {m.toUpperCase()}
                                            </button>
                                        ))}
                                    </div>
                                    {result.urduSummary && (
                                        <button
                                            type="button"
                                            onClick={() => handlePlaySequence('sum', 'ur', undefined, result.urduSummary, result.summary)}
                                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-black text-xs cursor-pointer ${playingKey === 'sum' && playingLang === 'ur' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-emerald-50 border-emerald-300 text-emerald-900'}`}
                                        >
                                            {playingKey === 'sum' && playingLang === 'ur' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />} Play Urdu
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => handlePlaySequence('sum', 'en', undefined, result.urduSummary, result.summary)}
                                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-black text-xs cursor-pointer ${playingKey === 'sum' && playingLang === 'en' ? 'bg-sky-600 text-white border-sky-700' : 'bg-sky-50 border-sky-300 text-sky-900'}`}
                                    >
                                        {playingKey === 'sum' && playingLang === 'en' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />} Play English
                                    </button>
                                </div>
                            </div>
                            {langView !== 'ur' && <p className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed">{result.summary}</p>}
                            {langView !== 'en' && result.urduSummary && (
                                <p className="font-nastaliq text-xl text-slate-800 text-right border-t-2 border-slate-100 pt-3 leading-[2.4]" dir="rtl">{result.urduSummary}</p>
                            )}
                        </section>

                        {result.quranRef && (
                            <article
                                id="chat-card-q"
                                className={`bg-white rounded-[2rem] p-6 border-4 transition-all duration-300 shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-3 ${
                                    playingKey === 'q' ? 'border-emerald-500 ring-4 ring-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.38)]' : 'border-white'
                                }`}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-slate-100">
                                    <span className="inline-flex items-center gap-2 text-xs font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                                        <BookOpen size={14} /> {result.quranRef.surah}:{result.quranRef.ayah}
                                    </span>
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                        {result.quranRef.urdu && (
                                            <button
                                                type="button"
                                                onClick={() => handlePlaySequence('q', 'ur', result.quranRef.arabic, result.quranRef.urdu, result.quranRef.english)}
                                                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-black text-xs cursor-pointer ${playingKey === 'q' && playingLang === 'ur' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-emerald-50 border-emerald-300 text-emerald-900'}`}
                                            >
                                                {playingKey === 'q' && playingLang === 'ur' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />} Play Urdu
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => handlePlaySequence('q', 'en', result.quranRef.arabic, result.quranRef.urdu, result.quranRef.english)}
                                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-black text-xs cursor-pointer ${playingKey === 'q' && playingLang === 'en' ? 'bg-sky-600 text-white border-sky-700' : 'bg-sky-50 border-sky-300 text-sky-900'}`}
                                        >
                                            {playingKey === 'q' && playingLang === 'en' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />} Play English
                                        </button>
                                    </div>
                                </div>
                                <p className="font-arabic text-2xl sm:text-3xl text-slate-900 text-right leading-[2.3]" dir="rtl">{result.quranRef.arabic}</p>
                                {langView !== 'en' && <p className="font-nastaliq text-xl text-slate-800 text-right leading-[2.4]" dir="rtl">{result.quranRef.urdu}</p>}
                                {langView !== 'ur' && <p className="text-sm font-bold text-slate-700 italic">“{result.quranRef.english}”</p>}
                            </article>
                        )}

                        {(result.hadithRefs || []).map((h, idx) => (
                            <article
                                id={`chat-card-h-${idx}`}
                                key={idx}
                                className={`bg-white rounded-[2rem] p-6 border-4 transition-all duration-300 shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-3 ${
                                    playingKey === `h-${idx}` ? 'border-amber-500 ring-4 ring-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.38)]' : 'border-white'
                                }`}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-slate-100">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-nastaliq text-base text-emerald-900 bg-emerald-100 px-3 py-0.5 rounded-full" dir="rtl">حدیث مبارکہ</span>
                                        <span className="inline-flex items-center gap-1 text-xs font-black text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
                                            <Star size={12} /> {h.collection} #{h.number} ({h.grading})
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                        {h.urdu && (
                                            <button
                                                type="button"
                                                onClick={() => handlePlaySequence(`h-${idx}`, 'ur', h.arabic, h.urdu, h.english)}
                                                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-black text-xs cursor-pointer ${playingKey === `h-${idx}` && playingLang === 'ur' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-emerald-50 border-emerald-300 text-emerald-900'}`}
                                            >
                                                {playingKey === `h-${idx}` && playingLang === 'ur' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />} Play Urdu
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => handlePlaySequence(`h-${idx}`, 'en', h.arabic, h.urdu, h.english)}
                                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-black text-xs cursor-pointer ${playingKey === `h-${idx}` && playingLang === 'en' ? 'bg-sky-600 text-white border-sky-700' : 'bg-sky-50 border-sky-300 text-sky-900'}`}
                                        >
                                            {playingKey === `h-${idx}` && playingLang === 'en' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />} Play English
                                        </button>
                                    </div>
                                </div>
                                {h.arabic && <p className="font-arabic text-2xl text-slate-900 text-right leading-[2.3]" dir="rtl">{h.arabic}</p>}
                                {langView !== 'en' && h.urdu && <p className="font-nastaliq text-xl text-slate-800 text-right leading-[2.4]" dir="rtl">{h.urdu}</p>}
                                {langView !== 'ur' && <p className="text-sm font-bold text-slate-700 italic">“{h.english}”</p>}
                            </article>
                        ))}

                        {result.fiqhPerspective && (
                            <article className="bg-white rounded-[2rem] p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-2">
                                <p className="text-xs font-black text-purple-800 flex items-center gap-1.5"><Scale size={15} /> Fiqh Perspective</p>
                                <p className="text-sm font-bold text-slate-700">{result.fiqhPerspective.overview}</p>
                                <p className="text-xs font-bold text-slate-600 bg-purple-50 p-3 rounded-xl border border-purple-200">{result.fiqhPerspective.schoolNotes}</p>
                            </article>
                        )}

                        <div className="flex items-center gap-2 bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 text-xs font-bold text-amber-950">
                            <ShieldAlert size={16} className="shrink-0" />
                            <p>{result.disclaimer}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
