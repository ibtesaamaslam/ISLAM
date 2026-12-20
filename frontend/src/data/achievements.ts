export interface Achievement {
    id: string;
    title: string;
    description: string;
    category: 'quran' | 'hadith' | 'learning' | 'consistency' | 'inquiry';
    condition: (score: number, topic: string) => boolean;
}

export const achievements: Achievement[] = [
    // Quran
    {
        id: 'first_step',
        title: 'First Verse',
        description: 'Begin your Quran journey by reading or bookmarking your first ayah.',
        category: 'quran',
        condition: () => true,
    },
    {
        id: 'quran_reader',
        title: 'Surah Seeker',
        description: 'Explore 5 or more Surahs from the Holy Quran.',
        category: 'quran',
        condition: () => true,
    },
    {
        id: 'quran_bookmark_keeper',
        title: 'Verse Collector',
        description: 'Bookmark your favorite Surahs or Ayahs for reflection.',
        category: 'quran',
        condition: () => true,
    },
    // Hadith
    {
        id: 'hadith_hero',
        title: 'Hadith Student',
        description: 'Study authentic narrations in the A-to-Z Hadith Library.',
        category: 'hadith',
        condition: () => true,
    },
    {
        id: 'hadith_collector',
        title: 'Sunnah Preserver',
        description: 'Bookmark 3 or more authentic Hadiths to revisit.',
        category: 'hadith',
        condition: () => true,
    },
    {
        id: 'hadith_explorer_10',
        title: 'Hadith Scholar Path',
        description: 'Explore 10 different Hadith life topics.',
        category: 'hadith',
        condition: () => true,
    },
    // Learning & Islamic IQ
    {
        id: 'seerah_learner',
        title: 'Seerah Companion',
        description: 'Study milestones from the life of Prophet Muhammad (ﷺ).',
        category: 'learning',
        condition: () => true,
    },
    {
        id: 'fiqh_student',
        title: 'Fiqh Foundations',
        description: 'Complete practical Fiqh lessons across everyday worship.',
        category: 'learning',
        condition: () => true,
    },
    {
        id: 'akhlaq_guardian',
        title: 'Noble Character',
        description: 'Explore the Morals of Life (Akhlaq) lessons.',
        category: 'learning',
        condition: () => true,
    },
    {
        id: 'sunnah_practitioner',
        title: 'Daily Sunnah',
        description: 'Read guides inside the Way of Life section.',
        category: 'learning',
        condition: () => true,
    },
    {
        id: 'iq_starter',
        title: 'Rising Islamic IQ',
        description: 'Complete your first learning quiz with a passing score.',
        category: 'learning',
        condition: (score) => score >= 1,
    },
    {
        id: 'iq_master',
        title: 'Honored Student',
        description: 'Achieve a perfect score on any Seerah, Fiqh, or Morals quiz.',
        category: 'learning',
        condition: (score) => score >= 5,
    },
    // Consistency
    {
        id: 'streak_3',
        title: 'Steadfast Heart',
        description: 'Maintain 3 consecutive days of Islamic learning.',
        category: 'consistency',
        condition: () => true,
    },
    {
        id: 'streak_7',
        title: 'Weekly Devotion',
        description: 'Return for 7 consecutive days of reflection and study.',
        category: 'consistency',
        condition: () => true,
    },
    // Ask by Topic
    {
        id: 'ai_friend',
        title: 'Sincere Questioner',
        description: 'Ask your first grounded question in Ask by Topic.',
        category: 'inquiry',
        condition: () => true,
    },
    {
        id: 'topic_researcher',
        title: 'Source Verified',
        description: 'Explore 5 topics grounded in Quran, Hadith, and Fiqh.',
        category: 'inquiry',
        condition: () => true,
    },
];
