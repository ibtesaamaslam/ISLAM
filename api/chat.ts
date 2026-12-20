import { GoogleGenAI } from "@google/genai";

async function retrieveQuranGrounding(userQuery: string): Promise<string> {
    try {
        const refMatch = userQuery.match(/(\d{1,3})[:\s](\d{1,3})/);
        if (refMatch) {
            const surah = refMatch[1];
            const ayah = refMatch[2];
            const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/editions/quran-uthmani,en.sahih,ur.jalandhry`);
            if (res.ok) {
                const data = await res.json();
                if (data?.data?.length >= 3) {
                    return `\n[VERIFIED QURAN RECORD]\n- Surah: ${data.data[0].surah.englishName} (${surah}:${ayah})\n- Arabic: ${data.data[0].text}\n- English: ${data.data[1].text}\n- Urdu: ${data.data[2].text}\n`;
                }
            }
        }

        const stopWords = new Set(['what', 'when', 'where', 'which', 'about', 'islam', 'does', 'tell', 'explain', 'mean', 'should', 'would', 'could', 'their', 'there', 'please', 'with', 'from', 'have', 'this', 'that', 'say']);
        const cleanWords = userQuery
            .replace(/[^a-zA-Z0-9\s]/g, ' ')
            .split(/\s+/)
            .filter(w => w.length > 3 && !stopWords.has(w.toLowerCase()))
            .slice(0, 2);

        if (cleanWords.length > 0) {
            const res = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(cleanWords.join(' '))}/all/en.sahih`);
            if (res.ok) {
                const data = await res.json();
                const matches = data?.data?.matches?.slice(0, 2) || [];
                if (matches.length > 0) {
                    const lines = matches.map(
                        (m: any) => `- Surah ${m.surah.englishName} (${m.surah.number}:${m.numberInSurah}): "${m.text}"`
                    );
                    return `\n[VERIFIED QURAN SEARCH MATCHES]\n${lines.join('\n')}\n`;
                }
            }
        }
    } catch {
        // Ignore network grounding failure gracefully
    }
    return '';
}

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

    const { message, audience } = req.body || {};
    const topicText = String(message || '').trim();
    const audienceMode = audience === 'kids' ? 'kids' : 'adults';

    if (!topicText) {
        return res.status(400).json({ error: 'Please enter a topic or question.' });
    }

    if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: 'API key is not configured on the server.' });
    }

    try {
        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
            httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });

        const retrievedContext = await retrieveQuranGrounding(topicText);

        const prompt = `You are an Islamic research reference engine for "Reclaim Your Heart".
Your strict rule: NEVER fabricate or guess a Quran verse, Hadith wording, Hadith number, or ruling. Only cite widely verified, well-known authentic references (Sahih al-Bukhari, Sahih Muslim, Jami' at-Tirmidhi, Sunan Abu Dawood, Sunan an-Nasa'i, Sunan Ibn Majah). If unsure of an exact Hadith number, state "Verify exact numbering on Sunnah.com" inside the number field rather than inventing one.

Audience mode: ${audienceMode === 'kids' ? 'Kids (simple, warm, age-appropriate language with relatable examples)' : 'Adults (concise, thoughtful, scholarly clarity)'}.

${retrievedContext}

Return ONLY valid JSON matching this exact schema (no markdown fences):
{
  "topic": "Short clear title of the topic",
  "summary": "2-4 sentence concise synthesis connecting the Quran, Hadith, and Fiqh references for this audience mode. No personal opinions.",
  "urduSummary": "Natural, grammatically correct Urdu Unicode summary (not Roman Urdu) matching the summary.",
  "quranRef": {
    "surah": "Surah Name and number, e.g. Surah Al-Baqarah (2)",
    "ayah": "Ayah number(s), e.g. 153",
    "arabic": "Exact Arabic verse text",
    "english": "Accurate English translation",
    "urdu": "Accurate Urdu translation in Urdu script"
  },
  "hadithRefs": [
    {
      "collection": "Sahih al-Bukhari or Sahih Muslim etc.",
      "number": "Exact verified number or 'Verify on Sunnah.com'",
      "narrator": "Companion narrator (RA)",
      "grading": "Sahih or Hasan",
      "arabic": "Exact Arabic narration snippet",
      "english": "Accurate English translation",
      "urdu": "Accurate Urdu translation in Urdu script"
    }
  ],
  "fiqhPerspective": {
    "overview": "Concise practical ruling or general Islamic consensus on the topic.",
    "schoolNotes": "Brief respectful note if Hanafi, Shafi'i, Maliki, or Hanbali schools have relevant nuances; otherwise state consensus."
  },
  "disclaimer": "For personal or complex rulings, please consult a qualified local scholar (imam or mufti)."
}

Provide 1 Quran reference and 1 to 2 authentic Hadith references (3-4 references total including the Fiqh perspective).

User Topic / Question: ${topicText}`;

        const response = await ai.models.generateContent({
            model: "gemini-helium",
            contents: prompt,
            config: {
                temperature: 0.2,
                responseMimeType: "application/json",
            },
        });

        const rawText = (response.text || '').trim();
        let parsed: any = null;
        try {
            parsed = JSON.parse(rawText);
        } catch {
            // Strip optional markdown code fences if present
            const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
            parsed = JSON.parse(cleaned);
        }

        return res.status(200).json({ structured: parsed });
    } catch {
        return res.status(500).json({ error: 'Unable to retrieve grounded references right now. Please try again.' });
    }
}
