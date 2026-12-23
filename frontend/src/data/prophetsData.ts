import { ProphetCategory, ProphetStory } from './prophetsTypes';
import { PROPHETS_PART_1 } from './prophetsDataPart1';
import { PROPHETS_PART_2 } from './prophetsDataPart2';
import { PROPHETS_PART_3 } from './prophetsDataPart3';
import { PROPHET_DETAILS_PART_1 } from './prophetDetailsPart1';
import { PROPHET_DETAILS_PART_2 } from './prophetDetailsPart2';
import { PROPHET_DETAILS_PART_3 } from './prophetDetailsPart3';

export type { ProphetCategory, ProphetStory, ProphetTimelineStep, ProphetQuizQuestion } from './prophetsTypes';

const ALL_PROPHET_EXTRA_DETAILS = {
    ...PROPHET_DETAILS_PART_1,
    ...PROPHET_DETAILS_PART_2,
    ...PROPHET_DETAILS_PART_3,
};

const RAW_PROPHETS_LIST: ProphetStory[] = [
    ...PROPHETS_PART_1,
    ...PROPHETS_PART_2,
    ...PROPHETS_PART_3,
];

export const PROPHETS_LIST: ProphetStory[] = RAW_PROPHETS_LIST.map((prophet) => ({
    ...prophet,
    timeline: prophet.timeline.map((step) => {
        const extra = ALL_PROPHET_EXTRA_DETAILS[`${prophet.id}-${step.stepNumber}`];
        if (!extra) return step;
        const detailEnglish = [step.detailEnglish.trim(), ...extra.extraEn.map((p) => p.trim())]
            .filter(Boolean)
            .join('\n\n');
        const detailUrdu = [step.detailUrdu.trim(), ...extra.extraUr.map((p) => p.trim())]
            .filter(Boolean)
            .join('\n\n');
        return {
            ...step,
            detailEnglish,
            detailUrdu,
        };
    }),
}));

export const PROPHET_CATEGORIES: Array<{ id: ProphetCategory; label: string; desc: string }> = [
    { id: 'All', label: 'All 25 Prophets', desc: 'Complete chronological chain from Adam (AS) to Muhammad ﷺ' },
    { id: 'Ulul-Azm', label: 'Ulul-Azm (5)', desc: 'Nuh, Ibrahim, Musa, Isa & Muhammad ﷺ' },
    { id: 'Before Ibrahim', label: 'Before Ibrahim', desc: 'Adam, Idris, Nuh, Hud & Salih' },
    { id: 'Family of Ibrahim', label: 'Family of Ibrahim', desc: 'Ibrahim, Lut, Ismail, Ishaq, Yaqub, Yusuf, Ayyub & Muhammad ﷺ' },
    { id: 'Arabian Prophets', label: 'Arabian Prophets', desc: 'Hud, Salih, Ismail, Shu’ayb & Muhammad ﷺ' },
    { id: 'Bani Israil & Kings', label: 'Bani Isra’il & Kings', desc: 'Ishaq, Yaqub, Yusuf, Musa, Harun, Dhul-Kifl, Dawud, Sulayman, Ilyas, Al-Yasa, Yunus, Zakariyya, Yahya & Isa' },
];
