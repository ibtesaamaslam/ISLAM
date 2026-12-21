import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { achievements as allAchievements, Achievement } from '../data/achievements';
import { calculateLevelFromPoints, getLevelProgressMetrics, LevelProgressMetrics } from '../utils/levelScaling';

export interface SavedHadithRef {
    id: string;
    topic: string;
    header: string;
    hadithNumber: string;
    narrator: string;
    englishSnippet: string;
    arabicSnippet?: string;
    timestamp: number;
}

export interface SavedQuranRef {
    surah: number;
    ayah: number;
    surahName: string;
    arabicName?: string;
    audioMode?: 'arabic_only' | 'urdu_only' | 'arabic_urdu' | 'full';
    currentTime?: number;
    timestamp: number;
}

export interface SavedLearnRef {
    id: string;
    tab: 'seerah' | 'fiqh' | 'morals' | 'sunnah';
    title: string;
    sectionLabel: string;
    eraId?: string;
    snippet?: string;
    timestamp: number;
}

export interface SavedDuaRef {
    id: string;
    category: string;
    title: string;
    snippet?: string;
    timestamp: number;
}

export interface QuizScoreRecord {
    moduleId: string;
    bestScore: number;
    total: number;
    completedAt: number;
}

interface GamificationState {
    points: number;
    level: number;
    streak: number;
    levelProgress: LevelProgressMetrics;
    unlockedAchievements: string[];
    addPoints: (amount: number) => void;
    unlockAchievement: (id: string) => void;
    achievements: Achievement[];
    notification: Achievement | null;
    clearNotification: () => void;

    // Global Progress Tracking
    exploredSurahs: number[];
    exploredHadiths: string[];
    markSurahExplored: (surahNumber: number) => void;
    markHadithExplored: (hadithKey: string) => void;
    surahProgressPercent: number;
    hadithProgressPercent: number;
    overallProgressPercent: number;
    totalSurahs: number;
    targetHadiths: number;

    // Bookmarking System (Surahs, Ayahs synced with quran_bookmarks, and Hadiths)
    quranBookmarks: string[]; // "surah:ayah"
    surahBookmarks: number[]; // surah numbers
    toggleQuranBookmark: (ref: string) => void;
    toggleSurahBookmark: (surahNumber: number) => void;
    hadithBookmarks: SavedHadithRef[];
    toggleHadithBookmark: (item: Omit<SavedHadithRef, 'timestamp'>) => void;
    isHadithBookmarked: (id: string) => boolean;
    lastReadHadith: SavedHadithRef | null;
    setLastReadHadith: (item: Omit<SavedHadithRef, 'timestamp'>) => void;
    lastReadQuran: SavedQuranRef | null;
    setLastReadQuran: (item: Omit<SavedQuranRef, 'timestamp'>) => void;
    lastReadLearn: SavedLearnRef | null;
    setLastReadLearn: (item: Omit<SavedLearnRef, 'timestamp'>) => void;
    lastReadDua: SavedDuaRef | null;
    setLastReadDua: (item: Omit<SavedDuaRef, 'timestamp'>) => void;

    // Mastery Test Tick Tracking & Prophets Progress
    passedSurahTests: number[];
    markSurahTestPassed: (surahNumber: number, score: number, total: number) => void;
    passedHadithChapters: string[]; // "bookSlug:sectionNumber"
    markHadithChapterPassed: (bookSlug: string, sectionNumber: number, score: number, total: number) => void;
    completedProphets: string[];
    markProphetCompleted: (prophetId: string) => void;

    // Islamic IQ & Learning Modules
    completedLessons: string[];
    markLessonCompleted: (lessonId: string) => void;
    quizRecords: Record<string, QuizScoreRecord>;
    recordQuizResult: (moduleId: string, score: number, total: number) => void;
    askTopicCount: number;
    incrementAskTopicCount: () => void;
    islamicIQ: number;
}

const GamificationContext = createContext<GamificationState | undefined>(undefined);

export const useGamification = () => {
    const context = useContext(GamificationContext);
    if (!context) {
        throw new Error('useGamification must be used within a GamificationProvider');
    }
    return context;
};

function safeJsonParse<T>(key: string, fallback: T): T {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        return JSON.parse(raw) as T;
    } catch {
        return fallback;
    }
}

export const GamificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [streak, setStreak] = useState(() => {
        try {
            return parseInt(localStorage.getItem('app_daily_streak') || localStorage.getItem('tasbeeh_streak') || '1', 10) || 1;
        } catch {
            return 1;
        }
    });

    const [points, setPoints] = useState(() => {
        try {
            const saved = localStorage.getItem('islam_app_points');
            return saved ? parseInt(saved, 10) || 0 : 0;
        } catch {
            return 0;
        }
    });

    const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>(() =>
        safeJsonParse<string[]>('unlockedAchievements', [])
    );

    const [exploredSurahs, setExploredSurahs] = useState<number[]>(() => {
        const saved = safeJsonParse<number[] | null>('app_explored_surahs', null);
        if (saved && Array.isArray(saved)) return saved;
        return [];
    });

    const [passedSurahTests, setPassedSurahTests] = useState<number[]>(() =>
        safeJsonParse<number[]>('app_passed_surah_tests', [])
    );

    const [passedHadithChapters, setPassedHadithChapters] = useState<string[]>(() =>
        safeJsonParse<string[]>('app_passed_hadith_chapters', [])
    );

    const [completedProphets, setCompletedProphets] = useState<string[]>(() =>
        safeJsonParse<string[]>('app_completed_prophets', [])
    );

    const [exploredHadiths, setExploredHadiths] = useState<string[]>(() =>
        safeJsonParse<string[]>('app_explored_hadiths', [])
    );

    const [quranBookmarks, setQuranBookmarks] = useState<string[]>(() =>
        safeJsonParse<string[]>('quran_bookmarks', [])
    );

    const [surahBookmarks, setSurahBookmarks] = useState<number[]>(() =>
        safeJsonParse<number[]>('surah_bookmarks', [])
    );

    const [hadithBookmarks, setHadithBookmarks] = useState<SavedHadithRef[]>(() =>
        safeJsonParse<SavedHadithRef[]>('hadith_bookmarks', [])
    );

    const [lastReadHadith, setLastReadHadithState] = useState<SavedHadithRef | null>(() =>
        safeJsonParse<SavedHadithRef | null>('hadith_last_read', null)
    );

    const [lastReadQuran, setLastReadQuranState] = useState<SavedQuranRef | null>(() =>
        safeJsonParse<SavedQuranRef | null>('quran_last_read', null)
    );

    const [lastReadLearn, setLastReadLearnState] = useState<SavedLearnRef | null>(() =>
        safeJsonParse<SavedLearnRef | null>('learn_last_read', null)
    );

    const [lastReadDua, setLastReadDuaState] = useState<SavedDuaRef | null>(() =>
        safeJsonParse<SavedDuaRef | null>('dua_last_read', null)
    );

    const [completedLessons, setCompletedLessons] = useState<string[]>(() =>
        safeJsonParse<string[]>('app_completed_lessons', [])
    );

    const [quizRecords, setQuizRecords] = useState<Record<string, QuizScoreRecord>>(() =>
        safeJsonParse<Record<string, QuizScoreRecord>>('app_quiz_records', {})
    );

    const [askTopicCount, setAskTopicCount] = useState<number>(() => {
        try {
            return parseInt(localStorage.getItem('app_ask_topic_count') || '0', 10) || 0;
        } catch {
            return 0;
        }
    });

    const [notification, setNotification] = useState<Achievement | null>(null);

    const level = calculateLevelFromPoints(points);
    const levelProgress = getLevelProgressMetrics(points);

    const addPoints = useCallback((amount: number) => {
        setPoints(prev => prev + amount);
    }, []);

    const unlockAchievement = useCallback((id: string) => {
        setUnlockedAchievements(prev => {
            if (prev.includes(id)) return prev;
            const achievement = allAchievements.find(a => a.id === id);
            if (achievement) {
                setNotification(achievement);
                setTimeout(() => setNotification(null), 3500);
            }
            return [...prev, id];
        });
    }, []);

    const clearNotification = useCallback(() => setNotification(null), []);

    // Persist states
    useEffect(() => {
        try { localStorage.setItem('islam_app_points', points.toString()); } catch {}
    }, [points]);

    useEffect(() => {
        try { localStorage.setItem('unlockedAchievements', JSON.stringify(unlockedAchievements)); } catch {}
    }, [unlockedAchievements]);

    useEffect(() => {
        try { localStorage.setItem('app_explored_surahs', JSON.stringify(exploredSurahs)); } catch {}
    }, [exploredSurahs]);

    useEffect(() => {
        try { localStorage.setItem('app_explored_hadiths', JSON.stringify(exploredHadiths)); } catch {}
    }, [exploredHadiths]);

    useEffect(() => {
        try { localStorage.setItem('quran_bookmarks', JSON.stringify(quranBookmarks)); } catch {}
    }, [quranBookmarks]);

    useEffect(() => {
        try { localStorage.setItem('surah_bookmarks', JSON.stringify(surahBookmarks)); } catch {}
    }, [surahBookmarks]);

    useEffect(() => {
        try { localStorage.setItem('hadith_bookmarks', JSON.stringify(hadithBookmarks)); } catch {}
    }, [hadithBookmarks]);

    useEffect(() => {
        try {
            if (lastReadHadith) localStorage.setItem('hadith_last_read', JSON.stringify(lastReadHadith));
        } catch {}
    }, [lastReadHadith]);

    useEffect(() => {
        try {
            if (lastReadQuran) localStorage.setItem('quran_last_read', JSON.stringify(lastReadQuran));
        } catch {}
    }, [lastReadQuran]);

    useEffect(() => {
        try {
            if (lastReadLearn) localStorage.setItem('learn_last_read', JSON.stringify(lastReadLearn));
        } catch {}
    }, [lastReadLearn]);

    useEffect(() => {
        try {
            if (lastReadDua) localStorage.setItem('dua_last_read', JSON.stringify(lastReadDua));
        } catch {}
    }, [lastReadDua]);

    useEffect(() => {
        try { localStorage.setItem('app_completed_lessons', JSON.stringify(completedLessons)); } catch {}
    }, [completedLessons]);

    useEffect(() => {
        try { localStorage.setItem('app_passed_surah_tests', JSON.stringify(passedSurahTests)); } catch {}
    }, [passedSurahTests]);

    useEffect(() => {
        try { localStorage.setItem('app_passed_hadith_chapters', JSON.stringify(passedHadithChapters)); } catch {}
    }, [passedHadithChapters]);

    useEffect(() => {
        try { localStorage.setItem('app_completed_prophets', JSON.stringify(completedProphets)); } catch {}
    }, [completedProphets]);

    useEffect(() => {
        try { localStorage.setItem('app_quiz_records', JSON.stringify(quizRecords)); } catch {}
    }, [quizRecords]);

    useEffect(() => {
        try { localStorage.setItem('app_ask_topic_count', askTopicCount.toString()); } catch {}
    }, [askTopicCount]);

    // Sync with quran_last_read & quran_bookmarks when returning from QuranReader
    useEffect(() => {
        const syncQuranStorage = () => {
            const lastRead = safeJsonParse<SavedQuranRef | null>('quran_last_read', null);
            if (lastRead?.surah) {
                setLastReadQuranState(lastRead);
                setExploredSurahs(prev => (prev.includes(lastRead.surah) ? prev : [...prev, lastRead.surah]));
            }
            const extBookmarks = safeJsonParse<string[]>('quran_bookmarks', []);
            setQuranBookmarks(prev => {
                if (prev.length === extBookmarks.length && prev.every((v, i) => v === extBookmarks[i])) return prev;
                return extBookmarks;
            });
        };
        syncQuranStorage();
        window.addEventListener('storage', syncQuranStorage);
        window.addEventListener('focus', syncQuranStorage);
        return () => {
            window.removeEventListener('storage', syncQuranStorage);
            window.removeEventListener('focus', syncQuranStorage);
        };
    }, []);

    // Daily streak tracking
    useEffect(() => {
        try {
            const now = new Date();
            const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

            const lastActiveDate = localStorage.getItem('app_last_active_date') || localStorage.getItem('tasbeeh_last_completed_date');
            if (lastActiveDate !== todayStr) {
                const currentStreak = parseInt(localStorage.getItem('app_daily_streak') || localStorage.getItem('tasbeeh_streak') || '0', 10);
                const newStreak = lastActiveDate === yesterdayStr ? currentStreak + 1 : 1;
                localStorage.setItem('app_daily_streak', newStreak.toString());
                localStorage.setItem('tasbeeh_streak', newStreak.toString());
                localStorage.setItem('app_last_active_date', todayStr);
                localStorage.setItem('tasbeeh_last_completed_date', todayStr);
                setStreak(newStreak);
                addPoints(25);
                if (newStreak >= 3) unlockAchievement('streak_3');
                if (newStreak >= 7) unlockAchievement('streak_7');
            }
        } catch {}
    }, [addPoints, unlockAchievement]);

    const markSurahExplored = useCallback((surahNumber: number) => {
        if (surahNumber >= 1 && surahNumber <= 114) {
            setExploredSurahs(prev => {
                if (prev.includes(surahNumber)) return prev;
                const next = [...prev, surahNumber];
                addPoints(20);
                if (next.length >= 5) unlockAchievement('quran_reader');
                return next;
            });
        }
    }, [addPoints, unlockAchievement]);

    const markHadithExplored = useCallback((hadithKey: string) => {
        if (!hadithKey) return;
        setExploredHadiths(prev => {
            if (prev.includes(hadithKey)) return prev;
            const next = [...prev, hadithKey];
            addPoints(15);
            if (next.length >= 3) unlockAchievement('hadith_hero');
            if (next.length >= 10) unlockAchievement('hadith_explorer_10');
            return next;
        });
    }, [addPoints, unlockAchievement]);

    const toggleQuranBookmark = useCallback((ref: string) => {
        setQuranBookmarks(prev => {
            const exists = prev.includes(ref);
            const next = exists ? prev.filter(x => x !== ref) : [ref, ...prev];
            if (!exists) {
                unlockAchievement('first_step');
                if (next.length >= 3) unlockAchievement('quran_bookmark_keeper');
            }
            return next;
        });
    }, [unlockAchievement]);

    const toggleSurahBookmark = useCallback((surahNumber: number) => {
        setSurahBookmarks(prev => {
            const exists = prev.includes(surahNumber);
            const next = exists ? prev.filter(x => x !== surahNumber) : [surahNumber, ...prev];
            if (!exists) unlockAchievement('quran_bookmark_keeper');
            return next;
        });
    }, [unlockAchievement]);

    const toggleHadithBookmark = useCallback((item: Omit<SavedHadithRef, 'timestamp'>) => {
        setHadithBookmarks(prev => {
            const exists = prev.some(x => x.id === item.id);
            const next = exists
                ? prev.filter(x => x.id !== item.id)
                : [{ ...item, timestamp: Date.now() }, ...prev];
            if (!exists && next.length >= 3) {
                unlockAchievement('hadith_collector');
            }
            return next;
        });
    }, [unlockAchievement]);

    const isHadithBookmarked = useCallback((id: string) => {
        return hadithBookmarks.some(x => x.id === id);
    }, [hadithBookmarks]);

    const setLastReadHadith = useCallback((item: Omit<SavedHadithRef, 'timestamp'>) => {
        setLastReadHadithState({ ...item, timestamp: Date.now() });
    }, []);

    const setLastReadQuran = useCallback((item: Omit<SavedQuranRef, 'timestamp'>) => {
        const next: SavedQuranRef = { ...item, timestamp: Date.now() };
        setLastReadQuranState(next);
        try { localStorage.setItem('quran_last_read', JSON.stringify(next)); } catch {}
        if (item.surah >= 1 && item.surah <= 114) {
            setExploredSurahs(prev => (prev.includes(item.surah) ? prev : [...prev, item.surah]));
        }
    }, []);

    const setLastReadLearn = useCallback((item: Omit<SavedLearnRef, 'timestamp'>) => {
        setLastReadLearnState({ ...item, timestamp: Date.now() });
    }, []);

    const setLastReadDua = useCallback((item: Omit<SavedDuaRef, 'timestamp'>) => {
        setLastReadDuaState({ ...item, timestamp: Date.now() });
    }, []);

    const markLessonCompleted = useCallback((lessonId: string) => {
        setCompletedLessons(prev => {
            if (prev.includes(lessonId)) return prev;
            const next = [...prev, lessonId];
            addPoints(25);
            if (next.length >= 3) unlockAchievement('seerah_learner');
            if (next.length >= 8) unlockAchievement('fiqh_student');
            return next;
        });
    }, [addPoints, unlockAchievement]);

    const recordQuizResult = useCallback((moduleId: string, score: number, total: number) => {
        setQuizRecords(prev => {
            const existing = prev[moduleId];
            const bestScore = existing ? Math.max(existing.bestScore, score) : score;
            return {
                ...prev,
                [moduleId]: { moduleId, bestScore, total, completedAt: Date.now() },
            };
        });
        addPoints(score * 10);
        unlockAchievement('iq_starter');
        if (score >= total && total >= 3) unlockAchievement('iq_master');
    }, [addPoints, unlockAchievement]);

    const markSurahTestPassed = useCallback((surahNumber: number, score: number, total: number) => {
        if (surahNumber >= 1 && surahNumber <= 114) {
            recordQuizResult(`surah-test-${surahNumber}`, score, total);
            setPassedSurahTests(prev => (prev.includes(surahNumber) ? prev : [...prev, surahNumber]));
            setExploredSurahs(prev => (prev.includes(surahNumber) ? prev : [...prev, surahNumber]));
            unlockAchievement('quran_reader');
        }
    }, [recordQuizResult, unlockAchievement]);

    const markHadithChapterPassed = useCallback((bookSlug: string, sectionNumber: number, score: number, total: number) => {
        const key = `${bookSlug}:${sectionNumber}`;
        recordQuizResult(`hadith-ch-test-${key}`, score, total);
        setPassedHadithChapters(prev => (prev.includes(key) ? prev : [...prev, key]));
        unlockAchievement('hadith_hero');
    }, [recordQuizResult, unlockAchievement]);

    const markProphetCompleted = useCallback((prophetId: string) => {
        if (!prophetId) return;
        setCompletedProphets(prev => {
            if (prev.includes(prophetId)) return prev;
            addPoints(30);
            return [...prev, prophetId];
        });
    }, [addPoints]);

    const incrementAskTopicCount = useCallback(() => {
        setAskTopicCount(prev => {
            const next = prev + 1;
            addPoints(15);
            unlockAchievement('ai_friend');
            if (next >= 5) unlockAchievement('topic_researcher');
            return next;
        });
    }, [addPoints, unlockAchievement]);

    const totalSurahs = 114;
    const targetHadiths = 245; // 97 Bukhari + 56 Muslim + 43 Abu Dawood + 49 Tirmidhi chapters
    const surahProgressPercent = Math.min(100, Math.round((passedSurahTests.length / totalSurahs) * 100));
    const hadithProgressPercent = Math.min(100, Math.round((passedHadithChapters.length / targetHadiths) * 100));
    const overallProgressPercent = Math.min(100, Math.round((surahProgressPercent + hadithProgressPercent) / 2));

    // Real, non-random Islamic IQ: strictly earned by taking & passing quizzes (starts at 0!)
    const islamicIQ = Object.values(quizRecords).reduce((sum, r) => {
        if (r.moduleId === 'grand-islamic-iq-100') {
            // Hardest 100-question Grand Exam contributes directly up to 100 IQ
            return sum + r.bestScore;
        }
        const ratio = r.bestScore / Math.max(1, r.total);
        if (r.moduleId.startsWith('surah-test-') || r.moduleId.startsWith('hadith-ch-test-')) {
            // Passing 50-question mastery tests yields strong IQ gain based on accuracy
            return sum + (ratio >= 0.7 ? Math.round(ratio * 10) : Math.round(ratio * 3));
        }
        return sum + Math.round(ratio * 5);
    }, 0);

    return (
        <GamificationContext.Provider
            value={{
                points,
                level,
                streak,
                levelProgress,
                unlockedAchievements,
                addPoints,
                unlockAchievement,
                achievements: allAchievements,
                notification,
                clearNotification,
                exploredSurahs,
                exploredHadiths,
                markSurahExplored,
                markHadithExplored,
                surahProgressPercent,
                hadithProgressPercent,
                overallProgressPercent,
                totalSurahs,
                targetHadiths,
                quranBookmarks,
                surahBookmarks,
                toggleQuranBookmark,
                toggleSurahBookmark,
                hadithBookmarks,
                toggleHadithBookmark,
                isHadithBookmarked,
                lastReadHadith,
                setLastReadHadith,
                lastReadQuran,
                setLastReadQuran,
                lastReadLearn,
                setLastReadLearn,
                lastReadDua,
                setLastReadDua,
                passedSurahTests,
                markSurahTestPassed,
                passedHadithChapters,
                markHadithChapterPassed,
                completedProphets,
                markProphetCompleted,
                completedLessons,
                markLessonCompleted,
                quizRecords,
                recordQuizResult,
                askTopicCount,
                incrementAskTopicCount,
                islamicIQ,
            }}
        >
            {children}
        </GamificationContext.Provider>
    );
};
