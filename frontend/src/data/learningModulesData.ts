export interface SeerahMilestone {
    id: string;
    period: string;
    year: string;
    title: string;
    arabicLabel: string;
    kidsStory: string;
    adultDetail: string;
    keyLesson: string;
    reference: string;
}

export interface FiqhTopic {
    id: string;
    title: string;
    arabicTerm: string;
    kidsSummary: string;
    adultOverview: string;
    consensusNote: string;
    schools: {
        hanafi: string;
        shafii: string;
        maliki: string;
        hanbali: string;
    };
    evidence: string;
}

export interface MoralLesson {
    id: string;
    title: string;
    arabic: string;
    urdu: string;
    englishQuote: string;
    reference: string;
    kidsPractice: string;
    adultReflection: string;
}

export interface WayOfLifeRoutine {
    id: string;
    timeSlot: string;
    title: string;
    arabicDua: string;
    urduMeaning: string;
    englishMeaning: string;
    kidsSteps: string;
    adultNotes: string;
    source: string;
}

export interface QuizQuestion {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
}

export interface QuizModule {
    id: string;
    title: string;
    subtitle: string;
    questions: QuizQuestion[];
}

export const SEERAH_MILESTONES: SeerahMilestone[] = [
    {
        id: 'seerah-1',
        period: 'Makkah',
        year: '570 CE',
        title: 'Birth & Early Childhood',
        arabicLabel: 'عام الفيل',
        kidsStory: 'In the Year of the Elephant, Allah protected the Kaabah and blessed the world with Prophet Muhammad (ﷺ). He grew up truthful and kind, cared for by Halimah, his grandfather Abdul Muttalib, and his uncle Abu Talib.',
        adultDetail: 'Born in Makkah in the lineage of Hashim (Quraysh), orphaned before birth by his father Abdullah and losing his mother Aminah at age six. His early years fostered deep empathy for orphans, resilience, and detachment from tribal arrogance.',
        keyLesson: 'Honesty and gentleness begin in childhood and earn lasting trust.',
        reference: 'Surah Al-Fil (105); Surah Ad-Duha (93:6-8)',
    },
    {
        id: 'seerah-2',
        period: 'Makkah',
        year: '595–605 CE',
        title: 'As-Sadiq Al-Amin & Marriage to Khadijah (RA)',
        arabicLabel: 'الصادق الأمين',
        kidsStory: 'Even before becoming a prophet, everyone called him "The Truthful, The Trustworthy." Lady Khadijah (RA) admired his honesty and married him. Later, he peacefully solved an argument about placing the Black Stone so every tribe helped lift it together!',
        adultDetail: 'His exemplary integrity in caravan trade drew the proposal of Khadijah bint Khuwaylid (RA), a noble merchant who became his lifelong confidante. In the rebuilding of the Kaabah, his arbitration prevented tribal bloodshed and demonstrated consensus-building leadership.',
        keyLesson: 'Wise leadership unites people rather than dividing them.',
        reference: 'Sirat Ibn Hisham; Sahih al-Bukhari 3818',
    },
    {
        id: 'seerah-3',
        period: 'Makkah',
        year: '610 CE',
        title: 'First Revelation in Cave Hira',
        arabicLabel: 'اقْرَأْ بِاسْمِ رَبِّكَ',
        kidsStory: 'While reflecting quietly in Cave Hira, Angel Jibril came with the very first word of the Quran: "Iqra!" — Read! Scared and trembling, the Prophet (ﷺ) ran home, and Khadijah (RA) comforted him with kind words.',
        adultDetail: 'During Ramadan, the opening five verses of Surah Al-Alaq were revealed through Jibril (AS), inaugurating twenty-three years of revelation. Khadijah (RA) reassured him by affirming his character: upholding kinship, hosting guests, supporting the vulnerable, and carrying others’ burdens.',
        keyLesson: 'Seeking knowledge with humility is the first command of the Quran.',
        reference: 'Sahih al-Bukhari 3; Surah Al-Alaq (96:1-5)',
    },
    {
        id: 'seerah-4',
        period: 'Makkah',
        year: '613–619 CE',
        title: 'Patience in Trial & The Year of Sorrow',
        arabicLabel: 'عام الحزن',
        kidsStory: 'When people were mean to the early Muslims, the Prophet (ﷺ) stayed patient and kind. When his beloved wife Khadijah and uncle Abu Talib passed away, and the people of Ta’if threw stones, he still prayed for their guidance instead of wishing them harm.',
        adultDetail: 'Following three years of private dawah and the three-year social boycott in Shi’b Abi Talib, the loss of Khadijah (RA) and Abu Talib compounded immense grief. At Ta’if, bloodied and rejected, the Prophet (ﷺ) declined the Angel of the Mountains’ offer to crush the town, praying instead for righteous generations to emerge.',
        keyLesson: 'True mercy shines brightest when you have the power to retaliate but choose forgiveness.',
        reference: 'Sahih al-Bukhari 3231; Sahih Muslim 1795',
    },
    {
        id: 'seerah-5',
        period: 'Makkah',
        year: '621 CE',
        title: 'Al-Isra wal-Mi’raj & The Gift of Salah',
        arabicLabel: 'الإسراء والمعراج',
        kidsStory: 'To comfort the Prophet (ﷺ), Allah took him on a miraculous night journey to Jerusalem and up through the heavens. There, Muslims were given the precious gift of the five daily prayers to stay close to Allah every single day.',
        adultDetail: 'The Night Journey from Masjid al-Haram to Masjid al-Aqsa and Ascension through the seven heavens affirmed the Prophet’s leadership among all previous prophets. Unlike other ordinances conveyed on earth, the five daily prayers (with the reward of fifty) were conferred directly, cementing Salah as the pillar of spiritual ascent.',
        keyLesson: 'Salah is a direct, daily gift of comfort from Allah during life’s hardest seasons.',
        reference: 'Surah Al-Isra (17:1); Sahih al-Bukhari 349',
    },
    {
        id: 'seerah-6',
        period: 'Madinah',
        year: '622 CE',
        title: 'The Hijrah & Building a Community',
        arabicLabel: 'الهجرة النبوية',
        kidsStory: 'The Prophet (ﷺ) migrated with Abu Bakr (RA) to Madinah. The people welcomed them with joy! His very first acts were building the mosque, teaching people to share food, and pairing every traveler with a local brother so nobody felt alone.',
        adultDetail: 'The migration established the Islamic calendar (1 AH) and transformed a persecuted minority into a pluralistic civic society. The Prophet (ﷺ) constructed Al-Masjid an-Nabawi, instituted brotherhood (mu’akhat) between the Muhajirun and Ansar, and drafted the Constitution of Madinah enshrining mutual defense and religious coexistence.',
        keyLesson: 'A healthy community is built on worship, brotherhood, justice, and shared responsibility.',
        reference: 'Sahih al-Bukhari 3905; Surah At-Tawbah (9:40)',
    },
    {
        id: 'seerah-7',
        period: 'Madinah',
        year: '624–628 CE',
        title: 'Trust, Strategy & Treaty of Hudaybiyyah',
        arabicLabel: 'صلح الحديبية',
        kidsStory: 'Even when an agreement looked unfair at first, the Prophet (ﷺ) chose peace over fighting at Hudaybiyyah. Allah called it a "Clear Victory" because peace allowed more people to listen to Islam safely and warmly.',
        adultDetail: 'Through pivotal trials including Badr, Uhud, and the Trench, the Prophet (ﷺ) practiced consultation (shura) and ethical restraint in warfare. At Hudaybiyyah, prioritizing a ten-year truce over short-term pride led to an unprecedented expansion of peaceful dialogue across Arabia.',
        keyLesson: 'Long-term wisdom and peaceful diplomacy accomplish what anger cannot.',
        reference: 'Surah Al-Fath (48:1); Sahih al-Bukhari 2731',
    },
    {
        id: 'seerah-8',
        period: 'Madinah',
        year: '630 CE',
        title: 'Peaceful Opening of Makkah',
        arabicLabel: 'فتح مكة',
        kidsStory: 'When the Prophet (ﷺ) finally returned to Makkah, he bowed his head in humility and thanked Allah. Instead of punishing the people who had hurt him for years, he smiled and said: "Go, you are all free!"',
        adultDetail: 'Entering Makkah with humility so profound his chin nearly touched his saddle, the Prophet (ﷺ) declared general amnesty with the words of Prophet Yusuf (AS): "No blame will there be upon you today." It stands as one of history’s most remarkable acts of magnanimity.',
        keyLesson: 'Humility in victory and forgiving past wrongs reflect true prophetic nobility.',
        reference: 'Surah An-Nasr (110); Surah Yusuf (12:92)',
    },
    {
        id: 'seerah-9',
        period: 'Madinah',
        year: '632 CE',
        title: 'The Farewell Sermon (Khutbatul Wada)',
        arabicLabel: 'حجة الوداع',
        kidsStory: 'On the plain of Arafat, the Prophet (ﷺ) reminded everyone that no skin color or country makes one person better than another. We are all equal — what matters most to Allah is kindness and a good heart.',
        adultDetail: 'Delivered before over a hundred thousand companions, the Farewell Sermon crystallized universal human dignity: sanctity of life and property, abolition of interest (riba) and blood feuds, the rights and gentle treatment of women, and the equality of all races except by taqwa (God-consciousness).',
        keyLesson: 'Faith is proven through equality, justice, honoring rights, and holding fast to the Quran and Sunnah.',
        reference: 'Sahih Muslim 1218; Musnad Ahmad 23489',
    },
];

export const FIQH_TOPICS: FiqhTopic[] = [
    {
        id: 'fiqh-wudu',
        title: 'Purification & Wudu',
        arabicTerm: 'الطهارة والوضوء',
        kidsSummary: 'Wudu washes away our dust and prepares our heart to stand before Allah: rinse hands, mouth, nose, wash face, arms, wipe head, and wash feet.',
        adultOverview: 'All four Sunni schools agree on the four Quranic obligations of Wudu (face, arms to elbows, wiping the head, feet to ankles) from Surah Al-Ma’idah 5:6, while differing on specific procedural pillars.',
        consensusNote: 'Agreed: Washing the face, forearms with elbows, wiping the head, and washing feet with ankles.',
        schools: {
            hanafi: 'Intention (niyyah) and sequence (tartib) are emphasized Sunnahs; wiping at least one-quarter of the head fulfills the pillar. Bleeding that flows breaks wudu.',
            shafii: 'Intention and strict sequence are obligatory pillars. Wiping even a small portion of hair suffices. Direct skin contact without barrier between non-mahram spouses breaks wudu.',
            maliki: 'Intention, sequence, rubbing (dalk), and continuity (muwalah) are required. The entire head must be wiped. Touching a spouse breaks wudu only with desire.',
            hanbali: 'Intention, sequence, continuity, and saying Bismillah (when remembered) are emphasized. Eating camel meat breaks wudu.',
        },
        evidence: 'Surah Al-Ma’idah (5:6); Sahih Muslim 223',
    },
    {
        id: 'fiqh-salah',
        title: 'Daily Prayer (Salah)',
        arabicTerm: 'الصلاة',
        kidsSummary: 'Five daily prayers keep our hearts peaceful and connected to Allah: Fajr, Dhuhr, Asr, Maghrib, and Isha — plus Jummah on Fridays!',
        adultOverview: 'Salah is the second pillar of Islam with universal consensus on its five daily obligations, pillars (takbir, standing, recitation, bowing, prostration), and conditions (time, qiblah, purity, covering awrah).',
        consensusNote: 'Agreed: Five obligatory prayers daily; sincerity and humility (khushu) are its spirit.',
        schools: {
            hanafi: 'Hands placed below the navel (men) / on chest (women); Amin said silently; Witr is Wajib (necessary) in 3 units with one salam. Asr starts at 2x shadow length (per Imam Abu Hanifa) or 1x (per Sahibayn).',
            shafii: 'Hands placed on chest/above navel; Amin said aloud in loud prayers; Surah Al-Fatihah is obligatory for followers too; Qunut recited in Fajr. Asr begins at 1x shadow length.',
            maliki: 'Many hold hands naturally at the sides (sadl) or folded; Bismillah is generally silent; Al-Fatihah recited silently behind imam in silent prayers. Asr begins at 1x shadow length.',
            hanbali: 'Hands placed below or near the navel; Amin aloud in loud prayers; Witr is strongly emphasized Sunnah (often 1 or 3 units). Asr begins at 1x shadow length.',
        },
        evidence: 'Surah Al-Baqarah (2:238); Sahih al-Bukhari 631',
    },
    {
        id: 'fiqh-jummah',
        title: 'Friday Prayer (Jummah)',
        arabicTerm: 'صلاة الجمعة',
        kidsSummary: 'Friday is the special weekly holiday of Muslims! Families wear clean clothes, recite Surah Al-Kahf, send lots of salawat, and listen quietly to the Imam’s Khutbah.',
        adultOverview: 'Jummah replaces Dhuhr for eligible residents on Friday and is preceded by two short sermons (khutbahs). Listening silently during the khutbah is universally emphasized.',
        consensusNote: 'Agreed: Two congregational rak’ahs preceded by the khutbah; send abundant salawat upon the Prophet (ﷺ).',
        schools: {
            hanafi: 'Minimum congregation is 3 adult men besides the imam. Mandatory on residents in settled towns/cities.',
            shafii: 'Minimum congregation of 40 permanent male residents is required in the relied-upon view.',
            maliki: 'Minimum of 12 permanent male residents besides the imam in the classical view.',
            hanbali: 'Minimum of 40 permanent male residents, matching the Shafi’i condition.',
        },
        evidence: 'Surah Al-Jumu’ah (62:9); Sahih Muslim 854',
    },
    {
        id: 'fiqh-sawm',
        title: 'Fasting (Sawm)',
        arabicTerm: 'الصيام',
        kidsSummary: 'In Ramadan, healthy adults fast from dawn to sunset to learn patience, gratitude, and care for hungry people. Kids can practice half-days as they grow!',
        adultOverview: 'Ramadan fasting requires abstaining from food, drink, and marital relations from true dawn (Fajr) to sunset (Maghrib), while guarding the tongue and heart from harm.',
        consensusNote: 'Agreed: Eating or drinking deliberately breaks the fast; forgetfulness does not break it (major view across most schools, note Maliki nuance below).',
        schools: {
            hanafi: 'Intention for Ramadan may be made anytime from sunset until midday (before Shar’i noon) if nothing invalidated the fast. Forgetful eating does not break it.',
            shafii: 'Intention must be renewed each night before dawn. Forgetful eating does not break the fast.',
            maliki: 'One intention at the start of Ramadan can cover the whole month if uninterrupted. Forgetful eating keeps the fast continuing, though a makeup day (qada) is recommended/required in their school.',
            hanbali: 'Intention must be renewed each night for obligatory fasts. Forgetful eating does not break the fast.',
        },
        evidence: 'Surah Al-Baqarah (2:183-185); Sahih al-Bukhari 1933',
    },
    {
        id: 'fiqh-zakat',
        title: 'Charity & Zakat',
        arabicTerm: 'الزكاة والصدقة',
        kidsSummary: 'Zakat means sharing 2.5% of extra savings each year with people in need. It cleans our wealth and puts smiles on neighbors’ faces!',
        adultOverview: 'Zakat is obligatory annually at 2.5% on qualifying wealth held above the threshold (nisab) for one full lunar year (hawl). Recipients are defined in Surah At-Tawbah 9:60.',
        consensusNote: 'Agreed: 2.5% on cash, trade goods, and investment gold/silver above nisab after one lunar year.',
        schools: {
            hanafi: 'Nisab uses the lower threshold (silver equivalent) to benefit the poor. Personal gold/silver jewelry worn regularly IS subject to Zakat.',
            shafii: 'Permitted personal jewelry worn moderately is generally exempt from Zakat. Encourages paying across multiple eligible categories where feasible.',
            maliki: 'Personal permissible jewelry is exempt from Zakat. Emphasizes fairness in assessing agricultural produce and savings.',
            hanbali: 'Permissible regularly worn jewelry is exempt in the relied-upon view (with a minority opinion requiring Zakat as precaution).',
        },
        evidence: 'Surah At-Tawbah (9:60); Sahih al-Bukhari 1395',
    },
    {
        id: 'fiqh-halal',
        title: 'Halal Earnings & Fair Trade',
        arabicTerm: 'البيع الحلال والأمانة',
        kidsSummary: 'Be honest when you buy, sell, or trade! Never hide something broken, always tell the true price, and keep your promises.',
        adultOverview: 'All schools unanimously prohibit interest (riba), deception (ghish), gambling/speculative excess (gharar), and concealed defects in commerce. Contracts require mutual consent and transparent terms.',
        consensusNote: 'Agreed: Clear pricing, disclosing defects, honoring agreements, and strictly avoiding riba and fraud.',
        schools: {
            hanafi: 'Flexibility in certain manufacturing/forward orders (istisna’) with clear specifications; requires clarity on price and delivery.',
            shafii: 'Requires clear spoken or unmistakable mutual offer and acceptance; emphasizes avoiding ambiguity (jahalah) in contracts.',
            maliki: 'Strong reliance on local customary trade practice (urf) when fair and transparent; allows practical modern exchanges without riba.',
            hanbali: 'Permissive default principle in transactions: all contracts are permissible unless specifically prohibited by Quran or Sunnah.',
        },
        evidence: 'Surah Al-Baqarah (2:275); Sahih Muslim 102',
    },
];

export const MORAL_LESSONS: MoralLesson[] = [
    {
        id: 'moral-honesty',
        title: 'Truthfulness (Sidq)',
        arabic: 'عَلَيْكُمْ بِالصِّدْقِ',
        urdu: 'سچائی کو لازم پکڑو، کیونکہ سچائی نیکی کی طرف لے جاتی ہے اور نیکی جنت کی طرف رہنمائی کرتی ہے۔',
        englishQuote: 'Hold fast to truthfulness, for truthfulness leads to righteousness, and righteousness leads to Paradise.',
        reference: 'Sahih al-Bukhari 6094',
        kidsPractice: 'If you spill something or make a mistake, tell the truth politely right away — bravery feels so much lighter than hiding.',
        adultReflection: 'Integrity aligns private character, public words, and professional commitments. A truthful heart radiates peace and earns enduring credibility.',
    },
    {
        id: 'moral-mercy',
        title: 'Mercy & Gentleness (Rahmah)',
        arabic: 'ارْحَمُوا مَنْ فِي الْأَرْضِ',
        urdu: 'زمین والوں پر رحم کرو، آسمان والا (اللہ) تم پر رحم فرمائے گا۔',
        englishQuote: 'Show mercy to those on earth, and the One in the heavens will show mercy to you.',
        reference: "Jami' at-Tirmidhi 1924 (Sahih)",
        kidsPractice: 'Be gentle with younger siblings, classmates, and animals — notice when someone looks sad and sit beside them.',
        adultReflection: 'Mercy tempers authority, parenting, and disagreement. Strength without gentleness breeds fear; strength paired with mercy inspires change.',
    },
    {
        id: 'moral-parents',
        title: 'Honoring Parents (Birr al-Walidayn)',
        arabic: 'وَبِالْوَالِدَيْنِ إِحْسَانًا',
        urdu: 'اور ماں باپ کے ساتھ حسنِ سلوک کرو، ان کے سامنے اف تک نہ کہو۔',
        englishQuote: 'Be dutiful and kind to your parents; do not even say "uff" to them, and speak to them with noble words.',
        reference: 'Surah Al-Isra (17:23)',
        kidsPractice: 'Answer Mom and Dad right away with a smile, help tidy up before being asked, and say a prayer for them every night.',
        adultReflection: 'Respecting parents continues through gentle tone, patience in their aging, financial care when needed, and sincere dua even after they pass.',
    },
    {
        id: 'moral-humility',
        title: 'Humility (Tawadu)',
        arabic: 'مَنْ تَوَاضَعَ لِلَّهِ رَفَعَهُ',
        urdu: 'جو شخص اللہ کی خاطر عاجزی اختیار کرتا ہے، اللہ تعالیٰ اسے بلندی عطا فرماتا ہے۔',
        englishQuote: 'No one humbles himself for the sake of Allah except that Allah elevates him.',
        reference: 'Sahih Muslim 2588',
        kidsPractice: 'Thank janitors, drivers, and helpers just as warmly as teachers and bosses. Everyone deserves respect!',
        adultReflection: 'Humility protects the heart from vanity in success and allows us to receive advice gracefully regardless of who offers it.',
    },
    {
        id: 'moral-tongue',
        title: 'Guarding the Tongue',
        arabic: 'فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
        urdu: 'جو اللہ اور آخرت پر ایمان رکھتا ہے اسے چاہیے کہ اچھی بات کہے یا خاموش رہے۔',
        englishQuote: 'Let whoever believes in Allah and the Last Day speak good or remain silent.',
        reference: 'Sahih al-Bukhari 6018',
        kidsPractice: 'Before talking about someone, ask: Is it true? Is it kind? Is it helpful? If not, keep it quietly inside.',
        adultReflection: 'Applied today to conversations, group chats, and social media comments: refraining from gossip, sarcasm, and reactive replies protects relationships.',
    },
    {
        id: 'moral-forgiveness',
        title: 'Forgiveness (Afw)',
        arabic: 'وَلْيَعْفُوا وَلْيَصْفَحُوا',
        urdu: 'چاہیے کہ وہ معاف کر دیں اور درگزر کریں۔ کیا تم یہ پسند نہیں کرتے کہ اللہ تمہیں بخش دے؟',
        englishQuote: 'Let them pardon and overlook. Would you not love for Allah to forgive you?',
        reference: 'Surah An-Nur (24:22)',
        kidsPractice: 'Holding onto grudges feels heavy like carrying rocks. Saying "It’s okay, I forgive you" frees your own heart first.',
        adultReflection: 'Forgiveness does not erase healthy boundaries; it releases bitterness so the heart can seek Allah’s pardon with clarity.',
    },
];

export const WAY_OF_LIFE_ROUTINES: WayOfLifeRoutine[] = [
    {
        id: 'sunnah-morning',
        timeSlot: 'Upon Waking',
        title: 'Start the Day with Gratitude',
        arabicDua: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
        urduMeaning: 'تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں موت (نیند) کے بعد زندگی عطا کی اور اسی کی طرف لوٹ کر جانا ہے۔',
        englishMeaning: 'All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.',
        kidsSteps: 'Smile, stretch gently, say Alhamdulillah, brush your teeth (Miswak sunnah), and greet your family with Assalamu Alaikum.',
        adultNotes: 'Anchoring the first conscious moments of the day in shukr and prayer sets emotional composure before checking phones or news.',
        source: 'Sahih al-Bukhari 6312',
    },
    {
        id: 'sunnah-eating',
        timeSlot: 'At Meals',
        title: 'Mindful & Blessed Dining',
        arabicDua: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
        urduMeaning: 'اللہ کے نام کے ساتھ اور اللہ کی برکت پر۔',
        englishMeaning: 'In the name of Allah and with the blessings of Allah.',
        kidsSteps: 'Wash hands, sit comfortably, say Bismillah, eat with your right hand from your side of the plate, never complain about food, and say Alhamdulillah when finished.',
        adultNotes: 'The prophetic rule of moderation — one-third food, one-third water, one-third breath — nurtures physical health and prevents waste (israf).',
        source: 'Sahih al-Bukhari 5376; at-Tirmidhi 2380',
    },
    {
        id: 'sunnah-greeting',
        timeSlot: 'Daily Interactions',
        title: 'Spreading Peace (Salam)',
        arabicDua: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
        urduMeaning: 'تم پر سلامتی ہو اور اللہ کی رحمت اور اس کی برکتیں نازل ہوں۔',
        englishMeaning: 'May peace, mercy, and the blessings of Allah be upon you.',
        kidsSteps: 'Wave and say Assalamu Alaikum first when you enter a room or pass someone — it is a special prayer of peace for them!',
        adultNotes: 'Greeting people warmly with peace reduces social distance, softens hardened hearts, and fulfills a core Sunnah of brotherhood.',
        source: 'Sahih Muslim 54',
    },
    {
        id: 'sunnah-sleep',
        timeSlot: 'Before Sleep',
        title: 'Peaceful Night Reflection',
        arabicDua: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        urduMeaning: 'اے اللہ! تیرے ہی نام کے ساتھ میں مرتا ہوں (سوتا ہوں) اور زندہ ہوتا ہوں (جاگتا ہوں)۔',
        englishMeaning: 'In Your name, O Allah, I die (sleep) and I live (wake).',
        kidsSteps: 'Dust your bed lightly, recite Ayat al-Kursi and the three Quls (Ikhlas, Falaq, Nas), sleep on your right side, and forgive everyone before closing your eyes.',
        adultNotes: 'Entering rest with wudu, dhikr, and a heart purged of resentment grants tranquil sleep and spiritual renewal.',
        source: 'Sahih al-Bukhari 6324; Sahih Muslim 2714',
    },
];

export const QUIZ_MODULES: QuizModule[] = [
    {
        id: 'quiz-seerah',
        title: 'Seerah Timeline Quiz',
        subtitle: 'Test your knowledge of the Prophet’s (ﷺ) life and legacy',
        questions: [
            {
                id: 'qs-1',
                question: 'What nickname did the people of Makkah give Prophet Muhammad (ﷺ) even before Prophethood?',
                options: ['As-Sadiq Al-Amin (The Truthful, Trustworthy)', 'Al-Farooq', 'Dhu an-Nurayn', 'Sayfullah'],
                correctIndex: 0,
                explanation: 'He was universally known as As-Sadiq Al-Amin because of his unmatched honesty and reliability.',
            },
            {
                id: 'qs-2',
                question: 'What was the very first word revealed to the Prophet (ﷺ) in Cave Hira?',
                options: ['Pray (Salli)', 'Read (Iqra)', 'Give (Ati)', 'Travel (Safir)'],
                correctIndex: 1,
                explanation: 'Surah Al-Alaq opened with "Iqra bismi Rabbika" — Read in the name of your Lord.',
            },
            {
                id: 'qs-3',
                question: 'What gift was given directly to the Prophet (ﷺ) during Al-Isra wal-Mi’raj?',
                options: ['Fasting in Ramadan', 'The five daily prayers (Salah)', 'Charity (Zakat)', 'Pilgrimage (Hajj)'],
                correctIndex: 1,
                explanation: 'The five daily prayers were bestowed during the Night Journey as a direct spiritual gift.',
            },
            {
                id: 'qs-4',
                question: 'How did the Prophet (ﷺ) respond to those who persecuted him upon the Opening of Makkah?',
                options: ['Exiled them', 'Imposed heavy fines', 'Granted general amnesty and forgave them', 'Destroyed their homes'],
                correctIndex: 2,
                explanation: 'He famously echoed Prophet Yusuf (AS): "No blame will be upon you today; go, for you are free."',
            },
        ],
    },
    {
        id: 'quiz-fiqh',
        title: 'Fiqh Basics Quiz',
        subtitle: 'Everyday worship rulings & respectful awareness of schools',
        questions: [
            {
                id: 'qf-1',
                question: 'Which four acts of Wudu are unanimously agreed upon by all four Sunni schools?',
                options: [
                    'Face, arms to elbows, wiping head, feet to ankles',
                    'Rinsing mouth and ears only',
                    'Washing shoulders and neck',
                    'Washing knees and hair completely',
                ],
                correctIndex: 0,
                explanation: 'These four pillars are explicitly established in Surah Al-Ma’idah (5:6).',
            },
            {
                id: 'qf-2',
                question: 'What is the annual rate of Zakat on qualifying savings held above nisab for a lunar year?',
                options: ['1%', '2.5%', '5%', '10%'],
                correctIndex: 1,
                explanation: 'Zakat on cash, trade goods, and investment gold/silver above nisab is 2.5%.',
            },
            {
                id: 'qf-3',
                question: 'Which prayer does Jummah replace for eligible residents on Fridays?',
                options: ['Fajr', 'Dhuhr', 'Asr', 'Maghrib'],
                correctIndex: 1,
                explanation: 'Friday congregational prayer (Jummah) is prayed at the time of Dhuhr and replaces it.',
            },
            {
                id: 'qf-4',
                question: 'Which principle is unanimously forbidden across all schools of Islamic commercial law?',
                options: ['Mutual consent', 'Disclosing defects', 'Interest (riba) and deception', 'Written receipts'],
                correctIndex: 2,
                explanation: 'All four schools prohibit riba, fraud, and concealing defects in transactions.',
            },
        ],
    },
    {
        id: 'quiz-morals',
        title: 'Morals & Sunnah Quiz',
        subtitle: 'Akhlaq, dining manners, and daily prophetic habits',
        questions: [
            {
                id: 'qm-1',
                question: 'According to Sahih al-Bukhari 6114, who is the truly strong person?',
                options: [
                    'The strongest wrestler',
                    'The wealthiest merchant',
                    'The one who controls himself when angry',
                    'The loudest speaker',
                ],
                correctIndex: 2,
                explanation: 'True strength is spiritual self-restraint (hilm) in moments of anger.',
            },
            {
                id: 'qm-2',
                question: 'What three dining rules did the Prophet (ﷺ) gently teach young Umar ibn Abi Salamah?',
                options: [
                    'Eat quickly, stand up, drink cold water',
                    'Say Bismillah, eat with right hand, eat from in front of you',
                    'Eat in silence, skip breakfast, eat twice daily',
                    'Wait for elders, eat only bread, share spoons',
                ],
                correctIndex: 1,
                explanation: 'Recorded in Sahih al-Bukhari 5376 — clear, loving guidance for children.',
            },
            {
                id: 'qm-3',
                question: 'According to at-Tirmidhi 1956, even a simple ______ to your brother is charity.',
                options: ['Complaint', 'Warm smile', 'Loud laugh', 'Guess'],
                correctIndex: 1,
                explanation: 'Warmth, kindness, and smiling are rewarded as sadaqah in Islam.',
            },
            {
                id: 'qm-4',
                question: 'Which deeds are most beloved to Allah according to Sahih al-Bukhari 6464?',
                options: [
                    'Loudest deeds once a year',
                    'The most consistent deeds, even if small',
                    'Only expensive charity',
                    'Deeds done while rushing',
                ],
                correctIndex: 1,
                explanation: 'Consistency (istiqamah) builds lasting transformation over short-lived intensity.',
            },
        ],
    },
];
