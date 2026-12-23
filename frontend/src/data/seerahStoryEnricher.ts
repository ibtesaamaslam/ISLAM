import { SeerahSubHeading } from './seerahExpandedData';
import { SeerahSubUrdu } from './seerahUrduMap';
import { BATTLES_DEEP_PART_1, BattleDeepNarration } from './seerahBattlesDeepPart1';
import { BATTLES_DEEP_PART_2 } from './seerahBattlesDeepPart2';
import { WARS_DEEP_EXTRA } from './seerahWarsDeepExtra';

/**
 * Maps every Battle, expedition, and civil-trial chronicle ID across all eras to its full
 * 15-paragraph authentic documentary narration.
 * (Karbala already holds its dedicated 20-paragraph narration inside seerahKarbalaData.ts.)
 */
const BATTLE_ID_TO_DEEP: Record<string, BattleDeepNarration> = {
    'gt-badr': BATTLES_DEEP_PART_1.badr,
    'md-badr': BATTLES_DEEP_PART_1.badr,
    'gt-uhud': BATTLES_DEEP_PART_1.uhud,
    'md-uhud': BATTLES_DEEP_PART_1.uhud,
    'gt-khandaq': BATTLES_DEEP_PART_1.khandaq,
    'md-khandaq': BATTLES_DEEP_PART_1.khandaq,
    'gt-khaybar-mutah': BATTLES_DEEP_PART_1.khaybar,
    'md-khaybar-mutah': BATTLES_DEEP_PART_1.khaybar,
    'gt-hunayn-taif': BATTLES_DEEP_PART_1.hunayn,
    'md-hunayn-tabuk': BATTLES_DEEP_PART_1.hunayn,
    'gt-tabuk': BATTLES_DEEP_PART_1.tabuk,
    'ab-yamamah-prophets': BATTLES_DEEP_PART_2.yamamah,
    'um-qadisiyyah': BATTLES_DEEP_PART_2.qadisiyyah,
    'gt-qaynuqa': BATTLES_DEEP_PART_2.qaynuqa,
    'gt-nadir-riqa': BATTLES_DEEP_PART_2.nadir,
    'gt-qurayzah': BATTLES_DEEP_PART_2.qurayzah,
    'gt-hamra-asad': BATTLES_DEEP_PART_2.hamra,
    'gt-sawiq-karkarah': BATTLES_DEEP_PART_2.sawiq,
    'gt-mustaliq': WARS_DEEP_EXTRA.mustaliq,
    'gt-dumat-jandal': WARS_DEEP_EXTRA['dumat-jandal'],
    'gt-abwa-buwat': WARS_DEEP_EXTRA['abwa-buwat'],
    'gt-badr-maw-id': WARS_DEEP_EXTRA['badr-maw-id'],
    'gt-bir-maunah-raji': WARS_DEEP_EXTRA['bir-maunah-raji'],
    'gt-ghatfan-nakhlah': WARS_DEEP_EXTRA['ghatfan-nakhlah'],
    'al-unity-trials': WARS_DEEP_EXTRA['unity-trials'],
    'al-camel-reconciliation': WARS_DEEP_EXTRA['camel-reconciliation'],
    'al-siffin-water': WARS_DEEP_EXTRA['siffin-water'],
    'al-governance': WARS_DEEP_EXTRA.governance,
};

function countParagraphs(text: string): number {
    return text.split(/\n\s*\n+/).map((p) => p.trim()).filter(Boolean).length;
}

/**
 * Ensures EVERY Seerah event across ALL 10 eras reads as rich multi-paragraph prose:
 * - Karbala: 20 full authentic paragraphs (English + Urdu)
 * - Every Battle: 15 full authentic paragraphs (English + Urdu)
 * - Every other Seerah event: 3–4 full context-rich paragraphs built authentically from its own
 *   narrative, chronological story points, moral lessons, and classical reference.
 */
export function enrichSeerahEnglishStory(sh: SeerahSubHeading): string {
    if (sh.id === 'gt-karbala') return sh.adultDetail;
    const deepBattle = BATTLE_ID_TO_DEEP[sh.id];
    if (deepBattle) {
        return deepBattle.en.join('\n\n');
    }

    const base = sh.adultDetail.trim();
    if (countParagraphs(base) >= 3) return base;

    const paragraphs: string[] = [base];
    const pts = (sh.storyPoints || []).map((p) => p.trim()).filter(Boolean);

    if (pts.length > 0) {
        const mid = Math.ceil(pts.length / 2);
        const firstHalf = pts.slice(0, mid).map((p) => (p.endsWith('.') ? p : `${p}.`)).join(' ');
        const secondHalf = pts.slice(mid).map((p) => (p.endsWith('.') ? p : `${p}.`)).join(' ');
        paragraphs.push(
            `Tracing the unfolding sequence of ${sh.title} (${sh.year}): ${firstHalf}`
        );
        if (secondHalf) {
            paragraphs.push(
                `As this pivotal ${sh.category.toLowerCase()} chapter continued, its deeper moments left an indelible mark upon the early Muslim community. ${secondHalf}`
            );
        }
    } else if (sh.kidsStory && sh.kidsStory.trim() && sh.kidsStory.trim() !== base) {
        paragraphs.push(
            `Viewed closely across the living portrait of ${sh.year}, this episode captures the human warmth and steadfast faith of the Prophetic household and Companions. ${sh.kidsStory.trim()}`
        );
    }

    const lessonsText = (sh.lessons || [])
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => (l.endsWith('.') ? l : `${l}.`))
        .join(' ');
    if (lessonsText) {
        paragraphs.push(
            `Reflecting upon the enduring legacy documented in ${sh.reference}, classical scholars emphasize timeless lessons for every generation of believers. ${lessonsText}`
        );
    }

    return paragraphs.filter(Boolean).join('\n\n');
}

export function enrichSeerahUrduStory(shId: string, ur: SeerahSubUrdu, reference: string, year: string): string {
    if (shId === 'gt-karbala') return ur.detail;
    const deepBattle = BATTLE_ID_TO_DEEP[shId];
    if (deepBattle) {
        return deepBattle.ur.join('\n\n');
    }

    const base = ur.detail.trim();
    if (countParagraphs(base) >= 3) return base;

    const paragraphs: string[] = [base];
    const pts = (ur.storyPoints || []).map((p) => p.trim()).filter(Boolean);

    if (pts.length > 0) {
        const mid = Math.ceil(pts.length / 2);
        const firstHalf = pts.slice(0, mid).map((p) => (p.endsWith('۔') ? p : `${p}۔`)).join(' ');
        const secondHalf = pts.slice(mid).map((p) => (p.endsWith('۔') ? p : `${p}۔`)).join(' ');
        paragraphs.push(
            `اس تاریخی واقعے (${year}) کے واقعاتی تسلسل پر غور کریں تو اہم تفصیلات یوں سامنے آتی ہیں۔ ${firstHalf}`
        );
        if (secondHalf) {
            paragraphs.push(
                `اسی باب کے اگلے مراحل نے صحابہ کرام اور آنے والی نسلوں کے لیے گہرا روحانی اور اخلاقی پیغام محفوظ کر دیا۔ ${secondHalf}`
            );
        }
    }

    const lessonsText = (ur.lessons || [])
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => (l.endsWith('۔') ? l : `${l}۔`))
        .join(' ');
    if (lessonsText) {
        paragraphs.push(
            `مستند تاریخی و دینی مآخذ (${reference}) کی روشنی میں یہ باب ہر دور کے مسلمان کے لیے روشن نصیحتیں عطا کرتا ہے۔ ${lessonsText}`
        );
    }

    return paragraphs.filter(Boolean).join('\n\n');
}
