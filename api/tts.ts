import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { EdgeTTS } from 'node-edge-tts';
import { GoogleGenAI } from "@google/genai";

// In-memory cache for instant repeat playback
const audioCache = new Map<string, { audioBase64: string; mimeType: string; lang: string; voice: string }>();

// Smart cooldown tracker for Gemini TTS fallback if quota is hit
let geminiQuotaExceededUntil = 0;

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
        .replace(/رضی\s*اللہ\s*عنہا/g, ' رضی اللہ عنہا ')
        .replace(/رضی\s*اللہ\s*عنہم/g, ' رضی اللہ عنہم ')
        .replace(/رضی\s*اللہ\s*عنہ/g, ' رضی اللہ عنہ ')
        .replace(/\(RA\)|\(R\.A\.?\)|\bRA\b/gi, ' رضی اللہ عنہ ')
        .replace(/عَلَيْهِ\s*السَّلَامُ?/g, ' علیہ السلام ')
        .replace(/عليه\s*السلام/g, ' علیہ السلام ')
        .replace(/\(AS\)|\(A\.S\.?\)|\bAS\b/gi, ' علیہ السلام ')
        .replace(/جَلَّ\s*جَلَالُهُ?/g, ' جل جلالہ ')
        .replace(/تَعَالَى|تعالیٰ/g, 'تعالی')
        // Convert inline Arabic/Urdu short symbols smoothly
        .replace(/ہجری/g, 'ہجری')
        // Remove stray parenthetical English abbreviations or Latin letters so Urdu voice never spells English letters
        .replace(/\([A-Za-z0-9\s.,'\-/:;&]+\)/g, ' ')
        .replace(/[A-Za-z]+/g, ' ')
        // Replace bullet characters with natural full stop pauses
        .replace(/[•▪▸►◆●]/g, '۔ ');

    // Strip Arabic harakat/tashkeel for crisp Pakistani Urdu neural pronunciation
    s = stripDiacritics(s);

    // Normalize Arabic glyphs into standard Urdu orthography
    s = s
        .replace(/ك/g, 'ک')
        .replace(/ي/g, 'ی')
        .replace(/ة/g, 'ہ')
        .replace(/ى/g, 'ی')
        .replace(/ؤ/g, 'و')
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
        .replace(/\bSurah\s+([A-Za-z'\-\s]+?)\s+(\d+):(\d+)(?:[–\-](\d+))?/gi, (_m, name, ch, v1, v2) =>
            v2 ? `Surah ${name.trim()}, chapter ${ch}, verses ${v1} to ${v2}` : `Surah ${name.trim()}, chapter ${ch}, verse ${v1}`
        )
        .replace(/\b(\d+):(\d+)(?:[–\-](\d+))?\b/g, (_m, ch, v1, v2) =>
            v2 ? `chapter ${ch}, verses ${v1} to ${v2}` : `chapter ${ch}, verse ${v1}`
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

// Studio-grade Native MALE Neural Voice Profiles
const MALE_VOICE_PROFILES = {
    ar: {
        // Authentic Elder Saudi Classical Arabic Scholar Male — dignified, grammatically careful, deep serene cadence
        voice: 'ar-SA-HamedNeural',
        lang: 'ar-SA',
        rate: '-13%',
        pitch: '-5Hz',
    },
    ur: {
        // Authentic Native Pakistani Urdu Scholar Male — crisp, natural Urdu grammar, zero letter-splitting
        voice: 'ur-PK-AsadNeural',
        lang: 'ur-PK',
        rate: '-6%',
        pitch: '-2Hz',
    },
    en: {
        // Veteran British Documentary Narrator Male (30+ yrs Islamic history style) — poised, warm, deeply authoritative storytelling
        voice: 'en-GB-RyanNeural',
        lang: 'en-GB',
        rate: '-9%',
        pitch: '-6Hz',
    },
} as const;

async function synthesizeWithEdgeMaleNeural(text: string, targetLang: 'ar' | 'ur' | 'en'): Promise<Buffer | null> {
    const profile = MALE_VOICE_PROFILES[targetLang];
    const tmpFile = path.join(os.tmpdir(), `ryh_tts_${Date.now()}_${crypto.randomBytes(6).toString('hex')}.mp3`);

    try {
        const tts = new EdgeTTS({
            voice: profile.voice,
            lang: profile.lang,
            outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
            rate: profile.rate,
            pitch: profile.pitch,
            timeout: 25000,
        });

        await tts.ttsPromise(text, tmpFile);
        if (fs.existsSync(tmpFile)) {
            const buf = fs.readFileSync(tmpFile);
            try { fs.unlinkSync(tmpFile); } catch {}
            return buf.length > 0 ? buf : null;
        }
    } catch (err) {
        console.warn(`Edge male neural TTS notice (${profile.voice}):`, err);
        try { if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile); } catch {}
    }
    return null;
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
    // Allow generous single-chunk synthesis up to 3500 chars without cutting words mid-token
    const preparedText = fullPrepared.length > 3500
        ? fullPrepared.slice(0, fullPrepared.lastIndexOf(' ', 3500) > 0 ? fullPrepared.lastIndexOf(' ', 3500) : 3500)
        : fullPrepared;

    if (!preparedText) {
        return res.status(400).json({ error: 'Empty speakable text' });
    }

    const profile = MALE_VOICE_PROFILES[targetLang];
    const cacheKey = `${profile.voice}_${preparedText.slice(0, 360)}_${preparedText.length}`;
    if (audioCache.has(cacheKey)) {
        return res.status(200).json(audioCache.get(cacheKey));
    }

    // 1. Primary: Native MALE Neural Voices (Arabic Hamed, Urdu Asad, Documentary English Ryan)
    const audioBuffer = await synthesizeWithEdgeMaleNeural(preparedText, targetLang);
    if (audioBuffer && audioBuffer.length > 0) {
        const result = {
            audioBase64: audioBuffer.toString('base64'),
            mimeType: 'audio/mpeg',
            lang: profile.lang,
            voice: profile.voice,
        };

        if (audioCache.size > 400) {
            const firstKey = audioCache.keys().next().value;
            if (firstKey) audioCache.delete(firstKey);
        }
        audioCache.set(cacheKey, result);
        return res.status(200).json(result);
    }

    // 2. Secondary Fallback: Gemini TTS with deep MALE voice ("Charon")
    if (Date.now() > geminiQuotaExceededUntil) {
        const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
        if (apiKey) {
            try {
                const ai = new GoogleGenAI({
                    apiKey,
                    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
                });

                const styleHint =
                    targetLang === 'ar'
                        ? 'Authentic native Classical Arabic male scholar voice. Read words naturally as a whole with classical grammar and serene reverence, never spelling individual letters.'
                        : targetLang === 'ur'
                        ? 'Authentic native Pakistani Urdu male narrator voice. Pronounce every Urdu word and honorific smoothly according to natural Urdu grammar, never spelling individual letters.'
                        : 'Seasoned, veteran British male Islamic history documentary narrator with over 30 years of broadcast experience. Speak with rich warmth, calm scholarly authority, poise, unhurried documentary cadence, natural pronunciation of Islamic names and honorifics, and expressive breathing pauses between historical events. Never read robotically or spell out abbreviations.';

                const response = await ai.models.generateContent({
                    model: "gemini-3.8-flash-lite-tts",
                    contents: [
                        {
                            role: "user",
                            parts: [
                                {
                                    text: preparedText,
                                    speechMetadata: { style: styleHint },
                                },
                            ],
                        },
                    ],
                    config: {
                        responseModalities: ["AUDIO"],
                        speechConfig: {
                            voiceConfig: {
                                prebuiltVoiceConfig: { voiceName: "Charon" },
                            },
                        },
                    },
                });

                const part = response.candidates?.[0]?.content?.parts?.[0];
                const audioData = part?.inlineData?.data;
                const mimeType = part?.inlineData?.mimeType || "audio/wav";

                if (audioData) {
                    const result = { audioBase64: audioData, mimeType, lang: profile.lang, voice: 'Charon' };
                    audioCache.set(cacheKey, result);
                    return res.status(200).json(result);
                }
            } catch (geminiErr: any) {
                const errMsg = String(geminiErr?.message || geminiErr || '');
                if (errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED') || errMsg.includes('quota')) {
                    geminiQuotaExceededUntil = Date.now() + 6 * 60 * 60 * 1000;
                }
            }
        }
    }

    return res.status(200).json({
        fallback: true,
        notice: 'Using browser male speech synthesis fallback',
    });
}
