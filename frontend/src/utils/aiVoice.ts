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
            .replace(/رضی\s*اللہ\s*عنہا|رضي\s*الله\s*عنها/g, ' رضی اللہ عنہا ')
            .replace(/رضی\s*اللہ\s*عنہم|رضي\s*الله\s*عنهم/g, ' رضی اللہ عنہم ')
            .replace(/رضی\s*اللہ\s*عنہ|رضي\s*الله\s*عنه/g, ' رضی اللہ عنہ ')
            .replace(/\(RA\)|\(R\.A\.?\)|\bRA\b/gi, ' رضی اللہ عنہ ')
            .replace(/عَلَيْهِ\s*السَّلَامُ?|عليه\s*السلام/g, ' علیہ السلام ')
            .replace(/\(AS\)|\(A\.S\.?\)|\bAS\b/gi, ' علیہ السلام ')
            .replace(/تَعَالَى|تعالیٰ/g, 'تعالی')
            .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
            .replace(/\([A-Za-z0-9\s.,'\-/:;&]+\)/g, ' ')
            .replace(/[A-Za-z]+/g, ' ')
            .replace(/[•▪▸►◆●]/g, '۔ ')
            .replace(/ك/g, 'ک')
            .replace(/ي/g, 'ی')
            .replace(/ة/g, 'ہ')
            .replace(/ى/g, 'ی')
            .replace(/\s+/g, ' ')
            .trim();
    }
    return base
        .replace(/ﷺ/g, ', peace be upon him, ')
        .replace(/\(PBUH\)|\(SAW\)|\(S\.A\.W\.?\)|\bPBUH\b|\bSAW\b|\bS\.A\.W\.?\b/gi, ' peace be upon him ')
        .replace(/\(RA\)|\(R\.A\.?\)|\bR\.A\.?\b/gi, ' may Allah be pleased with them ')
        .replace(/\bRA\b/g, ' may Allah be pleased with them ')
        .replace(/\(AS\)|\(A\.S\.?\)|\bA\.S\.?\b/gi, ' peace be upon him ')
        .replace(/\bAS\b/g, ' peace be upon him ')
        .replace(/\(SWT\)|\bSWT\b/gi, ' glorified and exalted is He ')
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

export function playAiVoice(text: string, options: PlayVoiceOptions = {}): VoicePlaybackController {
    stopCurrentAiVoice();
    const mySessionId = ++activeVoiceSessionId;
    isCurrentPlaybackStopped = false;

    let isCancelled = false;
    let activeAudioEl: HTMLAudioElement | null = null;
    const langCode = resolveLangCode(text || '', options.lang);
    const speakable = cleanGrammarForSpeech(text || '', langCode);
    const chunks = chunkTextBySentences(speakable, 1450);

    const isAborted = () => isCancelled || isCurrentPlaybackStopped || mySessionId !== activeVoiceSessionId;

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

    const playSingleChunk = async (chunk: string, isFirst: boolean): Promise<boolean> => {
        if (isAborted()) return false;
        const langTag = langCode === 'ar' ? 'ar-SA' : langCode === 'ur' ? 'ur-PK' : 'en-GB';

        try {
            const response = await fetch('/api/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: chunk, lang: langTag }),
            });

            if (isAborted()) return false;

            if (response.ok) {
                const data = await response.json();
                if (isAborted()) return false;

                if (data && data.audioBase64) {
                    const mime = data.mimeType || 'audio/mpeg';
                    return await new Promise<boolean>((resolveChunk) => {
                        if (isAborted()) {
                            resolveChunk(false);
                            return;
                        }
                        const audio = new Audio(`data:${mime};base64,${data.audioBase64}`);
                        (audio as any).preservesPitch = true;
                        (audio as any).mozPreservesPitch = true;
                        (audio as any).webkitPreservesPitch = true;
                        audio.playbackRate = 1.0;
                        activeAudioEl = audio;
                        currentActiveAudio = audio;

                        audio.onplay = () => {
                            if (isFirst && !isAborted()) options.onStart?.();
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
            }
        } catch {
            return false;
        }
        return false;
    };

    const promise = new Promise<void>(async (resolve) => {
        if (!speakable || chunks.length === 0) {
            if (!isAborted()) options.onEnd?.();
            resolve();
            return;
        }

        for (let i = 0; i < chunks.length; i++) {
            if (isAborted()) break;
            const ok = await playSingleChunk(chunks[i], i === 0);
            if (isAborted()) break;
            if (!ok) {
                await new Promise<void>((resFallback) =>
                    playBrowserFallback(chunks[i], langCode, i === 0 ? options : {}, resFallback, mySessionId)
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

export async function waitVoicePause(ms = 400): Promise<void> {
    if (isCurrentPlaybackStopped) return;
    const snap = activeVoiceSessionId;
    await new Promise(resolve => setTimeout(resolve, ms));
    if (snap !== activeVoiceSessionId) return;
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
        let targetVoice: SpeechSynthesisVoice | undefined;
        if (langCode === 'ar') {
            targetVoice =
                voices.find(v => /ar/i.test(v.lang) && /hamed|maged|tariq|naayf|zayd|male/i.test(v.name)) ||
                voices.find(v => v.lang.toLowerCase().startsWith('ar-sa')) ||
                voices.find(v => v.lang.toLowerCase().startsWith('ar'));
        } else if (langCode === 'ur') {
            targetVoice =
                voices.find(v => /ur/i.test(v.lang) && /asad|salman|male/i.test(v.name)) ||
                voices.find(v => v.lang.toLowerCase().startsWith('ur-pk')) ||
                voices.find(v => v.lang.toLowerCase().startsWith('ur'));
        } else {
            targetVoice =
                voices.find(v => /en-gb/i.test(v.lang) && /ryan|daniel|george|oliver|arthur|male/i.test(v.name)) ||
                voices.find(v => /en/i.test(v.lang) && /ryan|daniel|george|david|mark|alex|male/i.test(v.name)) ||
                voices.find(v => v.lang.toLowerCase().startsWith('en-gb')) ||
                voices.find(v => v.lang.toLowerCase().startsWith('en'));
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
            utter.rate = langCode === 'ar' ? 0.86 : langCode === 'ur' ? 0.90 : 0.92;
            utter.pitch = 0.88;
            if (targetVoice) utter.voice = targetVoice;

            utter.onstart = () => {
                if (!started) {
                    started = true;
                    options.onStart?.();
                }
            };
            utter.onend = () => {
                idx++;
                setTimeout(speakNext, 160);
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
