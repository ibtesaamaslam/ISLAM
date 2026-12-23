import { SeerahEra, SeerahSubHeading, SEERAH_ERAS } from './seerahExpandedData';
import { SeerahSubUrdu, SEERAH_ERAS_URDU } from './seerahUrduMap';

export interface BilingualQuizQuestion {
    id: string;
    questionEn: string;
    questionUr: string;
    optionsEn: string[];
    optionsUr: string[];
    correctIndex: number;
    explanationEn: string;
    explanationUr: string;
    bulletsEn: string[];
    bulletsUr: string[];
    reference: string;
}

const CATEGORY_URDU: Record<string, string> = {
    Heritage: 'تاریخی ورثہ',
    Story: 'واقعہ و سیرت',
    Prophethood: 'دورِ نبوت و وحی',
    Battle: 'غزوہ و جنگ',
    Diplomacy: 'صلح و سفارت کاری',
    Governance: 'حکمرانی و عدل',
    Trial: 'آزمائش و صبر',
    Passing: 'وصال و شہادت',
};

const MONTH_URDU_MAP: Array<[RegExp, string]> = [
    [/\bMuharram\b/gi, 'محرم'],
    [/\bSafar\b/gi, 'صفر'],
    [/\bRabi['’]?[\s\-]?al[\s\-]?Awwal\b/gi, 'ربیع الاول'],
    [/\bRabi['’]?[\s\-]?ath[\s\-]?Thani\b/gi, 'ربیع الثانی'],
    [/\bJumada[\s\-]?al[\s\-]?Ula\b/gi, 'جمادی الاولیٰ'],
    [/\bJumada[\s\-]?al[\s\-]?Akhirah\b/gi, 'جمادی الآخرہ'],
    [/\bRajab\b/gi, 'رجب'],
    [/\bSha['’]?ban\b/gi, 'شعبان'],
    [/\bRamadan\b/gi, 'رمضان'],
    [/\bShawwal\b/gi, 'شوال'],
    [/\bDhul[\s\-]?Qa['’]?dah\b/gi, 'ذوالقعدہ'],
    [/\bDhul[\s\-]?Hijjah\b/gi, 'ذوالحجہ'],
    [/\bJanuary\b/gi, 'جنوری'],
    [/\bFebruary\b/gi, 'فروری'],
    [/\bMarch\b/gi, 'مارچ'],
    [/\bApril\b/gi, 'اپریل'],
    [/\bMay\b/gi, 'مئی'],
    [/\bJune\b/gi, 'جون'],
    [/\bJuly\b/gi, 'جولائی'],
    [/\bAugust\b/gi, 'اگست'],
    [/\bSeptember\b/gi, 'ستمبر'],
    [/\bOctober\b/gi, 'اکتوبر'],
    [/\bNovember\b/gi, 'نومبر'],
    [/\bDecember\b/gi, 'دسمبر'],
];

/**
 * Converts English historical dates like "13–23 AH / 634–644 CE" or "~2000 BCE"
 * into clean natural Urdu RTL text with ZERO broken bidi flips.
 */
function formatYearUrdu(raw: string): string {
    let s = raw.trim();
    if (!s) return 'تاریخی دور';
    if (s.includes('/')) {
        const parts = s.split('/').map(p => formatYearUrdu(p.trim())).filter(Boolean);
        return parts.join(' مطابق ');
    }
    s = s
        .replace(/~|≈|approx\.?\s*/gi, 'تقریباً ')
        .replace(/\bc\.\s*/gi, 'تقریباً ')
        .replace(/\bbefore\s*Hijrah\b|\bBH\b/gi, 'قبل ہجرت')
        .replace(/\bBCE\b/gi, 'قبل مسیح')
        .replace(/\bCE\b/gi, 'عیسوی')
        .replace(/\bAH\b/gi, 'ہجری')
        .replace(/\s*[–—-]\s*/g, ' تا ')
        .replace(/\bPre[\s\-]?Islamic\b/gi, 'قبل از اسلام');

    for (const [re, ur] of MONTH_URDU_MAP) {
        s = s.replace(re, ur);
    }

    // Move "قبل مسیح / ہجری / عیسوی" gracefully right after numbers when stuck in front
    s = s
        .replace(/(\d+(?:\s*تا\s*\d+)?)\s*(ہجری|عیسوی|قبل مسیح|قبل ہجرت)/g, '$1 $2')
        .replace(/\s+/g, ' ')
        .trim();
    return s;
}

/**
 * Converts English source citations into readable Urdu scholarly labels where possible.
 */
function formatRefUrdu(raw: string): string {
    return raw
        .replace(/Sahih al-Bukhari/gi, 'صحیح بخاری')
        .replace(/Sahih Muslim/gi, 'صحیح مسلم')
        .replace(/Sunan Abi Dawud|Sunan Abu Dawood/gi, 'سنن ابو داؤد')
        .replace(/Jami['’]?\s*at-Tirmidhi|Tirmidhi/gi, 'جامع ترمذی')
        .replace(/Sirat Ibn Hisham|Ibn Hisham/gi, 'سیرت ابنِ ہشام')
        .replace(/Tarikh at-Tabari|at-Tabari|Tabari/gi, 'تاریخ طبری')
        .replace(/Al-Bidayah wan-Nihayah|Ibn Kathir/gi, 'البدایہ والنہایہ (ابن کثیر)')
        .replace(/Ibn Saad|Tabaqat/gi, 'طبقات ابن سعد')
        .replace(/Surah\s+([A-Za-z'\-\s]+?)\s*\(?\s*(\d+):(\d+(?:[–\-]\d+)?)\s*\)?/gi, (_m, name, ch, ay) => `سورہ ${name.trim()} آیت ${ch}:${ay}`)
        .replace(/;\s*/g, '، ')
        .replace(/\s+/g, ' ')
        .trim();
}

function hashSeed(input: string): number {
    let h = 2166136261;
    for (let i = 0; i < input.length; i++) {
        h ^= input.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return Math.abs(h >>> 0);
}

function rotateAndPlace(
    correctEn: string,
    correctUr: string,
    wrongEn: string[],
    wrongUr: string[],
    seed: number
): { optionsEn: string[]; optionsUr: string[]; correctIndex: number } {
    const cleanPairs: Array<{ en: string; ur: string }> = [{ en: correctEn, ur: correctUr }];
    const seenEn = new Set<string>([correctEn.trim().toLowerCase()]);

    for (let i = 0; i < wrongEn.length && cleanPairs.length < 4; i++) {
        const en = (wrongEn[i] || '').trim();
        const ur = (wrongUr[i] || wrongEn[i] || '').trim();
        if (!en || seenEn.has(en.toLowerCase())) continue;
        seenEn.add(en.toLowerCase());
        cleanPairs.push({ en, ur });
    }

    const fallbackDistractors = [
        { en: 'An unrelated event from a later century outside this era', ur: 'اس دور سے باہر بعد کی صدی کا ایک غیر متعلقہ واقعہ' },
        { en: 'A fictional rumor rejected by classical Muslim historians', ur: 'ایک بے بنیاد افواہ جسے مستند مؤرخین نے رد کر دیا' },
        { en: 'A treaty signed exclusively outside the Arabian Peninsula', ur: 'ایک معاہدہ جو صرف جزیرہ نما عرب سے باہر طے ہوا' },
    ];
    let fbIdx = 0;
    while (cleanPairs.length < 4) {
        const fb = fallbackDistractors[fbIdx++ % fallbackDistractors.length];
        if (!seenEn.has(fb.en.toLowerCase())) {
            seenEn.add(fb.en.toLowerCase());
            cleanPairs.push(fb);
        }
    }

    let s = seed || 1;
    const nextRand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 0xffffffff;
    };
    const indices = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) {
        const j = Math.floor(nextRand() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
    }

    return {
        optionsEn: indices.map(i => cleanPairs[i].en),
        optionsUr: indices.map(i => cleanPairs[i].ur),
        correctIndex: indices.indexOf(0),
    };
}

function shorten(text: string, max = 145): string {
    const clean = text.replace(/\s+/g, ' ').trim();
    if (clean.length <= max) return clean;
    const cut = clean.lastIndexOf(' ', max);
    return `${clean.slice(0, cut > 60 ? cut : max).trim()}…`;
}

function pickOtherEvents(era: SeerahEra, sh: SeerahSubHeading, count: number): SeerahSubHeading[] {
    const sameEra = era.subHeadings.filter(item => item.id !== sh.id);
    const otherEras = SEERAH_ERAS.filter(e => e.id !== era.id).flatMap(e => e.subHeadings);
    const pool = [...sameEra, ...otherEras];
    const seed = hashSeed(sh.id);
    const chosen: SeerahSubHeading[] = [];
    const usedIds = new Set<string>([sh.id]);
    for (let step = 0; step < pool.length && chosen.length < count; step++) {
        const idx = (seed + step * 17) % pool.length;
        const candidate = pool[idx];
        if (!usedIds.has(candidate.id)) {
            usedIds.add(candidate.id);
            chosen.push(candidate);
        }
    }
    return chosen;
}

/**
 * Generates an authentic, event-specific 20-question bilingual (English + Urdu) quiz
 * for EVERY single one of the 181 Seerah timeline events — with clean localized Urdu options
 * and bullet-point explanations on every answer so wrong picks teach clearly.
 */
export function buildSeerahEventQuiz(
    era: SeerahEra,
    sh: SeerahSubHeading,
    shUr: SeerahSubUrdu | undefined,
    allUrduMap: Record<string, SeerahSubUrdu>
): BilingualQuizQuestion[] {
    const eraUr = SEERAH_ERAS_URDU[era.id];
    const urTitle = shUr?.title || sh.title;
    const urEraLabel = eraUr?.shortLabel || era.shortLabel;
    const urYear = formatYearUrdu(sh.year);
    const urEraSpan = formatYearUrdu(era.span);
    const urRef = formatRefUrdu(sh.reference);
    const enCategory = sh.category;
    const urCategory = CATEGORY_URDU[sh.category] || 'سیرت و تاریخ';
    const others = pickOtherEvents(era, sh, 20);
    const otherUr = (idx: number) => allUrduMap[others[idx]?.id || '']?.title || 'دیگر تاریخی واقعہ';

    const enParas = sh.adultDetail.split(/\n\s*\n+/).map(p => p.trim()).filter(Boolean);
    const urParas = (shUr?.detail || '').split(/\n\s*\n+/).map(p => p.trim()).filter(Boolean);
    const enPoints = (sh.storyPoints || []).map(p => p.trim()).filter(Boolean);
    const urPoints = (shUr?.storyPoints || []).map(p => p.trim()).filter(Boolean);
    const enLessons = (sh.lessons || []).map(p => p.trim()).filter(Boolean);
    const urLessons = (shUr?.lessons || []).map(p => p.trim()).filter(Boolean);

    const baseBulletEn = shorten(enPoints[0] || enParas[0] || sh.kidsStory, 130);
    const baseBulletUr = shorten(urPoints[0] || urParas[0] || urTitle, 130);
    const lessonBulletEn = shorten(enLessons[0] || `Remember the lasting wisdom taught in ${sh.title}.`, 125);
    const lessonBulletUr = shorten(urLessons[0] || `یہ واقعہ صبر، اخلاص اور حق پر ثابت قدمی کا سبق دیتا ہے۔`, 125);

    const questions: BilingualQuizQuestion[] = [];
    const pushQ = (
        idx: number,
        questionEn: string,
        questionUr: string,
        correctEn: string,
        correctUr: string,
        wrongEn: string[],
        wrongUr: string[],
        explanationEn: string,
        explanationUr: string,
        bulletsEn?: string[],
        bulletsUr?: string[]
    ) => {
        const shuffled = rotateAndPlace(correctEn, correctUr, wrongEn, wrongUr, hashSeed(`${sh.id}-q-${idx}`));
        questions.push({
            id: `${sh.id}-evq-${idx + 1}`,
            questionEn,
            questionUr,
            ...shuffled,
            explanationEn,
            explanationUr,
            bulletsEn: bulletsEn && bulletsEn.length > 0 ? bulletsEn : [
                `Correct Answer: ${correctEn}`,
                baseBulletEn,
                `Timeline Placement: ${era.shortLabel} (${sh.year})`,
            ],
            bulletsUr: bulletsUr && bulletsUr.length > 0 ? bulletsUr : [
                `صحیح جواب: ${correctUr}`,
                baseBulletUr,
                `تاریخی دور: ${urEraLabel} (${urYear})`,
            ],
            reference: sh.reference,
        });
    };

    const otherYearsEn = Array.from(new Set(others.map(o => o.year).filter(y => y !== sh.year))).slice(0, 3);
    while (otherYearsEn.length < 3) otherYearsEn.push(`${1 + otherYearsEn.length * 4} AH`);
    const otherYearsUr = otherYearsEn.map(formatYearUrdu);

    const otherCats = Object.keys(CATEGORY_URDU).filter(c => c !== enCategory);
    const wrongCatsEn = otherCats.slice(0, 3);
    const wrongCatsUr = wrongCatsEn.map(c => CATEGORY_URDU[c]);

    const otherRefsEn = Array.from(new Set(others.map(o => o.reference).filter(r => r && r !== sh.reference))).slice(0, 3);
    while (otherRefsEn.length < 3) otherRefsEn.push('Unverified folklore chronicle');
    const otherRefsUr = otherRefsEn.map(r => r === 'Unverified folklore chronicle' ? 'بے سند اور غیر مستند کہانی' : formatRefUrdu(r));

    const otherEras = SEERAH_ERAS.filter(e => e.id !== era.id).slice(0, 3);

    // Q1: Historical Date / Year (FULLY localized in Urdu!)
    pushQ(
        0,
        `In which historical date or period did “${sh.title}” take place?`,
        `واقعہ ”${urTitle}“ کس تاریخی دور یا سن میں پیش آیا؟`,
        sh.year,
        urYear,
        otherYearsEn,
        otherYearsUr,
        `${sh.title} is accurately placed in ${sh.year} within the ${era.shortLabel} era.`,
        `یہ واقعہ ”${urTitle}“ مستند تاریخ کے مطابق ${urYear} میں پیش آیا۔`,
        [
            `Exact date recorded: ${sh.year}.`,
            `Part of the era: ${era.shortLabel} (${era.span}).`,
            baseBulletEn,
        ],
        [
            `درست تاریخی سن: ${urYear}۔`,
            `یہ باب ”${urEraLabel}“ (${urEraSpan}) میں شامل ہے۔`,
            baseBulletUr,
        ]
    );

    // Q2: Era Placement
    pushQ(
        1,
        `Which major chapter/era of Islamic history records “${sh.title}”?`,
        `واقعہ ”${urTitle}“ اسلامی تاریخ کے کس بڑے باب یا دور میں شامل ہے؟`,
        `${era.shortLabel} (${era.span})`,
        `${urEraLabel} (${urEraSpan})`,
        otherEras.map(e => `${e.shortLabel} (${e.span})`),
        otherEras.map(e => `${SEERAH_ERAS_URDU[e.id]?.shortLabel || e.shortLabel} (${formatYearUrdu(e.span)})`),
        `This event belongs directly to ${era.title}.`,
        `یہ واقعہ ”${eraUr?.title || urEraLabel}“ کے باب میں محفوظ ہے۔`,
        [
            `Belongs to: ${era.shortLabel}.`,
            `Time span of this era: ${era.span}.`,
            `Event year: ${sh.year}.`,
        ],
        [
            `صحیح باب: ${urEraLabel}۔`,
            `اس دور کی مدت: ${urEraSpan}۔`,
            `واقعے کا سال: ${urYear}۔`,
        ]
    );

    // Q3: Event Category
    pushQ(
        2,
        `How is “${sh.title}” primarily classified in the Seerah timeline?`,
        `سیرت ٹائم لائن میں ”${urTitle}“ کو بنیادی طور پر کس زمرے میں رکھا جاتا ہے؟`,
        enCategory,
        urCategory,
        wrongCatsEn,
        wrongCatsUr,
        `Scholars categorize this event under ${enCategory}.`,
        `مؤرخین اور سیرت نگار اس واقعے کو ”${urCategory}“ کے زمرے میں شمار کرتے ہیں۔`,
        [
            `Classification: ${enCategory}.`,
            baseBulletEn,
            lessonBulletEn,
        ],
        [
            `صحیح زمرہ: ${urCategory}۔`,
            baseBulletUr,
            lessonBulletUr,
        ]
    );

    // Q4: Authentic Source / Reference
    pushQ(
        3,
        `Which authentic source reference documents “${sh.title}”?`,
        `کون سا مستند حوالہ یا مآخذ ”${urTitle}“ کی تصدیق کرتا ہے؟`,
        sh.reference,
        urRef,
        otherRefsEn,
        otherRefsUr,
        `The verified reference for this event is ${sh.reference}.`,
        `اس واقعے کا مستند حوالہ ${urRef} ہے۔`,
        [
            `Primary reference: ${sh.reference}.`,
            `Always confirm Seerah facts through classical Quran, Hadith, and history works.`,
        ],
        [
            `مستند مآخذ: ${urRef}۔`,
            `سیرت کے واقعات کی تصدیق ہمیشہ قرآن، حدیث اور معتبر تاریخ سے کی جاتی ہے۔`,
        ]
    );

    // Q5: Arabic Title Recognition
    pushQ(
        4,
        `Which Arabic heading accurately names “${sh.title}”?`,
        `”${urTitle}“ کا درست عربی عنوان کون سا ہے؟`,
        sh.arabicLabel,
        sh.arabicLabel,
        others.slice(0, 3).map(o => o.arabicLabel),
        others.slice(0, 3).map(o => o.arabicLabel),
        `The Arabic title for this episode is ${sh.arabicLabel}.`,
        `اس واقعے کا درست عربی عنوان ${sh.arabicLabel} ہے۔`,
        [
            `Arabic label: ${sh.arabicLabel}.`,
            `English title: ${sh.title}.`,
        ],
        [
            `درست عربی عنوان: ${sh.arabicLabel}۔`,
            `اردو مفہوم: ${urTitle}۔`,
        ]
    );

    // Q6–Q11: Fact & Context Comprehension directly from Paragraphs & Story Points
    const otherFactsEn = others.map(o => shorten(o.storyPoints?.[0] || o.kidsStory || o.title, 125));
    const otherFactsUr = others.map(o => shorten(allUrduMap[o.id]?.storyPoints?.[0] || allUrduMap[o.id]?.detail || otherUr(0), 125));

    const contentBankEn: string[] = [...enPoints, ...enParas, sh.kidsStory].filter(Boolean);
    const contentBankUr: string[] = [...urPoints, ...urParas].filter(Boolean);

    for (let k = 0; k < 6; k++) {
        const factEn = shorten(contentBankEn[k % contentBankEn.length] || sh.title, 130);
        const factUr = shorten(contentBankUr[k % Math.max(1, contentBankUr.length)] || urTitle, 130);
        const dStart = (k * 2) % Math.max(1, otherFactsEn.length - 3);
        const wrongsEn = [otherFactsEn[dStart], otherFactsEn[(dStart + 1) % otherFactsEn.length], otherFactsEn[(dStart + 2) % otherFactsEn.length]];
        const wrongsUr = [otherFactsUr[dStart], otherFactsUr[(dStart + 1) % otherFactsUr.length], otherFactsUr[(dStart + 2) % otherFactsUr.length]];

        const enPrompt =
            k % 2 === 0
                ? `Which statement accurately describes a key detail of “${sh.title}”?`
                : `According to the documented account of “${sh.title}” (${sh.year}), which fact is TRUE?`;
        const urPrompt =
            k % 2 === 0
                ? `”${urTitle}“ کے بارے میں کون سا بیان درست اور مستند تفصیل پیش کرتا ہے؟`
                : `واقعہ ”${urTitle}“ (${urYear}) کی مستند روایت کے مطابق کون سی بات صحیح ہے؟`;

        pushQ(
            5 + k,
            enPrompt,
            urPrompt,
            factEn,
            factUr,
            wrongsEn,
            wrongsUr,
            `Verified directly from the documented narrative of ${sh.title}.`,
            `یہ بیان براہِ راست ”${urTitle}“ کی مستند روایت سے لیا گیا ہے۔`,
            [
                factEn,
                `The other three options belong to separate events outside this specific moment.`,
                lessonBulletEn,
            ],
            [
                factUr,
                `باقی تین آپشنز اس واقعے کے نہیں بلکہ دوسرے تاریخی ابواب سے متعلق ہیں۔`,
                lessonBulletUr,
            ]
        );
    }

    // Q12–Q14: Lessons & Spiritual Takeaways
    const otherLessonsEn = others.flatMap(o => o.lessons || []);
    const otherLessonsUr = others.flatMap(o => allUrduMap[o.id]?.lessons || []);
    for (let l = 0; l < 3; l++) {
        const lessonEn = shorten(enLessons[l % Math.max(1, enLessons.length)] || `Reflect with patience and sincerity during ${sh.title}.`, 135);
        const lessonUr = shorten(urLessons[l % Math.max(1, urLessons.length)] || `”${urTitle}“ سے صبر، اخلاص اور حق پر ثابت قدمی کا سبق ملتا ہے۔`, 135);
        const wrongEnList = [
            'True strength comes from arrogance, anger, and ignoring moral treaties.',
            'Worldly wealth and pride matter more than truth, prayer, and justice.',
            otherLessonsEn[l % Math.max(1, otherLessonsEn.length)] || 'Abandon consultation whenever tests become difficult.',
        ];
        const wrongUrList = [
            'حقیقی طاقت تکبر، غصے اور معاہدوں کی خلاف ورزی میں ہے۔',
            'دنیاوی مال و غرور سچائی، نماز اور انصاف سے زیادہ اہم ہیں۔',
            otherLessonsUr[l % Math.max(1, otherLessonsUr.length)] || 'آزمائش میں مشاورت اور صبر کو چھوڑ دینا چاہیے۔',
        ];
        pushQ(
            11 + l,
            `Which moral or spiritual lesson is emphasized in “${sh.title}”?`,
            `”${urTitle}“ سے ہمیں کون سا اہم اخلاقی اور روحانی سبق ملتا ہے؟`,
            lessonEn,
            lessonUr,
            wrongEnList,
            wrongUrList,
            `This core takeaway defines the enduring message of ${sh.title}.`,
            `یہی نصیحت اس باب کے سب سے نمایاں اخلاقی اور روحانی پیغام کو واضح کرتی ہے۔`,
            [
                `Lesson: ${lessonEn}`,
                `Islamic teachings always elevate humility, truth, mercy, and obedience to Allah.`,
            ],
            [
                `اہم سبق: ${lessonUr}`,
                `اسلامی تعلیمات ہمیشہ عاجزی، سچائی، رحمت اور اطاعتِ الٰہی کی دعوت دیتی ہیں۔`,
            ]
        );
    }

    // Q15: Chronological neighbor check inside era
    const idxInEra = era.subHeadings.findIndex(item => item.id === sh.id);
    const neighbor =
        idxInEra > 0
            ? era.subHeadings[idxInEra - 1]
            : era.subHeadings[Math.min(1, era.subHeadings.length - 1)];
    const neighborUr = allUrduMap[neighbor?.id || '']?.title || urTitle;
    const isAfter = idxInEra > 0;
    pushQ(
        14,
        isAfter
            ? `Within ${era.shortLabel}, which event directly preceded “${sh.title}”?`
            : `Within ${era.shortLabel}, which event appears right alongside “${sh.title}” as the next milestone?`,
        isAfter
            ? `”${urEraLabel}“ کے تسلسل میں ”${urTitle}“ سے فوراً پہلے کون سا واقعہ درج ہے؟`
            : `”${urEraLabel}“ کے تسلسل میں ”${urTitle}“ کے بعد اگلا واقعہ کون سا ہے؟`,
        neighbor.title,
        neighborUr,
        others.slice(5, 8).map(o => o.title),
        others.slice(5, 8).map(o => allUrduMap[o.id]?.title || 'دیگر واقعہ'),
        `${neighbor.title} stands adjacent to ${sh.title} in the ${era.shortLabel} sequence.`,
        `”${neighborUr}“ اس باب کی ترتیب میں ”${urTitle}“ کے بالکل متصل درج ہے۔`,
        [
            `Adjacent event: ${neighbor.title} (${neighbor.year}).`,
            `Era sequence: ${era.shortLabel}.`,
        ],
        [
            `متصل واقعہ: ${neighborUr} (${formatYearUrdu(neighbor.year)})۔`,
            `تاریخی باب: ${urEraLabel}۔`,
        ]
    );

    // Q16–Q20: Deep Title, Verification, Mindset, Pairing & Negation
    pushQ(
        15,
        `Which event matches this exact summary: “${shorten(enParas[0] || sh.kidsStory, 120)}”?`,
        `یہ خلاصہ کس واقعے کی درست عکاسی کرتا ہے: ”${shorten(urParas[0] || urTitle, 115)}“؟`,
        sh.title,
        urTitle,
        others.slice(2, 5).map(o => o.title),
        others.slice(2, 5).map(o => allUrduMap[o.id]?.title || 'دیگر واقعہ'),
        `That description comes directly from ${sh.title} (${sh.year}).`,
        `یہ مستند خلاصہ براہِ راست ”${urTitle}“ (${urYear}) سے متعلق ہے۔`,
        [
            `Correct Event: ${sh.title}.`,
            `Recorded Year: ${sh.year}.`,
        ],
        [
            `درست واقعہ: ${urTitle}۔`,
            `تاریخی سن: ${urYear}۔`,
        ]
    );

    pushQ(
        16,
        `If a student wants to verify the authenticity of “${sh.title}”, what should they check?`,
        `اگر کوئی طالب علم ”${urTitle}“ کی تصدیق کرنا چاہے تو اسے کن مآخذ کی طرف رجوع کرنا چاہیے؟`,
        `Authentic Islamic references: ${sh.reference}`,
        `مستند اسلامی مآخذ: ${urRef}`,
        [
            'Unverified social media rumors with no chain of narration',
            'Poetry legends invented centuries later without scholarly scrutiny',
            'Personal guesses with no Quran, Hadith, or historical backing',
        ],
        [
            'بغیر سند کے سوشل میڈیا افواہیں',
            'صدیوں بعد گھڑی گئی بے بنیاد کہانیاں',
            'ذاتی قیاس آرائیاں جن کا قرآن و حدیث سے کوئی ثبوت نہیں',
        ],
        `Authentic Islamic knowledge is always verified through trusted primary sources.`,
        `مستند دینی و تاریخی علم کی تصدیق ہمیشہ معتبر اور اصل مآخذ سے کی جاتی ہے۔`,
        [
            `Check primary books: ${sh.reference}.`,
            `Never rely on rumors without verified chains of narration.`,
        ],
        [
            `درست مآخذ: ${urRef}۔`,
            `غیر مصدقہ افواہوں اور بے سند روایتوں پر اعتماد نہیں کرنا چاہیے۔`,
        ]
    );

    const paraCount = Math.max(enParas.length, urParas.length);
    const isBattleOrKarbala = sh.id === 'gt-karbala' || sh.category === 'Battle';
    pushQ(
        17,
        isBattleOrKarbala
            ? `What principle best guided righteous believers during “${sh.title}”?`
            : `What mindset should a Muslim adopt when studying “${sh.title}”?`,
        isBattleOrKarbala
            ? `”${urTitle}“ کے دوران حق پرست مومنوں کی رہنمائی کس اعلیٰ اصول نے کی؟`
            : `”${urTitle}“ کا مطالعہ کرتے وقت ایک مسلمان کو کون سا طرزِ عمل اپنانا چاہیے؟`,
        isBattleOrKarbala
            ? 'Unwavering faith in Allah, prayer, moral ethics, and courage against injustice'
            : 'Sincere reflection, gratitude, humility, and putting its authentic lessons into practice',
        isBattleOrKarbala
            ? 'اللہ پر کامل توکل، نماز، اعلیٰ اخلاقی اصول اور ظلم کے خلاف ایمانی جرات'
            : 'خلوصِ نیت سے غور و فکر، عاجزی، شکر اور ان مستند اسباق پر عملی زندگی میں عمل',
        [
            'Revenge, harshness, and breaking promises whenever angry',
            'Dismissing historical lessons as useless for modern life',
            'Boasting over numbers and forgetting humble prayer',
        ],
        [
            'غصے میں انتقام، سختی اور عہد شکنی اختیار کرنا',
            'تاریخی اسباق کو آج کے دور کے لیے غیر ضروری سمجھنا',
            'تعداد پر غرور کر کے عاجز دعا کو بھول جانا',
        ],
        `Studying ${sh.title} (${paraCount} documented paragraphs) strengthens faith, ethics, and steadfastness.`,
        `”${urTitle}“ کا مطالعہ ایمان، اخلاق اور حق پر ثابت قدمی کو مضبوط بناتا ہے۔`,
        [
            `Core lesson: ${lessonBulletEn}`,
            `Historical episodes teach practical character, never pride or revenge.`,
        ],
        [
            `بنیادی سبق: ${lessonBulletUr}`,
            `تاریخ کے واقعات عملی کردار سکھاتے ہیں، غرور یا انتقام نہیں۔`,
        ]
    );

    pushQ(
        18,
        `Which combination correctly pairs the Event, Year, and Category?`,
        `واقعہ، سن اور زمرہ کی درست جوڑی کون سی ہے؟`,
        `${shorten(sh.title, 42)} — ${sh.year} — ${enCategory}`,
        `${shorten(urTitle, 38)} ، ${urYear} ، ${urCategory}`,
        [
            `${shorten(others[0]?.title || 'Other Event', 42)} — ${sh.year} — ${wrongCatsEn[0]}`,
            `${shorten(sh.title, 42)} — ${otherYearsEn[0]} — ${wrongCatsEn[1]}`,
            `${shorten(others[1]?.title || 'Other Event', 42)} — ${otherYearsEn[1]} — ${enCategory}`,
        ],
        [
            `${shorten(otherUr(0), 38)} ، ${urYear} ، ${wrongCatsUr[0]}`,
            `${shorten(urTitle, 38)} ، ${otherYearsUr[0]} ، ${wrongCatsUr[1]}`,
            `${shorten(otherUr(1), 38)} ، ${otherYearsUr[1]} ، ${urCategory}`,
        ],
        `Only one pairing accurately links this exact event, its year, and its category.`,
        `صرف ایک جوڑی میں واقعہ، سن اور زمرہ تینوں بالکل درست ہیں۔`,
        [
            `Event: ${sh.title}`,
            `Year: ${sh.year}`,
            `Category: ${enCategory}`,
        ],
        [
            `واقعہ: ${urTitle}`,
            `سن: ${urYear}`,
            `زمرہ: ${urCategory}`,
        ]
    );

    pushQ(
        19,
        `Which of the following is NOT true about “${sh.title}”?`,
        `”${urTitle}“ کے متعلق کون سی بات درست نہیں ہے؟`,
        `It taught Muslims to ignore Allah’s guidance, abandon ethics, and act unjustly`,
        `اس واقعے نے مسلمانوں کو اللہ کی ہدایت چھوڑ کر ناانصافی کرنے کی تعلیم دی`,
        [
            `It belongs to the ${era.shortLabel} section of Seerah`,
            `It is referenced from ${sh.reference}`,
            shorten(enLessons[0] || `It offers enduring spiritual wisdom for believers`, 105),
        ],
        [
            `یہ واقعہ سیرت کے باب ”${urEraLabel}“ کا حصہ ہے`,
            `اس کا مستند حوالہ ${urRef} ہے`,
            shorten(urLessons[0] || `یہ واقعہ مومنوں کے لیے دائمی روحانی حکمت رکھتا ہے`, 105),
        ],
        `Every authentic event in the Seerah reinforces faith, justice, mercy, and obedience to Allah — never injustice.`,
        `سیرت کا ہر مستند واقعہ ایمان، عدل، رحمت اور اطاعتِ الٰہی کا سبق دیتا ہے، کبھی ناانصافی نہیں۔`,
        [
            `True: It belongs to ${era.shortLabel} (${sh.year}).`,
            `True: Verified by ${sh.reference}.`,
            `False statement: Claiming Islam ever teaches abandoning ethics or justice.`,
        ],
        [
            `درست بات: یہ واقعہ ”${urEraLabel}“ (${urYear}) میں شامل ہے۔`,
            `درست بات: اس کا حوالہ ${urRef} ہے۔`,
            `غلط دعویٰ: یہ کہنا کہ اسلام نے کبھی ناانصافی کی تعلیم دی۔`,
        ]
    );

    return questions;
}
