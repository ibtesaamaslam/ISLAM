import { QuizItem } from './seerahExpandedData';

export interface FiqhSubHeading {
    id: string;
    heading: string;
    arabicSub?: string;
    kidsNote: string;
    adultDetail: string;
    bulletPoints: string[];
    schools?: {
        hanafi: string;
        shafii: string;
        maliki: string;
        hanbali: string;
    };
}

export interface FiqhChapter {
    id: string;
    title: string;
    arabicTerm: string;
    subtitle: string;
    evidence: string;
    overviewKids: string;
    overviewAdult: string;
    subHeadings: FiqhSubHeading[];
    quiz: QuizItem[];
}

export const FIQH_CHAPTERS: FiqhChapter[] = [
    {
        id: 'fiqh-usul',
        title: 'Usul al-Fiqh & The Five Rulings',
        arabicTerm: 'أُصُولُ الْفِقْهِ وَالْأَحْكَامُ الْخَمْسَة',
        subtitle: 'How Islamic rulings are derived, the 5 moral categories, legal maxims, and the 4 great Imams',
        evidence: 'Surah An-Nisa (4:59); Sahih al-Bukhari 7352',
        overviewKids: 'Fiqh simply means “deep understanding”! It teaches us the kindest, smartest way to pray, fast, share, and live every day following Allah’s guidance and the Prophet ﷺ.',
        overviewAdult: 'Fiqh is the practical jurisprudence derived from revelation (Quran and Sunnah) alongside scholarly consensus (ijma) and disciplined analogy (qiyas). Understanding these foundations protects believers from extremism, harshness, and misunderstanding scholarly diversity.',
        subHeadings: [
            {
                id: 'usul-five-rulings',
                heading: 'The Five Rulings (Al-Ahkam al-Khamsah)',
                arabicSub: 'الْأَحْكَامُ الْخَمْسَة',
                kidsNote: 'Actions fall into 5 simple buckets: Must Do, Great to Do, Okay Either Way, Better to Skip, and Never Do!',
                adultDetail: 'Every voluntary human act is classified across five ethical-legal categories to balance firmness with flexibility:',
                bulletPoints: [
                    'Fard / Wajib (Obligatory): Rewarded when done, sinful if omitted (e.g., five daily prayers, honoring parents). Note: Hanafis distinguish Fard (decisive proof) from Wajib (strong probable proof, e.g., Witr).',
                    'Sunnah / Mustahabb (Recommended): Rewarded when done, no sin if missed (e.g., smiling, Tahajjud, Duha prayer).',
                    'Mubah (Permissible): Neutral act; turns into worship with a good intention (e.g., sleeping to wake fresh for Fajr, sports, healthy hobbies).',
                    'Makruh (Disliked): Rewarded when avoided for Allah’s sake, generally not sinful unless made habitual (e.g., wasting water during wudu).',
                    'Haram (Prohibited): Rewarded when avoided, sinful when done (e.g., lying, interest/riba, harming innocents).',
                ],
            },
            {
                id: 'usul-sources-maxims',
                heading: 'Primary Sources & Universal Legal Maxims (Al-Qawa’id)',
                arabicSub: 'الْمَصَادِرُ وَالْقَوَاعِدُ الْفِقْهِيَّة',
                kidsNote: 'Scholars look first at the Quran, then the Prophet’s ﷺ example, then agreement of wise scholars, and always remember: Islam makes life easy, never cruel!',
                adultDetail: 'Mainstream Sunni jurisprudence rests on four agreed sources — Quran, authentic Sunnah, Ijma (consensus), and Qiyas (analogical reasoning) — guided by five grand maxims:',
                bulletPoints: [
                    '1. Matters are judged by their intentions (al-umuru bi-maqasidiha).',
                    '2. Certainty is not removed by doubt (al-yaqinu la yazulu bish-shakk) — e.g., unsure if wudu broke? It remains valid.',
                    '3. Hardship brings ease (al-mashaqqatu tajlibut-taysir) — e.g., sitting to pray if unable to stand.',
                    '4. Harm must be removed and never inflicted (la darar wa la dirar).',
                    '5. Fair custom carries weight when not contradicting revelation (al-adatu muhakkamah).',
                ],
            },
            {
                id: 'usul-four-schools',
                heading: 'The Four Sunni Schools & Adab of Disagreement',
                arabicSub: 'الْمَذَاهِبُ الْأَرْبَعَة',
                kidsNote: 'Four super-wise Imams all loved Allah and the Prophet ﷺ — small differences in how they folded hands or wiped heads are like different paths leading to the exact same garden!',
                adultDetail: 'The four enduring Sunni madhhabs preserved structured methodology across fourteen centuries. Disagreement in secondary branches is a mercy, never grounds for hostility:',
                bulletPoints: [
                    'All four schools agree 100% on core creed (Aqidah), the five pillars, Halal/Haram foundations, and major ethics.',
                    'Always follow trusted local scholarship consistently rather than cherry-picking the easiest opinion to bypass duties.',
                ],
                schools: {
                    hanafi: 'Founded by Imam Abu Hanifa (80–150 AH, Kufa). Strong emphasis on systematic analogy (qiyas), juristic preference (istihsan), and local custom (urf). Widely practiced in South Asia, Turkey, Central Asia, and the Balkans.',
                    maliki: 'Founded by Imam Malik ibn Anas (93–179 AH, Madinah). Deeply anchored in the living inherited practice of the people of Madinah (Amal Ahl al-Madinah) and public welfare (maslahah). Prominent in North & West Africa.',
                    shafii: 'Founded by Imam Muhammad ibn Idris ash-Shafi’i (150–204 AH). First systematized Usul al-Fiqh (Ar-Risalah), balancing textual hadith rigor with structured analogy. Prominent in Southeast Asia, East Africa, Egypt, and Yemen.',
                    hanbali: 'Founded by Imam Ahmad ibn Hanbal (164–241 AH, Baghdad). Prioritizes direct Quran and authentic hadith/companion narrations, leaving transactions broadly permissive unless clearly banned. Prominent in the Arabian Peninsula.',
                },
            },
        ],
        quiz: [
            {
                id: 'qf-u1',
                question: 'Which legal maxim teaches that if you are CERTAIN you made wudu and merely DOUBT whether it broke, your wudu remains valid?',
                options: ['Hardship brings ease', 'Certainty is not removed by doubt', 'Custom is binding', 'Silence is golden'],
                correctIndex: 1,
                explanation: 'Al-yaqinu la yazulu bish-shakk protects believers from obsessive anxiety (waswasah).',
            },
            {
                id: 'qf-u2',
                question: 'What is the ruling term for an act that earns reward if done, with zero sin if omitted?',
                options: ['Haram', 'Fard', 'Sunnah / Mustahabb', 'Makruh Tahrimi'],
                correctIndex: 2,
                explanation: 'Mustahabb/Sunnah acts elevate spirituality and closeness to Allah voluntarily.',
            },
            {
                id: 'qf-u3',
                question: 'Which school emphasizes the inherited living practice of the people of Madinah (Amal Ahl al-Madinah)?',
                options: ['Hanafi', 'Maliki', 'Shafi’i', 'Hanbali'],
                correctIndex: 1,
                explanation: 'Imam Malik compiled Al-Muwatta reflecting the unbroken community practice of Madinah.',
            },
        ],
    },
    {
        id: 'fiqh-taharah',
        title: 'Taharah (Purification, Wudu, Ghusl & Tayammum)',
        arabicTerm: 'كِتَابُ الطَّهَارَة',
        subtitle: 'Water types, removing impurity, Wudu pillars & nullifiers, Ghusl, Tayammum, and wiping on socks',
        evidence: 'Surah Al-Ma’idah (5:6); Sahih Muslim 223 & 224',
        overviewKids: 'Cleanliness is half of faith! Wudu washes away our dust and sins gently before we talk to Allah in Salah.',
        overviewAdult: 'Ritual purity (taharah) encompasses both physical cleanliness (removing najasah from body, clothes, and place) and ritual purity (lifting minor impurity via wudu and major impurity via ghusl).',
        subHeadings: [
            {
                id: 'tah-water-najasah',
                heading: 'Categories of Water & Removing Impurities (Najasah)',
                arabicSub: 'أَقْسَامُ الْمِيَاهِ وَالنَّجَاسَات',
                kidsNote: 'Fresh rain, tap, river, or sea water are perfect for Wudu! Juice, tea, or soup are for drinking, not Wudu.',
                adultDetail: 'Classical jurists distinguish pure purifying water (ta’hir mutahhir — rain, tap, sea, spring, snowmelt) from pure non-purifying liquids (e.g., rosewater, juice) and impure water whose color, taste, or smell has been altered by najasah.',
                bulletPoints: [
                    'Major physical impurities (urine, stool, blood, vomit in large amounts, wine, pork) must be washed off clothes/body before Salah.',
                    'Small unavoidable splashes (e.g., pinpoint blood) are generally excused across schools — especially Hanafi and Maliki.',
                    'Always conserve water! The Prophet ﷺ performed wudu with one mudd (~600–750 ml) and ghusl with one sa’ (~2.5–3 L).',
                ],
            },
            {
                id: 'tah-wudu',
                heading: 'Wudu: Pillars (Fard), Sunnahs & Step-by-Step Guide',
                arabicSub: 'فَرَائِضُ الْوُضُوءِ وَسُنَنُه',
                kidsNote: 'Say Bismillah, wash hands, rinse mouth & nose, wash face, arms to elbows, wipe head & ears, wash feet to ankles — three times each!',
                adultDetail: 'Step-by-step sequence: Intention -> Bismillah -> Wash hands (3x) -> Rinse mouth (3x) -> Rinse nose (3x) -> Wash entire face (3x) -> Wash forearms including elbows (3x, right first) -> Wipe head & ears (1x) -> Wash feet including ankles (3x, right first) -> Recite Shahadah dua.',
                bulletPoints: [
                    '4 Unanimous Quranic Pillars (5:6): Washing face, washing arms including elbows, wiping the head, washing feet including ankles.',
                    'Check nails, rings, watches, and waterproof coatings so water reaches skin underneath.',
                ],
                schools: {
                    hanafi: 'Niyyah and sequence (tartib) are emphasized Sunnahs; wiping 1/4 of the head suffices. Flowing blood/pus and mouthful vomiting break wudu.',
                    shafii: 'Niyyah and strict sequence are obligatory pillars. Wiping even a small strand of hair fulfills masah. Direct skin touch between non-mahram spouses breaks wudu.',
                    maliki: 'Niyyah, sequence, rubbing (dalk), and continuity (muwalah) are required. Entire head must be wiped. Touching a spouse breaks wudu only with pleasure/desire.',
                    hanbali: 'Niyyah, sequence, continuity, and saying Bismillah (when remembered) are emphasized. Eating camel meat breaks wudu.',
                },
            },
            {
                id: 'tah-nullifiers',
                heading: 'Nullifiers of Wudu (Nawaqid al-Wudu)',
                arabicSub: 'نَوَاقِضُ الْوُضُوء',
                kidsNote: 'If you use the bathroom, pass gas, or fall fast asleep lying down, just make fresh Wudu before praying!',
                adultDetail: 'Acts agreed to nullify wudu across all four schools:',
                bulletPoints: [
                    'Anything exiting the front or back passage (urine, stool, gas, etc.).',
                    'Deep sleep where consciousness/posture is lost (light dozing seated firmly differs across schools).',
                    'Loss of consciousness (fainting, anesthesia, intoxication).',
                    'School-specific nuances: flowing blood/mouthful vomit (Hanafi), direct skin contact with spouse (Shafi’i / Maliki with desire), touching private parts directly without barrier (majority except Hanafi), eating camel meat (Hanbali).',
                ],
            },
            {
                id: 'tah-ghusl',
                heading: 'Ghusl (Full Ritual Bath), Tayammum & Wiping on Socks',
                arabicSub: 'الْغُسْلُ وَالتَّيَمُّمُ وَالْمَسْحُ عَلَى الْخُفَّيْن',
                kidsNote: 'If you are sick or there is zero water, clean dust lets you make Tayammum! And in cold weather, you can wipe right over thick socks (khuffayn) instead of taking them off!',
                adultDetail: 'Ghusl lifts major ritual impurity (janabah, menstruation/hayd, post-natal bleeding/nifas) and is strongly recommended for Friday (Jummah) and Eid.',
                bulletPoints: [
                    'Ghusl core essentials: Intention + washing the entire body including hair roots (plus rinsing mouth and nose — obligatory in Hanafi/Hanbali, Sunnah in Shafi’i/Maliki).',
                    'Tayammum (dry purification): Permitted when water is unavailable or harmful to health — strike clean earth/dust lightly, wipe face, then forearms/hands.',
                    'Masah on khuffayn (leather/thick waterproof socks put on while already in wudu): valid 24 hours for residents, 72 hours for travelers (majority view).',
                    'Masah on casts/bandages (jabirah): gently wipe wet hand over the bandage instead of removing it.',
                ],
            },
        ],
        quiz: [
            {
                id: 'qf-t1',
                question: 'Which four acts of Wudu are unanimously agreed upon across all four Sunni schools?',
                options: [
                    'Face, arms including elbows, wiping head, feet including ankles',
                    'Ears, neck, shoulders, hands',
                    'Mouth, nose, forehead only',
                    'Washing hair three times',
                ],
                correctIndex: 0,
                explanation: 'All four schools derive these four core pillars directly from Surah Al-Ma’idah 5:6.',
            },
            {
                id: 'qf-t2',
                question: 'How long may a traveler wipe over valid leather socks (khuffayn) put on in a state of Wudu?',
                options: ['12 hours', '24 hours', '72 hours (3 days & nights)', '7 days'],
                correctIndex: 2,
                explanation: 'Residents wipe for 24 hours and travelers for 72 hours (Sahih Muslim 276).',
            },
            {
                id: 'qf-t3',
                question: 'When is Tayammum (dry purification with clean earth) permitted?',
                options: ['Whenever running late to a movie', 'When water is unavailable or using water would cause illness/harm', 'Only on Fridays', 'Never'],
                correctIndex: 1,
                explanation: 'Tayammum reflects Islam’s mercy when water cannot be safely accessed or used.',
            },
        ],
    },
    {
        id: 'fiqh-salah',
        title: 'Salah (The Five Daily Prayers & Special Prayers)',
        arabicTerm: 'كِتَابُ الصَّلَاة',
        subtitle: 'Conditions, pillars, step-by-step guide, nullifiers, Sujud as-Sahw, traveler, Jummah, Eid & Janazah',
        evidence: 'Surah Al-Baqarah (2:238); Sahih al-Bukhari 631 & 757',
        overviewKids: 'Salah is our special phone call with Allah five times every day — standing tall, bowing with respect, and putting our forehead down close to Him!',
        overviewAdult: '“Pray as you have seen me praying” (Bukhari 631). Salah is the pillar of faith anchoring the entire day — connecting heart, tongue, and posture in complete serenity (tuma’ninah).',
        subHeadings: [
            {
                id: 'sal-conditions',
                heading: 'Conditions Before Prayer (Shurut as-Salah)',
                arabicSub: 'شُرُوطُ الصَّلَاة',
                kidsNote: 'Before saying Allahu Akbar: check it is prayer time, you are clean, wearing neat modest clothes, facing Makkah, and have a clean spot!',
                adultDetail: 'All six prerequisites must be satisfied before entering Salah (if reasonably able):',
                bulletPoints: [
                    'Entering of the prescribed prayer time (verified via reliable schedule).',
                    'Ritual purity from minor/major impurity (wudu/ghusl) and clean body, clothing, and prayer spot.',
                    'Covering the awrah (men: navel to knees; women: entire body except face, hands, and feet per Hanafi view / face & hands per majority).',
                    'Facing the Qiblah (direction of the Ka’bah in Makkah).',
                    'Clear intention (niyyah) in the heart specifying which prayer.',
                ],
            },
            {
                id: 'sal-pillars',
                heading: 'Pillars (Arkan), Wajib Acts & Step-by-Step Salah',
                arabicSub: 'أَرْكَانُ الصَّلَاةِ وَصِفَتُهَا',
                kidsNote: 'Say Allahu Akbar -> read Fatiha -> bow saying Subhana Rabbiyal Azim -> stand up -> bow forehead down saying Subhana Rabbiyal A’la -> sit -> finish with Assalamu Alaikum!',
                adultDetail: 'Unanimous core pillars include Opening Takbir, Standing (Qiyam) for able adults in fard prayers, Reciting Quran (Surah Al-Fatihah), Bowing (Ruku’), Rising straight (I’tidal), Prostrating on 7 bones (Sujud), Sitting between prostrations, Final Sitting (Qa’dah Akhirah), Serenity/pause in each posture (Tuma’ninah), Sequence, and Closing Salam.',
                bulletPoints: [
                    'Never rush! Pausing calmly in bowing and rising so every bone settles is essential (Hadith of the man who prayed hastily, Bukhari 757).',
                    'In Hanafi fiqh, omitting a Wajib (e.g., first Tashahhud) is mended by Sujud as-Sahw; omitting a Pillar (Fard) requires repeating that unit/prayer.',
                ],
                schools: {
                    hanafi: 'Hands below navel (men) / on chest (women); Amin silent; follower stays silent behind imam during loud and silent recitation; Witr is Wajib (3 rak’ahs, 1 salam). Asr begins at 2x shadow (Abu Hanifa) or 1x (Sahibayn).',
                    shafii: 'Hands above navel/chest; Amin aloud in loud prayers; Surah Al-Fatihah is obligatory for followers too; Qunut recited in Fajr. Asr begins at 1x shadow length.',
                    maliki: 'Hands commonly left naturally at sides (sadl) or folded; Bismillah omitted aloud before Fatiha; follower recites silently in silent prayers. Asr begins at 1x shadow length.',
                    hanbali: 'Hands below or near navel; Amin aloud in loud prayers; Witr strongly emphasized Sunnah (1 or 3 rak’ahs). Asr begins at 1x shadow length.',
                },
            },
            {
                id: 'sal-sahw-nullifiers',
                heading: 'Nullifiers & Prostration of Forgetfulness (Sujud as-Sahw)',
                arabicSub: 'مُبْطِلَاتُ الصَّلَاةِ وَسُجُودُ السَّهْو',
                kidsNote: 'Accidentally forget if you prayed 3 or 4 rak’ahs? Pick the sure smaller number, finish, and do two tiny extra “oops” prostrations (Sujud as-Sahw)!',
                adultDetail: 'Common nullifiers: intentional talking, laughing aloud, eating/drinking, turning chest fully away from Qiblah, breaking wudu, or excessive unrelated movement.',
                bulletPoints: [
                    'Sujud as-Sahw: two extra prostrations at the end of prayer (either right before Salam or right after the first Salam per school) to mend honest mistakes like forgetting Tashahhud or adding/missing an extra posture.',
                    'Doubt in rak’ah count: build upon certainty (the lower number), finish the missing unit, and perform Sujud as-Sahw.',
                ],
            },
            {
                id: 'sal-special',
                heading: 'Traveler (Qasr/Jam’), Sick, Jummah, Eid & Janazah Prayers',
                arabicSub: 'صَلَاةُ الْمُسَافِرِ وَالْجُمُعَةِ وَالْعِيدِ وَالْجِنَازَة',
                kidsNote: 'On long trips you shorten 4-unit prayers to 2! On Fridays everyone hears the Khutbah for Jummah! And for someone who passed away, we pray a quiet standing prayer asking Allah to forgive them!',
                adultDetail: 'Islam embeds remarkable mercy across life circumstances:',
                bulletPoints: [
                    'Traveler (Qasr): Shorten 4-rak’ah prayers (Dhuhr, Asr, Isha) to 2 rak’ahs (~80–89 km / ~48–55 miles depending on school). Majority (Shafi’i, Maliki, Hanbali) permit combining Dhuhr+Asr and Maghrib+Isha while traveling; Hanafi combines only at Arafat/Muzdalifah or shifts times virtually (jam’ suwari).',
                    'Sick/Elderly: Pray standing -> sitting -> lying on side -> using eyes/heart; never skip prayer while conscious.',
                    'Jummah: 2 congregational rak’ahs preceded by two Khutbahs replacing Dhuhr (min. congregation: 3 men Hanafi, 12 Maliki, 40 Shafi’i/Hanbali).',
                    'Eid Prayers: 2 joyful rak’ahs with extra Takbirs, no Adhan/Iqamah, followed by Khutbah.',
                    'Janazah (Funeral): Fard kifayah communal duty — 4 standing Takbirs (Fatiha -> Salawat -> Dua for deceased -> Salam), no bowing or prostrating.',
                ],
            },
        ],
        quiz: [
            {
                id: 'qf-s1',
                question: 'If you are genuinely unsure whether you prayed 3 or 4 rak’ahs of Dhuhr, what should you do?',
                options: ['Stop and leave', 'Assume the sure lower number (3), complete the 4th, and do Sujud as-Sahw', 'Guess 5', 'Skip Dhuhr completely'],
                correctIndex: 1,
                explanation: 'Building on certainty (the lower number) and performing Sujud as-Sahw mends honest doubt.',
            },
            {
                id: 'qf-s2',
                question: 'How are 4-rak’ah obligatory prayers shortened (Qasr) during legitimate travel?',
                options: ['Shortened to 1 rak’ah', 'Shortened to 2 rak’ahs', 'Shortened to 3 rak’ahs', 'Skipped entirely'],
                correctIndex: 1,
                explanation: 'Dhuhr, Asr, and Isha are shortened to 2 rak’ahs as a gift of mercy while traveling.',
            },
            {
                id: 'qf-s3',
                question: 'How many bowing (ruku’) postures are in the Janazah (funeral) prayer?',
                options: ['Zero — it is prayed completely standing with 4 Takbirs', 'Two', 'Four', 'One'],
                correctIndex: 0,
                explanation: 'Salat al-Janazah consists of 4 Takbirs while standing, praying mercy and forgiveness for the deceased.',
            },
        ],
    },
    {
        id: 'fiqh-zakat',
        title: 'Zakah, Zakat al-Fitr & Sadaqah',
        arabicTerm: 'كِتَابُ الزَّكَاة',
        subtitle: 'Nisab thresholds, lunar year (hawl), investments, 8 eligible recipients, and perpetual charity',
        evidence: 'Surah At-Tawbah (9:60); Sahih al-Bukhari 1395 & 1503',
        overviewKids: 'Zakat means purifying your savings by sharing 2.5% with people who need help — it makes our hearts generous and our blessings grow!',
        overviewAdult: 'Zakah is both an act of worship and a structured system of social equity purifying surplus wealth once it remains above the Nisab threshold for one full lunar year (Hawl).',
        subHeadings: [
            {
                id: 'zak-nisab',
                heading: 'Conditions, Nisab Threshold & Calculating 2.5%',
                arabicSub: 'النِّصَابُ وَالْحَوْلُ وَالْمِقْدَار',
                kidsNote: 'If a grown-up saves extra money for one whole year, out of every 100 coins they share just 2.5 coins with the poor!',
                adultDetail: 'Nisab equals the value of 87.48g of gold (classical 20 mithqal) or 612.36g of silver (200 dirhams). Once net zakatable assets exceed Nisab for one full lunar year (354 days), 2.5% is obligatory (2.577% if using solar year).',
                bulletPoints: [
                    'Formula: (Cash + Bank balances + Trade inventory + Gold/Silver + Zakatable investments + Reliable receivables) MINUS (Immediate due bills/debts) × 0.025.',
                    'Primary home, personal car, everyday clothes, work tools, and household furniture are 100% exempt from Zakat.',
                ],
                schools: {
                    hanafi: 'Uses the silver Nisab standard (lower threshold) as safer/more beneficial to the poor. Regularly worn personal gold/silver jewelry IS zakatable.',
                    shafii: 'Permissible personal jewelry worn moderately is exempt. Encourages splitting Zakat across multiple eligible categories where feasible.',
                    maliki: 'Regularly worn permissible jewelry is exempt. Distinct detailed rules apply to livestock and agricultural produce.',
                    hanbali: 'Permissible regularly worn jewelry is exempt in the relied-upon view (with a precautionary opinion requiring Zakat).',
                },
            },
            {
                id: 'zak-recipients',
                heading: 'The 8 Quranic Recipients (Surah At-Tawbah 9:60)',
                arabicSub: 'مَصَارِفُ الزَّكَاةِ الثَّمَانِيَة',
                kidsNote: 'Allah Himself listed exactly who should receive Zakat so it goes straight to helping people in real need!',
                adultDetail: 'Surah At-Tawbah 9:60 strictly limits Zakah disbursement to eight categories:',
                bulletPoints: [
                    '1. Al-Fuqara (the poor with very little) & 2. Al-Masakin (the needy falling short of basic living).',
                    '3. Al-Amilina ‘Alayha (authorized Zakat collectors/administrators).',
                    '4. Al-Mu’allafati Qulubuhum (those whose hearts are being reconciled toward Islam).',
                    '5. Fir-Riqab (freeing captives/bonded individuals).',
                    '6. Al-Gharimin (those crushed under legitimate debt).',
                    '7. Fi Sabilillah (authentic causes serving God’s path/community benefit per scholarly criteria).',
                    '8. Ibn as-Sabil (stranded travelers without immediate access to funds).',
                    'Note: Cannot be paid to one’s own parents, grandparents, children, grandchildren, or spouse — because supporting them is already an obligation.',
                ],
            },
            {
                id: 'zak-fitr-sadaqah',
                heading: 'Zakat al-Fitr & Sadaqah Jariyah (Ongoing Charity)',
                arabicSub: 'زَكَاةُ الْفِطْرِ وَالصَّدَقَةُ الْجَارِيَة',
                kidsNote: 'Right before Eid morning, families give Zakat al-Fitr so every single kid in town wakes up with yummy food and a smile! Planting a tree or digging a well keeps rewarding you forever!',
                adultDetail: 'Zakat al-Fitr is obligatory upon every Muslim (head of household pays for dependents) with surplus food on Eid al-Fitr — paid BEFORE Eid prayer so the needy can celebrate with dignity (one sa’ of staple food or its cash equivalent per Hanafi view). Sadaqah Jariyah includes clean water wells, schools, hospitals, beneficial knowledge, and raising righteous children — continuing reward even after death (Sahih Muslim 1631).',
                bulletPoints: [
                    'Voluntary Sadaqah has zero minimum: a kind smile, removing a stone from the road, feeding birds, or giving privately.',
                ],
            },
        ],
        quiz: [
            {
                id: 'qf-z1',
                question: 'Which asset is EXEMPT from annual Zakat?',
                options: ['Surplus bank savings held a full year', 'Trade merchandise for sale', 'Your primary home, personal car, and work tools', 'Investment gold bars'],
                correctIndex: 2,
                explanation: 'Assets held strictly for personal living and livelihood (home, clothes, car, tools) are never zakatable.',
            },
            {
                id: 'qf-z2',
                question: 'When must Zakat al-Fitr be distributed to fulfill its primary purpose?',
                options: ['Six months after Eid', 'Before the Eid al-Fitr prayer', 'Only during Hajj', 'On Friday nights'],
                correctIndex: 1,
                explanation: 'Giving before Eid prayer ensures every needy family celebrates Eid with joy and food.',
            },
            {
                id: 'qf-z3',
                question: 'To whom can you NOT give your obligatory Zakat?',
                options: ['Needy neighbors', 'Stranded travelers', 'Your own parents, children, or spouse', 'Those burdened by legitimate debts'],
                correctIndex: 2,
                explanation: 'Supporting one’s spouse, ascendants, and descendants is already a direct duty from regular income.',
            },
        ],
    },
    {
        id: 'fiqh-sawm',
        title: 'Sawm (Fasting, Ramadan, I’tikaf & Exemptions)',
        arabicTerm: 'كِتَابُ الصِّيَام',
        subtitle: 'Who fasts, Niyyah, Suhoor, what breaks vs does not break a fast, Qada, Kaffarah, Fidyah & voluntary fasts',
        evidence: 'Surah Al-Baqarah (2:183–185); Sahih al-Bukhari 1933',
        overviewKids: 'During Ramadan, healthy grown-ups skip food and water from dawn till sunset to grow strong patience, thank Allah for blessings, and care about hungry people!',
        overviewAdult: 'Ramadan cultivates taqwa (self-restraint and God-consciousness). True fasting refrains not just from food and drink, but also from lying, anger, gossip, and hurtful glances.',
        subHeadings: [
            {
                id: 'swm-rules',
                heading: 'Obligation, Niyyah, Suhoor & Exemptions',
                arabicSub: 'الْوُجُوبُ وَالنِّيَّةُ وَالسُّحُور',
                kidsNote: 'Wake up for yummy Suhoor before dawn! Sick people, travelers, and little kids don’t have to fast — Allah always wants to keep you healthy!',
                adultDetail: 'Ramadan fasting is obligatory on every sane, adult Muslim who is physically able and residing. Exempt groups include: pre-pubescent children, travelers, temporarily ill (make up days later), chronically ill or frail elderly (pay Fidyah — feeding one needy person per missed day), pregnant/nursing women fearing harm, and menstruating/post-natal women (make up missed days later).',
                bulletPoints: [
                    'Suhoor is a blessed Sunnah even with just a sip of water and a date (Bukhari 1923).',
                    'Break fast promptly at sunset (Maghrib) with dates or water and sincere dua — a moment when prayers are answered.',
                ],
                schools: {
                    hanafi: 'Intention for Ramadan may be made anytime from sunset until midday (before Shar’i noon) if nothing broke the fast.',
                    shafii: 'Intention must be renewed each night between Maghrib and Fajr.',
                    maliki: 'One single intention at the start of Ramadan can cover the entire month if unbroken.',
                    hanbali: 'Intention must be renewed nightly for obligatory fasts.',
                },
            },
            {
                id: 'swm-breaks',
                heading: 'What Breaks vs. Does NOT Break the Fast',
                arabicSub: 'مُفْطِرَاتُ الصَّوْم',
                kidsNote: 'Oops — accidentally took a sip forgetting you were fasting? Stop right away, spit it out, and keep fasting! Allah gave you a little gift!',
                adultDetail: 'Clear medical and juristic awareness prevents unnecessary worry:',
                bulletPoints: [
                    'BREAKS the fast: Deliberately eating, drinking, smoking/vaping, nutritional IV drips, deliberate vomiting, marital relations during daylight, onset of menstruation/post-natal bleeding.',
                    'Does NOT break the fast: Forgetfully eating/drinking (stop immediately — note Maliki recommends makeup day), unintentional swallowing of dust/saliva, blood tests/injections (non-nutritional), showering/swimming (avoid swallowing), applying eye drops (majority contemporary view), perfume/cologne.',
                    'Miswak / brushing teeth carefully without swallowing toothpaste is permitted (avoid excessive flavored paste if unsure).',
                ],
            },
            {
                id: 'swm-qada-voluntary',
                heading: 'Qada, Kaffarah, I’tikaf & Voluntary Fasts',
                arabicSub: 'الْقَضَاءُ وَالْكَفَّارَةُ وَالِاعْتِكَاف',
                kidsNote: 'Besides Ramadan, Muslims love fasting on the Day of Arafah, Ashura, Mondays & Thursdays, and six days of Shawwal!',
                adultDetail: 'Distinguish remedial duties carefully:',
                bulletPoints: [
                    'Qada: Making up missed days 1-for-1 (e.g., travel, illness, menstruation).',
                    'Fidyah: Feeding a poor person per missed day for those permanently unable to fast due to age or chronic disease.',
                    'Kaffarah: Heavy expiation (fasting 60 consecutive days or feeding 60 needy people) for deliberately violating a Ramadan fast without excuse (marital relations across all schools; also deliberate eating/drinking in Hanafi & Maliki).',
                    'I’tikaf: Spiritual retreat in the mosque during the last ten nights of Ramadan seeking Laylatul Qadr.',
                    'Rewarded Sunnah Fasts: 6 days of Shawwal, Day of Arafah (9 Dhul Hijjah for non-pilgrims), Ashura (9th & 10th Muharram), Mondays & Thursdays, and the White Days (13th, 14th, 15th of lunar months).',
                ],
            },
        ],
        quiz: [
            {
                id: 'qf-sw1',
                question: 'If a fasting person takes a bite completely by mistake forgetting they are fasting, what is the majority ruling?',
                options: ['Break the rest of the day', 'Stop immediately once remembered and continue the fast (it remains valid)', 'Fast 60 days', 'Pay double Zakat'],
                correctIndex: 1,
                explanation: 'Sahih al-Bukhari 1933 explicitly reassures: “Let him complete his fast, for Allah fed him and gave him drink.”',
            },
            {
                id: 'qf-sw2',
                question: 'Who pays Fidyah (feeding a needy person per day) instead of making up missed Ramadan fasts?',
                options: ['Healthy travelers', 'Those with permanent chronic illness or frail old age unable to fast', 'Teenagers who sleep late', 'Students during exams'],
                correctIndex: 1,
                explanation: 'Fidyah provides compassionate relief for those permanently unable to fast safely.',
            },
            {
                id: 'qf-sw3',
                question: 'Which voluntary fast expiates minor sins of the previous and coming year (for non-pilgrims)?',
                options: ['Any Wednesday', 'The Day of Arafah (9 Dhul Hijjah)', 'Last day of Ramadan', 'Eid al-Fitr'],
                correctIndex: 1,
                explanation: 'Sahih Muslim 1162 highlights the immense virtue of fasting on 9 Dhul Hijjah.',
            },
        ],
    },
    {
        id: 'fiqh-hajj',
        title: 'Hajj, Umrah & Qurbani (Udhiyah)',
        arabicTerm: 'كِتَابُ الْحَجِّ وَالْعُمْرَة',
        subtitle: 'Conditions, Ihram & Miqat, 3 types of Hajj, day-by-day itinerary (8th–13th Dhul Hijjah) & Qurbani',
        evidence: 'Surah Ali ‘Imran (3:97); Sahih al-Bukhari 1521',
        overviewKids: 'Once in a lifetime, Muslims who can afford it wear simple white clothes and travel to Makkah to remember Prophet Ibrahim, Hazrat Hajra (AS), and our beloved Prophet ﷺ — all standing equal before Allah!',
        overviewAdult: 'Hajj is obligatory once in a lifetime for every sane, adult Muslim possessing physical, financial, and safe travel ability (istita’ah) without harming dependents’ essential needs.',
        subHeadings: [
            {
                id: 'haj-ihram',
                heading: 'Ihram, Miqat Boundaries & Prohibitions',
                arabicSub: 'الْإِحْرَامُ وَالْمِيقَات',
                kidsNote: 'At special invisible lines around Makkah called Miqat, men wear two simple white towels so rich and poor look completely identical!',
                adultDetail: 'Entering Ihram is an intentional sacred state initiated before crossing the designated Miqat.',
                bulletPoints: [
                    'Men wear two unstitched sheets; women wear modest normal clothing with face and hands uncovered.',
                    'Forbidden in Ihram: perfume/scented soap, cutting hair or nails, hunting land animals, covering the head (men), marital intimacy or proposals, and arguing/foul speech.',
                ],
            },
            {
                id: 'haj-types',
                heading: 'Umrah vs. Hajj & The Three Types of Hajj',
                arabicSub: 'أَنْوَاعُ الْحَجِّ وَالْعُمْرَة',
                kidsNote: 'Umrah is a short “mini pilgrimage” you can do anytime of the year! Hajj only happens in the special month of Dhul Hijjah.',
                adultDetail: 'Umrah consists of Ihram, Tawaf (7 circuits), Sa’i (7 walks Safa-Marwah), and cutting/shaving hair (Halq/Taqsir). Hajj adds Arafat, Muzdalifah, Mina, Rami (stoning), and sacrifice.',
                bulletPoints: [
                    '1. Hajj at-Tamattu’ (most common): Perform Umrah first, exit Ihram, then re-enter Ihram for Hajj on 8 Dhul Hijjah (requires animal sacrifice / Hady).',
                    '2. Hajj al-Qiran: Enter one single Ihram for both Umrah & Hajj together (requires Hady).',
                    '3. Hajj al-Ifrad: Enter Ihram solely for Hajj (no mandatory Hady).',
                ],
            },
            {
                id: 'haj-days',
                heading: 'Day-by-Day Guide (8th–13th Dhul Hijjah) & Qurbani',
                arabicSub: 'مَنَاسِكُ الْحَجِّ وَالْأُضْحِيَّة',
                kidsNote: 'On Day 9 everyone stands on Arafat making huge prayers! On Day 10 Muslims worldwide celebrate Eid al-Adha and share meat with poor families!',
                adultDetail: 'The timeless choreography of Hajj reenacts Prophet Ibrahim’s devotion:',
                bulletPoints: [
                    '8th (Yawm at-Tarwiyah): Enter Ihram, travel to Mina, stay overnight praying shortened prayers.',
                    '9th (Day of Arafat — PILLAR: “Al-Hajju Arafah”): Stand in earnest dua until sunset; depart to Muzdalifah after Maghrib, pray Maghrib+Isha together, sleep under open sky, collect pebbles.',
                    '10th (Eid al-Adha): Stone Jamrat al-Aqabah (7 pebbles), offer Hady sacrifice, shave/trim hair (exit minor Ihram), perform Tawaf al-Ifadah (pillar) + Sa’i.',
                    '11th–13th (Days of Tashriq): Stay nights in Mina and stone all three Jamrat daily after noon. Conclude with Farewell Tawaf (Tawaf al-Wada) before leaving Makkah.',
                    'Qurbani (Udhiyah): Sacrificing a lawful animal during Eid al-Adha days (obligatory in Hanafi if meeting Nisab; strongly emphasized Sunnah in other schools) — traditionally shared 1/3 family, 1/3 relatives/friends, 1/3 poor.',
                ],
            },
        ],
        quiz: [
            {
                id: 'qf-h1',
                question: 'Which single act is declared by the Prophet ﷺ to be the essential pillar of Hajj (“Al-Hajju ___”)?',
                options: ['Buying gifts in Makkah', 'Standing at Arafat (9 Dhul Hijjah)', 'Staying in Mina on Day 8', 'Climbing Mount Noor'],
                correctIndex: 1,
                explanation: 'Missing standing at Arafat invalidates the Hajj for that year.',
            },
            {
                id: 'qf-h2',
                question: 'What is the traditional threefold distribution of Qurbani (Udhiyah) meat?',
                options: ['All frozen for one year', '1/3 family, 1/3 friends/relatives, 1/3 poor and needy', 'All exported', 'Half thrown away'],
                correctIndex: 1,
                explanation: 'Sharing across household, community, and those in need embodies gratitude and solidarity.',
            },
            {
                id: 'qf-h3',
                question: 'Which type of Hajj involves completing Umrah first, exiting Ihram, then re-entering Ihram for Hajj on 8 Dhul Hijjah?',
                options: ['Hajj al-Ifrad', 'Hajj at-Tamattu’', 'Hajj al-Wada', 'Sa’i'],
                correctIndex: 1,
                explanation: 'Tamattu’ is the easiest and most widely practiced form today.',
            },
        ],
    },
    {
        id: 'fiqh-muamalat',
        title: 'Mu’amalat (Business, Finance, Riba & Inheritance)',
        arabicTerm: 'فِقْهُ الْمُعَامَلَاتِ وَالْمَال',
        subtitle: 'Halal trade, Riba & interest, Gharar, debt contracts, honest work, and inheritance basics',
        evidence: 'Surah Al-Baqarah (2:275, 2:282); Sahih Muslim 102',
        overviewKids: 'When you trade toys, sell lemonade, or run a big company one day, always tell the whole truth, never hide cracks, and keep every promise!',
        overviewAdult: 'Islamic commercial jurisprudence places ethics at the heart of prosperity: transparent risk-sharing, zero exploitation, honoring written contracts, and circulating wealth fairly rather than hoarding.',
        subHeadings: [
            {
                id: 'mu-riba',
                heading: 'Riba (Interest/Usury) & Ethical Halal Finance',
                arabicSub: 'تَحْرِيمُ الرِّبَا وَالْبُيُوعُ الْحَلَال',
                kidsNote: 'Making money just by charging extra to someone who really needed to borrow cash isn’t fair — Islam prefers sharing real work, risk, and rewards!',
                adultDetail: 'Riba (predetermined excess on loans or unequal delay in specific currency/commodity exchanges) is strictly prohibited across all four schools.',
                bulletPoints: [
                    'Halal alternatives: Profit-and-loss partnership (Mudarabah / Musharakah), transparent cost-plus sale (Murabahah), leasing (Ijarah), and Shariah-screened equity/real-asset investing.',
                    'Always avoid businesses built on alcohol, gambling, pornography, fraud, or oppressive interest lending.',
                ],
            },
            {
                id: 'mu-gharar-contracts',
                heading: 'Gharar (Deception/Ambiguity), Fraud & Written Contracts',
                arabicSub: 'الْغَرَرُ وَتَوْثِيقُ الْعُقُود',
                kidsNote: 'Never trick someone by showing shiny apples on top and hiding bruised ones at the bottom! Always write agreements down cleanly.',
                adultDetail: '“Whoever cheats us is not of us” (Sahih Muslim 102). Quran’s longest verse (2:282) explicitly commands writing down debts and terms clearly with witnesses.',
                bulletPoints: [
                    'Must disclose all known material defects before selling a car, phone, house, or service.',
                    'Gambling (maysir) and pure zero-sum speculation without real underlying value are prohibited.',
                    'Pay employees promptly before their sweat dries (Ibn Majah 2443) and reject bribes (rishwah) strictly.',
                ],
            },
            {
                id: 'mu-wills',
                heading: 'Debts, Wills (Wasiyyah) & Inheritance (Fara’id) Overview',
                arabicSub: 'الدُّيُونُ وَالْوَصِيَّةُ وَالْمَوَارِث',
                kidsNote: 'Returning what you borrowed is super important — and Islam protects EVERY family member fairly, including moms, dads, daughters, sons, and spouses!',
                adultDetail: 'Upon passing, an estate settles in strict order: (1) funeral costs -> (2) all debts -> (3) valid bequest/will (max 1/3 to non-heirs) -> (4) fixed Quranic inheritance shares (Surah An-Nisa 4:11–12).',
                bulletPoints: [
                    'Writing a clear Islamically valid will is deeply urged if living in non-Muslim jurisdictions or holding assets.',
                    'Women hold full independent legal ownership of their inheritance, earnings, and mahr — zero husband or brother may seize it.',
                ],
            },
        ],
        quiz: [
            {
                id: 'qf-m1',
                question: 'What is the maximum share of an estate a person may bequeath via Wasiyyah (will) to charities or non-heirs?',
                options: ['100%', 'Up to one-third (1/3)', 'Three-quarters', 'Zero'],
                correctIndex: 1,
                explanation: 'Capping optional wills at 1/3 protects Quranic inheritance rights of surviving family.',
            },
            {
                id: 'qf-m2',
                question: 'What does Surah Al-Baqarah 2:282 — the longest verse in the Quran — instruct Muslims to do?',
                options: ['Only trade with coins', 'Write down debts and agreements clearly with fair witnesses', 'Avoid selling food', 'Never start a business'],
                correctIndex: 1,
                explanation: 'Clear documentation prevents memory lapses, disputes, and injustice.',
            },
            {
                id: 'qf-m3',
                question: 'What did the Prophet ﷺ say about someone who deceives customers by hiding defects?',
                options: ['“Smart business!”', '“Whoever cheats us is not of us”', '“Only wrong on Fridays”', '“Return half”'],
                correctIndex: 1,
                explanation: 'Transparency and disclosing flaws are non-negotiable in Islamic commerce (Sahih Muslim 102).',
            },
        ],
    },
    {
        id: 'fiqh-family-food',
        title: 'Nikah (Family), Halal Food & Daily Rulings',
        arabicTerm: 'فِقْهُ الْأُسْرَةِ وَالْأَطْعِمَة',
        subtitle: 'Marriage pillars, Mahr, mutual rights, Halal slaughter, prohibited foods, modesty & oaths',
        evidence: 'Surah Ar-Rum (30:21); Surah Al-Ma’idah (5:3); Surah An-Nisa (4:4)',
        overviewKids: 'Islam cares about every detail of family love, wearing neat clean clothes, eating wholesome Halal food, and keeping promises we make to Allah!',
        overviewAdult: 'Family law and dietary ethics safeguard human dignity, lineage, bodily health, and trustworthiness.',
        subHeadings: [
            {
                id: 'ff-nikah',
                heading: 'Nikah (Marriage), Mahr & Spousal Rights',
                arabicSub: 'النِّكَاحُ وَالْمَهْرُ وَالْحُقُوق',
                kidsNote: 'Marriage is a happy promise made with two families blessing the bride and groom, a thoughtful gift (Mahr) for the bride, and promises to stay kind forever!',
                adultDetail: 'Marriage (Nikah) is a sacred contract (mithaq ghaliz) grounded in tranquility, affection, and mercy.',
                bulletPoints: [
                    'Pillars: Clear offer and acceptance (Ijab & Qabul), bride’s full free consent (forced marriage is strictly invalid!), two qualified witnesses, and Mahr (obligatory gift exclusively owned by the wife).',
                    'Mutual rights: Husband provides shelter, food, protection, and kindness (qiwamah is responsibility, not tyranny); wife deserves emotional warmth, consultation, privacy, and dignity. Husband helps at home following the Prophet ﷺ.',
                ],
                schools: {
                    hanafi: 'An adult sane woman may contract her marriage directly (though involving the wali/guardian is strongly recommended for blessing & harmony).',
                    shafii: 'Presence and consent of a righteous wali (guardian) is an obligatory condition of Nikah.',
                    maliki: 'A righteous wali is required for a valid marriage contract.',
                    hanbali: 'A righteous wali is required for a valid marriage contract.',
                },
            },
            {
                id: 'ff-food',
                heading: 'Halal & Tayyib Food, Slaughter & Prohibitions',
                arabicSub: 'الْحَلَالُ وَالطَّيِّبُ مِنَ الطَّعَام',
                kidsNote: 'Halal means allowed and Tayyib means healthy, clean, and fresh! Always avoid pork, alcohol, and mean treatment of animals!',
                adultDetail: 'Everything pure in nature is Halal unless explicitly prohibited in revelation (Surah Al-Ma’idah 5:3–5).',
                bulletPoints: [
                    'Explicitly prohibited: pork and derivatives, carrion (dead before slaughter), flowing blood, alcohol/intoxicants, carnivorous predators with fangs/birds of prey with talons.',
                    'Humane Islamic slaughter (Dhabihah): Sharp blade, quick swift cut away from other animals’ sight, zero torture prior, pronouncing Allah’s name (Bismillah).',
                    'Seafood: Broadly Halal (Maliki/Shafi’i/Hanbali permit all sea creatures; Hanafi permits fish only, excluding shellfish like shrimp/crab in strict classical Hanafi view).',
                    'Extreme necessity (darurah): If genuinely starving with zero Halal option, eating just enough to save life is permitted.',
                ],
            },
            {
                id: 'ff-oaths',
                heading: 'Oaths (Yamin), Vows (Nadhr) & Modesty Principles',
                arabicSub: 'الْأَيْمَانُ وَالنُّذُورُ وَاللِّبَاس',
                kidsNote: 'Don’t swear “Wallahi!” casually about silly things! Keep promises gently, dress cleanly with dignity, and be proud of who you are.',
                adultDetail: 'Avoid frivolous oaths invoking Allah’s name. If an oath made for the future is broken, expiation (Kaffarah) is feeding/clothing 10 needy persons — or fasting 3 days if financially unable (Surah Al-Ma’idah 5:89).',
                bulletPoints: [
                    'Dress principles: clean, dignified, non-boastful, covering awrah comfortably, avoiding sheer/immodest extravagance for both men and women.',
                    'Never wear gold or pure silk for adult men (permitted freely for women, Sahih al-Bukhari 5837).',
                ],
            },
        ],
        quiz: [
            {
                id: 'qf-f1',
                question: 'Who exclusively owns the Mahr (bridal gift) specified in an Islamic Nikah contract?',
                options: ['The bride’s father', 'The bride herself exclusively', 'The wedding venue', 'The community fund'],
                correctIndex: 1,
                explanation: 'Surah An-Nisa 4:4 affirms Mahr is an honorable personal gift belonging solely to the wife.',
            },
            {
                id: 'qf-f2',
                question: 'What is the ruling on a marriage forced upon an adult without her free consent?',
                options: ['Encouraged', 'Strictly invalid and prohibited in Islam', 'Allowed for elders', 'Permitted once'],
                correctIndex: 1,
                explanation: 'Free consent of both spouses is mandatory (Sahih al-Bukhari 5136).',
            },
            {
                id: 'qf-f3',
                question: 'Which principle governs Islamic slaughter (Dhabihah) regarding animal welfare?',
                options: ['Exhaust the animal first', 'Sharp blade, swift merciful cut, out of sight of other animals, pronouncing Allah’s name', 'Ignore animal fear', 'Leave blade dull'],
                correctIndex: 1,
                explanation: 'Prophet Muhammad ﷺ commanded ihsan (excellence and mercy) even during slaughter (Sahih Muslim 1955).',
            },
        ],
    },
];
