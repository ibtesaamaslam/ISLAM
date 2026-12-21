export interface ProphetQuranVerse {
    arabic: string;
    urdu: string;
    english: string;
    ref: string;
    contextNote?: string;
}

/**
 * Verified Quranic Ayat mapped directly to Prophet timeline stages (`${prophetId}-${stepNumber}`).
 * Displayed as a sacred Ayat callout inside the stage card and recited (Arabic -> Urdu / English)
 * automatically when the narrator reads the stage.
 */
export const PROPHET_QURAN_VERSES: Record<string, ProphetQuranVerse> = {
    // 1. Prophet Adam (AS)
    'adam-1': {
        arabic: 'وَإِذْ قَالَ رَبُّكَ لِلْمَلَائِكَةِ إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً ۖ قَالُوا أَتَجْعَلُ فِيهَا مَن يُفْسِدُ فِيهَا وَيَسْفِكُ الدِّمَاءَ وَنَحْنُ نُسَبِّحُ بِحَمْدِكَ وَنُقَدِّسُ لَكَ ۖ قَالَ إِنِّي أَعْلَمُ مَا لَا تَعْلَمُونَ',
        urdu: 'اور جب آپ کے رب نے فرشتوں سے فرمایا کہ میں زمین میں ایک خلیفہ بنانے والا ہوں، انہوں نے عرض کیا کہ کیا آپ اس میں ایسے کو بنائیں گے جو فساد پھیلائے اور خون بہائے حالانکہ ہم آپ کی حمد کے ساتھ تسبیح اور پاکی بیان کرتے ہیں؟ فرمایا: بے شک میں وہ جانتا ہوں جو تم نہیں جانتے۔',
        english: 'And remember when your Lord said to the angels, "Indeed, I will make upon the earth a successive authority." They said, "Will You place upon it one who causes corruption therein and sheds blood, while we declare Your praise and sanctify You?" Allah said, "Indeed, I know that which you do not know."',
        ref: 'Surah Al-Baqarah 2:30',
        contextNote: 'This opening verse establishes the cosmic dignity, free will, and moral stewardship entrusted to humanity before Adam even stepped onto Earth.',
    },
    'adam-2': {
        arabic: 'فَإِذَا سَوَّيْتُهُ وَنَفَخْتُ فِيهِ مِن رُّوحِي فَقَعُوا لَهُ سَاجِدِينَ',
        urdu: 'پھر جب میں اسے درست شکل دے دوں اور اس میں اپنی روح پھونک دوں تو اس کے لیے سجدے میں گر پڑنا۔',
        english: 'So when I have proportioned him and breathed into him of My spirit, then fall down to him in prostration.',
        ref: 'Surah Sad 38:72',
    },
    'adam-3': {
        arabic: 'وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى الْمَلَائِكَةِ فَقَالَ أَنبِئُونِي بِأَسْمَاءِ هَٰؤُلَاءِ إِن كُنتُمْ صَادِقِينَ',
        urdu: 'اور اللہ نے آدم کو تمام نام سکھائے، پھر ان اشیاء کو فرشتوں کے سامنے پیش فرمایا اور کہا اگر تم سچے ہو تو ان کے نام بتاؤ۔',
        english: 'And He taught Adam the names — all of them. Then He showed them to the angels and said, "Inform Me of the names of these, if you are truthful."',
        ref: 'Surah Al-Baqarah 2:31',
    },
    'adam-4': {
        arabic: 'قَالَ مَا مَنَعَكَ أَلَّا تَسْجُدَ إِذْ أَمَرْتُكَ ۖ قَالَ أَنَا خَيْرٌ مِّنْهُ خَلَقْتَنِي مِن نَّارٍ وَخَلَقْتَهُ مِن طِينٍ',
        urdu: 'اللہ نے فرمایا: تجھے کس چیز نے روکا کہ جب میں نے حکم دیا تو سجدہ نہ کیا؟ وہ بولا: میں اس سے بہتر ہوں، تو نے مجھے آگ سے پیدا کیا اور اسے مٹی سے پیدا کیا۔',
        english: 'Allah said, "What prevented you from prostrating when I commanded you?" Iblis said, "I am better than him. You created me from fire and created him from clay."',
        ref: 'Surah Al-A’raf 7:12',
    },
    'adam-7': {
        arabic: 'قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
        urdu: 'دونوں نے عرض کیا: اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا، اور اگر تو ہمیں معاف نہ فرمائے اور ہم پر رحم نہ کرے تو ہم ضرور خسارہ پانے والوں میں سے ہو جائیں گے۔',
        english: 'They said, "Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers."',
        ref: 'Surah Al-A’raf 7:23',
    },
    'adam-8': {
        arabic: 'فَإِمَّا يَأْتِيَنَّكُم مِّنِّي هُدًى فَمَن تَبِعَ هُدَايَ فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ',
        urdu: 'پھر اگر میری طرف سے تمہارے پاس ہدایت آئے تو جو میری ہدایت کی پیروی کریں گے ان پر کوئی خوف نہ ہوگا اور نہ وہ غمگین ہوں گے۔',
        english: 'And when guidance comes to you from Me, whoever follows My guidance — there will be no fear concerning them, nor will they grieve.',
        ref: 'Surah Al-Baqarah 2:38',
    },
    'adam-9': {
        arabic: 'فَبَعَثَ اللَّهُ غُرَابًا يَبْحَثُ فِي الْأَرْضِ لِيُرِيَهُ كَيْفَ يُوَارِي سَوْءَةَ أَخِيهِ ۚ قَالَ يَا وَيْلَتَا أَعَجَزْتُ أَنْ أَكُونَ مِثْلَ هَٰذَا الْغُرَابِ',
        urdu: 'پھر اللہ نے ایک کوّا بھیجا جو زمین کریدنے لگا تاکہ اسے دکھائے کہ اپنے بھائی کی لاش کیسے چھپائے۔ اس نے کہا: ہائے افسوس! کیا میں اس کوّے جیسا بھی نہ ہو سکا؟',
        english: 'Then Allah sent a crow searching in the ground to show him how to hide the disgrace of his brother. He said, "O woe to me! Have I failed to be like this crow?"',
        ref: 'Surah Al-Ma’idah 5:31',
    },

    // 2. Prophet Idris (AS)
    'idris-2': {
        arabic: 'وَاذْكُرْ فِي الْكِتَابِ إِدْرِيسَ ۚ إِنَّهُ كَانَ صِدِّيقًا نَّبِيًّا',
        urdu: 'اور اس کتاب میں ادریس کا ذکر کیجیے، بے شک وہ نہایت سچے اور نبی تھے۔',
        english: 'And mention in the Book, Idris. Indeed, he was a man of truth and a prophet.',
        ref: 'Surah Maryam 19:56',
    },
    'idris-5': {
        arabic: 'وَرَفَعْنَاهُ مَكَانًا عَلِيًّا',
        urdu: 'اور ہم نے انہیں نہایت بلند مقام پر اٹھا لیا۔',
        english: 'And We raised him to a high station.',
        ref: 'Surah Maryam 19:57',
    },

    // 3. Prophet Nuh (AS)
    'nuh-2': {
        arabic: 'فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا',
        urdu: 'تو میں نے کہا اپنے رب سے معافی مانگو، بے شک وہ بڑا بخشنے والا ہے، وہ تم پر آسمان سے موسلا دھار بارش برسائے گا۔',
        english: 'And said, "Ask forgiveness of your Lord. Indeed, He is ever a Perpetual Forgiver. He will send rain from the sky upon you in continuing showers."',
        ref: 'Surah Nuh 71:10–11',
    },
    'nuh-3': {
        arabic: 'وَلَقَدْ أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ فَلَبِثَ فِيهِمْ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا',
        urdu: 'اور بے شک ہم نے نوح کو ان کی قوم کی طرف بھیجا تو وہ ان میں پچاس کم ایک ہزار سال رہے۔',
        english: 'And We certainly sent Nuh to his people, and he remained among them a thousand years minus fifty years.',
        ref: 'Surah Al-Ankabut 29:14',
    },
    'nuh-5': {
        arabic: 'وَاصْنَعِ الْفُلْكَ بِأَعْيُنِنَا وَوَحْيِنَا وَلَا تُخَاطِبْنِي فِي الَّذِينَ ظَلَمُوا ۚ إِنَّهُم مُّغْرَقُونَ',
        urdu: 'اور ہماری آنکھوں کے سامنے اور ہماری وحی کے مطابق کشتی بنائیں، اور ظالموں کے حق میں مجھ سے سفارش نہ کریں، بے شک وہ ڈبوئے جانے والے ہیں۔',
        english: 'And construct the ship under Our observation and Our inspiration and do not address Me concerning those who have wronged; indeed, they are to be drowned.',
        ref: 'Surah Hud 11:37',
    },
    'nuh-7': {
        arabic: 'وَنَادَىٰ نُوحٌ ابْنَهُ وَكَانَ فِي مَعْزِلٍ يَا بُنَيَّ ارْكَب مَّعَنَا وَلَا تَكُن مَّعَ الْكَافِرِينَ',
        urdu: 'اور نوح نے اپنے بیٹے کو پکارا جو ایک طرف الگ کھڑا تھا: اے میرے بیٹے! ہمارے ساتھ سوار ہو جا اور کافروں کے ساتھ نہ رہ۔',
        english: 'And Nuh called to his son who was apart from them, "O my son, come aboard with us and be not with the disbelievers."',
        ref: 'Surah Hud 11:42',
    },
    'nuh-8': {
        arabic: 'وَقِيلَ يَا أَرْضُ ابْلَعِي مَاءَكِ وَيَا سَمَاءُ أَقْلِعِي وَغِيضَ الْمَاءُ وَقُضِيَ الْأَمْرُ وَاسْتَوَتْ عَلَى الْجُودِيِّ',
        urdu: 'اور حکم ہوا: اے زمین! اپنا پانی نگل لے اور اے آسمان! تھم جا۔ اور پانی گھٹ گیا، فیصلہ پورا ہوا اور کشتی جودی پہاڑ پر جا ٹھہری۔',
        english: 'And it was said, "O earth, swallow your water, and O sky, withhold your rain." And the water subsided, and the matter was accomplished, and the ship came to rest on Mount Judi.',
        ref: 'Surah Hud 11:44',
    },

    // 4. Prophet Hud (AS)
    'hud-1': {
        arabic: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِعَادٍ إِرَمَ ذَاتِ الْعِمَادِ الَّتِي لَمْ يُخْلَقْ مِثْلُهَا فِي الْبِلَادِ',
        urdu: 'کیا آپ نے نہیں دیکھا کہ آپ کے رب نے عاد کے ساتھ کیسا سلوک کیا؟ بلند ستونوں والے اِرم کے ساتھ، جن کی مثل شہروں میں پیدا نہیں کیا گیا تھا۔',
        english: 'Have you not considered how your Lord dealt with ‘Ad — with Iram, who had lofty pillars, the likes of whom had never been created in the land?',
        ref: 'Surah Al-Fajr 89:6–8',
    },
    'hud-4': {
        arabic: 'فَكِيدُونِي جَمِيعًا ثُمَّ لَا تُنظِرُونِ إِنِّي تَوَكَّلْتُ عَلَى اللَّهِ رَبِّي وَرَبِّكُم',
        urdu: 'سو تم سب مل کر میرے خلاف سازش کر لو پھر مجھے مہلت بھی نہ دو۔ بے شک میں نے اللہ پر بھروسہ کیا جو میرا اور تمہارا رب ہے۔',
        english: 'So plot against me all together; then do not give me respite. Indeed, I have relied upon Allah, my Lord and your Lord.',
        ref: 'Surah Hud 11:55–56',
    },
    'hud-6': {
        arabic: 'وَأَمَّا عَادٌ فَأُهْلِكُوا بِرِيحٍ صَرْصَرٍ عَاتِيَةٍ سَخَّرَهَا عَلَيْهِمْ سَبْعَ لَيَالٍ وَثَمَانِيَةَ أَيَّامٍ حُسُومًا',
        urdu: 'اور رہے عاد تو وہ ایک سخت اور شدید ٹھنڈی آندھی سے ہلاک کر دیے گئے، جسے اللہ نے ان پر سات راتیں اور آٹھ دن مسلسل مسلط رکھا۔',
        english: 'And as for ‘Ad, they were destroyed by a screaming, violent wind, which Allah imposed upon them for seven nights and eight days in succession.',
        ref: 'Surah Al-Haqqah 69:6–7',
    },

    // 5. Prophet Salih (AS)
    'salih-3': {
        arabic: 'هَٰذِهِ نَاقَةُ اللَّهِ لَكُمْ آيَةً ۖ فَذَرُوهَا تَأْكُلْ فِي أَرْضِ اللَّهِ وَلَا تَمَسُّوهَا بِسُوءٍ فَيَأْخُذَكُمْ عَذَابٌ أَلِيمٌ',
        urdu: 'یہ اللہ کی اونٹنی تمہارے لیے ایک نشانی ہے، اسے چھوڑ دو کہ اللہ کی زمین میں چرتی پھرے اور اسے کسی برائی کے ساتھ ہاتھ نہ لگانا ورنہ تمہیں دردناک عذاب آ پکڑے گا۔',
        english: 'This is the she-camel of Allah to you as a sign. So leave her to eat within Allah’s land and do not touch her with harm, lest there seize you a painful punishment.',
        ref: 'Surah Al-A’raf 7:73',
    },
    'salih-5': {
        arabic: 'فَعَقَرُوهَا فَقَالَ تَمَتَّعُوا فِي دَارِكُمْ ثَلَاثَةَ أَيَّامٍ ۖ ذَٰلِكَ وَعْدٌ غَيْرُ مَكْذُوبٍ',
        urdu: 'پھر انہوں نے اس کی کونچیں کاٹ ڈالیں تو صالح نے فرمایا: اپنے گھروں میں تین دن اور مزے اڑا لو، یہ ایسا وعدہ ہے جو جھوٹا نہیں ہوگا۔',
        english: 'But they hamstrung her, so he said, "Enjoy yourselves in your homes for three days. That is a promise not to be belied."',
        ref: 'Surah Hud 11:65',
    },

    // 6. Prophet Ibrahim (AS)
    'ibrahim-1': {
        arabic: 'إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا ۖ وَمَا أَنَا مِنَ الْمُشْرِكِينَ',
        urdu: 'بے شک میں نے یکسو ہو کر اپنا رخ اس ذات کی طرف کر لیا جس نے آسمانوں اور زمین کو پیدا فرمایا، اور میں مشرکوں میں سے نہیں ہوں۔',
        english: 'Indeed, I have turned my face toward He who created the heavens and the earth, inclining toward truth, and I am not of those who associate others with Allah.',
        ref: 'Surah Al-An’am 6:79',
    },
    'ibrahim-3': {
        arabic: 'قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ',
        urdu: 'ہم نے فرمایا: اے آگ! ابراہیم پر ٹھنڈی اور سلامتی والی بن جا۔',
        english: 'Allah said, "O fire, be coolness and safety upon Ibrahim."',
        ref: 'Surah Al-Anbiya 21:69',
    },
    'ibrahim-4': {
        arabic: 'قَالَ إِبْرَاهِيمُ فَإِنَّ اللَّهَ يَأْتِي بِالشَّمْسِ مِنَ الْمَشْرِقِ فَأْتِ بِهَا مِنَ الْمَغْرِبِ فَبُهِتَ الَّذِي كَفَرَ',
        urdu: 'ابراہیم نے فرمایا: بے شک اللہ سورج کو مشرق سے نکالتا ہے تو اسے مغرب سے لے آ، پس وہ کافر ہکا بکا رہ گیا۔',
        english: 'Ibrahim said, "Indeed, Allah brings up the sun from the east, so bring it up from the west." So the disbeliever was overwhelmed.',
        ref: 'Surah Al-Baqarah 2:258',
    },
    'ibrahim-6': {
        arabic: 'رَّبَّنَا إِنِّي أَسْكَنتُ مِن ذُرِّيَّتِي بِوَادٍ غَيْرِ ذِي زَرْعٍ عِندَ بَيْتِكَ الْمُحَرَّمِ رَبَّنَا لِيُقِيمُوا الصَّلَاةَ',
        urdu: 'اے ہمارے رب! میں نے اپنی اولاد میں سے بعض کو تیرے حرمت والے گھر کے پاس ایک بے آب و گیاہ وادی میں بسایا ہے تاکہ وہ نماز قائم کریں۔',
        english: 'Our Lord, I have settled some of my descendants in an uncultivated valley near Your sacred House, our Lord, that they may establish prayer.',
        ref: 'Surah Ibrahim 14:37',
    },
    'ibrahim-7': {
        arabic: 'قَالَ يَا أَبَتِ افْعَلْ مَا تُؤْمَرُ ۖ سَتَجِدُنِي إِن شَاءَ اللَّهُ مِنَ الصَّابِرِينَ',
        urdu: 'اس نے عرض کیا: ابا جان! جو آپ کو حکم دیا جا رہا ہے کر گزریے، آپ ان شاء اللہ مجھے صبر کرنے والوں میں پائیں گے۔',
        english: 'He said, "O my father, do as you are commanded. You will find me, if Allah wills, of the steadfast."',
        ref: 'Surah As-Saffat 37:102',
    },
    'ibrahim-8': {
        arabic: 'وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ',
        urdu: 'اور جب ابراہیم اور اسماعیل خانہ کعبہ کی بنیادیں اٹھا رہے تھے (اور دعا کرتے تھے): اے ہمارے رب! ہم سے قبول فرما، بے شک تو ہی سننے والا جاننے والا ہے۔',
        english: 'And when Ibrahim was raising the foundations of the House and with him Ismail, saying, "Our Lord, accept this from us. Indeed, You are the Hearing, the Knowing."',
        ref: 'Surah Al-Baqarah 2:127',
    },

    // 7. Prophet Lut (AS)
    'lut-2': {
        arabic: 'وَلُوطًا إِذْ قَالَ لِقَوْمِهِ أَتَأْتُونَ الْفَاحِشَةَ مَا سَبَقَكُم بِهَا مِنْ أَحَدٍ مِّنَ الْعَالَمِينَ',
        urdu: 'اور لوط کو یاد کرو جب انہوں نے اپنی قوم سے فرمایا: کیا تم ایسی بے حیائی کا کام کرتے ہو جو تم سے پہلے جہانوں میں سے کسی نے نہیں کیا؟',
        english: 'And Lut when he said to his people, "Do you commit such immorality as no one has preceded you with from among the worlds?"',
        ref: 'Surah Al-A’raf 7:80',
    },
    'lut-5': {
        arabic: 'فَلَمَّا جَاءَ أَمْرُنَا جَعَلْنَا عَالِيَهَا سَافِلَهَا وَأَمْطَرْنَا عَلَيْهَا حِجَارَةً مِّن سِجِّيلٍ مَّنضُودٍ',
        urdu: 'پھر جب ہمارا حکم آ گیا تو ہم نے اس بستی کے اوپر کے حصے کو نیچے کر دیا اور اس پر تہ بہ تہ پکی ہوئی مٹی کے پتھروں کی بارش برسائی۔',
        english: 'So when Our command came, We made the highest part of the city its lowest and rained upon them stones of layered hard clay.',
        ref: 'Surah Hud 11:82',
    },

    // 8. Prophet Ismail (AS)
    'ismail-5': {
        arabic: 'وَاذْكُرْ فِي الْكِتَابِ إِسْمَاعِيلَ ۚ إِنَّهُ كَانَ صَادِقَ الْوَعْدِ وَكَانَ رَسُولًا نَّبِيًّا',
        urdu: 'اور اس کتاب میں اسماعیل کو یاد کیجیے، بے شک وہ وعدے کے سچے تھے اور رسول و نبی تھے۔',
        english: 'And mention in the Book, Ismail. Indeed, he was true to his promise, and he was a messenger and a prophet.',
        ref: 'Surah Maryam 19:54',
    },

    // 9. Prophet Ishaq (AS)
    'ishaq-2': {
        arabic: 'فَبَشَّرْنَاهَا بِإِسْحَاقَ وَمِن وَرَاءِ إِسْحَاقَ يَعْقُوبَ',
        urdu: 'تو ہم نے انہیں اسحاق کی بشارت دی اور اسحاق کے بعد یعقوب کی بھی۔',
        english: 'And We gave her good tidings of Ishaq and after Ishaq, Yaqub.',
        ref: 'Surah Hud 11:71',
    },

    // 10. Prophet Yaqub (AS)
    'yaqub-3': {
        arabic: 'بَلْ سَوَّلَتْ لَكُمْ أَنفُسُكُمْ أَمْرًا ۖ فَصَبْرٌ جَمِيلٌ ۖ وَاللَّهُ الْمُسْتَعَانُ عَلَىٰ مَا تَصِفُونَ',
        urdu: 'بلکہ تمہارے نفسوں نے تمہارے لیے ایک بات گھڑ لی ہے، سو صبرِ جمیل ہی بہتر ہے، اور جو کچھ تم بیان کرتے ہو اس پر اللہ ہی سے مدد مانگی جا سکتی ہے۔',
        english: 'Rather, your souls have enticed you to something, so patience is most fitting. And Allah is the one sought for help against that which you describe.',
        ref: 'Surah Yusuf 12:18',
    },
    'yaqub-4': {
        arabic: 'قَالَ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ وَأَعْلَمُ مِنَ اللَّهِ مَا لَا تَعْلَمُونَ',
        urdu: 'انہوں نے فرمایا: میں اپنی پریشانی اور غم کی شکایت صرف اللہ کے حضور کرتا ہوں، اور میں اللہ کی طرف سے وہ جانتا ہوں جو تم نہیں جانتے۔',
        english: 'He said, "I only complain of my suffering and my grief to Allah, and I know from Allah that which you do not know."',
        ref: 'Surah Yusuf 12:86',
    },
    'yaqub-6': {
        arabic: 'إِذْ قَالَ لِبَنِيهِ مَا تَعْبُدُونَ مِن بَعْدِي قَالُوا نَعْبُدُ إِلَٰهَكَ وَإِلَٰهَ آبَائِكَ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسحَاقَ إِلَٰهًا وَاحِدًا',
        urdu: 'جب انہوں نے اپنے بیٹوں سے پوچھا میرے بعد کس کی عبادت کرو گے؟ انہوں نے کہا ہم آپ کے اور آپ کے آباؤ اجداد ابراہیم، اسماعیل اور اسحاق کے ایک معبود کی عبادت کریں گے۔',
        english: 'When he said to his sons, "What will you worship after me?" They said, "We will worship your God and the God of your fathers, Ibrahim and Ismail and Ishaq — one God."',
        ref: 'Surah Al-Baqarah 2:133',
    },

    // 11. Prophet Yusuf (AS)
    'yusuf-1': {
        arabic: 'إِذْ قَالَ يُوسُفُ لِأَبِيهِ يَا أَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ رَأَيْتُهُمْ لِي سَاجِدِينَ',
        urdu: 'جب یوسف نے اپنے والد سے کہا: ابا جان! بے شک میں نے گیارہ ستاروں اور سورج اور چاند کو دیکھا، میں نے انہیں اپنے لیے سجدہ کرتے دیکھا۔',
        english: 'When Yusuf said to his father, "O my father, indeed I have seen eleven stars and the sun and the moon; I saw them prostrating to me."',
        ref: 'Surah Yusuf 12:4',
    },
    'yusuf-3': {
        arabic: 'قَالَ مَعَاذَ اللَّهِ ۖ إِنَّهُ رَبِّي أَحْسَنَ مَثْوَايَ ۖ إِنَّهُ لَا يُفْلِحُ الظَّالِمُونَ',
        urdu: 'انہوں نے فرمایا: معاذ اللہ! وہ میرا رب ہے جس نے مجھے اچھا ٹھکانا دیا ہے، بے شک ظالم لوگ فلاح نہیں پاتے۔',
        english: 'He said, "I seek refuge in Allah. Indeed, He is my master, who has made good my residence. Indeed, wrongdoers will not succeed."',
        ref: 'Surah Yusuf 12:23',
    },
    'yusuf-8': {
        arabic: 'قَالَ لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ ۖ يَغْفِرُ اللَّهُ لَكُمْ ۖ وَهُوَ أَرْحَمُ الرَّاحِمِينَ',
        urdu: 'یوسف نے فرمایا: آج تم پر کوئی ملامت نہیں، اللہ تمہیں معاف فرمائے اور وہ سب رحم کرنے والوں سے بڑھ کر رحم فرمانے والا ہے۔',
        english: 'He said, "No blame will there be upon you today. May Allah forgive you; and He is the Most Merciful of the merciful."',
        ref: 'Surah Yusuf 12:92',
    },

    // 12. Prophet Ayyub (AS)
    'ayyub-3': {
        arabic: 'وَأَيُّوبَ إِذْ نَادَىٰ رَبَّهُ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ',
        urdu: 'اور ایوب کو یاد کیجیے جب انہوں نے اپنے رب کو پکارا کہ مجھے تکلیف پہنچی ہے اور تو سب رحم کرنے والوں سے بڑھ کر رحم کرنے والا ہے۔',
        english: 'And Ayyub, when he called to his Lord, "Indeed, adversity has touched me, and You are the Most Merciful of the merciful."',
        ref: 'Surah Al-Anbiya 21:83',
    },
    'ayyub-4': {
        arabic: 'ارْكُضْ بِرِجْلِكَ ۖ هَٰذَا مُغْتَسَلٌ بَارِدٌ وَشَرَابٌ',
        urdu: 'اپنا پاؤں زمین پر مارو، یہ نہانے اور پینے کے لیے ٹھنڈا چشمہ ہے۔',
        english: 'Strike the ground with your foot; this is a spring for a cool bath and drink.',
        ref: 'Surah Sad 38:42',
    },

    // 13. Prophet Shu'ayb (AS)
    'shuayb-2': {
        arabic: 'إِنْ أُرِيدُ إِلَّا الْإِصْلَاحَ مَا اسْتَطَعْتُ ۚ وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ',
        urdu: 'میں اپنی استطاعت کے مطابق صرف اصلاح کا ارادہ رکھتا ہوں، اور میری توفیق اللہ ہی کی مدد سے ہے، میں اسی پر بھروسہ کرتا ہوں اور اسی کی طرف رجوع کرتا ہوں۔',
        english: 'I only intend reform as much as I am able. And my success is not but through Allah. Upon Him I have relied, and to Him I return.',
        ref: 'Surah Hud 11:88',
    },

    // 14. Prophet Musa (AS)
    'musa-1': {
        arabic: 'فَأَلْقِيهِ فِي الْيَمِّ وَلَا تَخَافِي وَلَا تَحْزَنِي ۖ إِنَّا رَادُّوهُ إِلَيْكِ وَجَاعِلُوهُ مِنَ الْمُرْسَلِينَ',
        urdu: 'تو اسے دریا میں ڈال دو اور نہ ڈرو اور نہ غم کرو، بے شک ہم اسے تمہاری طرف لوٹانے والے ہیں اور اسے رسولوں میں سے بنانے والے ہیں۔',
        english: 'Cast him into the river and do not fear and do not grieve. Indeed, We will return him to you and will make him one of the messengers.',
        ref: 'Surah Al-Qasas 28:7',
    },
    'musa-3': {
        arabic: 'إِنَّنِي أَنَا اللَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدْنِي وَأَقِمِ الصَّلَاةَ لِذِكْرِي',
        urdu: 'بے شک میں ہی اللہ ہوں، میرے سوا کوئی معبود نہیں، پس میری عبادت کرو اور میری یاد کے لیے نماز قائم کرو۔',
        english: 'Indeed, I am Allah. There is no deity except Me, so worship Me and establish prayer for My remembrance.',
        ref: 'Surah Ta-Ha 20:14',
    },
    'musa-6': {
        arabic: 'قَالَ كَلَّا ۖ إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ',
        urdu: 'موسیٰ نے فرمایا: ہرگز نہیں! بے شک میرا رب میرے ساتھ ہے، وہ مجھے ضرور راستہ دکھائے گا۔',
        english: 'Musa said, "No! Indeed, with me is my Lord; He will guide me."',
        ref: 'Surah Ash-Shu’ara 26:62',
    },

    // 15. Prophet Harun (AS)
    'harun-1': {
        arabic: 'وَوَهَبْنَا لَهُ مِن رَّحْمَتِنَا أَخَاهُ هَارُونَ نَبِيًّا',
        urdu: 'اور ہم نے انہیں اپنی رحمت سے ان کے بھائی ہارون کو بطور نبی عطا فرمایا۔',
        english: 'And We gave him out of Our mercy his brother Harun as a prophet.',
        ref: 'Surah Maryam 19:53',
    },

    // 16. Prophet Dhul-Kifl (AS)
    'dhulkifl-3': {
        arabic: 'وَإِسْمَاعِيلَ وَإِدْرِيسَ وَذَا الْكِفْلِ ۖ كُلٌّ مِّنَ الصَّابِرِينَ وَأَدْخَلْنَاهُمْ فِي رَحْمَتِنَا',
        urdu: 'اور اسماعیل اور ادریس اور ذوالکفل کو یاد کیجیے، سب صبر کرنے والے تھے، اور ہم نے انہیں اپنی رحمت میں داخل فرمایا۔',
        english: 'And remember Ismail, Idris, and Dhul-Kifl; all were of the patient. And We admitted them into Our mercy.',
        ref: 'Surah Al-Anbiya 21:85–86',
    },

    // 17. Prophet Dawud (AS)
    'dawud-2': {
        arabic: 'وَسَخَّرْنَا مَعَ دَاوُودَ الْجِبَالَ يُسَبِّحْنَ وَالطَّيْرَ ۚ وَكُنَّا فَاعِلِينَ',
        urdu: 'اور ہم نے داؤد کے ساتھ پہاڑوں اور پرندوں کو مسخر کر دیا تھا جو اللہ کی تسبیح پڑھتے تھے، اور ہم یہی کرنے والے تھے۔',
        english: 'And We subjected the mountains and the birds to exalt Allah with Dawud. And We were doing that.',
        ref: 'Surah Al-Anbiya 21:79',
    },
    'dawud-3': {
        arabic: 'وَأَلَنَّا لَهُ الْحَدِيدَ أَنِ اعْمَلْ سَابِغَاتٍ وَقَدِّرْ فِي السَّرْدِ',
        urdu: 'اور ہم نے ان کے لیے لوہے کو نرم کر دیا کہ مکمل زرہیں بناؤ اور کڑیوں کو اندازے سے جوڑو۔',
        english: 'And We made pliable for him iron, saying, "Make full coats of mail and calculate precisely the links."',
        ref: 'Surah Saba 34:10–11',
    },

    // 18. Prophet Sulayman (AS)
    'sulayman-3': {
        arabic: 'قَالَ رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ',
        urdu: 'سلیمان نے دعا کی: اے میرے رب! مجھے توفیق دے کہ میں تیری اس نعمت کا شکر ادا کروں جو تو نے مجھ پر اور میرے والدین پر انعام فرمائی۔',
        english: 'He said, "My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents."',
        ref: 'Surah An-Naml 27:19',
    },
    'sulayman-4': {
        arabic: 'إِنَّهُ مِن سُلَيْمَانَ وَإِنَّهُ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ أَلَّا تَعْلُوا عَلَيَّ وَأْتُونِي مُسْلِمِينَ',
        urdu: 'بے شک یہ خط سلیمان کی طرف سے ہے اور بے شک یہ اللہ کے نام سے ہے جو نہایت مہربان رحم والا ہے کہ مجھ پر سرکشی نہ کرو اور میرے پاس فرمانبردار بن کر آ جاؤ۔',
        english: 'Indeed, it is from Sulayman, and indeed, it reads: "In the name of Allah, the Entirely Merciful, the Especially Merciful, be not haughty with me but come to me in submission."',
        ref: 'Surah An-Naml 27:30–31',
    },
    'sulayman-5': {
        arabic: 'فَلَمَّا خَرَّ تَبَيَّنَتِ الْجِنُّ أَن لَّوْ كَانُوا يَعْلَمُونَ الْغَيْبَ مَا لَبِثُوا فِي الْعَذَابِ الْمُهِينِ',
        urdu: 'پھر جب وہ زمین پر گر پڑے تو جنات پر ظاہر ہو گیا کہ اگر وہ غیب جانتے ہوتے تو ذلت کے اس عذاب میں نہ پڑے رہتے۔',
        english: 'When he fell down, it became clear to the jinn that if they had known the unseen, they would not have remained in humiliating punishment.',
        ref: 'Surah Saba 34:14',
    },

    // 19. Prophet Ilyas (AS)
    'ilyas-2': {
        arabic: 'أَتَدْعُونَ بَعْلًا وَتَذَرُونَ أَحْسَنَ الْخَالِقِينَ سَلَامٌ عَلَىٰ إِلْ يَاسِينَ',
        urdu: 'کیا تم بعل نامی بت کو پکارتے ہو اور سب سے بہترین خالق کو چھوڑ دیتے ہو؟ سلام ہو الیاسین پر!',
        english: 'Do you call upon Ba‘al and leave the Best of Creators? Peace be upon Ilyasin!',
        ref: 'Surah As-Saffat 37:125, 130',
    },

    // 20. Prophet Al-Yasa (AS)
    'alyasa-3': {
        arabic: 'وَاذْكُرْ إِسْمَاعِيلَ وَالْيَسَعَ وَذَا الْكِفْلِ ۖ وَكُلٌّ مِّنَ الْأَخْيَارِ',
        urdu: 'اور اسماعیل، الیسع اور ذوالکفل کو یاد کیجیے، اور یہ سب بہترین لوگوں میں سے ہیں۔',
        english: 'And remember Ismail, Al-Yasa, and Dhul-Kifl, and all are among the outstanding.',
        ref: 'Surah Sad 38:48',
    },

    // 21. Prophet Yunus (AS)
    'yunus-2': {
        arabic: 'فَلَوْلَا كَانَتْ قَرْيَةٌ آمَنَتْ فَنَفَعَهَا إِيمَانُهَا إِلَّا قَوْمَ يُونُسَ',
        urdu: 'پھر کیوں نہ ہوئی کوئی بستی کہ ایمان لاتی اور اس کا ایمان اسے نفع دیتا، سوائے قومِ یونس کے۔',
        english: 'Then has there not been a single city that believed so its faith benefited it except the people of Yunus?',
        ref: 'Surah Yunus 10:98',
    },
    'yunus-4': {
        arabic: 'فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
        urdu: 'پھر انہوں نے اندھیروں میں پکارا کہ تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصورواروں میں سے تھا۔',
        english: 'And he called out within the darknesses, "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers."',
        ref: 'Surah Al-Anbiya 21:87',
    },

    // 22. Prophet Zakariyya (AS)
    'zakariyya-3': {
        arabic: 'رَبِّ إِنِّي وَهَنَ الْعَظْمُ مِنِّي وَاشْتَعَلَ الرَّأْسُ شَيْبًا وَلَمْ أَكُن بِدُعَائِكَ رَبِّ شَقِيًّا',
        urdu: 'اے میرے رب! میری ہڈیاں کمزور ہو چکی ہیں اور سر بڑھاپے کی سفیدی سے چمک اٹھا ہے، اور اے میرے رب میں تجھ سے دعا مانگ کر کبھی نامراد نہیں رہا۔',
        english: 'My Lord, indeed my bones have weakened, and my head has filled with white, and never have I been in my supplication to You, my Lord, unhappy.',
        ref: 'Surah Maryam 19:4',
    },

    // 23. Prophet Yahya (AS)
    'yahya-2': {
        arabic: 'يَا يَحْيَىٰ خُذِ الْكِتَابَ بِقُوَّةٍ ۖ وَآتَيْنَاهُ الْحُكْمَ صَبِيًّا',
        urdu: 'اے یحییٰ! کتاب کو مضبوطی سے تھام لو! اور ہم نے انہیں بچپن ہی میں حکمت عطا فرما دی تھی۔',
        english: 'O Yahya, take the Scripture with determination. And We gave him judgment while yet a boy.',
        ref: 'Surah Maryam 19:12',
    },
    'yahya-4': {
        arabic: 'وَسَلَامٌ عَلَيْهِ يَوْمَ وُلِدَ وَيَوْمَ يَمُوتُ وَيَوْمَ يُبْعَثُ حَيًّا',
        urdu: 'اور ان پر سلام ہو جس دن وہ پیدا ہوئے، اور جس دن وہ وفات پائیں اور جس دن زندہ کر کے اٹھائے جائیں۔',
        english: 'And peace be upon him the day he was born and the day he dies and the day he is raised alive.',
        ref: 'Surah Maryam 19:15',
    },

    // 24. Prophet Isa (AS)
    'isa-3': {
        arabic: 'قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا',
        urdu: 'حضرت عیسیٰ نے فرمایا: بے شک میں اللہ کا بندہ ہوں، اس نے مجھے کتاب عطا فرمائی اور مجھے نبی بنایا۔',
        english: 'Isa said, "Indeed, I am the servant of Allah. He has given me the Scripture and made me a prophet."',
        ref: 'Surah Maryam 19:30',
    },
    'isa-5': {
        arabic: 'وَمُبَشِّرًا بِرَسُولٍ يَأْتِي مِن بَعْدِي اسْمُهُ أَحْمَدُ',
        urdu: 'اور اس رسول کی خوشخبری دینے والا ہوں جو میرے بعد تشریف لائیں گے جن کا نام احمد ہوگا۔',
        english: 'And bringing good tidings of a messenger to come after me, whose name is Ahmad.',
        ref: 'Surah As-Saff 61:6',
    },
    'isa-6': {
        arabic: 'وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ وَلَٰكِن شُبِّهَ لَهُمْ ۚ بَل رَّفَعَهُ اللَّهُ إِلَيْهِ',
        urdu: 'اور انہوں نے نہ انہیں قتل کیا اور نہ صلیب پر چڑھایا، بلکہ ان کے لیے معاملہ مشتبہ کر دیا گیا، بلکہ اللہ نے انہیں اپنی طرف اٹھا لیا۔',
        english: 'And they did not kill him, nor did they crucify him; but another was made to resemble him to them. Rather, Allah raised him to Himself.',
        ref: 'Surah An-Nisa 4:157–158',
    },

    // 25. Prophet Muhammad (peace be upon him)
    'muhammad-2': {
        arabic: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ',
        urdu: 'پڑھیے اپنے رب کے نام سے جس نے پیدا فرمایا، جس نے انسان کو خون کے لوتھڑے سے پیدا کیا۔',
        english: 'Recite in the name of your Lord who created — created man from a clinging substance.',
        ref: 'Surah Al-‘Alaq 96:1–2',
    },
    'muhammad-4': {
        arabic: 'إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا',
        urdu: 'جب وہ اپنے ساتھی سے فرما رہے تھے: غم نہ کرو، بے شک اللہ ہمارے ساتھ ہے۔',
        english: 'When he said to his companion, "Do not grieve; indeed Allah is with us."',
        ref: 'Surah At-Tawbah 9:40',
    },
    'muhammad-6': {
        arabic: 'الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا',
        urdu: 'آج میں نے تمہارے لیے تمہارا دین مکمل کر دیا اور تم پر اپنی نعمت پوری کر دی اور تمہارے لیے اسلام کو بطور دین پسند کر لیا۔',
        english: 'This day I have perfected for you your religion and completed My favor upon you and have approved for you Islam as religion.',
        ref: 'Surah Al-Ma’idah 5:3',
    },
};
