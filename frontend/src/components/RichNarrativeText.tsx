import React from 'react';

interface RichNarrativeTextProps {
    text: string;
    lang: 'en' | 'ur';
    className?: string;
}

const QURAN_HINT_RE =
    /quran|surah|ayah|ayat|allah\s+(?:reveals|revealed|declares|declared|says|said|commands|commanded|reminded|recorded|warns|warned|replied|answered|forgave)|verse\s*\(\d|قرآن|سورہ|سورۃ|آیت|اللہ\s*(?:تعالیٰ\s*)?(?:نے\s*)?(?:فرمایا|نازل|ارشاد|کا\s*فرمان)|رب\s*نے\s*فرمایا|\(\d+:\d+/i;

const HADITH_HINT_RE =
    /prophet|messenger|muhammad|sahih|bukhari|muslim|tirmidhi|dawud|hadith|declared|answered|replied|said:|whispered|proclaimed|نبی|رسول|حضور|حدیث|صحیح\s*بخاری|صحیح\s*مسلم|ترمذی|فرمایا|ارشاد\s*فرمایا|خطبہ/i;

/**
 * Renders rich English or Urdu narrative paragraphs with quoted Quranic verses
 * highlighted in BLUE (" ... ") and quoted Hadiths/Prophetic sayings highlighted in GREEN (" ... ").
 */
export default function RichNarrativeText({ text, lang, className = '' }: RichNarrativeTextProps) {
    // Match curly quotes “...” or straight quotes "..."
    const parts = text.split(/(“[^”]+”|"[^"]+")/g);

    return (
        <p
            className={className}
            dir={lang === 'ur' ? 'rtl' : 'ltr'}
        >
            {parts.map((part, idx) => {
                if (!part) return null;
                const isQuoted =
                    (part.startsWith('“') && part.endsWith('”')) ||
                    (part.startsWith('"') && part.endsWith('"'));

                if (!isQuoted) {
                    return <React.Fragment key={idx}>{part}</React.Fragment>;
                }

                const inner = part.slice(1, -1).trim();
                const prevText = parts[idx - 1] || '';
                const nextText = parts[idx + 1] || '';
                const contextWindow = `${prevText.slice(-110)} ${nextText.slice(0, 80)}`;

                const isQuran =
                    QURAN_HINT_RE.test(contextWindow) &&
                    !/prophet|messenger|sahih|bukhari|muslim|tirmidhi|hadith|نبی|رسول|حدیث/i.test(prevText.slice(-55));
                const isHadith = !isQuran && HADITH_HINT_RE.test(contextWindow);

                if (isQuran) {
                    return (
                        <span
                            key={idx}
                            className={`inline rounded-md px-1.5 py-0.5 mx-0.5 bg-sky-100 text-sky-950 border-b-2 border-sky-500 ${
                                lang === 'ur' ? 'font-nastaliq' : 'font-extrabold'
                            }`}
                            title="Quranic Verse"
                        >
                            “{inner}”
                        </span>
                    );
                }

                if (isHadith) {
                    return (
                        <span
                            key={idx}
                            className={`inline rounded-md px-1.5 py-0.5 mx-0.5 bg-emerald-100 text-emerald-950 border-b-2 border-emerald-500 ${
                                lang === 'ur' ? 'font-nastaliq' : 'font-extrabold'
                            }`}
                            title="Hadith / Authentic Saying"
                        >
                            “{inner}”
                        </span>
                    );
                }

                return (
                    <span
                        key={idx}
                        className={`inline rounded-md px-1.5 py-0.5 mx-0.5 bg-emerald-50 text-emerald-950 border-b-2 border-emerald-400 ${
                            lang === 'ur' ? 'font-nastaliq' : 'font-bold'
                        }`}
                    >
                        “{inner}”
                    </span>
                );
            })}
        </p>
    );
}
