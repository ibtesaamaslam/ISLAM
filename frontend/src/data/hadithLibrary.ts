export type HadithGrading = 'Sahih' | 'Hasan';

export interface AuthenticHadith {
    id: string;
    letter: string;
    topic: string;
    arabic: string;
    urdu: string;
    english: string;
    narrator: string;
    collection:
        | 'Sahih al-Bukhari'
        | 'Sahih Muslim'
        | "Jami' at-Tirmidhi"
        | 'Sunan Abu Dawood'
        | "Sunan an-Nasa'i"
        | 'Sunan Ibn Majah';
    hadithNumber: string;
    grading: HadithGrading;
    kidsNote: string;
    adultNote: string;
}

export const HADITH_TOPICS_A_TO_Z: string[] = [
    'Anger Management',
    'Animals & Mercy',
    'Brotherhood',
    'Business & Earnings',
    'Character (Akhlaq)',
    'Charity (Sadaqah)',
    'Cleanliness',
    'Contentment',
    'Dhikr & Remembrance',
    'Dua & Supplication',
    'Family & Kinship',
    'Food & Eating',
    'Forgiveness',
    'Gratitude (Shukr)',
    'Health & Healing',
    'Honesty & Truth',
    'Humility',
    'Intentions',
    'Justice & Fairness',
    'Kindness',
    'Knowledge',
    'Manners (Adab)',
    'Marriage',
    'Neighbors',
    'Parenting & Children',
    'Parents',
    'Patience (Sabr)',
    'Prayer (Salah)',
    'Speech & Tongue',
    'Trustworthiness',
    'Wealth & Spending',
    'Worship & Devotion',
];

export const hadithLibrary: AuthenticHadith[] = [
    // A — Anger Management
    {
        id: 'anger-bukhari-6114',
        letter: 'A',
        topic: 'Anger Management',
        arabic: 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
        urdu: 'طاقتور وہ نہیں جو کشتی میں لوگوں کو پچھاڑ دے، بلکہ اصل طاقتور وہ ہے جو غصے کے وقت اپنے آپ پر قابو رکھے۔',
        english: 'The strong person is not the one who overcomes others by wrestling; rather, the strong person is the one who controls himself while in anger.',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6114',
        grading: 'Sahih',
        kidsNote: 'Real superheroes are calm! Taking a deep breath and staying kind when upset shows true strength.',
        adultNote: 'Self-restraint (hilm) in moments of provocation is defined as spiritual courage. Classical scholars connect this to seeking refuge in Allah, changing posture, and performing wudu.'
    },
    {
        id: 'anger-bukhari-6116',
        letter: 'A',
        topic: 'Anger Management',
        arabic: 'لَا تَغْضَبْ',
        urdu: 'ایک شخص نے نبی ﷺ سے نصیحت مانگی تو آپ ﷺ نے فرمایا: ”غصہ نہ کرو۔“ اس نے بار بار یہی سوال کیا اور آپ ﷺ نے ہر بار یہی فرمایا: ”غصہ نہ کرو۔“',
        english: 'A man asked the Prophet (ﷺ), "Advise me." He replied, "Do not become angry." The man repeated his request several times, and each time the Prophet replied, "Do not become angry."',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6116',
        grading: 'Sahih',
        kidsNote: 'The Prophet (ﷺ) gave this short, golden rule three times so we never forget to pause before reacting.',
        adultNote: 'Ibn Hajar notes this concise prophetic counsel encompasses all good character, because unchecked anger drives injustice, harsh speech, and regret.'
    },
    // A — Animals & Mercy
    {
        id: 'animals-bukhari-2363',
        letter: 'A',
        topic: 'Animals & Mercy',
        arabic: 'فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ',
        urdu: 'صحابہ نے پوچھا: کیا جانوروں کے ساتھ بھلائی پر بھی ہمیں اجر ملے گا؟ آپ ﷺ نے فرمایا: ”ہر زندہ جاندار کے ساتھ بھلائی میں اجر ہے۔“',
        english: 'The companions asked, "Is there a reward for us in serving animals?" The Prophet (ﷺ) replied, "In every living creature there is a reward."',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '2363',
        grading: 'Sahih',
        kidsNote: 'Giving water to a thirsty cat, bird, or dog makes Allah very happy and earns you reward!',
        adultNote: 'Islamic ethics extend mercy (rahmah) beyond humans to all sentient beings; compassion toward animals is a direct avenue of forgiveness and reward.'
    },
    // B — Brotherhood
    {
        id: 'brotherhood-bukhari-13',
        letter: 'B',
        topic: 'Brotherhood',
        arabic: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
        urdu: 'تم میں سے کوئی اس وقت تک کامل مومن نہیں ہو سکتا جب تک وہ اپنے بھائی کے لیے وہی پسند نہ کرے جو اپنے لیے پسند کرتا ہے۔',
        english: 'None of you truly believes until he loves for his brother what he loves for himself.',
        narrator: 'Anas ibn Malik (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '13',
        grading: 'Sahih',
        kidsNote: 'If you like being included, getting smiles, and sharing snacks, do the exact same for your friends!',
        adultNote: 'Al-Nawawi explains that "faith" here denotes completeness of faith (kamal al-iman), purifying the heart from envy and cultivating sincere brotherhood.'
    },
    {
        id: 'brotherhood-muslim-2586',
        letter: 'B',
        topic: 'Brotherhood',
        arabic: 'مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ',
        urdu: 'مومنوں کی مثال آپس کی محبت، رحمت اور ہمدردی میں ایک جسم کی طرح ہے۔ جب ایک عضو کو تکلیف ہو تو پورا جسم بے خوابی اور بخار میں مبتلا ہو جاتا ہے۔',
        english: 'The parable of the believers in their affection, mercy, and compassion for each other is that of a single body: when one limb aches, the whole body responds with sleeplessness and fever.',
        narrator: "An-Nu'man ibn Bashir (RA)",
        collection: 'Sahih Muslim',
        hadithNumber: '2586',
        grading: 'Sahih',
        kidsNote: 'Muslims around the world are like one big family caring for each other.',
        adultNote: 'Emphasizes collective empathy and social responsibility across communities regardless of geography or ethnicity.'
    },
    // B — Business & Earnings
    {
        id: 'business-tirmidhi-1209',
        letter: 'B',
        topic: 'Business & Earnings',
        arabic: 'التَّاجِرُ الصَّدُوقُ الْأَمِينُ مَعَ النَّبِيِّينَ وَالصِّدِّيقِينَ وَالشُّهَدَاءِ',
        urdu: 'سچا اور امانت دار تاجر قیامت کے دن انبیاء، صدیقین اور شہداء کے ساتھ ہوگا۔',
        english: 'The truthful, trustworthy merchant will be with the prophets, the truthful, and the martyrs.',
        narrator: "Abu Sa'id al-Khudri (RA)",
        collection: "Jami' at-Tirmidhi",
        hadithNumber: '1209',
        grading: 'Hasan',
        kidsNote: 'Always be fair when trading, selling, or sharing — honesty is worth more than money.',
        adultNote: 'Establishes ethical commerce as a noble station of worship when free from deception, hoarding, or concealed defects.'
    },
    {
        id: 'business-bukhari-2072',
        letter: 'B',
        topic: 'Business & Earnings',
        arabic: 'مَا أَكَلَ أَحَدٌ طَعَامًا قَطُّ خَيْرًا مِنْ أَنْ يَأْكُلَ مِنْ عَمَلِ يَدِهِ',
        urdu: 'کسی نے اپنے ہاتھ کی کمائی سے بہتر کوئی کھانا نہیں کھایا، اور اللہ کے نبی داؤد علیہ السلام اپنے ہاتھ کی کمائی کھاتے تھے۔',
        english: 'Nobody has ever eaten a better meal than that which one has earned by working with his own hands. Indeed, Prophet Dawud (AS) used to eat from the earnings of his own hand.',
        narrator: 'Al-Miqdam (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '2072',
        grading: 'Sahih',
        kidsNote: 'Working hard and earning honestly is something prophets loved to do!',
        adultNote: 'Honors dignified halal labor and financial self-reliance as spiritual virtues, countering idleness or unethical gain.'
    },
    {
        id: 'business-muslim-102',
        letter: 'B',
        topic: 'Business & Earnings',
        arabic: 'مَنْ غَشَّ فَلَيْسَ مِنِّي',
        urdu: 'رسول اللہ ﷺ نے فرمایا: ”جس نے دھوکہ دیا وہ ہم میں سے نہیں۔“',
        english: 'The Messenger of Allah (ﷺ) said: "Whoever cheats (deceives others) is not of us."',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih Muslim',
        hadithNumber: '102',
        grading: 'Sahih',
        kidsNote: 'Never trick someone in a game or hide a broken toy when trading.',
        adultNote: 'Revealed after the Prophet (ﷺ) discovered damp grain hidden beneath dry grain in the market of Madinah — a foundational principle of consumer transparency.'
    },
    // C — Character (Akhlaq)
    {
        id: 'character-bukhari-6029',
        letter: 'C',
        topic: 'Character (Akhlaq)',
        arabic: 'إِنَّ خِيَارَكُمْ أَحْسَنُكُمْ أَخْلَاقًا',
        urdu: 'بے شک تم میں سب سے بہترین وہ ہے جس کے اخلاق سب سے اچھے ہوں۔',
        english: 'The best among you are those who have the best manners and character.',
        narrator: 'Abdullah ibn Amr (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6029',
        grading: 'Sahih',
        kidsNote: 'Kind words, saying please and thank you, and respecting others make you a true champion.',
        adultNote: 'Prophetic excellence places moral character (husn al-khuluq) alongside ritual worship as the hallmark of spiritual maturity.'
    },
    {
        id: 'character-tirmidhi-2003',
        letter: 'C',
        topic: 'Character (Akhlaq)',
        arabic: 'مَا مِنْ شَيْءٍ أَثْقَلُ فِي مِيزَانِ الْمُؤْمِنِ يَوْمَ الْقِيَامَةِ مِنْ خُلُقٍ حَسَنٍ',
        urdu: 'قیامت کے دن مومن کے ترازو میں اچھے اخلاق سے زیادہ بھاری کوئی چیز نہیں ہوگی۔',
        english: 'Nothing is heavier on the Scale of a believer on the Day of Resurrection than good character.',
        narrator: 'Abu ad-Darda (RA)',
        collection: "Jami' at-Tirmidhi",
        hadithNumber: '2003',
        grading: 'Sahih',
        kidsNote: 'Every polite smile and helpful act adds a huge weight of good deeds to your scale!',
        adultNote: 'Reminds believers that worship must translate into dignified conduct, restraint of tongue, and gentle dealings.'
    },
    // C — Charity (Sadaqah)
    {
        id: 'charity-tirmidhi-1956',
        letter: 'C',
        topic: 'Charity (Sadaqah)',
        arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
        urdu: 'اپنے مسلمان بھائی کے سامنے تمہارا مسکرانا بھی تمہارے لیے صدقہ ہے۔',
        english: 'Your smiling in the face of your brother is an act of charity for you.',
        narrator: 'Abu Dharr (RA)',
        collection: "Jami' at-Tirmidhi",
        hadithNumber: '1956',
        grading: 'Hasan',
        kidsNote: 'Even if you have no money, a warm smile is a gift everyone loves!',
        adultNote: 'Broadens sadaqah beyond financial wealth to encompass emotional generosity, warmth, and encouraging presence.'
    },
    {
        id: 'charity-muslim-2588',
        letter: 'C',
        topic: 'Charity (Sadaqah)',
        arabic: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا',
        urdu: 'صدقہ دینے سے مال میں کمی نہیں ہوتی، اور معاف کرنے سے اللہ بندے کی عزت میں اضافہ فرماتا ہے۔',
        english: 'Charity does not decrease wealth, no one forgives except that Allah increases his honor, and no one humbles himself for Allah except that Allah raises him.',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih Muslim',
        hadithNumber: '2588',
        grading: 'Sahih',
        kidsNote: 'Sharing never makes you poor — Allah blesses what you keep and rewards what you give.',
        adultNote: 'Reverses material scarcity mindset by teaching spiritual barakah in wealth, dignity in forgiveness, and elevation through humility.'
    },
    // C — Cleanliness
    {
        id: 'cleanliness-muslim-223',
        letter: 'C',
        topic: 'Cleanliness',
        arabic: 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
        urdu: 'پاکیزگی ایمان کا نصف (آدھا) حصہ ہے۔',
        english: 'Purity (cleanliness) is half of faith.',
        narrator: 'Abu Malik al-Ashari (RA)',
        collection: 'Sahih Muslim',
        hadithNumber: '223',
        grading: 'Sahih',
        kidsNote: 'Keeping your body, clothes, room, and heart clean is a big part of being a Muslim!',
        adultNote: 'Scholars note taharah encompasses both outward physical hygiene (wudu, ghusl, surroundings) and inward purification of the heart.'
    },
    // C — Contentment
    {
        id: 'contentment-bukhari-6446',
        letter: 'C',
        topic: 'Contentment',
        arabic: 'لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ',
        urdu: 'اصل مالداری ساز و سامان کی کثرت سے نہیں، بلکہ اصل مالداری دل کی بے نیازی (قناعت) ہے۔',
        english: 'True richness is not in having many possessions; rather, true richness is the contentment of the soul.',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6446',
        grading: 'Sahih',
        kidsNote: 'Being happy with what you already have makes your heart richer than a mountain of toys.',
        adultNote: 'Defines ghina an-nafs (inner richness) as liberation from envy and endless craving, anchored in gratitude.'
    },
    // D — Dhikr & Remembrance
    {
        id: 'dhikr-bukhari-6407',
        letter: 'D',
        topic: 'Dhikr & Remembrance',
        arabic: 'مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ رَبَّهُ مَثَلُ الْحَيِّ وَالْمَيِّتِ',
        urdu: 'اس شخص کی مثال جو اپنے رب کا ذکر کرتا ہے اور اس کی مثال جو ذکر نہیں کرتا، زندہ اور مردہ کی طرح ہے۔',
        english: 'The example of the one who remembers his Lord and the one who does not is like that of the living and the dead.',
        narrator: 'Abu Musa al-Ashari (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6407',
        grading: 'Sahih',
        kidsNote: 'Saying SubhanAllah and Alhamdulillah keeps our hearts bright, awake, and joyful!',
        adultNote: 'Spiritual vitality depends on continuous remembrance (dhikr), anchoring mindfulness of Allah throughout ordinary tasks.'
    },
    // D — Dua & Supplication
    {
        id: 'dua-tirmidhi-3372',
        letter: 'D',
        topic: 'Dua & Supplication',
        arabic: 'الدُّعَاءُ هُوَ الْعِبَادَةُ',
        urdu: 'دعا ہی عبادت کا مغز (اصل عبادت) ہے۔',
        english: 'Supplication (Dua) is the essence of worship.',
        narrator: "An-Nu'man ibn Bashir (RA)",
        collection: "Jami' at-Tirmidhi",
        hadithNumber: '3372',
        grading: 'Sahih',
        kidsNote: 'Whenever you need help, talk to Allah in your own words — He always listens!',
        adultNote: 'Affirms that humility and conscious dependence on Allah expressed in dua represent the core spirit of all worship.'
    },
    // F — Family & Kinship
    {
        id: 'family-bukhari-5986',
        letter: 'F',
        topic: 'Family & Kinship',
        arabic: 'مَنْ سَرَّهُ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، أَوْ يُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ',
        urdu: 'جسے یہ پسند ہو کہ اس کے رزق میں کشادگی اور اس کی عمر میں برکت ہو، اسے چاہیے کہ صلہ رحمی (رشتہ داروں سے اچھا سلوک) کرے۔',
        english: 'Whoever loves that his provision be expanded and his life span be blessed, let him maintain good ties with his kinship.',
        narrator: 'Anas ibn Malik (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '5986',
        grading: 'Sahih',
        kidsNote: 'Calling grandparents, aunts, uncles, and cousins brings blessings to your whole family!',
        adultNote: 'Upholding ties of kinship (silat ar-rahim), even when strained, brings barakah in sustenance and lasting legacy.'
    },
    // F — Food & Eating
    {
        id: 'food-bukhari-5376',
        letter: 'F',
        topic: 'Food & Eating',
        arabic: 'يَا غُلَامُ سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ',
        urdu: 'اے بچے! اللہ کا نام لو (بسم اللہ کہو)، اپنے دائیں ہاتھ سے کھاؤ، اور اپنے سامنے سے کھاؤ۔',
        english: 'O young boy! Mention the name of Allah (Bismillah), eat with your right hand, and eat from what is directly in front of you.',
        narrator: 'Umar ibn Abi Salamah (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '5376',
        grading: 'Sahih',
        kidsNote: 'Three easy dining steps taught by the Prophet (ﷺ): say Bismillah, use your right hand, and eat from your side of the plate!',
        adultNote: 'Demonstrates prophetic gentleness in teaching dining etiquette (adab at-taam) without shaming children.'
    },
    {
        id: 'food-tirmidhi-2380',
        letter: 'F',
        topic: 'Food & Eating',
        arabic: 'بِحَسْبِ ابْنِ آدَمَ أُكُلَاتٌ يُقِمْنَ صُلْبَهُ',
        urdu: 'ابن آدم کے لیے چند لقمے ہی کافی ہیں جو اس کی کمر کو سیدھا رکھیں۔ اگر زیادہ کھانا ہی ہو تو ایک تہائی کھانے کے لیے، ایک تہائی پانی کے لیے اور ایک تہائی سانس کے لیے رکھے۔',
        english: 'A few morsels are sufficient for a person to keep his back straight. If he must eat more, then a third for his food, a third for his drink, and a third for his breath.',
        narrator: 'Al-Miqdam ibn Ma’dikarib (RA)',
        collection: "Jami' at-Tirmidhi",
        hadithNumber: '2380',
        grading: 'Hasan',
        kidsNote: 'Stop eating before your tummy feels completely stuffed — you will feel energized and healthy!',
        adultNote: 'A timeless prophetic principle of nutritional moderation, preventing sluggishness in both physical health and devotion.'
    },
    // F — Forgiveness
    {
        id: 'forgiveness-muslim-2588',
        letter: 'F',
        topic: 'Forgiveness',
        arabic: 'وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا',
        urdu: 'معاف کرنے سے اللہ تعالیٰ بندے کی عزت اور وقار کو بڑھا دیتا ہے۔',
        english: 'Allah only increases a servant in honor when he forgives.',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih Muslim',
        hadithNumber: '2588',
        grading: 'Sahih',
        kidsNote: 'Forgiving someone who said sorry shows a huge, brave heart.',
        adultNote: 'Reframes forgiveness not as weakness, but as dignified spiritual strength (afw) elevated by Allah.'
    },
    // G — Gratitude (Shukr)
    {
        id: 'gratitude-tirmidhi-1954',
        letter: 'G',
        topic: 'Gratitude (Shukr)',
        arabic: 'لَا يَشْكُرُ اللَّهَ مَنْ لَا يَشْكُرُ النَّاسَ',
        urdu: 'جو شخص لوگوں کا شکر ادا نہیں کرتا، وہ اللہ کا شکر بھی ادا نہیں کرتا۔',
        english: 'Whoever does not thank people has not thanked Allah.',
        narrator: 'Abu Huraira (RA)',
        collection: "Jami' at-Tirmidhi",
        hadithNumber: '1954',
        grading: 'Sahih',
        kidsNote: 'Always say "JazakAllah Khair" or "Thank you" to parents, teachers, and helpers!',
        adultNote: 'Vertical gratitude toward Allah is inseparable from horizontal appreciation of human kindness and service.'
    },
    // H — Health & Healing
    {
        id: 'health-bukhari-5678',
        letter: 'H',
        topic: 'Health & Healing',
        arabic: 'مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً',
        urdu: 'اللہ تعالیٰ نے ایسی کوئی بیماری نہیں اتاری جس کی شفا نہ اتاری ہو۔',
        english: 'Allah has not sent down any disease without also sending down a cure for it.',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '5678',
        grading: 'Sahih',
        kidsNote: 'Caring for our health and visiting doctors when sick is encouraged in Islam!',
        adultNote: 'Encourages hope, medical inquiry, and responsible treatment (tawakkul paired with taking practical means).'
    },
    {
        id: 'health-bukhari-6412',
        letter: 'H',
        topic: 'Health & Healing',
        arabic: 'نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ',
        urdu: 'دو نعمتیں ایسی ہیں جن کے بارے میں بہت سے لوگ دھوکے اور خسارے میں رہتے ہیں: صحت اور فارغ وقت۔',
        english: 'There are two blessings which many people lose: good health and free time.',
        narrator: 'Ibn Abbas (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6412',
        grading: 'Sahih',
        kidsNote: 'Use your energy and free afternoons to learn, play kindly, and help at home.',
        adultNote: 'Calls believers to disciplined stewardship of vitality and spare hours before illness or busyness arrive.'
    },
    // H — Honesty & Truth
    {
        id: 'honesty-bukhari-6094',
        letter: 'H',
        topic: 'Honesty & Truth',
        arabic: 'عَلَيْكُمْ بِالصِّدْقِ، فَإِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ',
        urdu: 'سچائی کو لازم پکڑو، کیونکہ سچائی نیکی کی طرف لے جاتی ہے اور نیکی جنت کی طرف رہنمائی کرتی ہے۔',
        english: 'Hold fast to truthfulness, for truthfulness leads to righteousness, and righteousness leads to Paradise.',
        narrator: 'Abdullah ibn Masud (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6094',
        grading: 'Sahih',
        kidsNote: 'Even if telling the truth feels scary at first, Allah loves honest hearts and keeps them safe.',
        adultNote: 'Sidq aligns inner conviction, spoken word, and outer action, culminating in the rank of the truthful (siddiq).'
    },
    // H — Humility
    {
        id: 'humility-muslim-91',
        letter: 'H',
        topic: 'Humility',
        arabic: 'لَا يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ',
        urdu: 'جس کے دل میں رائی کے دانے کے برابر بھی تکبر ہوگا وہ جنت میں داخل نہیں ہوگا۔',
        english: 'No one who has the weight of a speck of arrogance in his heart will enter Paradise.',
        narrator: 'Abdullah ibn Masud (RA)',
        collection: 'Sahih Muslim',
        hadithNumber: '91',
        grading: 'Sahih',
        kidsNote: 'Never look down on anyone — wearing nice clothes is fine, being proud and mean is not.',
        adultNote: 'In this narration, the Prophet (ﷺ) defined arrogance precisely as "rejecting the truth and looking down upon people."'
    },
    // I — Intentions
    {
        id: 'intentions-bukhari-1',
        letter: 'I',
        topic: 'Intentions',
        arabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
        urdu: 'تمام اعمال کا دارومدار نیتوں پر ہے، اور ہر شخص کو وہی ملے گا جس کی اس نے نیت کی۔',
        english: 'Actions are judged only by intentions, and every person will be rewarded according to what they intended.',
        narrator: 'Umar ibn al-Khattab (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '1',
        grading: 'Sahih',
        kidsNote: 'Before doing anything good — studying, helping, praying — silently whisper "For Allah!"',
        adultNote: 'The opening hadith of Sahih al-Bukhari; scholars consider it one-third of Islamic jurisprudence because sincerity transforms ordinary acts into worship.'
    },
    // J — Justice & Fairness
    {
        id: 'justice-muslim-1827',
        letter: 'J',
        topic: 'Justice & Fairness',
        arabic: 'إِنَّ الْمُقْسِطِينَ عِنْدَ اللَّهِ عَلَى مَنَابِرَ مِنْ نُورٍ',
        urdu: 'انصاف کرنے والے لوگ اللہ کے ہاں نور کے منبروں پر ہوں گے، جو اپنے فیصلوں، اپنے اہل خانہ اور اپنی ذمہ داریوں میں عدل کرتے ہیں۔',
        english: 'Those who act justly will be with Allah on pulpits of light — those who are fair in their judgments, with their families, and in whatever they are entrusted with.',
        narrator: 'Abdullah ibn Amr (RA)',
        collection: 'Sahih Muslim',
        hadithNumber: '1827',
        grading: 'Sahih',
        kidsNote: 'Play fair in games and treat everyone equally, even when it is your best friend!',
        adultNote: 'Justice (adl) begins inside the home and extends to leadership, finance, and everyday responsibilities.'
    },
    // K — Kindness
    {
        id: 'kindness-muslim-2594',
        letter: 'K',
        topic: 'Kindness',
        arabic: 'إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ',
        urdu: 'نرمی جس چیز میں بھی ہوتی ہے اسے خوبصورت بنا دیتی ہے، اور جس چیز سے نرمی نکال لی جائے وہ اسے عیب دار بنا دیتی ہے۔',
        english: 'Gentleness is not found in anything except that it beautifies it, and it is not removed from anything except that it blemishes it.',
        narrator: "Aisha (RA)",
        collection: 'Sahih Muslim',
        hadithNumber: '2594',
        grading: 'Sahih',
        kidsNote: 'Gentle words and gentle hands make homes and classrooms peaceful.',
        adultNote: 'Rifq (gentleness) characterizes prophetic leadership, parenting, teaching, and personal conduct.'
    },
    // K — Knowledge
    {
        id: 'knowledge-muslim-2699',
        letter: 'K',
        topic: 'Knowledge',
        arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',
        urdu: 'جو شخص علم کی تلاش میں کسی راستے پر چلتا ہے، اللہ تعالیٰ اس کے لیے جنت کا راستہ آسان فرما دیتا ہے۔',
        english: 'Whoever treads a path in search of knowledge, Allah makes easy for him a path to Paradise.',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih Muslim',
        hadithNumber: '2699',
        grading: 'Sahih',
        kidsNote: 'Every time you learn a new Surah, Hadith, or good lesson, Allah opens an easier road to Jannah!',
        adultNote: 'Sacred knowledge pursued with humility transforms action and elevates the seeker in this life and the next.'
    },
    // M — Manners (Adab)
    {
        id: 'manners-bukhari-6233',
        letter: 'M',
        topic: 'Manners (Adab)',
        arabic: 'يُسَلِّمُ الصَّغِيرُ عَلَى الْكَبِيرِ، وَالْمَارُّ عَلَى الْقَاعِدِ، وَالْقَلِيلُ عَلَى الْكَثِيرِ',
        urdu: 'چھوٹا بڑے کو سلام کرے، چلنے والا بیٹھنے والے کو اور تھوڑے لوگ زیادہ لوگوں کو سلام کریں۔',
        english: 'The younger greets the older, the walker greets the one sitting, and the small group greets the larger group.',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6233',
        grading: 'Sahih',
        kidsNote: 'Be the first to say "Assalamu Alaikum" with a cheerful smile!',
        adultNote: 'Social etiquette (ifsha as-salam) dismantles ego and builds mutual trust and warmth across generations.'
    },
    // M — Marriage
    {
        id: 'marriage-tirmidhi-3895',
        letter: 'M',
        topic: 'Marriage',
        arabic: 'خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ وَأَنَا خَيْرُكُمْ لِأَهْلِي',
        urdu: 'تم میں سے سب سے بہتر وہ ہے جو اپنے گھر والوں کے ساتھ سب سے اچھا ہو، اور میں اپنے گھر والوں کے ساتھ تم سب سے بہتر ہوں۔',
        english: 'The best of you are those who are best to their families, and I am the best of you to my family.',
        narrator: "Aisha (RA)",
        collection: "Jami' at-Tirmidhi",
        hadithNumber: '3895',
        grading: 'Sahih',
        kidsNote: 'True kindness always starts right inside your own home with your family.',
        adultNote: 'Establishes domestic tenderness, patience, and mutual respect between spouses as the truest measure of a person’s character.'
    },
    // N — Neighbors
    {
        id: 'neighbors-bukhari-6014',
        letter: 'N',
        topic: 'Neighbors',
        arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ',
        urdu: 'جو اللہ اور آخرت کے دن پر ایمان رکھتا ہے وہ اپنے پڑوسی کا اکرام و احترام کرے۔',
        english: 'Whoever believes in Allah and the Last Day should honor his neighbor.',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6014',
        grading: 'Sahih',
        kidsNote: 'Share treats, keep the noise down, and wave kindly to your neighbors!',
        adultNote: 'Neighborly rights apply universally regardless of background or religion, covering safety, privacy, and generosity.'
    },
    // P — Parenting & Children
    {
        id: 'parenting-bukhari-5997',
        letter: 'P',
        topic: 'Parenting & Children',
        arabic: 'مَنْ لَا يَرْحَمُ لَا يُرْحَمُ',
        urdu: 'نبی ﷺ نے حضرت حسنؓ کو پیار کیا، تو ایک شخص نے کہا: میرے دس بچے ہیں میں نے کسی کو بوسہ نہیں دیا۔ آپ ﷺ نے فرمایا: ”جو رحم نہیں کرتا اس پر رحم نہیں کیا جاتا۔“',
        english: 'The Prophet (ﷺ) kissed his grandson al-Hasan, and a man said, "I have ten children and never kissed one." The Prophet looked at him and said, "Whoever shows no mercy will not be shown mercy."',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '5997',
        grading: 'Sahih',
        kidsNote: 'Allah wants parents and kids to share lots of hugs, love, and kindness.',
        adultNote: 'Prophetic parenting balances firm moral guidance with visible affection, playfulness, and emotional warmth.'
    },
    // P — Parents
    {
        id: 'parents-bukhari-5971',
        letter: 'P',
        topic: 'Parents',
        arabic: 'أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ أَبُوكَ',
        urdu: 'ایک شخص نے پوچھا: میرے اچھے سلوک کا سب سے زیادہ حقدار کون ہے؟ فرمایا: ”تمہاری ماں، پھر تمہاری ماں، پھر تمہاری ماں، پھر تمہارا باپ۔“',
        english: 'A man asked, "Who is most deserving of my fine companionship?" The Prophet (ﷺ) said, "Your mother." Then who? "Your mother." Then who? "Your mother." Then who? "Then your father."',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '5971',
        grading: 'Sahih',
        kidsNote: 'Listening respectfully to Mom and Dad is one of the fastest ways to make Allah happy!',
        adultNote: 'Highlights the immense rights of mothers due to the sacrifices of pregnancy, childbirth, and nurturing, followed closely by fathers.'
    },
    // P — Patience (Sabr)
    {
        id: 'patience-muslim-2999',
        letter: 'P',
        topic: 'Patience (Sabr)',
        arabic: 'عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ',
        urdu: 'مومن کا معاملہ عجیب ہے؛ اس کے ہر معاملے میں خیر ہے۔ خوشی ملے تو شکر کرتا ہے، اور تکلیف پہنچے تو صبر کرتا ہے۔',
        english: 'How wonderful is the affair of the believer, for all of it is good! If prosperity touches him, he is grateful — and that is good for him. If hardship touches him, he is patient — and that is good for him.',
        narrator: 'Suhayb (RA)',
        collection: 'Sahih Muslim',
        hadithNumber: '2999',
        grading: 'Sahih',
        kidsNote: 'No matter if a day is sunny or rainy, saying Alhamdulillah and staying patient brings blessings.',
        adultNote: 'Synthesizes the believer’s dual spiritual anchor: gratitude (shukr) in abundance and steadfastness (sabr) in trial.'
    },
    // P — Prayer (Salah)
    {
        id: 'prayer-muslim-233',
        letter: 'P',
        topic: 'Prayer (Salah)',
        arabic: 'الصَّلَاةُ نُورٌ',
        urdu: 'نماز ایک روشن نور ہے۔',
        english: 'Prayer (Salah) is light.',
        narrator: 'Abu Malik al-Ashari (RA)',
        collection: 'Sahih Muslim',
        hadithNumber: '233',
        grading: 'Sahih',
        kidsNote: 'Praying five times a day fills your heart and face with peaceful light.',
        adultNote: 'Salah illuminates the heart with guidance in this life, guards against indecency, and becomes literal light on the Day of Judgment.'
    },
    // S — Speech & Tongue
    {
        id: 'speech-bukhari-6018',
        letter: 'S',
        topic: 'Speech & Tongue',
        arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
        urdu: 'جو اللہ اور آخرت کے دن پر ایمان رکھتا ہے، اسے چاہیے کہ اچھی بات کہے یا خاموش رہے۔',
        english: 'Whoever believes in Allah and the Last Day should speak good or remain silent.',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6018',
        grading: 'Sahih',
        kidsNote: 'Think before you speak: Is it true? Is it kind? If not, keep it quiet!',
        adultNote: 'A golden filter for ethical communication, online speech, and restraint from gossip or needless debate.'
    },
    // T — Trustworthiness
    {
        id: 'trust-bukhari-33',
        letter: 'T',
        topic: 'Trustworthiness',
        arabic: 'آيَةُ الْمُنَافِقِ ثَلَاثٌ: إِذَا حَدَّثَ كَذَبَ، وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا اؤْتُمِنَ خَانَ',
        urdu: 'منافق کی تین نشانیاں ہیں: جب بات کرے جھوٹ بولے، جب وعدہ کرے تو خلاف ورزی کرے، اور جب امانت دی جائے تو خیانت کرے۔',
        english: 'The signs of a hypocrite are three: when he speaks, he lies; when he makes a promise, he breaks it; and when he is entrusted with something, he betrays the trust.',
        narrator: 'Abu Huraira (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '33',
        grading: 'Sahih',
        kidsNote: 'Keep your promises and look after things your friends lend you!',
        adultNote: 'Defines integrity (amanah) across speech, commitments, and financial or relational trusts.'
    },
    // W — Wealth & Spending
    {
        id: 'wealth-bukhari-1429',
        letter: 'W',
        topic: 'Wealth & Spending',
        arabic: 'الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى',
        urdu: 'اوپر والا ہاتھ (دینے والا) نیچے والے ہاتھ (لینے والے) سے بہتر ہے۔',
        english: 'The upper hand (the one that gives) is better than the lower hand (the one that receives).',
        narrator: 'Abdullah ibn Umar (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '1429',
        grading: 'Sahih',
        kidsNote: 'It feels amazing to be a helper and a giver!',
        adultNote: 'Encourages both generosity in spending and dignified self-sufficiency rather than unnecessary reliance on others.'
    },
    // W — Worship & Devotion
    {
        id: 'worship-bukhari-6464',
        letter: 'W',
        topic: 'Worship & Devotion',
        arabic: 'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
        urdu: 'اللہ کے نزدیک سب سے محبوب عمل وہ ہے جو ہمیشگی کے ساتھ کیا جائے اگرچہ وہ تھوڑا ہو۔',
        english: 'The most beloved deeds to Allah are those that are most consistent, even if they are small.',
        narrator: 'Aisha (RA)',
        collection: 'Sahih al-Bukhari',
        hadithNumber: '6464',
        grading: 'Sahih',
        kidsNote: 'Reading even 2 minutes of Quran every single day beats reading a lot once a month!',
        adultNote: 'Establishes sustainable devotion (istqamah) over short-lived bursts of zeal that lead to burnout.'
    },
];

export const HADITH_COLLECTIONS: string[] = [
    'All Collections',
    'Sahih al-Bukhari',
    'Sahih Muslim',
    "Jami' at-Tirmidhi",
    'Sunan Abu Dawood',
    "Sunan an-Nasa'i",
    'Sunan Ibn Majah',
];

export const HADITH_ALPHABET: string[] = Array.from(
    new Set(hadithLibrary.map(h => h.letter))
).sort();
