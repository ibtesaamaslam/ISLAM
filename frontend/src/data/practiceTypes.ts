import type { PracticeDiagramKey } from '../components/PracticeStepDiagram';

export type PracticeCategory =
  | 'All'
  | 'Purification (Taharah)'
  | 'Prayer (Salah)'
  | 'Fasting, Charity & Pilgrimage'
  | 'Daily Life & Muslim Conduct';

export interface PracticeStep {
  stepNumber: number;
  heading: string;
  headingUr: string;
  /** Always shown FIRST in its own dedicated Urdu box */
  instructionUr: string;
  /** Always shown SECOND in its own dedicated English box */
  instructionEn: string;
  arabic?: string;
  transliteration?: string;
  translationUr?: string;
  translationEn?: string;
  diagramKey?: PracticeDiagramKey;
  reference?: string;
}

export interface PracticeRakahRow {
  prayer: string;
  prayerUr: string;
  timing: string;
  sunnahBefore: string;
  fard: string;
  sunnahAfter: string;
  witr?: string;
  nafl: string;
}

export interface PracticeGuide {
  id: string;
  title: string;
  titleUr: string;
  arabicTitle: string;
  category: Exclude<PracticeCategory, 'All'>;
  accentColor: string;
  cardBg: string;
  badgeClass: string;
  diagramKey: PracticeDiagramKey;
  estimatedTime: string;
  summaryUr: string;
  summaryEn: string;
  steps: PracticeStep[];
  rakahTable?: PracticeRakahRow[];
  rakahTableNote?: string;
  commonMistakes: string[];
  conditions: string[];
  invalidators: string[];
  fiqhDifferences: {
    hanafi: string;
    maliki: string;
    shafii: string;
    hanbali: string;
  };
  references: string[];
  checklist: string[];
}

export const PRACTICE_CATEGORIES: PracticeCategory[] = [
  'All',
  'Purification (Taharah)',
  'Prayer (Salah)',
  'Fasting, Charity & Pilgrimage',
  'Daily Life & Muslim Conduct',
];
