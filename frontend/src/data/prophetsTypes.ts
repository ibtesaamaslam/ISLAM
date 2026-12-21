export type ProphetCategory =
    | 'All'
    | 'Ulul-Azm'
    | 'Before Ibrahim'
    | 'Family of Ibrahim'
    | 'Arabian Prophets'
    | 'Bani Israil & Kings';

export interface ProphetTimelineStep {
    stepNumber: number;
    heading: string;
    headingUrdu: string;
    eraLabel: string;
    detailEnglish: string;
    detailUrdu: string;
    reference: string;
    quranAyahArabic?: string;
    quranAyahUrdu?: string;
    quranAyahEnglish?: string;
    quranAyahRef?: string;
}

export interface ProphetQuizQuestion {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    reference: string;
}

export interface ProphetStory {
    id: string;
    order: number;
    nameEnglish: string;
    nameArabic: string;
    nameUrdu: string;
    titleEnglish: string;
    titleArabic: string;
    titleUrdu: string;
    isUlulAzm?: boolean;
    categories: Exclude<ProphetCategory, 'All'>[];
    eraApprox: string;
    nation: string;
    region: string;
    lineage: string;
    scriptureOrMiracles: string[];
    quranMentions: string;
    themeColor: string;
    summaryEnglish: string;
    summaryUrdu: string;
    timeline: ProphetTimelineStep[];
    keyLessonsEnglish: string[];
    keyLessonsUrdu: string[];
    primaryReferences: string;
    seerahLink?: boolean;
    quiz: ProphetQuizQuestion[];
}
