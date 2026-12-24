// Unified Voice Agent Synthesizer
// Professional native MALE accent selection for Arabic (ar-SA), Urdu (ur-PK), and English (en-GB)
// Grammar-aware pronunciation (no letter-splitting, no foreign script bleed) + smart sentence chunking for long stories.

export interface PlayVoiceOptions {
    lang?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (err: any) => void;
}

export interface VoicePlaybackController {
    stop: () => void;
    promise: Promise<void>;
}

let currentActiveAudio: HTMLAudioElement | null = null;
let isCurrentPlaybackStopped = false;
let activeVoiceSessionId = 0;

export function stopCurrentAiVoice(): void {
    activeVoiceSessionId += 1;
    isCurrentPlaybackStopped = true;
    if (currentActiveAudio) {
        try {
            currentActiveAudio.pause();
            currentActiveAudio.currentTime = 0;
            currentActiveAudio.onended = null;
            currentActiveAudio.onerror = null;
            currentActiveAudio.src = '';
        } catch {}
        currentActiveAudio = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
            window.speechSynthesis.cancel();
        } catch {}
    }
}

function resolveLangCode(text: string, requested?: string): 'ar' | 'ur' | 'en' {
    if (requested && requested !== 'auto') {
        const lower = requested.toLowerCase();
        if (lower.startsWith('ar')) return 'ar';
        if (lower.startsWith('ur')) return 'ur';
        if (lower.startsWith('en')) return 'en';
    }
    const clean = text.trim();
    if (/[\u0679\u0686\u0698\u06AF\u06BA\u06BE\u06C1\u06D2]/.test(clean)) return 'ur';
    if (/[\u0600-\u06FF]/.test(clean)) return 'ar';
    return 'en';
}

function cleanGrammarForSpeech(text: string, langCode: 'ar' | 'ur' | 'en'): string {
    const base = text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim();
    if (langCode === 'ar') {
        return base
            .replace(/ﷺ/g, ' صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ ')
            .replace(/ؓ/g, ' رَضِيَ اللَّهُ عَنْهُ ')
            .replace(/\([A-Za-z0-9\s.,'\-/:;&]+\)/g, ' ')
            .replace(/[A-Za-z]+/g, ' ')
            .replace(/[•▪▸►◆●]/g, '۔ ')
            .replace(/\s+/g, ' ')
            .trim();
    }
    if (langCode === 'ur') {
        return base
            .replace(/ﷺ/g, ' صلی اللہ علیہ وسلم ')
            .replace(/صَلَّى\s*اللَّهُ\s*عَلَيْهِ\s*وَسَلَّمَ?/g, ' صلی اللہ علیہ وسلم ')
            .replace(/صلی\s*اللہ\s*علیہ\s*و\s*سلم/g, ' صلی اللہ علیہ وسلم ')
            .replace(/صلي\s*الله\s*عليه\s*و\s*سلم/g, ' صلی اللہ علیہ وسلم ')
            .replace(/\(PBUH\)|\(SAW\)|\(S\.A\.W\.?\)|\bPBUH\b|\bSAW\b/gi, ' صلی اللہ علیہ وسلم ')
            .replace(/ؓ/g, ' رضی اللہ عنہ ')
            .replace(/رضی\s*اللہ\s*عنہما/g, ' رضی اللہ عنہما ')
            .replace(/رضی\s*اللہ\s*عنہا|رضي\s*الله\s*عنها/g, ' رضی اللہ عنہا ')
            .replace(/رضی\s*اللہ\s*عنہم|رضي\s*الله\s*عنهم/g, ' رضی اللہ عنہم ')
            .replace(/رضی\s*اللہ\s*عنہ|رضي\s*الله\s*عنه/g, ' رضی اللہ عنہ ')
            .replace(/\(RA\)|\(R\.A\.?\)|\bRA\b/gi, ' رضی اللہ عنہ ')
            .replace(/عَلَيْهِمَا\s*السَّلَامُ?|عليهما\s*السلام|علیہما\s*السلام/g, ' علیہما السلام ')
            .replace(/عَلَيْهِمُ?\s*السَّلَامُ?|عليهم\s*السلام|علیہم\s*السلام/g, ' علیہم السلام ')
            .replace(/عَلَيْهَا\s*السَّلَامُ?|عليها\s*السلام|علیہا\s*السلام/g, ' علیہا السلام ')
            .replace(/عَلَيْهِ\s*السَّلَامُ?|عليه\s*السلام/g, ' علیہ السلام ')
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
            .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
            .replace(/\bSurah\s+([A-Za-z'\-\s]+?)\s+(\d+):(\d+)(?:[–\-](\d+))?/gi, (_m, _name, _ch, v1, v2) =>
                v2 ? ` سورہ آیت ${v1} تا ${v2} ` : ` سورہ آیت ${v1} `
            )
            .replace(/\b(\d+):(\d+)(?:[–\-](\d+))?\b/g, (_m, _ch, v1, v2) =>
                v2 ? ` آیت ${v1} تا ${v2} ` : ` آیت ${v1} `
            )
            .replace(/\([A-Za-z0-9\s.,'\-/:;&]+\)/g, ' ')
            .replace(/[A-Za-z]+/g, ' ')
            .replace(/[•▪▸►◆●]/g, '۔ ')
            .replace(/\s*[—–]\s*/g, '، ')
            .replace(/ك/g, 'ک')
            .replace(/ي/g, 'ی')
            .replace(/ة/g, 'ہ')
            .replace(/ى/g, 'ی')
            .replace(/\s+/g, ' ')
            .trim();
    }
    return base
        .replace(/ﷺ/g, ', peace be upon him, ')
        .replace(/\(PBUH\)|\(SAW\)|\(S\.A\.W\.?\)|\bPBUH\b|\bSAW\b|\bS\.A\.W\.?\b/gi, ', peace be upon him, ')
        .replace(/\(RA\)|\(R\.A\.?\)|\bR\.A\.?\b/gi, ', may Allah be pleased with them, ')
        .replace(/\bRA\b/g, ', may Allah be pleased with them, ')
        .replace(/\(AS\)|\(A\.S\.?\)|\bA\.S\.?\b/gi, ', peace be upon him, ')
        .replace(/\bAS\b/g, ', peace be upon him, ')
        .replace(/\(SWT\)|\bSWT\b/gi, ', glorified and exalted is He, ')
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
        .replace(/&/g, ' and ')
        .replace(/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/g, ' ')
        .replace(/[•▪▸►◆●]/g, '. ')
        .replace(/—|–/g, ', ')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Splits long stories cleanly on sentence boundaries so long narratives play start-to-finish
 * with zero cutoffs and zero mid-word breaks.
 */
function chunkTextBySentences(text: string, maxChunkLen = 1400): string[] {
    if (text.length <= maxChunkLen) return [text];

    const sentences = text
        .split(/(?<=[.?!؟۔])\s+/)
        .map(s => s.trim())
        .filter(Boolean);

    const chunks: string[] = [];
    let current = '';

    for (const sentence of sentences) {
        if (!current) {
            if (sentence.length <= maxChunkLen) {
                current = sentence;
            } else {
                // Split extra-long single sentence on whitespace safely
                let rest = sentence;
                while (rest.length > maxChunkLen) {
                    const idx = rest.lastIndexOf(' ', maxChunkLen);
                    const cut = idx > 200 ? idx : maxChunkLen;
                    chunks.push(rest.slice(0, cut).trim());
                    rest = rest.slice(cut).trim();
                }
                if (rest) current = rest;
            }
        } else if (current.length + 1 + sentence.length <= maxChunkLen) {
            current = `${current} ${sentence}`;
        } else {
            chunks.push(current);
            current = sentence;
        }
    }
    if (current) chunks.push(current);
    return chunks;
}

export interface VoiceSequenceSegment {
    text?: string;
    lang: string;
}

export interface PlayVoiceSequenceOptions {
    onSegmentStart?: (index: number, segment: VoiceSequenceSegment) => void;
    onEnd?: () => void;
    onError?: (err: any) => void;
}

interface TtsAudioPayload {
    audioBase64: string;
    mimeType: string;
}

const ttsAudioCache = new Map<string, TtsAudioPayload>();
const inFlightTtsRequests = new Map<string, Promise<TtsAudioPayload | null>>();
const MAX_TTS_CACHE_SIZE = 300;

const IDB_NAME = 'ryh_voice_cache_v1';
const IDB_STORE = 'clips';
const IDB_VERSION = 1;
let idbPromise: Promise<IDBDatabase | null> | null = null;

function openVoiceDb(): Promise<IDBDatabase | null> {
    if (typeof window === 'undefined' || typeof indexedDB === 'undefined') {
        return Promise.resolve(null);
    }
    if (!idbPromise) {
        idbPromise = new Promise<IDBDatabase | null>((resolve) => {
            try {
                const req = indexedDB.open(IDB_NAME, IDB_VERSION);
                req.onupgradeneeded = () => {
                    const db = req.result;
                    if (!db.objectStoreNames.contains(IDB_STORE)) {
                        db.createObjectStore(IDB_STORE);
                    }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => resolve(null);
            } catch {
                resolve(null);
            }
        });
    }
    return idbPromise;
}

async function hashCacheKey(raw: string): Promise<string> {
    // Fast FNV-1a dual-lane hash (synchronous, zero browser API failures)
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    for (let i = 0; i < raw.length; i++) {
        const c = raw.charCodeAt(i);
        h1 ^= c;
        h1 = Math.imul(h1, 0x01000193);
        h2 ^= c + i;
        h2 = Math.imul(h2, 0x85ebca6b);
    }
    return `v4_${(h1 >>> 0).toString(16)}_${(h2 >>> 0).toString(16)}_${raw.length}`;
}

async function getIdbClip(key: string): Promise<TtsAudioPayload | null> {
    const db = await openVoiceDb();
    if (!db) return null;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(IDB_STORE, 'readonly');
            const req = tx.objectStore(IDB_STORE).get(key);
            req.onsuccess = () => resolve((req.result as TtsAudioPayload) || null);
            req.onerror = () => resolve(null);
        } catch {
            resolve(null);
        }
    });
}

async function setIdbClip(key: string, payload: TtsAudioPayload): Promise<void> {
    const db = await openVoiceDb();
    if (!db) return;
    try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(payload, key);
    } catch {}
}

function setTtsCache(key: string, value: TtsAudioPayload): void {
    if (ttsAudioCache.size >= MAX_TTS_CACHE_SIZE) {
        const firstKey = ttsAudioCache.keys().next().value;
        if (firstKey !== undefined) ttsAudioCache.delete(firstKey);
    }
    ttsAudioCache.set(key, value);
}

function fetchTtsPayload(chunk: string, langTag: string): Promise<TtsAudioPayload | null> {
    const cacheKey = `${langTag}::${chunk}`;
    const cached = ttsAudioCache.get(cacheKey);
    if (cached) return Promise.resolve(cached);

    const existing = inFlightTtsRequests.get(cacheKey);
    if (existing) return existing;

    const reqPromise = (async (): Promise<TtsAudioPayload | null> => {
        // 1. Check permanent IndexedDB browser store first (0ms replay, zero fetch, zero model change!)
        const idbKey = await hashCacheKey(cacheKey);
        const savedClip = await getIdbClip(idbKey);
        if (savedClip && savedClip.audioBase64) {
            setTtsCache(cacheKey, savedClip);
            return savedClip;
        }

        // 2. Fetch once from server persistent cache / unified voice agent and save permanently
        const response = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: chunk, lang: langTag }),
        });
        if (!response.ok) return null;
        const data = await response.json();
        if (data && data.audioBase64) {
            const payload: TtsAudioPayload = {
                audioBase64: data.audioBase64,
                mimeType: data.mimeType || 'audio/mpeg',
            };
            setTtsCache(cacheKey, payload);
            void setIdbClip(idbKey, payload);
            return payload;
        }
        return null;
    })()
        .catch(() => null)
        .finally(() => {
            inFlightTtsRequests.delete(cacheKey);
        });

    inFlightTtsRequests.set(cacheKey, reqPromise);
    return reqPromise;
}

/**
 * Quietly pre-saves English, Urdu, or Arabic audio clips into IndexedDB + server disk cache
 * so clicking Play later starts instantaneously with zero delay or repeat fetches.
 */
export async function prefetchAiVoiceSequence(segments: VoiceSequenceSegment[]): Promise<void> {
    for (const seg of segments) {
        if (!seg.text || !seg.text.trim()) continue;
        const langCode = resolveLangCode(seg.text, seg.lang);
        const speakable = cleanGrammarForSpeech(seg.text, langCode);
        if (!speakable) continue;
        const langTag = langCode === 'ar' ? 'ar-SA' : langCode === 'ur' ? 'ur-PK' : 'en-GB';
        const chunks = chunkTextBySentences(speakable, 1200);
        // Only warm the first chunk gently to avoid network congestion
        if (chunks[0]) {
            await fetchTtsPayload(chunks[0], langTag);
        }
    }
}

interface PreparedChunk {
    chunk: string;
    langCode: 'ar' | 'ur' | 'en';
    langTag: string;
    segmentIndex: number;
    isFirstInSegment: boolean;
}

export function playAiVoiceSequence(
    segments: VoiceSequenceSegment[],
    options: PlayVoiceSequenceOptions = {}
): VoicePlaybackController {
    stopCurrentAiVoice();
    const mySessionId = ++activeVoiceSessionId;
    isCurrentPlaybackStopped = false;

    let isCancelled = false;
    let activeAudioEl: HTMLAudioElement | null = null;
    const isAborted = () => isCancelled || isCurrentPlaybackStopped || mySessionId !== activeVoiceSessionId;

    const prepared: PreparedChunk[] = [];
    segments.forEach((seg, segmentIndex) => {
        if (!seg.text || !seg.text.trim()) return;
        const langCode = resolveLangCode(seg.text, seg.lang);
        const speakable = cleanGrammarForSpeech(seg.text, langCode);
        if (!speakable) return;
        const langTag = langCode === 'ar' ? 'ar-SA' : langCode === 'ur' ? 'ur-PK' : 'en-GB';
        const chunks = chunkTextBySentences(speakable, 1200);
        chunks.forEach((chunk, ci) => {
            prepared.push({
                chunk,
                langCode,
                langTag,
                segmentIndex,
                isFirstInSegment: ci === 0,
            });
        });
    });

    const stop = () => {
        isCancelled = true;
        if (activeAudioEl) {
            try {
                activeAudioEl.pause();
                activeAudioEl.currentTime = 0;
                activeAudioEl.onended = null;
                activeAudioEl.onerror = null;
                activeAudioEl.src = '';
            } catch {}
            activeAudioEl = null;
        }
        if (mySessionId === activeVoiceSessionId) {
            stopCurrentAiVoice();
        }
    };

    const promise = new Promise<void>(async (resolve) => {
        if (prepared.length === 0) {
            if (!isAborted()) options.onEnd?.();
            resolve();
            return;
        }

        // Fetch one chunk at a time, prefetching only the single next chunk right as playback starts
        // so Arabic -> Urdu -> English transitions remain instant without triggering TTS 429 bursts.
        const payloadPromises: Array<Promise<TtsAudioPayload | null> | undefined> = [];
        const ensureFetch = (idx: number): Promise<TtsAudioPayload | null> => {
            if (!payloadPromises[idx]) {
                payloadPromises[idx] = fetchTtsPayload(prepared[idx].chunk, prepared[idx].langTag);
            }
            return payloadPromises[idx]!;
        };

        for (let i = 0; i < prepared.length; i++) {
            if (isAborted()) break;
            const item = prepared[i];

            const payload = await ensureFetch(i);
            if (isAborted()) break;

            // Only prefetch the single next chunk while the current audio is playing
            if (i + 1 < prepared.length) ensureFetch(i + 1);

            let playedOk = false;
            if (payload) {
                playedOk = await new Promise<boolean>((resolveChunk) => {
                    if (isAborted()) {
                        resolveChunk(false);
                        return;
                    }
                    const audio = new Audio(`data:${payload.mimeType};base64,${payload.audioBase64}`);
                    (audio as any).preservesPitch = true;
                    (audio as any).mozPreservesPitch = true;
                    (audio as any).webkitPreservesPitch = true;
                    audio.playbackRate = 1.0;
                    activeAudioEl = audio;
                    currentActiveAudio = audio;

                    audio.onplay = () => {
                        if (item.isFirstInSegment && !isAborted()) {
                            options.onSegmentStart?.(item.segmentIndex, segments[item.segmentIndex]);
                        }
                    };
                    audio.onended = () => {
                        if (currentActiveAudio === audio) currentActiveAudio = null;
                        if (activeAudioEl === audio) activeAudioEl = null;
                        resolveChunk(true);
                    };
                    audio.onerror = () => {
                        if (currentActiveAudio === audio) currentActiveAudio = null;
                        if (activeAudioEl === audio) activeAudioEl = null;
                        resolveChunk(false);
                    };

                    audio.play().catch(() => {
                        if (currentActiveAudio === audio) currentActiveAudio = null;
                        if (activeAudioEl === audio) activeAudioEl = null;
                        resolveChunk(false);
                    });
                });
            }

            if (isAborted()) break;
            if (!playedOk) {
                await new Promise<void>((resFallback) =>
                    playBrowserFallback(
                        item.chunk,
                        item.langCode,
                        item.isFirstInSegment
                            ? { onStart: () => options.onSegmentStart?.(item.segmentIndex, segments[item.segmentIndex]) }
                            : {},
                        resFallback,
                        mySessionId
                    )
                );
            }
        }

        if (!isAborted()) {
            options.onEnd?.();
        }
        resolve();
    });

    return { stop, promise };
}

export function playAiVoice(text: string, options: PlayVoiceOptions = {}): VoicePlaybackController {
    return playAiVoiceSequence([{ text, lang: options.lang || 'auto' }], {
        onSegmentStart: () => options.onStart?.(),
        onEnd: options.onEnd,
        onError: options.onError,
    });
}

export async function waitVoicePause(_ms = 0): Promise<void> {
    return;
}

function playBrowserFallback(
    text: string,
    langCode: 'ar' | 'ur' | 'en',
    options: PlayVoiceOptions,
    resolve: () => void,
    sessionId: number
) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        options.onEnd?.();
        resolve();
        return;
    }

    try {
        window.speechSynthesis.cancel();
        const sentences = text
            .split(/(?<=[.?!؟۔\n])\s+/)
            .map(s => s.trim())
            .filter(Boolean);

        if (sentences.length === 0) {
            options.onEnd?.();
            resolve();
            return;
        }

        const voices = window.speechSynthesis.getVoices();
        const FEMALE_VOICE_RE = /female|zira|hazel|susan|samantha|victoria|karen|tessa|aria|jenny|sonia|libby|maisie|salma|fatima|zariyah|uzma|hoda|laila|sara|emma|olivia|ava|clara|katja|anna|amelie|moira|fiona|serena|kate|helen/i;
        const maleVoices = voices.filter(v => !FEMALE_VOICE_RE.test(v.name));
        let targetVoice: SpeechSynthesisVoice | undefined;
        if (langCode === 'ar') {
            targetVoice =
                maleVoices.find(v => /ar/i.test(v.lang) && /hamed|maged|tariq|naayf|zayd|male/i.test(v.name)) ||
                maleVoices.find(v => v.lang.toLowerCase().startsWith('ar-sa')) ||
                maleVoices.find(v => v.lang.toLowerCase().startsWith('ar'));
        } else if (langCode === 'ur') {
            targetVoice =
                maleVoices.find(v => /ur/i.test(v.lang) && /asad|salman|male/i.test(v.name)) ||
                maleVoices.find(v => v.lang.toLowerCase().startsWith('ur-pk')) ||
                maleVoices.find(v => v.lang.toLowerCase().startsWith('ur'));
        } else {
            targetVoice =
                maleVoices.find(v => /en-gb/i.test(v.lang) && /ryan|daniel|george|oliver|arthur|male/i.test(v.name)) ||
                maleVoices.find(v => /en/i.test(v.lang) && /ryan|daniel|george|david|mark|alex|male/i.test(v.name)) ||
                maleVoices.find(v => v.lang.toLowerCase().startsWith('en-gb')) ||
                maleVoices.find(v => v.lang.toLowerCase().startsWith('en'));
        }

        // Never fall back to a female voice if only female system voices exist
        if (!targetVoice && voices.length > 0 && maleVoices.length === 0) {
            options.onEnd?.();
            resolve();
            return;
        }

        let idx = 0;
        let started = false;

        const speakNext = () => {
            if (isCurrentPlaybackStopped || sessionId !== activeVoiceSessionId || idx >= sentences.length) {
                if (sessionId === activeVoiceSessionId) options.onEnd?.();
                resolve();
                return;
            }
            const utter = new SpeechSynthesisUtterance(sentences[idx]);
            utter.lang = langCode === 'ar' ? 'ar-SA' : langCode === 'ur' ? 'ur-PK' : 'en-GB';
            utter.rate = langCode === 'ar' ? 0.86 : langCode === 'ur' ? 0.90 : 0.90;
            utter.pitch = 0.84;
            if (targetVoice) utter.voice = targetVoice;

            utter.onstart = () => {
                if (!started) {
                    started = true;
                    options.onStart?.();
                }
            };
            utter.onend = () => {
                idx++;
                speakNext();
            };
            utter.onerror = () => {
                idx++;
                speakNext();
            };
            window.speechSynthesis.speak(utter);
        };

        speakNext();
    } catch {
        options.onEnd?.();
        resolve();
    }
}
