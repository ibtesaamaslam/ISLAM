export interface DailyWisdomItem {
    id: string;
    type: 'quran' | 'hadith';
    title: string;
    theme: string;
    arabic: string;
    urdu: string;
    english: string;
    reference: string;
    explanation: {
        lesson: string;
        actionItem: string;
        urduTafseer: string;
    };
}

export const dailyWisdomList: DailyWisdomItem[] = [
    {
        id: 'wisdom-1',
        type: 'quran',
        title: 'Ease Follows Hardship',
        theme: 'Hope & Patience',
        arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
        urdu: 'پس بے شک ہر مشکل کے ساتھ آسانی ہے۔ یقیناً ہر تنگی کے ساتھ کشادگی ہے۔',
        english: 'For indeed, with hardship comes ease. Verily, with hardship comes ease.',
        reference: 'Surah Ash-Sharh (94:5-6)',
        explanation: {
            lesson: 'Allah repeats twice that after every test, difficulty, or hard day, relief and happiness are guaranteed. Hardship is temporary, but Allah’s mercy is endless.',
            actionItem: 'Whenever you feel sad or face a hard challenge today, smile and say "Alhamdulillah", trusting that Allah is preparing ease for you.',
            urduTafseer: 'اللہ تعالیٰ نے دو بار وعدہ فرمایا ہے کہ ہر پریشانی اور سختی کے بعد ضرور آسانی آئے گی۔ مایوس کبھی نہ ہوں اور اللہ کی رحمت پر پورا بھروسہ رکھیں۔'
        }
    },
    {
        id: 'wisdom-2',
        type: 'hadith',
        title: 'Smiling is an Act of Charity',
        theme: 'Kindness & Manners',
        arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
        urdu: 'رسول اللہ ﷺ نے فرمایا: اپنے مسلمان بھائی کے سامنے تمہارا مسکرانا بھی تمہارے لیے صدقہ ہے۔',
        english: 'The Messenger of Allah (ﷺ) said: "Your smiling in the face of your brother is charity for you."',
        reference: 'Jami` at-Tirmidhi 1956 (Hasan)',
        explanation: {
            lesson: 'Charity in Islam is not only about spending money. Spreading happiness, greeting your family and friends with a cheerful smile earns immense rewards with Allah.',
            actionItem: 'Smile warmly at your parents, siblings, or friends today when you speak to them.',
            urduTafseer: 'اسلام میں صدقہ صرف پیسے دینے کا نام نہیں۔ اپنے ماں باپ، بہن بھائیوں اور دوستوں کو خندہ پیشانی سے مسکرا کر دیکھنا بھی نیکی اور ثواب ہے۔'
        }
    },
    {
        id: 'wisdom-3',
        type: 'quran',
        title: 'Gratitude Multiplies Blessings',
        theme: 'Thankfulness & Shukr',
        arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
        urdu: 'اگر تم شکر ادا کرو گے تو میں تمہیں اور زیادہ دوں گا۔',
        english: 'If you are grateful, I will surely increase you [in favor].',
        reference: 'Surah Ibrahim (14:7)',
        explanation: {
            lesson: 'Whenever you say Alhamdulillah and appreciate the good things in your life—health, family, food, peace—Allah showers even more gifts upon you.',
            actionItem: 'List 3 specific blessings today and sincerely thank Allah for each of them.',
            urduTafseer: 'شکر گزاری نعمتوں کو بڑھاتی اور محفوظ رکھتی ہے۔ جو بندہ اللہ کے احسانات کا شکر ادا کرتا ہے، اللہ پاک اس کی نعمتوں میں مزید برکت فرماتے ہیں۔'
        }
    },
    {
        id: 'wisdom-4',
        type: 'hadith',
        title: 'Love for Others What You Love for Yourself',
        theme: 'Empathy & Sincerity',
        arabic: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
        urdu: 'رسول اللہ ﷺ نے فرمایا: تم میں سے کوئی اس وقت تک کامل مومن نہیں ہو سکتا جب تک وہ اپنے بھائی کے لیے وہی پسند نہ کرے جو اپنے لیے پسند کرتا ہے۔',
        english: 'The Messenger of Allah (ﷺ) said: "None of you truly believes until he loves for his brother what he loves for himself."',
        reference: 'Sahih al-Bukhari 13, Sahih Muslim 45',
        explanation: {
            lesson: 'True faith means wanting goodness, success, toys, and joy for others just as much as we want them for our own selves.',
            actionItem: 'Share something you love today—like a treat, a compliment, or a turn in a game—with someone else.',
            urduTafseer: 'ایمان کا اعلیٰ درجہ یہ ہے کہ انسان کا دل حسد سے پاک ہو، اور جو بھلائی اور عزت وہ اپنے لیے چاہتا ہے، وہی دوسرے مسلمانوں کے لیے بھی پسند کرے۔'
        }
    },
    {
        id: 'wisdom-5',
        type: 'quran',
        title: 'Allah is With Those Who are Patient',
        theme: 'Patience & Prayer',
        arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
        urdu: 'اے ایمان والو! صبر اور نماز کے ذریعے مدد طلب کرو، بے شک اللہ صبر کرنے والوں کے ساتھ ہے۔',
        english: 'O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.',
        reference: 'Surah Al-Baqarah (2:153)',
        explanation: {
            lesson: 'Whenever life gets tough, do not panic or complain. Make wudu, pray with concentration, and be patient; you have the Almighty Creator on your side.',
            actionItem: 'When feeling impatient or annoyed today, take three deep breaths, recite "Astaghfirullah", and stay calm.',
            urduTafseer: 'جب بھی کوئی مشکل یا پریشانی آئے تو صبر کا دامن تھامیں اور باقاعدگی سے نماز ادا کریں۔ اللہ کی خصوصی نصرت و مدد صبر کرنے والوں کے شامل حال رہتی ہے۔'
        }
    },
    {
        id: 'wisdom-6',
        type: 'hadith',
        title: 'The Best Among You',
        theme: 'Character & Manners',
        arabic: 'إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا',
        urdu: 'رسول اللہ ﷺ نے فرمایا: تم میں سے بہترین شخص وہ ہے جس کے اخلاق سب سے اچھے ہوں۔',
        english: 'The Messenger of Allah (ﷺ) said: "Indeed, the best among you are those who have the best character."',
        reference: 'Sahih al-Bukhari 3559, Sahih Muslim 2321',
        explanation: {
            lesson: 'Great character means speaking politely, helping without being asked, controlling anger, and respecting your elders and being gentle with youngsters.',
            actionItem: 'Speak with sweet, polite words today without raising your voice.',
            urduTafseer: 'حسن اخلاق اسلام کا سب سے خوبصورت زیور ہے۔ اچھے اخلاق والا شخص قیامت کے دن میزان میں سب سے بھاری نیکیوں کا مالک ہوگا۔'
        }
    },
    {
        id: 'wisdom-7',
        type: 'quran',
        title: 'Speak Kind Words',
        theme: 'Speech & Etiquette',
        arabic: 'وَقُولُوا لِلنَّاسِ حُسْنًا',
        urdu: 'اور لوگوں سے اچھی اور بھلی باتیں کہا کرو۔',
        english: 'And speak to people good [words].',
        reference: 'Surah Al-Baqarah (2:83)',
        explanation: {
            lesson: 'Our tongue is a sacred trust. Allah instructs us to use kind, truthful, encouraging words with everyone—even people who might disagree with us.',
            actionItem: 'Compliment someone sincerely today or thank someone who served or helped you.',
            urduTafseer: 'میٹھی اور نرم زبان دلوں کو جوڑتی ہے۔ غیبت، جھوٹ اور کڑوی باتوں سے پرہیز کرنا اللہ تعالیٰ کا خاص حکم ہے۔'
        }
    },
    {
        id: 'wisdom-8',
        type: 'hadith',
        title: 'Gentleness Beautifies Everything',
        theme: 'Mercy & Gentleness',
        arabic: 'إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ',
        urdu: 'رسول اللہ ﷺ نے فرمایا: نرمی جس چیز میں بھی ہو اسے خوبصورت بنا دیتی ہے، اور جس چیز سے نکال لی جائے اسے عیب دار بنا دیتی ہے۔',
        english: 'The Messenger of Allah (ﷺ) said: "Indeed, gentleness does not enter anything except that it beautifies it, and it is not removed from anything except that it spoils it."',
        reference: 'Sahih Muslim 2594',
        explanation: {
            lesson: 'Harshness breaks relationships, while gentle words and gentle hands heal and bring peace into our homes and schools.',
            actionItem: 'Handle things gently today and respond calmly if someone makes a mistake.',
            urduTafseer: 'نرمی اور شفقت نبوی طریقہ ہے۔ سختی سے دل ٹوٹتے ہیں جبکہ نرم مزاجی ہر معاملے کو پرسکون اور بابرکت بنا دیتی ہے۔'
        }
    },
    {
        id: 'wisdom-9',
        type: 'quran',
        title: 'Remember Allah, He Remembers You',
        theme: 'Dhikr & Connection',
        arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
        urdu: 'پس تم مجھے یاد رکھو، میں تمہیں یاد رکھوں گا، اور میرا شکر ادا کرو اور ناشکری نہ کرو۔',
        english: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
        reference: 'Surah Al-Baqarah (2:152)',
        explanation: {
            lesson: 'Imagine the Lord of the Universe remembering your name right now! Whenever you whisper SubhanAllah, Allah mentions you in the highest gathering of angels.',
            actionItem: 'Pause right now and say "SubhanAllahi wa bihamdihi" 10 times with your heart focused on Allah.',
            urduTafseer: 'ذکر الٰہی دل کا سکون ہے۔ جب کوئی بندہ زمین پر اپنے رب کو یاد کرتا ہے، اللہ پاک فرشتوں کی معزز محفل میں اس کا ذکر فرماتے ہیں۔'
        }
    },
    {
        id: 'wisdom-10',
        type: 'hadith',
        title: 'Guaranteed Peace with Truthfulness',
        theme: 'Truth & Integrity',
        arabic: 'عَلَيْكُمْ بِالصِّدْقِ، فَإِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ',
        urdu: 'رسول اللہ ﷺ نے فرمایا: سچائی کو لازم پکڑو، کیونکہ سچ نیکی کی طرف رہنمائی کرتا ہے، اور نیکی جنت کی طرف لے جاتی ہے۔',
        english: 'The Messenger of Allah (ﷺ) said: "Hold fast to truthfulness, for truthfulness leads to righteousness, and righteousness leads to Paradise."',
        reference: 'Sahih al-Bukhari 6094, Sahih Muslim 2607',
        explanation: {
            lesson: 'Even when telling the truth feels scary, it brings peace to your heart and Allah’s blessings. A truthful Muslim is trusted by everyone.',
            actionItem: 'Be 100% honest in every word you speak today, even during jokes or play.',
            urduTafseer: 'سچائی ہر نیکی کی بنیاد ہے۔ سچ بولنے سے دل مطمئن ہوتا ہے اور سچے انسان کو دنیا اور آخرت دونوں میں عزت نصیب ہوتی ہے۔'
        }
    }
];

export function getTodayWisdom(): { item: DailyWisdomItem; index: number; totalCount: number; todayFormatted: string } {
    const today = new Date();
    // Daily seed based on current calendar date
    const startOfYear = new Date(today.getFullYear(), 0, 0);
    const diff = today.getTime() - startOfYear.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    const index = Math.abs(dayOfYear) % dailyWisdomList.length;
    const todayFormatted = today.toLocaleDateString(undefined, {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    return {
        item: dailyWisdomList[index],
        index,
        totalCount: dailyWisdomList.length,
        todayFormatted
    };
}
