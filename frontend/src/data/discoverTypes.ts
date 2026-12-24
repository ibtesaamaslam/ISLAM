export interface DiscoverScriptureRef {
  type: 'Quran' | 'Hadith';
  arabic: string;
  translation: string;
  translationUr?: string;
  reference: string;
  grading?: string;
}

export interface DiscoverScholarlyView {
  label: string;
  perspective: string;
  isSpeculation?: boolean;
}

export type DiscoverCategory =
  | 'All'
  | 'Space & Cosmos'
  | 'Physics & Nature of Reality'
  | 'Earth & Environment'
  | 'Human Body, Medicine & Cures'
  | 'Mind & Psychology'
  | 'Technology & Machines'
  | 'Golden Age & Muslim Scientists'
  | 'Mysteries & Big Questions';

export interface DiscoverModernTopic {
  id: string;
  title: string;
  titleUr: string;
  category: Exclude<DiscoverCategory, 'All'>;
  accentColor: string;
  cardBg: string;
  badgeClass: string;
  taglineEn: string;
  taglineUr: string;
  intro: string;
  introUr: string;
  // Layer 1: Established Scientific / Contemporary Facts (In-Depth)
  layer1Science: string[];
  // Layer 2: What the Quran & Authentic Hadith Actually Say
  layer2Scriptures: DiscoverScriptureRef[];
  layer2Note: string;
  // Layer 3: Classical & Contemporary Scholarly Views (speculation explicitly marked!)
  layer3Views: DiscoverScholarlyView[];
  reflectionPrompt: string;
}

export const DISCOVER_CATEGORIES: DiscoverCategory[] = [
  'All',
  'Space & Cosmos',
  'Physics & Nature of Reality',
  'Earth & Environment',
  'Human Body, Medicine & Cures',
  'Mind & Psychology',
  'Technology & Machines',
  'Golden Age & Muslim Scientists',
  'Mysteries & Big Questions',
];
