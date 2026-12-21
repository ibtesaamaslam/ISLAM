import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookOpen, Star, Trash2, ArrowLeft, Plus, Play, Square, Clock, Search, GraduationCap, Heart, ArrowRight } from 'lucide-react';
import { useGamification } from '../../contexts/GamificationContext';
import surahListData from '../../data/surahList.json';
import { hadithLibrary } from '../../data/hadithLibrary';
import { playAiVoiceSequence, stopCurrentAiVoice, VoicePlaybackController } from '../../utils/aiVoice';

interface FetchedAyah {
    ref: string;
    surahName: string;
    arabic: string;
    english: string;
    urdu: string;
}

export default function BookmarksPage() {
    const {
        quranBookmarks,
        surahBookmarks,
        toggleQuranBookmark,
        toggleSurahBookmark,
        hadithBookmarks,
        toggleHadithBookmark,
        lastReadHadith,
        lastReadQuran,
        lastReadLearn,
        lastReadDua,
    } = useGamification();

    const [activeTab, setActiveTab] = useState<'ayahs' | 'surahs' | 'hadiths'>('ayahs');
    const [surahSearch, setSurahSearch] = useState('');
    const [newAyahSurah, setNewAyahSurah] = useState('2');
    const [newAyahNum, setNewAyahNum] = useState('255');
    const [ayahError, setAyahError] = useState('');
    const [ayahDetails, setAyahDetails] = useState<Record<string, FetchedAyah>>({});
    const [playingKey, setPlayingKey] = useState<string | null>(null);
    const [playingLang, setPlayingLang] = useState<'ur' | 'en' | null>(null);
    const activeVoiceRef = useRef<VoicePlaybackController | null>(null);
    const playSessionRef = useRef(0);

    const stopVoice = () => {
        playSessionRef.current += 1;
        if (activeVoiceRef.current) { try { activeVoiceRef.current.stop(); } catch {} activeVoiceRef.current = null; }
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

    useEffect(() => {
        const missing = quranBookmarks.filter(ref => /^\d+:\d+$/.test(ref) && !ayahDetails[ref]);
        if (missing.length === 0) return;
        let cancelled = false;
        Promise.all(
            missing.map(async ref => {
                try {
                    const res = await fetch(`https://api.alquran.cloud/v1/ayah/${ref}/editions/quran-uthmani,en.sahih,ur.jalandhry`);
                    const data = await res.json();
                    if (data?.data?.length >= 3) {
                        return { ref, surahName: data.data[0].surah.englishName, arabic: data.data[0].text, english: data.data[1].text, urdu: data.data[2].text };
                    }
                } catch {}
                return null;
            })
        ).then(results => {
            if (cancelled) return;
            const next: Record<string, FetchedAyah> = {};
            results.forEach(item => { if (item) next[item.ref] = item; });
            if (Object.keys(next).length > 0) setAyahDetails(prev => ({ ...prev, ...next }));
        });
        return () => { cancelled = true; };
    }, [quranBookmarks]);

    const handlePlayWithLang = async (key: string, mode: 'ur' | 'en', arabic?: string, urdu?: string, english?: string) => {
        if (playingKey === key && playingLang === mode) { stopVoice(); return; }
        stopVoice();
        const session = playSessionRef.current;
        setPlayingKey(key);
        setPlayingLang(mode);
        window.setTimeout(() => {
            document.getElementById(`bookmark-card-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 60);
        const segments: Array<{ text: string; lang: string }> = [];
        if (arabic) segments.push({ text: arabic, lang: 'ar-SA' });
        if (mode === 'ur' && urdu) {
            segments.push({ text: 'اردو ترجمہ: ' + urdu, lang: 'ur-PK' });
        } else if (mode === 'en' && english) {
            segments.push({ text: 'English translation: ' + english, lang: 'en-GB' });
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

    const filteredSurahs = surahListData.filter(s => {
        const q = surahSearch.trim().toLowerCase();
        return !q || s.englishName.toLowerCase().includes(q) || s.name.includes(surahSearch.trim()) || String(s.number).includes(q);
    });

    return (
        <div className="min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-sky-300 font-sans pb-36 pt-6 px-4 sm:px-6 lg:px-10">
            <div className="max-w-5xl mx-auto space-y-6">
                <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-4 border-white shadow-[0_4px_0_rgba(0,0,0,0.08)] font-black text-slate-800 text-sm">
                    <ArrowLeft size={16} /> Home
                </Link>

                <header className="bg-white/95 rounded-[2.5rem] p-6 sm:p-8 border-4 border-white shadow-[0_10px_0_rgba(0,0,0,0.08)]">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 font-black text-xs uppercase mb-2">
                        Personal Library
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-black text-slate-900">Saved Bookmarks</h1>
                    <p className="text-sm sm:text-base font-bold text-slate-600 mt-1">
                        Quickly revisit your favorite Surahs, Ayahs, and Hadiths from all 4 complete books.
                    </p>
                </header>

                {(lastReadQuran || lastReadHadith || lastReadLearn || lastReadDua) && (
                    <section className="space-y-3">
                        <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 bg-white/80 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-white shadow-sm">
                            <Clock size={14} className="text-sky-600" /> Recent Reading (Resume Where You Left Off)
                        </h2>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {lastReadQuran && (
                                <Link to="/quran?resume=1" className="bg-emerald-50 hover:bg-emerald-100/80 transition-colors rounded-3xl p-4 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-black uppercase text-emerald-800 flex items-center gap-1.5">
                                            <BookOpen size={13} /> Quran · {lastReadQuran.surahName} ({lastReadQuran.ayah === 0 ? 'Bismillah' : `Ayah ${lastReadQuran.ayah}`})
                                        </p>
                                        <p className="text-sm font-black text-slate-800 truncate mt-0.5">
                                            {lastReadQuran.arabicName || `Surah ${lastReadQuran.surah}`}
                                        </p>
                                    </div>
                                    <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-600 text-white font-black text-xs">
                                        Resume <ArrowRight size={13} />
                                    </span>
                                </Link>
                            )}
                            {lastReadHadith && (
                                <Link to="/hadith?resume=1" className="bg-amber-50 hover:bg-amber-100/80 transition-colors rounded-3xl p-4 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-black uppercase text-amber-800 flex items-center gap-1.5">
                                            <Star size={13} /> Hadith · {lastReadHadith.header} #{lastReadHadith.hadithNumber}
                                        </p>
                                        <p className="text-sm font-bold text-slate-800 truncate mt-0.5">“{lastReadHadith.englishSnippet}”</p>
                                    </div>
                                    <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-500 text-white font-black text-xs">
                                        Resume <ArrowRight size={13} />
                                    </span>
                                </Link>
                            )}
                            {lastReadLearn && (
                                <Link to={`/learn?tab=${lastReadLearn.tab}&resume=${encodeURIComponent(lastReadLearn.id)}`} className="bg-purple-50 hover:bg-purple-100/80 transition-colors rounded-3xl p-4 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-black uppercase text-purple-800 flex items-center gap-1.5">
                                            <GraduationCap size={13} /> Learn · {lastReadLearn.sectionLabel}
                                        </p>
                                        <p className="text-sm font-bold text-slate-800 truncate mt-0.5">{lastReadLearn.title}</p>
                                    </div>
                                    <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-purple-600 text-white font-black text-xs">
                                        Resume <ArrowRight size={13} />
                                    </span>
                                </Link>
                            )}
                            {lastReadDua && (
                                <Link to={`/duas?resume=${encodeURIComponent(lastReadDua.id)}`} className="bg-rose-50 hover:bg-rose-100/80 transition-colors rounded-3xl p-4 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-black uppercase text-rose-800 flex items-center gap-1.5">
                                            <Heart size={13} /> Daily Dua · {lastReadDua.category}
                                        </p>
                                        <p className="text-sm font-bold text-slate-800 truncate mt-0.5">{lastReadDua.title}</p>
                                    </div>
                                    <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-500 text-white font-black text-xs">
                                        Resume <ArrowRight size={13} />
                                    </span>
                                </Link>
                            )}
                        </div>
                    </section>
                )}

                <div className="flex flex-wrap gap-2">
                    {[
                        { id: 'ayahs', label: `Ayahs (${quranBookmarks.length})` },
                        { id: 'surahs', label: `Surahs (${surahBookmarks.length})` },
                        { id: 'hadiths', label: `Hadiths (${hadithBookmarks.length})` },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`px-5 py-2.5 rounded-full font-black text-xs sm:text-sm border-2 cursor-pointer ${
                                activeTab === tab.id ? 'bg-rose-500 text-white border-rose-300' : 'bg-white text-slate-700 border-white'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {activeTab === 'ayahs' && (
                    <div className="space-y-4">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const s = Number(newAyahSurah);
                                const a = Number(newAyahNum);
                                const meta = surahListData.find(x => x.number === s);
                                if (!meta || a < 1 || a > meta.numberOfAyahs) {
                                    setAyahError(`Choose an ayah between 1 and ${meta?.numberOfAyahs || 286}.`);
                                    return;
                                }
                                setAyahError('');
                                const ref = `${s}:${a}`;
                                if (!quranBookmarks.includes(ref)) toggleQuranBookmark(ref);
                            }}
                            className="bg-white rounded-3xl p-5 border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.08)] flex flex-col sm:flex-row gap-3"
                        >
                            <select value={newAyahSurah} onChange={e => setNewAyahSurah(e.target.value)} className="flex-1 px-3 py-2 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm">
                                {surahListData.map(s => <option key={s.number} value={s.number}>{s.number}. {s.englishName}</option>)}
                            </select>
                            <input type="number" min={1} value={newAyahNum} onChange={e => setNewAyahNum(e.target.value)} className="w-full sm:w-28 px-3 py-2 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-sm" />
                            <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-2xl bg-emerald-600 text-white font-black text-xs shadow-[0_3px_0_#065f46] cursor-pointer">
                                <Plus size={14} /> Save Ayah
                            </button>
                        </form>
                        {ayahError && <p className="text-xs font-bold text-rose-800 bg-rose-50 px-3 py-2 rounded-xl">{ayahError}</p>}

                        {quranBookmarks.map(ref => {
                            const d = ayahDetails[ref];
                            const playing = playingKey === `a-${ref}`;
                            return (
                                <article
                                    id={`bookmark-card-a-${ref}`}
                                    key={ref}
                                    className={`bg-white rounded-[2rem] p-6 border-4 transition-all duration-300 shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-3 ${
                                        playing ? 'border-emerald-500 ring-4 ring-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.38)]' : 'border-white'
                                    }`}
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-slate-100">
                                        <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                                            <BookOpen size={13} /> {d ? `${d.surahName} (${ref})` : `Quran ${ref}`}
                                        </span>
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            {d && (
                                                <>
                                                    <button type="button" onClick={() => handlePlayWithLang(`a-${ref}`, 'ur', d.arabic, d.urdu, d.english)} className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-black text-xs cursor-pointer ${playing && playingLang === 'ur' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-emerald-50 border-emerald-300 text-emerald-900'}`}>
                                                        {playing && playingLang === 'ur' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />} Play Urdu
                                                    </button>
                                                    <button type="button" onClick={() => handlePlayWithLang(`a-${ref}`, 'en', d.arabic, d.urdu, d.english)} className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-black text-xs cursor-pointer ${playing && playingLang === 'en' ? 'bg-sky-600 text-white border-sky-700' : 'bg-sky-50 border-sky-300 text-sky-900'}`}>
                                                        {playing && playingLang === 'en' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />} Play English
                                                    </button>
                                                </>
                                            )}
                                            <button type="button" onClick={() => toggleQuranBookmark(ref)} className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer"><Trash2 size={16} /></button>
                                        </div>
                                    </div>
                                    {d && (
                                        <>
                                            <p className="font-arabic text-2xl text-slate-900 text-right leading-[2.3]" dir="rtl">{d.arabic}</p>
                                            <p className="font-nastaliq text-xl text-slate-800 text-right leading-[2.4]" dir="rtl">{d.urdu}</p>
                                            <p className="text-sm font-bold text-slate-700">{d.english}</p>
                                        </>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                )}

                {activeTab === 'surahs' && (
                    <div className="bg-white rounded-[2rem] p-6 border-4 border-white shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-4">
                        <div className="relative max-w-sm">
                            <Search size={14} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input value={surahSearch} onChange={e => setSurahSearch(e.target.value)} placeholder="Search Surah..." className="w-full pl-9 pr-3 py-2 rounded-2xl border-2 border-slate-200 bg-slate-50 font-bold text-xs" />
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-96 overflow-y-auto">
                            {filteredSurahs.map(s => {
                                const saved = surahBookmarks.includes(s.number);
                                return (
                                    <button key={s.number} type="button" onClick={() => toggleSurahBookmark(s.number)} className={`p-3 rounded-2xl border-2 text-left cursor-pointer ${saved ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-slate-200'}`}>
                                        <div className="flex justify-between text-xs font-black">
                                            <span>{s.number}</span>
                                            <Bookmark size={14} className={saved ? 'fill-emerald-600 text-emerald-600' : 'text-slate-300'} />
                                        </div>
                                        <p className="font-black text-sm text-slate-900 truncate mt-1">{s.englishName}</p>
                                        <p className="font-arabic text-base text-emerald-700 text-right">{s.name}</p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {activeTab === 'hadiths' && (
                    <div className="space-y-4">
                        {hadithBookmarks.map(item => {
                            const full = hadithLibrary.find(h => h.id === item.id);
                            const playing = playingKey === `h-${item.id}`;
                            return (
                                <article
                                    id={`bookmark-card-h-${item.id}`}
                                    key={item.id}
                                    className={`bg-white rounded-[2rem] p-6 border-4 transition-all duration-300 shadow-[0_8px_0_rgba(0,0,0,0.08)] space-y-3 ${
                                        playing ? 'border-amber-500 ring-4 ring-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.38)]' : 'border-white'
                                    }`}
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-slate-100">
                                        <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
                                            <Star size={12} /> {item.header} #{item.hadithNumber} · {item.topic}
                                        </span>
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            {full?.urdu && (
                                                <button type="button" onClick={() => handlePlayWithLang(`h-${item.id}`, 'ur', full?.arabic || item.arabicSnippet, full?.urdu, full?.english || item.englishSnippet)} className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-black text-xs cursor-pointer ${playing && playingLang === 'ur' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-emerald-50 border-emerald-300 text-emerald-900'}`}>
                                                    {playing && playingLang === 'ur' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />} Play Urdu
                                                </button>
                                            )}
                                            <button type="button" onClick={() => handlePlayWithLang(`h-${item.id}`, 'en', full?.arabic || item.arabicSnippet, full?.urdu, full?.english || item.englishSnippet)} className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 font-black text-xs cursor-pointer ${playing && playingLang === 'en' ? 'bg-sky-600 text-white border-sky-700' : 'bg-sky-50 border-sky-300 text-sky-900'}`}>
                                                {playing && playingLang === 'en' ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />} Play English
                                            </button>
                                            <button type="button" onClick={() => toggleHadithBookmark(item)} className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer"><Trash2 size={16} /></button>
                                        </div>
                                    </div>
                                    {(full?.arabic || item.arabicSnippet) && <p className="font-arabic text-2xl text-slate-900 text-right leading-[2.3]" dir="rtl">{full?.arabic || item.arabicSnippet}</p>}
                                    {full?.urdu && <p className="font-nastaliq text-xl text-slate-800 text-right leading-[2.4]" dir="rtl">{full.urdu}</p>}
                                    <p className="text-sm font-bold text-slate-700">“{full?.english || item.englishSnippet}”</p>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
