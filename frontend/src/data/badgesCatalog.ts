export interface GalleryBadge {
    id: string;
    title: string;
    description: string;
    category: 'quran' | 'hadith' | 'learning' | 'consistency' | 'inquiry';
    xpReward: number;
    quote: string;
    progressCurrent: number;
    progressTarget: number;
    unlocked?: boolean;
}

export interface BadgeMetrics {
    streak: number;
    exploredSurahsCount: number;
    exploredHadithsCount: number;
    quranBookmarksCount: number;
    hadithBookmarksCount: number;
    completedLessonsCount: number;
    quizzesCompleted: number;
    askTopicCount: number;
    islamicIQ: number;
}

export const generateFocusedBadges = (metrics: BadgeMetrics): GalleryBadge[] => {
    const {
        streak,
        exploredSurahsCount,
        exploredHadithsCount,
        quranBookmarksCount,
        hadithBookmarksCount,
        completedLessonsCount,
        quizzesCompleted,
        askTopicCount,
        islamicIQ,
    } = metrics;

    return [
        // Consistency
        {
            id: 'streak_1',
            title: 'First Step',
            description: 'Open the platform and begin your daily remembrance.',
            category: 'consistency',
            xpReward: 25,
            quote: 'The most beloved deeds to Allah are those done consistently, even if small. (Sahih al-Bukhari)',
            progressCurrent: Math.min(streak, 1),
            progressTarget: 1,
        },
        {
            id: 'streak_3',
            title: 'Steadfast Heart',
            description: 'Keep a 3-day consecutive learning streak.',
            category: 'consistency',
            xpReward: 50,
            quote: 'Consistency nurtures sincerity in the heart.',
            progressCurrent: Math.min(streak, 3),
            progressTarget: 3,
        },
        {
            id: 'streak_7',
            title: 'Weekly Devotion',
            description: 'Learn something beneficial for 7 consecutive days.',
            category: 'consistency',
            xpReward: 100,
            quote: 'A steady rhythm builds lasting faith and clarity.',
            progressCurrent: Math.min(streak, 7),
            progressTarget: 7,
        },
        {
            id: 'streak_30',
            title: 'Month of Remembrance',
            description: 'Maintain 30 consecutive days of daily study.',
            category: 'consistency',
            xpReward: 300,
            quote: 'Verily, in the remembrance of Allah do hearts find rest. (Quran 13:28)',
            progressCurrent: Math.min(streak, 30),
            progressTarget: 30,
        },

        // Quran
        {
            id: 'quran_first',
            title: 'Quran Beginner',
            description: 'Explore at least 1 Surah of the Holy Quran.',
            category: 'quran',
            xpReward: 25,
            quote: 'The best among you are those who learn the Quran and teach it. (Sahih al-Bukhari)',
            progressCurrent: Math.min(exploredSurahsCount, 1),
            progressTarget: 1,
        },
        {
            id: 'quran_reader',
            title: 'Surah Seeker',
            description: 'Explore 5 Surahs across the Quran.',
            category: 'quran',
            xpReward: 75,
            quote: 'Read the Quran, for it will come as an intercessor for its companions. (Sahih Muslim)',
            progressCurrent: Math.min(exploredSurahsCount, 5),
            progressTarget: 5,
        },
        {
            id: 'quran_20',
            title: 'Dedicated Reciter',
            description: 'Explore 20 Surahs of the Holy Quran.',
            category: 'quran',
            xpReward: 200,
            quote: 'Every letter recited carries tenfold reward.',
            progressCurrent: Math.min(exploredSurahsCount, 20),
            progressTarget: 20,
        },
        {
            id: 'quran_bookmark_keeper',
            title: 'Verse Collector',
            description: 'Bookmark 3 favorite Surahs or Ayahs to revisit.',
            category: 'quran',
            xpReward: 50,
            quote: 'Reflect deeply upon the verses that move your heart.',
            progressCurrent: Math.min(quranBookmarksCount, 3),
            progressTarget: 3,
        },

        // Hadith
        {
            id: 'hadith_hero',
            title: 'Hadith Student',
            description: 'Read authentic narrations across 3 life topics.',
            category: 'hadith',
            xpReward: 50,
            quote: 'May Allah brighten the face of one who hears my words and conveys them. (at-Tirmidhi)',
            progressCurrent: Math.min(exploredHadithsCount, 3),
            progressTarget: 3,
        },
        {
            id: 'hadith_explorer_10',
            title: 'Sunnah Explorer',
            description: 'Study 10 distinct topics in the A-to-Z Hadith Library.',
            category: 'hadith',
            xpReward: 120,
            quote: 'I have left behind two things: the Book of Allah and the Sunnah of His Messenger.',
            progressCurrent: Math.min(exploredHadithsCount, 10),
            progressTarget: 10,
        },
        {
            id: 'hadith_collector',
            title: 'Hadith Archivist',
            description: 'Save 3 authentic Hadiths to your bookmarks.',
            category: 'hadith',
            xpReward: 60,
            quote: 'Preserve authentic prophetic guidance close at hand.',
            progressCurrent: Math.min(hadithBookmarksCount, 3),
            progressTarget: 3,
        },

        // Learning (Seerah, Fiqh, Morals, Way of Life, Quizzes)
        {
            id: 'seerah_learner',
            title: 'Seerah Reader',
            description: 'Complete 3 lessons from Seerah, Fiqh, Morals, or Way of Life.',
            category: 'learning',
            xpReward: 75,
            quote: 'Indeed, in the Messenger of Allah you have an excellent example. (Quran 33:21)',
            progressCurrent: Math.min(completedLessonsCount, 3),
            progressTarget: 3,
        },
        {
            id: 'fiqh_student',
            title: 'Practical Understanding',
            description: 'Complete 8 structured Islamic IQ lessons.',
            category: 'learning',
            xpReward: 150,
            quote: 'When Allah wills good for someone, He grants them deep understanding of the religion. (Bukhari)',
            progressCurrent: Math.min(completedLessonsCount, 8),
            progressTarget: 8,
        },
        {
            id: 'iq_starter',
            title: 'Quiz Challenger',
            description: 'Finish your first Seerah, Fiqh, or Morals quiz.',
            category: 'learning',
            xpReward: 50,
            quote: 'Test your memory to strengthen your certainty.',
            progressCurrent: Math.min(quizzesCompleted, 1),
            progressTarget: 1,
        },
        {
            id: 'iq_scholar',
            title: 'Growing Islamic IQ',
            description: 'Reach an Islamic IQ score of 100 or higher.',
            category: 'learning',
            xpReward: 150,
            quote: 'My Lord, increase me in knowledge. (Quran 20:114)',
            progressCurrent: Math.min(islamicIQ, 100),
            progressTarget: 100,
        },
        {
            id: 'iq_master',
            title: 'Illuminated Mind',
            description: 'Reach an Islamic IQ score of 250 across modules.',
            category: 'learning',
            xpReward: 300,
            quote: 'Beneficial knowledge is a charity that continues to shine.',
            progressCurrent: Math.min(islamicIQ, 250),
            progressTarget: 250,
        },

        // Ask by Topic
        {
            id: 'ai_friend',
            title: 'Sincere Questioner',
            description: 'Research your first question in Ask by Topic.',
            category: 'inquiry',
            xpReward: 40,
            quote: 'Ask the people of knowledge if you do not know. (Quran 16:43)',
            progressCurrent: Math.min(askTopicCount, 1),
            progressTarget: 1,
        },
        {
            id: 'topic_researcher',
            title: 'Evidence Seeker',
            description: 'Research 5 topics grounded in Quran, Hadith, and Fiqh.',
            category: 'inquiry',
            xpReward: 100,
            quote: 'Seek clarity from authentic sources, never mere opinion.',
            progressCurrent: Math.min(askTopicCount, 5),
            progressTarget: 5,
        },
    ];
};
