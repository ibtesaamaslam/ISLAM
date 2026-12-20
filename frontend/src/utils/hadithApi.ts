import booksIndexRaw from '../data/hadithBooksIndex.json';

export type HadithBookSlug = 'bukhari' | 'muslim' | 'abudawud' | 'tirmidhi';

export interface HadithBookSection {
    number: number;
    title: string;
    first: number;
    last: number;
}

export interface HadithBookMeta {
    slug: HadithBookSlug;
    name: string;
    arabicName: string;
    totalHadiths: number;
    totalBooks: number;
    books: HadithBookSection[];
}

export interface LiveHadithEntry {
    bookSlug: HadithBookSlug;
    bookName: string;
    hadithNumber: number;
    arabic: string;
    urdu: string;
    english: string;
    grades?: { name: string; grade: string }[];
}

export const HADITH_BOOKS_INDEX = booksIndexRaw as Record<HadithBookSlug, HadithBookMeta>;

export const HADITH_BOOK_LIST: HadithBookMeta[] = [
    HADITH_BOOKS_INDEX.bukhari,
    HADITH_BOOKS_INDEX.muslim,
    HADITH_BOOKS_INDEX.abudawud,
    HADITH_BOOKS_INDEX.tirmidhi,
];

const CDN_BASE = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions';
const RAW_BASE = 'https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions';

const sectionCache = new Map<string, LiveHadithEntry[]>();

async function fetchJsonWithFallback(path: string): Promise<any> {
    try {
        const res = await fetch(`${CDN_BASE}/${path}`);
        if (res.ok) return await res.json();
    } catch {}
    const res2 = await fetch(`${RAW_BASE}/${path}`);
    if (!res2.ok) throw new Error(`Unable to fetch ${path}`);
    return await res2.json();
}

export async function fetchBookSection(
    slug: HadithBookSlug,
    sectionNumber: number
): Promise<LiveHadithEntry[]> {
    const cacheKey = `${slug}_${sectionNumber}`;
    if (sectionCache.has(cacheKey)) {
        return sectionCache.get(cacheKey)!;
    }

    const [araData, engData, urdData] = await Promise.all([
        fetchJsonWithFallback(`ara-${slug}/sections/${sectionNumber}.json`),
        fetchJsonWithFallback(`eng-${slug}/sections/${sectionNumber}.json`),
        fetchJsonWithFallback(`urd-${slug}/sections/${sectionNumber}.json`).catch(() => ({ hadiths: [] })),
    ]);

    const araList: any[] = araData?.hadiths || [];
    const engList: any[] = engData?.hadiths || [];
    const urdList: any[] = urdData?.hadiths || [];

    const araMap = new Map<number, any>();
    araList.forEach(h => araMap.set(Number(h.hadithnumber), h));
    const urdMap = new Map<number, any>();
    urdList.forEach(h => urdMap.set(Number(h.hadithnumber), h));

    const bookName = HADITH_BOOKS_INDEX[slug].name;

    const merged: LiveHadithEntry[] = engList.map((e: any) => {
        const num = Number(e.hadithnumber);
        const a = araMap.get(num);
        const u = urdMap.get(num);
        return {
            bookSlug: slug,
            bookName,
            hadithNumber: num,
            arabic: (a?.text || '').trim(),
            urdu: (u?.text || '').trim(),
            english: (e?.text || '').trim(),
            grades: Array.isArray(e?.grades) ? e.grades : [],
        };
    });

    if (merged.length === 0 && araList.length > 0) {
        araList.forEach((a: any) => {
            const num = Number(a.hadithnumber);
            const u = urdMap.get(num);
            merged.push({
                bookSlug: slug,
                bookName,
                hadithNumber: num,
                arabic: (a?.text || '').trim(),
                urdu: (u?.text || '').trim(),
                english: '',
                grades: Array.isArray(a?.grades) ? a.grades : [],
            });
        });
    }

    if (sectionCache.size > 40) {
        const firstKey = sectionCache.keys().next().value;
        if (firstKey) sectionCache.delete(firstKey);
    }
    sectionCache.set(cacheKey, merged);
    return merged;
}

export async function fetchSingleHadith(
    slug: HadithBookSlug,
    hadithNumber: number
): Promise<LiveHadithEntry | null> {
    const [araData, engData, urdData] = await Promise.all([
        fetchJsonWithFallback(`ara-${slug}/${hadithNumber}.json`).catch(() => null),
        fetchJsonWithFallback(`eng-${slug}/${hadithNumber}.json`).catch(() => null),
        fetchJsonWithFallback(`urd-${slug}/${hadithNumber}.json`).catch(() => null),
    ]);

    const a = araData?.hadiths?.[0];
    const e = engData?.hadiths?.[0];
    const u = urdData?.hadiths?.[0];

    if (!a && !e && !u) return null;

    return {
        bookSlug: slug,
        bookName: HADITH_BOOKS_INDEX[slug].name,
        hadithNumber,
        arabic: (a?.text || '').trim(),
        urdu: (u?.text || '').trim(),
        english: (e?.text || '').trim(),
        grades: Array.isArray(e?.grades) ? e.grades : [],
    };
}
