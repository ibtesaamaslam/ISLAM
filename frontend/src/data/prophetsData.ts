import { ProphetCategory, ProphetStory } from './prophetsTypes';
import { PROPHETS_PART_1 } from './prophetsDataPart1';
import { PROPHETS_PART_2 } from './prophetsDataPart2';
import { PROPHETS_PART_3 } from './prophetsDataPart3';

export type { ProphetCategory, ProphetStory, ProphetTimelineStep, ProphetQuizQuestion } from './prophetsTypes';

export const PROPHETS_LIST: ProphetStory[] = [
    ...PROPHETS_PART_1,
    ...PROPHETS_PART_2,
    ...PROPHETS_PART_3,
];

export const PROPHET_CATEGORIES: Array<{ id: ProphetCategory; label: string; desc: string }> = [
    { id: 'All', label: 'All 25 Prophets', desc: 'Complete chronological chain from Adam (AS) to Muhammad ﷺ' },
    { id: 'Ulul-Azm', label: 'Ulul-Azm (5)', desc: 'Nuh, Ibrahim, Musa, Isa & Muhammad ﷺ' },
    { id: 'Before Ibrahim', label: 'Before Ibrahim', desc: 'Adam, Idris, Nuh, Hud & Salih' },
    { id: 'Family of Ibrahim', label: 'Family of Ibrahim', desc: 'Ibrahim, Lut, Ismail, Ishaq, Yaqub, Yusuf, Ayyub & Muhammad ﷺ' },
    { id: 'Arabian Prophets', label: 'Arabian Prophets', desc: 'Hud, Salih, Ismail, Shu’ayb & Muhammad ﷺ' },
    { id: 'Bani Israil & Kings', label: 'Bani Isra’il & Kings', desc: 'Ishaq, Yaqub, Yusuf, Musa, Harun, Dhul-Kifl, Dawud, Sulayman, Ilyas, Al-Yasa, Yunus, Zakariyya, Yahya & Isa' },
];
