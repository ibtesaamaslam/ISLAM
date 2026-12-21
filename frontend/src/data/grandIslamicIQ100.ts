import type { MasteryQuestion } from '../components/MasteryQuizModal';
import { GRAND_IQ_PART_1 } from './grandIslamicIQPart1';
import { GRAND_IQ_PART_2 } from './grandIslamicIQPart2';

export const GRAND_ISLAMIC_IQ_100: MasteryQuestion[] = [
    ...GRAND_IQ_PART_1,
    ...GRAND_IQ_PART_2,
];

export const GRAND_IQ_CATEGORIES = [
    'All',
    'Quran',
    'Hadith',
    'Seerah',
    'Fiqh',
    'Prophets',
    'Caliphs & History',
] as const;
