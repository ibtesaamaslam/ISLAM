export * from './practiceTypes';
import { PRACTICE_TAHARAH_GUIDES } from './practiceTaharahData';
import { PRACTICE_SALAH_GUIDES } from './practiceSalahData';
import { PRACTICE_PILLARS_GUIDES } from './practicePillarsData';
import { PRACTICE_DAILY_LIFE_GUIDES } from './practiceDailyLifeData';
import type { PracticeGuide } from './practiceTypes';

export const PRACTICE_GUIDES: PracticeGuide[] = [
  ...PRACTICE_TAHARAH_GUIDES,
  ...PRACTICE_SALAH_GUIDES,
  ...PRACTICE_PILLARS_GUIDES,
  ...PRACTICE_DAILY_LIFE_GUIDES,
];
