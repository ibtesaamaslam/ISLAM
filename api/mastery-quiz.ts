import { GoogleGenAI } from "@google/genai";

export default async function handler(req: any, res: any) {
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    const { type, title, subtitle, contextSnippet, batch = 1, count = 25 } = req.body || {};
    const safeCount = Math.min(25, Math.max(5, Number(count) || 25));
    const safeBatch = Number(batch) === 2 ? 2 : 1;

    if (!title || !type) {
        return res.status(400).json({ error: 'Missing required quiz topic fields.' });
    }

    if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
    }

    const focusArea =
        type === 'surah'
            ? safeBatch === 1
                ? 'Focus on exact Arabic key vocabulary, central verses, specific rulings/commands, historical reasons of revelation (Asbab al-Nuzul), and prophet/nation narratives mentioned in this Surah.'
                : 'Focus on deeper tafsir nuances, thematic structure, cross-references to other Surahs, subtle distinctions between verses, moral warnings, eschatological imagery, and exact verse numbers inside this Surah.'
            : safeBatch === 1
                ? 'Focus on exact narrators (Companions), primary legal/fiqh rulings derived from narrations in this chapter, exact terminology, and key chains/grading principles related to this chapter.'
                : 'Focus on subtle scholarly differences across Sunni schools regarding topics in this chapter, rare/nuanced conditions, related Quranic verses supporting these narrations, and practical real-world edge cases.';

    const prompt = `You are a strict, senior Islamic Studies examiner writing a HARD, graduate-level mastery exam.
Subject Type: ${type === 'surah' ? 'Holy Quran Surah' : 'Authentic Hadith Book Chapter'}
Title: "${title}"
${subtitle ? `Subtitle / Details: ${subtitle}` : ''}
${contextSnippet ? `Reference Excerpts from the text:\n${String(contextSnippet).slice(0, 3500)}\n` : ''}

Generate EXACTLY ${safeCount} unique, challenging multiple-choice questions (Batch ${safeBatch} of 2 — do NOT repeat easy surface questions).
${focusArea}

STRICT RULES:
1. Questions must be genuinely HARD and test deep comprehension, exact wording/meanings, rulings, narrators, historical context, and thematic nuance.
2. Every question MUST have exactly 4 plausible, well-balanced options (avoid obviously silly distractors).
3. Include an exact "correctIndex" (0, 1, 2, or 3). Mix the position of correct answers evenly across 0, 1, 2, and 3.
4. Include a clear scholarly "explanation" (1–3 sentences) justifying WHY the correct answer is right.
5. Include an exact "reference" field citing the verified source (e.g., "Surah Al-Baqarah 2:255" or "Sahih al-Bukhari, Book of Revelation" — never invent uncertain exact Hadith numbers; if unsure of a specific sub-number, cite the book and chapter accurately).
6. Return ONLY a valid JSON array matching the schema below.`;

    try {
        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
            httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });

        const response = await ai.models.generateContent({
            model: "gemini-helium",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            },
        });

        const raw = (response.text || '').trim();
        let parsed: any = [];
        try {
            parsed = JSON.parse(raw);
        } catch {
            const cleaned = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
            parsed = JSON.parse(cleaned);
        }

        const list = Array.isArray(parsed) ? parsed : (parsed?.questions || []);
        const normalized = list
            .filter((q: any) => q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length === 4)
            .map((q: any, idx: number) => ({
                id: `${type}-b${safeBatch}-${idx + 1}`,
                question: String(q.question).trim(),
                options: q.options.map((o: any) => String(o).trim()),
                correctIndex: Math.min(3, Math.max(0, Number(q.correctIndex) || 0)),
                explanation: String(q.explanation || '').trim(),
                reference: String(q.reference || title).trim(),
            }));

        if (normalized.length === 0) {
            return res.status(502).json({ error: 'Unable to parse valid quiz questions. Please retry.' });
        }

        return res.status(200).json({ questions: normalized });
    } catch (err: any) {
        console.warn('Mastery quiz generation error:', err?.message || err);
        return res.status(500).json({ error: 'Failed to generate mastery test right now. Please try again.' });
    }
}
