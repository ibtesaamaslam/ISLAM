import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { EdgeTTS } from 'node-edge-tts';
import { GoogleGenAI } from "@google/genai";

function detectLanguage(text: string, requestedLang?: string): 'ar' | 'ur' | 'en' {
    if (requestedLang && requestedLang !== 'auto') {
        const lower = requestedLang.toLowerCase();
        if (lower.startsWith('ar')) return 'ar';
        if (lower.startsWith('ur')) return 'ur';
        if (lower.startsWith('en')) return 'en';
    }

    const clean = text.trim();
    const hasUrduSpecificChars = /[\u0679\u0686\u0698\u06AF\u06BA\u06BE\u06C1\u06D2]/.test(clean);
    const hasUrduWords = /\b(ہے|ہیں|کے|کی|کو|نے|میں|سے|اور|تھا|تھی|فرمایا|ترجمہ|اللہ|صلی اللہ علیہ وسلم|رضی اللہ عنہ|علیہ السلام)\b/.test(clean);

    if (hasUrduSpecificChars || hasUrduWords) return 'ur';
    if (/[\u0600-\u06FF]/.test(clean)) return 'ar';
    return 'en';
}

function stripDiacritics(s: string): string {
    // Remove combining harakat, tanween, sukun, shaddah, superscript alef & Quranic annotation marks
    return s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
}

/**
 * Grammar-aware Urdu normalization:
 * - Never inserts spaces inside honorifics (e.g. "وسلم" NOT "و سلم") so TTS never spells individual letters.
 * - Never wraps honorifics in artificial commas that break natural Urdu sentence grammar.
 * - Removes foreign Latin abbreviations and combining Arabic diacritics that cause Urdu TTS to glitch.
 */
function normalizeUrduForNaturalSpeech(raw: string): string {
    let s = raw
        // Expand Unicode ligatures smoothly with natural word boundaries
        .replace(/ﷺ/g, ' صلی اللہ علیہ وسلم ')
        .replace(/صَلَّى\s*اللَّهُ\s*عَلَيْهِ\s*وَسَلَّمَ?/g, ' صلی اللہ علیہ وسلم ')
        .replace(/صلي\s*الله\s*عليه\s*و\s*سلم/g, ' صلی اللہ علیہ وسلم ')
        .replace(/صلی\s*اللہ\s*علیہ\s*و\s*سلم/g, ' صلی اللہ علیہ وسلم ')
        .replace(/\(PBUH\)|\(SAW\)|\(S\.A\.W\.?\)|\bPBUH\b|\bSAW\b/gi, ' صلی اللہ علیہ وسلم ')
        .replace(/ؓ/g, ' رضی اللہ عنہ ')
        .replace(/رضي\s*الله\s*عنها/g, ' رضی اللہ عنہا ')
        .replace(/رضي\s*الله\s*عنهم/g, ' رضی اللہ عنہم ')
        .replace(/رضي\s*الله\s*عنه/g, ' رضی اللہ عنہ ')
        .replace(/رضی\s*اللہ\s*عنہما/g, ' رضی اللہ عنہما ')
        .replace(/رضی\s*اللہ\s*عنہا/g, ' رضی اللہ عنہا ')
        .replace(/رضی\s*اللہ\s*عنہم/g, ' رضی اللہ عنہم ')
        .replace(/رضی\s*اللہ\s*عنہ/g, ' رضی اللہ عنہ ')
        .replace(/\(RA\)|\(R\.A\.?\)|\bRA\b/gi, ' رضی اللہ عنہ ')
        .replace(/عَلَيْهِمَا\s*السَّلَامُ?|عليهما\s*السلام/g, ' علیہما السلام ')
        .replace(/عَلَيْهِمُ?\s*السَّلَامُ?|عليهم\s*السلام/g, ' علیہم السلام ')
        .replace(/عَلَيْهَا\s*السَّلَامُ?|عليها\s*السلام/g, ' علیہا السلام ')
        .replace(/عَلَيْهِ\s*السَّلَامُ?|عليه\s*السلام/g, ' علیہ السلام ')
        .replace(/علیہما\s*السلام/g, ' علیہما السلام ')
        .replace(/علیہم\s*السلام/g, ' علیہم السلام ')
        .replace(/علیہا\s*السلام/g, ' علیہا السلام ')
        .replace(/\(AS\)|\(A\.S\.?\)|\bAS\b/gi, ' علیہ السلام ')
        .replace(/رحمہم\s*اللہ|رحمهم\s*الله/g, ' رحمہم اللہ ')
        .replace(/رحمہما\s*اللہ|رحمهما\s*الله/g, ' رحمہما اللہ ')
        .replace(/رحمہ\s*اللہ|رحمه\s*الله/g, ' رحمہ اللہ ')
        .replace(/سبحانہ\s*و\s*تعالیٰ?|سبحانه\s*وتعالى/g, ' سبحانہ و تعالی ')
        .replace(/تبارک\s*و\s*تعالیٰ?/g, ' تبارک و تعالی ')
        .replace(/عز\s*و\s*جل|عزوجل/g, ' عزوجل ')
        .replace(/جَلَّ\s*جَلَالُهُ?|جل\s*جلالہ/g, ' جل جلالہ ')
        .replace(/جل\s*شانہ/g, ' جل شانہ ')
        .replace(/تَعَالَى|تعالیٰ/g, 'تعالی')
        // Convert inline Arabic/Urdu short symbols smoothly
        .replace(/ہجری/g, 'ہجری')
        // Convert any English Surah reference into natural spoken Urdu BEFORE stripping Latin letters
        .replace(/\bSurah\s+([A-Za-z'\-\s]+?)\s+(\d+):(\d+)(?:[–\-](\d+))?/gi, (_m, _name, _ch, v1, v2) =>
            v2 ? ` سورہ آیت ${v1} تا ${v2} ` : ` سورہ آیت ${v1} `
        )
        .replace(/\b(\d+):(\d+)(?:[–\-](\d+))?\b/g, (_m, _ch, v1, v2) =>
            v2 ? ` آیت ${v1} تا ${v2} ` : ` آیت ${v1} `
        )
        // Remove stray parenthetical English abbreviations or Latin letters so Urdu voice never spells English letters
        .replace(/\([A-Za-z0-9\s.,'\-/:;&]+\)/g, ' ')
        .replace(/[A-Za-z]+/g, ' ')
        // Replace bullet characters and long dashes with natural Urdu pauses
        .replace(/[•▪▸►◆●]/g, '۔ ')
        .replace(/\s*[—–]\s*/g, '، ');

    // Strip Arabic harakat/tashkeel for crisp Pakistani Urdu neural pronunciation
    s = stripDiacritics(s);

    // Normalize Arabic glyphs into standard Urdu orthography (preserving ؤ for authentic words like مؤمن/سؤال)
    s = s
        .replace(/ك/g, 'ک')
        .replace(/ي/g, 'ی')
        .replace(/ة/g, 'ہ')
        .replace(/ى/g, 'ی')
        .replace(/،\s*،+/g, '، ')
        .replace(/۔\s*۔+/g, '۔ ')
        .replace(/\s*:\s*/g, '۔ ')
        .replace(/\s*;\s*/g, '، ')
        .replace(/\s+([،۔؟!])/g, '$1')
        .replace(/([،۔؟!])([^\s])/g, '$1 $2');

    return s.replace(/\s+/g, ' ').trim();
}

/**
 * Grammar-aware Classical Arabic normalization:
 * Keeps authentic Arabic tashkeel intact while removing foreign Latin tokens/brackets
 * so the Arabic scholar voice speaks pure, flowing Classical Arabic.
 */
function normalizeArabicForNaturalSpeech(raw: string): string {
    return raw
        .replace(/ﷺ/g, ' صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ ')
        .replace(/ؓ/g, ' رَضِيَ اللَّهُ عَنْهُ ')
        .replace(/﴾|﴿/g, ' ')
        .replace(/۝/g, '۔ ')
        .replace(/\([A-Za-z0-9\s.,'\-/:;&]+\)/g, ' ')
        .replace(/[A-Za-z]+/g, ' ')
        .replace(/[•▪▸►◆●]/g, '۔ ')
        .replace(/\s*:\s*/g, '، ')
        .replace(/؛/g, '، ')
        .replace(/\s+([،۔؟؛!])/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Grammar-aware English documentary normalization:
 * Expands every acronym/honorific/historical abbreviation into natural spoken English words
 * so the narrator NEVER spells out letters like "A S", "R A", "B C E", or "A H",
 * and strips any stray Arabic/Urdu script characters from the English stream.
 */
function normalizeEnglishForNaturalSpeech(raw: string): string {
    return raw
        .replace(/ﷺ/g, ', peace be upon him, ')
        .replace(/\(PBUH\)|\(SAW\)|\(S\.A\.W\.?\)|\bPBUH\b|\bSAW\b|\bS\.A\.W\.?\b/gi, ', peace be upon him, ')
        .replace(/\(RA\)|\(R\.A\.?\)|\bR\.A\.?\b/gi, ', may Allah be pleased with them, ')
        .replace(/\bRA\b/g, ', may Allah be pleased with them, ')
        .replace(/\(AS\)|\(A\.S\.?\)|\bA\.S\.?\b/gi, ', peace be upon him, ')
        .replace(/\bAS\b/g, ', peace be upon him, ')
        .replace(/\(SWT\)|\bSWT\b/gi, ', glorified and exalted is He, ')
        .replace(/\bHazrat\b/gi, 'Hazrat')
        // Respectful feminine honorific agreement for noble women in Islamic history
        .replace(/\b(Hazrat\s+(?:Maryam|Sarah|Hajra|Hawwa|Asiya|Khadijah|Aisha|Fatimah|Hafsa|Zainab|Umm\s+Salamah|Sumayyah|Nusaybah|Aminah|Halimah)),\s*peace be upon him,/gi, '$1, peace be upon her,')
        .replace(/\b(Hazrat\s+(?:Maryam|Sarah|Hajra|Hawwa|Asiya|Khadijah|Aisha|Fatimah|Hafsa|Zainab|Umm\s+Salamah|Sumayyah|Nusaybah|Aminah|Halimah)),\s*may Allah be pleased with them,/gi, '$1, may Allah be pleased with her,')
        .replace(/\bSurah\s+([A-Za-z'\-\s]+?)\s+(\d+):(\d+)(?:[–\-](\d+))?/gi, (_m, name, _ch, v1, v2) =>
            v2 ? `Surah ${name.trim()} Ayat ${v1} to ${v2}` : `Surah ${name.trim()} Ayat ${v1}`
        )
        .replace(/\b(\d+):(\d+)(?:[–\-](\d+))?\b/g, (_m, _ch, v1, v2) =>
            v2 ? `Ayat ${v1} to ${v2}` : `Ayat ${v1}`
        )
        .replace(/\b(\d+)\s*BCE\b/gi, '$1 before the common era')
        .replace(/\b(\d+)\s*CE\b/gi, '$1 of the common era')
        .replace(/\b(\d+)\s*AH\b/gi, '$1 after Hijrah')
        .replace(/\bBCE\b/gi, 'before the common era')
        .replace(/\bCE\b/gi, 'of the common era')
        .replace(/\bAH\b/gi, 'after Hijrah')
        .replace(/\be\.g\.\s*/gi, 'for example, ')
        .replace(/\bi\.e\.\s*/gi, 'that is, ')
        .replace(/\betc\./gi, 'and more')
        .replace(/\bvs\.?\b/gi, 'versus')
        .replace(/\bc\.\s*(\d+)/gi, 'around $1')
        .replace(/\b~(\d+)/g, 'about $1')
        .replace(/&/g, ' and ')
        .replace(/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/g, ' ')
        .replace(/[•▪▸►◆●]/g, '. ')
        .replace(/—|–/g, ', ')
        .replace(/\s*:\s*/g, ', ')
        .replace(/\s*;\s*/g, '. ')
        .replace(/,\s*,+/g, ', ')
        .replace(/\.\s*\.+/g, '. ')
        .replace(/\s+([,.;:!?])/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
}

function prepareSpeechText(text: string, lang: 'ar' | 'ur' | 'en'): string {
    const cleaned = text
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
        .replace(/["“”«»]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    if (lang === 'ar') return normalizeArabicForNaturalSpeech(cleaned);
    if (lang === 'ur') return normalizeUrduForNaturalSpeech(cleaned);
    return normalizeEnglishForNaturalSpeech(cleaned);
}

// Studio-grade Native MALE Neural Voice Profiles (fallback ONLY if all Gemini Charon models are unavailable)
// Keep pitch at 0Hz to avoid metallic/underwater pitch-shift distortion!
const MALE_VOICE_PROFILES = {
    ar: {
        // Authentic Saudi Classical Arabic Scholar Male — dignified, serene, crisp classical pronunciation
        voice: 'ar-SA-HamedNeural',
        lang: 'ar-SA',
        rate: '-6%',
        pitch: '0Hz',
    },
    ur: {
        // Authentic Native Pakistani Urdu Scholar Male — warm, natural Urdu storytelling cadence
        voice: 'ur-PK-AsadNeural',
        lang: 'ur-PK',
        rate: '-4%',
        pitch: '0Hz',
    },
    en: {
        // Authentic British BBC-style Documentary Narrator Male — crisp, warm, natural storytelling without pitch artifacts
        voice: 'en-GB-RyanNeural',
        lang: 'en-GB',
        rate: '-4%',
        pitch: '0Hz',
    },
} as const;

// Unified primary voice key — guarantees the EXACT SAME deep male documentary narrator
// across ALL Prophets, Main Headings, Points 1..N, Learn, Hadith, Duas, Discover, Practice, Bookmarks, and Chat!
const UNIFIED_PRIMARY_VOICE = 'Charon';
const CACHE_VOICE_TAG = 'Charon_v4';

// In-memory + persistent disk cache (v4: richly directed native Urdu/Arabic/English Charon takes saved permanently)
const MAX_AUDIO_CACHE = 2500;
const resolveDiskCacheDir = (): string => {
    const persistent = path.join(process.cwd(), '.tts_audio_cache_v4');
    try {
        fs.mkdirSync(persistent, { recursive: true });
        return persistent;
    } catch {
        const tmp = path.join(os.tmpdir(), 'ryh_tts_cache_v4');
        try { fs.mkdirSync(tmp, { recursive: true }); } catch {}
        return tmp;
    }
};
const DISK_CACHE_DIR = resolveDiskCacheDir();

type CachedTtsPayload = { audioBase64: string; mimeType: string; lang: string; voice: string };
const audioCache = new Map<string, CachedTtsPayload>();

// Single-flight map so duplicate concurrent requests share one synthesis call
const inFlightSynthesis = new Map<string, Promise<CachedTtsPayload | null>>();

// Serialized Edge TTS queue (used ONLY as secondary male-only fallback if Gemini is unavailable)
const MIN_EDGE_INTERVAL_MS = 500;
let edgeQueueTail: Promise<void> = Promise.resolve();
let lastEdgeCallFinishedAt = 0;
let edgeCooldownUntil = 0;
let edgeConsecutive429s = 0;

function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function makeCacheKey(voice: string, lang: string, text: string): string {
    const hash = crypto.createHash('sha256').update(`${voice}\0${lang}\0${text}`).digest('hex');
    return `${voice}_${lang}_${hash}`;
}

function getFromCache(key: string): CachedTtsPayload | null {
    const mem = audioCache.get(key);
    if (mem) return mem;
    try {
        const diskPath = path.join(DISK_CACHE_DIR, `${key}.json`);
        if (fs.existsSync(diskPath)) {
            const parsed = JSON.parse(fs.readFileSync(diskPath, 'utf8')) as CachedTtsPayload;
            if (parsed?.audioBase64) {
                audioCache.set(key, parsed);
                return parsed;
            }
        }
    } catch {}
    return null;
}

function saveToCache(key: string, value: CachedTtsPayload): void {
    if (audioCache.size >= MAX_AUDIO_CACHE) {
        const firstKey = audioCache.keys().next().value;
        if (firstKey) audioCache.delete(firstKey);
    }
    audioCache.set(key, value);
    try {
        const diskPath = path.join(DISK_CACHE_DIR, `${key}.json`);
        fs.writeFileSync(diskPath, JSON.stringify(value), 'utf8');
    } catch {}
}

/**
 * Wraps raw 16-bit signed little-endian mono PCM (e.g. Gemini TTS audio/L16;rate=24000)
 * in a valid 44-byte RIFF/WAVE header so all browsers play it natively via <audio>.
 */
function pcmToWavBuffer(pcmBuffer: Buffer, sampleRate = 24000, numChannels = 1, bitsPerSample = 16): Buffer {
    const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
    const blockAlign = (numChannels * bitsPerSample) / 8;
    const header = Buffer.alloc(44);
    header.write('RIFF', 0);
    header.writeUInt32LE(36 + pcmBuffer.length, 4);
    header.write('WAVE', 8);
    header.write('fmt ', 12);
    header.writeUInt32LE(16, 16); // PCM subchunk size
    header.writeUInt16LE(1, 20);  // AudioFormat 1 = PCM
    header.writeUInt16LE(numChannels, 22);
    header.writeUInt32LE(sampleRate, 24);
    header.writeUInt32LE(byteRate, 28);
    header.writeUInt16LE(blockAlign, 32);
    header.writeUInt16LE(bitsPerSample, 34);
    header.write('data', 36);
    header.writeUInt32LE(pcmBuffer.length, 40);
    return Buffer.concat([header, pcmBuffer]);
}

function isRateLimitError(err: unknown): boolean {
    const msg = String((err as any)?.message || err || '');
    return msg.includes('429') || msg.toLowerCase().includes('too many requests') || msg.toLowerCase().includes('rate limit');
}

function runInEdgeQueue<T>(task: () => Promise<T>): Promise<T> {
    const run = edgeQueueTail.then(async () => {
        const waitMs = Math.max(0, MIN_EDGE_INTERVAL_MS - (Date.now() - lastEdgeCallFinishedAt));
        if (waitMs > 0) await sleep(waitMs);
        try {
            return await task();
        } finally {
            lastEdgeCallFinishedAt = Date.now();
        }
    });
    edgeQueueTail = run.then(
        () => undefined,
        () => undefined
    );
    return run;
}

async function runEdgeOnce(text: string, profile: (typeof MALE_VOICE_PROFILES)[keyof typeof MALE_VOICE_PROFILES]): Promise<Buffer> {
    const tmpFile = path.join(os.tmpdir(), `ryh_tts_${Date.now()}_${crypto.randomBytes(6).toString('hex')}.mp3`);
    try {
        const tts = new EdgeTTS({
            voice: profile.voice,
            lang: profile.lang,
            outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
            rate: profile.rate,
            pitch: profile.pitch,
            timeout: 30000,
        });
        await tts.ttsPromise(text, tmpFile);
        if (fs.existsSync(tmpFile)) {
            const buf = fs.readFileSync(tmpFile);
            try { fs.unlinkSync(tmpFile); } catch {}
            return buf;
        }
        return Buffer.alloc(0);
    } catch (err) {
        try { if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile); } catch {}
        throw err;
    }
}

async function synthesizeWithEdgeMaleNeural(text: string, targetLang: 'ar' | 'ur' | 'en'): Promise<Buffer | null> {
    if (Date.now() < edgeCooldownUntil) {
        return null;
    }

    const profile = MALE_VOICE_PROFILES[targetLang];

    return runInEdgeQueue(async () => {
        if (Date.now() < edgeCooldownUntil) {
            return null;
        }

        for (let attempt = 0; attempt < 2; attempt++) {
            try {
                const buf = await runEdgeOnce(text, profile);
                if (buf.length > 0) {
                    edgeConsecutive429s = 0;
                    return buf;
                }
                return null;
            } catch (err) {
                if (isRateLimitError(err)) {
                    edgeConsecutive429s += 1;
                    if (attempt === 0) {
                        await sleep(900);
                        continue;
                    }
                    const cooldownMs = Math.min(60_000, 15_000 * Math.max(1, edgeConsecutive429s - 1));
                    edgeCooldownUntil = Date.now() + cooldownMs;
                    return null;
                }
                return null;
            }
        }
        return null;
    });
}

// Universal multi-model Charon pool (same exact documentary narrator voice across all models!)
// IMPORTANT:
// - gemini-2.5-flash-preview-tts supports natural directing instructions cleanly without speaking them,
//   so it runs FIRST to deliver authentic native Pakistani Urdu, Classical Arabic, and British documentary accents!
// - gemini-3.8-flash-tts and gemini-3.1-flash-tts-preview act as seamless instant failovers and MUST NOT receive
//   inline style instructions (otherwise they would read the prompt aloud).
const CHARON_MODEL_POOL: Array<{ model: string; supportsInlineDirection: boolean }> = [
    { model: 'gemini-2.5-flash-preview-tts', supportsInlineDirection: true },
    { model: 'gemini-3.8-flash-tts', supportsInlineDirection: false },
    { model: 'gemini-3.1-flash-tts-preview', supportsInlineDirection: false },
];

const modelCooldownUntil = new Map<string, number>();
let geminiQueueTail: Promise<void> = Promise.resolve();
let lastGeminiFinishedAt = 0;

function runInGeminiQueue<T>(task: () => Promise<T>): Promise<T> {
    const run = geminiQueueTail.then(async () => {
        const waitMs = Math.max(0, 450 - (Date.now() - lastGeminiFinishedAt));
        if (waitMs > 0) await sleep(waitMs);
        try {
            return await task();
        } finally {
            lastGeminiFinishedAt = Date.now();
        }
    });
    geminiQueueTail = run.then(
        () => undefined,
        () => undefined
    );
    return run;
}

/**
 * Primary UNI-BEST-VOICE-AGENT: Gemini Charon Documentary Narrator.
 * Same deep, warm, dignified male voice universally across ALL Prophets (Main Heading + Points 1..N),
 * Learn, Hadith, Duas, Discover, Bookmarks, and Chat in Arabic, Urdu, and English.
 */
async function synthesizeWithUnifiedCharonVoice(
    preparedText: string,
    targetLang: 'ar' | 'ur' | 'en',
    profileLang: string
): Promise<CachedTtsPayload | null> {
    const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    if (!apiKey) return null;

    const now = Date.now();
    const availableModels = CHARON_MODEL_POOL.filter(
        ({ model }) => (modelCooldownUntil.get(model) || 0) <= now
    );
    if (availableModels.length === 0) {
        return null;
    }

    const legacyDirection =
        targetLang === 'ar'
            ? 'Read the following Classical Arabic text aloud in a deep, dignified, native Saudi male Arabic scholar voice with serene reverence, clear tajweed-inspired articulation, and natural unhurried pauses. Do NOT read these instructions—speak ONLY the Arabic text below:'
            : targetLang === 'ur'
            ? 'Narrate the following Urdu Islamic documentary text in the warm, deep, expressive voice of a native Pakistani male scholar and master storyteller (Lahore/Karachi standard Urdu accent). Speak smoothly with natural breathing pauses at commas and full stops, heartfelt reverence, authentic pronunciation of Arabic-origin Urdu letters (ق, غ, خ, ص, ض, ط, ظ, ع, ح), and natural Urdu counting—NEVER like robotic reading. Do NOT read these instructions—speak ONLY the Urdu text below:'
            : 'Narrate the following Islamic history documentary script in a seasoned British male broadcast narrator voice with over 30 years of documentary experience: warm, calm, authoritative storytelling cadence with authentic Arabic and Urdu pronunciation for names, prophets, and Islamic terms. Do NOT read these instructions—speak ONLY the script below:';

    return runInGeminiQueue(async () => {
        const ai = new GoogleGenAI({
            apiKey,
            httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });

        for (const { model, supportsInlineDirection } of availableModels) {
            if ((modelCooldownUntil.get(model) || 0) > Date.now()) continue;

            const promptText = supportsInlineDirection
                ? `${legacyDirection}\n\n${preparedText}`
                : preparedText;

            for (let attempt = 0; attempt < 2; attempt++) {
                try {
                    const response = await ai.models.generateContent({
                        model,
                        contents: [
                            {
                                role: 'user',
                                parts: [{ text: promptText }],
                            },
                        ],
                        config: {
                            responseModalities: ['AUDIO'],
                            speechConfig: {
                                voiceConfig: {
                                    prebuiltVoiceConfig: { voiceName: UNIFIED_PRIMARY_VOICE },
                                },
                            },
                        },
                    });

                    const part = response.candidates?.[0]?.content?.parts?.[0];
                    const audioData = part?.inlineData?.data;
                    const rawMime = part?.inlineData?.mimeType || 'audio/wav';

                    if (!audioData) break;

                    if (/audio\/l16|pcm/i.test(rawMime)) {
                        const rateMatch = rawMime.match(/rate=(\d+)/i);
                        const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
                        const wavBuf = pcmToWavBuffer(Buffer.from(audioData, 'base64'), sampleRate, 1, 16);
                        return {
                            audioBase64: wavBuf.toString('base64'),
                            mimeType: 'audio/wav',
                            lang: profileLang,
                            voice: `${UNIFIED_PRIMARY_VOICE}:${model}`,
                        };
                    }

                    return {
                        audioBase64: audioData,
                        mimeType: rawMime,
                        lang: profileLang,
                        voice: `${UNIFIED_PRIMARY_VOICE}:${model}`,
                    };
                } catch (geminiErr: any) {
                    const errMsg = String(geminiErr?.message || geminiErr || '');
                    const isQuota =
                        errMsg.includes('429') ||
                        errMsg.includes('RESOURCE_EXHAUSTED') ||
                        errMsg.toLowerCase().includes('quota');
                    if (isQuota) {
                        const isDailyLimit = /per\s*day|GenerateRequestsPerDay/i.test(errMsg);
                        if (isDailyLimit) {
                            // Immediately fail over to the next Charon model instead of wasting time retrying
                            modelCooldownUntil.set(model, Date.now() + 10 * 60 * 1000);
                            break;
                        }
                        if (attempt === 0) {
                            await sleep(1200);
                            continue;
                        }
                        modelCooldownUntil.set(model, Date.now() + 25 * 1000);
                        break;
                    }
                    // Transient non-quota error on this model -> try next Charon model
                    break;
                }
            }
        }
        return null;
    });
}

export default async function handler(req: any, res: any) {
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    const { text, lang } = req.body || {};

    if (!text || typeof text !== 'string' || !text.trim()) {
        return res.status(400).json({ error: 'Text parameter is required' });
    }

    const targetLang = detectLanguage(text.trim(), lang);
    const fullPrepared = prepareSpeechText(text.trim(), targetLang);
    const preparedText = fullPrepared.length > 4500
        ? fullPrepared.slice(0, fullPrepared.lastIndexOf(' ', 4500) > 0 ? fullPrepared.lastIndexOf(' ', 4500) : 4500)
        : fullPrepared;

    if (!preparedText) {
        return res.status(400).json({ error: 'Empty speakable text' });
    }

    const profile = MALE_VOICE_PROFILES[targetLang];
    const cacheKey = makeCacheKey(CACHE_VOICE_TAG, profile.lang, preparedText);
    const cached = getFromCache(cacheKey);
    if (cached) {
        return res.status(200).json(cached);
    }

    let pending = inFlightSynthesis.get(cacheKey);
    if (!pending) {
        pending = (async () => {
            // 1. Primary UNI-BEST-VOICE-AGENT: Gemini 2.5 Flash TTS ("Charon")
            // Ensures 100% IDENTICAL deep male documentary voice across Intro, every Point 1..N,
            // Arabic, Urdu, and English with authentic Arabic/Urdu word adaptation.
            const charonResult = await synthesizeWithUnifiedCharonVoice(preparedText, targetLang, profile.lang);
            if (charonResult) {
                saveToCache(cacheKey, charonResult);
                return charonResult;
            }

            // 2. Secondary Male-Only Fallback: Serialized Edge Male Neural Voices
            const edgeFallbackKey = makeCacheKey(profile.voice, profile.lang, preparedText);
            const cachedEdge = getFromCache(edgeFallbackKey);
            if (cachedEdge) return cachedEdge;

            const audioBuffer = await synthesizeWithEdgeMaleNeural(preparedText, targetLang);
            if (audioBuffer && audioBuffer.length > 0) {
                const edgeResult: CachedTtsPayload = {
                    audioBase64: audioBuffer.toString('base64'),
                    mimeType: 'audio/mpeg',
                    lang: profile.lang,
                    voice: profile.voice,
                };
                saveToCache(edgeFallbackKey, edgeResult);
                return edgeResult;
            }

            return null;
        })().finally(() => {
            inFlightSynthesis.delete(cacheKey);
        });

        inFlightSynthesis.set(cacheKey, pending);
    }

    const result = await pending;
    if (result) {
        return res.status(200).json(result);
    }

    return res.status(200).json({
        fallback: true,
        notice: 'Using browser male speech synthesis fallback',
    });
}
