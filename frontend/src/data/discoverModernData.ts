export interface DiscoverScriptureRef {
    type: 'Quran' | 'Hadith';
    arabic: string;
    translation: string;
    reference: string; // e.g., Surah adh-Dhariyat 51:47 or Sahih al-Bukhari 5678 (Sahih)
    grading?: string;
}

export interface DiscoverScholarlyView {
    label: string;
    perspective: string;
    isSpeculation?: boolean;
}

export interface DiscoverModernTopic {
    id: string;
    title: string;
    titleUr: string;
    category: string;
    iconName: 'Atom' | 'Rocket' | 'Sparkles' | 'Cpu' | 'Smartphone' | 'Stethoscope' | 'Leaf' | 'Brain' | 'Clock' | 'Scale';
    accentColor: string;
    cardBg: string;
    badgeClass: string;
    taglineEn: string;
    taglineUr: string;
    // Kid-friendly vs Adult-depth summaries
    kidsIntro: string;
    adultIntro: string;
    // Layer 1: Established Scientific / Contemporary Facts
    layer1ScienceKids: string[];
    layer1ScienceAdult: string[];
    // Layer 2: What the Quran & Authentic Hadith Actually Say
    layer2Scriptures: DiscoverScriptureRef[];
    layer2Note: string;
    // Layer 3: Classical & Contemporary Scholarly Views (speculation explicitly marked!)
    layer3Views: DiscoverScholarlyView[];
    reflectionPrompt: string;
}

export const DISCOVER_CATEGORIES = [
    'All',
    'Science & Cosmos',
    'Technology & AI',
    'Life & Mind',
    'Society & Earth',
] as const;

export const DISCOVER_MODERN_TOPICS: DiscoverModernTopic[] = [
    {
        id: 'science-method',
        title: 'Science & the Scientific Method',
        titleUr: 'سائنس اور سائنسی طریقہ کار',
        category: 'Science & Cosmos',
        iconName: 'Atom',
        accentColor: 'bg-emerald-500',
        cardBg: 'bg-emerald-50/60 border-emerald-200',
        badgeClass: 'bg-emerald-100 text-emerald-900',
        taglineEn: 'How observation, experiments, and humility flourished alongside faith.',
        taglineUr: 'مشاہدہ، تجربہ اور عاجزی ایمان کے ساتھ کیسے پروان چڑھے۔',
        kidsIntro: 'Islam encourages us to look closely at stars, ants, rain, and plants with curious eyes! Long ago, Muslim scientists like Ibn al-Haytham helped invent real experiments to test ideas honestly instead of just guessing.',
        adultIntro: 'Rather than framing faith and empirical inquiry as rivals, classical Islamic civilization regarded the universe as a readable book of signs (ayat) alongside revelation. Pioneers such as Ibn al-Haytham, al-Biruni, and Ibn Sina institutionalized systematic observation, controlled experimentation, and peer correction centuries before the European Enlightenment.',
        layer1ScienceKids: [
            'The scientific method uses five clear steps: observe, ask a question, guess carefully (hypothesis), test with a fair experiment, and check your results honestly.',
            'Science explains HOW things behave in nature — like how rain forms or how medicine fights germs.',
            'Real science stays humble: when better evidence appears, scientists update their models openly.',
        ],
        layer1ScienceAdult: [
            'Empirical science operates through falsifiable hypotheses, repeatable experiments, statistical testing, and peer review — describing measurable physical mechanisms.',
            'Ibn al-Haytham (d. 1040 CE) pioneered controlled optical experiments in Kitab al-Manazir, insisting that truth seekers must even question their own biases.',
            'By definition, natural science investigates observable physical phenomena; it does not directly measure metaphysical purpose, moral worth, or the unseen realm (Ghayb).',
        ],
        layer2Scriptures: [
            {
                type: 'Quran',
                arabic: 'سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ',
                translation: 'We will show them Our signs in the horizons and within themselves until it becomes clear to them that it is the truth.',
                reference: 'Surah Fussilat 41:53',
            },
            {
                type: 'Quran',
                arabic: 'أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ ۝ وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ',
                translation: 'Do they not look at the camels — how they are created? And at the sky — how it is raised?',
                reference: 'Surah al-Ghashiyah 88:17–18',
            },
            {
                type: 'Hadith',
                arabic: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ',
                translation: 'Seeking knowledge is an obligation upon every Muslim.',
                reference: 'Sunan Ibn Majah 224',
                grading: 'Sahih (authenticated by al-Albani and others)',
            },
        ],
        layer2Note: 'Notice that the Quran invites reflection, wonder, and honest inquiry rather than serving as a lab textbook of changing equations.',
        layer3Views: [
            {
                label: 'Classical View — Two Complementary Books',
                perspective: 'Thinkers such as Imam al-Ghazali and Ibn al-Haytham distinguished revealed truth (telling us why we exist and how to live justly) from empirical inquiry (mapping how Allah’s consistent laws operate in nature).',
            },
            {
                label: 'Contemporary Caution — Avoiding Forced “Miracle” Claims',
                perspective: 'Many respected scholars warn against tying eternal Quranic verses rigidly to temporary scientific theories, because scientific theories regularly refine and change over time.',
            },
            {
                label: 'Speculation — Reading Modern Equations Directly Into Verses',
                perspective: 'Claiming specific Arabic words secretly encode exact modern mathematical constants is speculative personal interpretation and should never be presented as established tafsir or Islamic ruling.',
                isSpeculation: true,
            },
        ],
        reflectionPrompt: 'What part of nature makes you pause and feel both curiosity and gratitude today?',
    },
    {
        id: 'space-cosmology',
        title: 'Space, Astronomy & the Universe',
        titleUr: 'خلا، فلکیات اور پھیلتی کائنات',
        category: 'Science & Cosmos',
        iconName: 'Rocket',
        accentColor: 'bg-indigo-600',
        cardBg: 'bg-indigo-50/60 border-indigo-200',
        badgeClass: 'bg-indigo-100 text-indigo-900',
        taglineEn: 'Galaxies, orbits, cosmic expansion, and careful Quranic humility.',
        taglineUr: 'کہکشائیں، مدار، کائنات کا پھیلاؤ اور قرآنی اعتدال۔',
        kidsIntro: 'Our universe is SO big that light from distant stars takes billions of years to reach Earth! Telescopes like James Webb help us see galaxies spinning like jewels, reminding us how small we are and how great Allah is.',
        adultIntro: 'Modern observational cosmology confirms a universe roughly 13.8 billion years old expanding from an extremely hot, dense early state. Studying astronomy inspired centuries of Islamic observatories, calendars, and precise spherical trigonometry — while faithful scholars distinguish observed cosmology from speculative origin models.',
        layer1ScienceKids: [
            'Earth orbits the Sun, the Moon orbits Earth, and our Sun orbits the center of the Milky Way galaxy.',
            'Astronomers discovered that galaxies are moving farther apart — meaning space itself is expanding!',
            'Scientists estimate there are hundreds of billions of galaxies in the observable universe.',
        ],
        layer1ScienceAdult: [
            'General relativity, redshift surveys, and the Cosmic Microwave Background (CMB) establish that our universe underwent rapid expansion from a dense hot state approximately 13.8 billion years ago.',
            'Every star, planet, and galaxy moves along gravitational trajectories (orbits) governed by precise physical constants.',
            'Observational cosmology remains silent on what (if anything) existed prior to the Planck epoch or why physical laws hold these exact values.',
        ],
        layer2Scriptures: [
            {
                type: 'Quran',
                arabic: 'وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ',
                translation: 'And the heaven We constructed with strength, and indeed, We are [its] expander (or vast in power).',
                reference: 'Surah adh-Dhariyat 51:47',
            },
            {
                type: 'Quran',
                arabic: 'وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ',
                translation: 'And all, in an orbit, are swimming (moving gracefully).',
                reference: 'Surah al-Anbiya 21:33',
            },
            {
                type: 'Quran',
                arabic: 'أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا',
                translation: 'Have those who disbelieved not considered that the heavens and the earth were a joined entity, and We separated them?',
                reference: 'Surah al-Anbiya 21:30',
            },
        ],
        layer2Note: 'Classical tafsir noted “lamusi’un” (51:47) as both “possessing vast power/abundance” and “expanding”; modern translators highlight the striking harmony with cosmic expansion without claiming the verse dictates physics.',
        layer3Views: [
            {
                label: 'Classical Tafsir — Cosmic Order & Dependence on Allah',
                perspective: 'Imam Ibn Kathir and al-Tabari read 21:30 and 21:33 as proof that the skies and Earth are created, contingent, and governed exclusively by Allah — never eternal or self-existing gods.',
            },
            {
                label: 'Contemporary Scholars — Harmonious Wonder, Not Textbook Proof',
                perspective: 'Astrophysicist-believers such as Nidhal Guessoum encourage enjoying the awe-inspiring consonance between 51:47 and cosmic expansion while keeping scientific verification distinct from theology.',
            },
            {
                label: 'Speculation — Multiverse & Cyclic Universes',
                perspective: 'Ideas about infinite parallel universes or eternal bouncing cosmologies remain mathematically unproven hypotheses in physics and carry no established confirmation or negation in Islamic revelation.',
                isSpeculation: true,
            },
        ],
        reflectionPrompt: 'How does gazing at billions of galaxies change the way you feel about daily worries?',
    },
    {
        id: 'aliens-extraterrestrial',
        title: 'Aliens & Extraterrestrial Life',
        titleUr: 'خلائی مخلوق اور دیگر سیاروں پر زندگی',
        category: 'Science & Cosmos',
        iconName: 'Sparkles',
        accentColor: 'bg-purple-600',
        cardBg: 'bg-purple-50/60 border-purple-200',
        badgeClass: 'bg-purple-100 text-purple-900',
        taglineEn: 'What science has found, what revelation mentions, and what remains pure speculation.',
        taglineUr: 'سائنس نے کیا دریافت کیا، وحی کیا کہتی ہے اور کیا محض قیاس آرائی ہے۔',
        kidsIntro: 'Have scientists found space aliens yet? No — not even a tiny space microbe! Could Allah have created living things on faraway planets? Maybe! Allah is powerful enough to create anything, so Muslims stay curious without making up stories.',
        adultIntro: 'Astrobiology actively searches for microbial biosignatures across Mars, icy moons like Europa, and distant exoplanets — yet zero confirmed extraterrestrial life exists to date. Islam clearly confirms unseen intelligent beings (angels and jinn) alongside humans, while leaving the question of biological life on other planets completely open without affirming or denying it dogmatically.',
        layer1ScienceKids: [
            'Scientists have discovered thousands of planets (exoplanets) orbiting other stars in our galaxy.',
            'Right now, there is ZERO confirmed proof of alien bacteria, plants, or intelligent beings anywhere outside Earth.',
            'Space missions search for water, air, and chemical clues (biosignatures) that could support tiny living cells.',
        ],
        layer1ScienceAdult: [
            'Over 5,500 exoplanets have been cataloged, including rocky worlds located within stellar habitable zones capable of retaining liquid water.',
            'Despite decades of radio astronomy (SETI) and planetary sampling, humanity possesses zero verified empirical evidence of extraterrestrial life — microbial or intelligent.',
            'The Fermi Paradox highlights the tension between the vast number of stars and the complete absence of confirmed detectable alien civilizations.',
        ],
        layer2Scriptures: [
            {
                type: 'Quran',
                arabic: 'وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَثَّ فِيهِمَا مِن دَابَّةٍ',
                translation: 'And among His signs is the creation of the heavens and the earth and whatever living creatures (dabbah) He has dispersed throughout them.',
                reference: 'Surah ash-Shura 42:29',
            },
            {
                type: 'Quran',
                arabic: 'وَيَخْلُقُ مَا لَا تَعْلَمُونَ',
                translation: 'And He creates that which you do not know.',
                reference: 'Surah an-Nahl 16:8',
            },
            {
                type: 'Quran',
                arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
                translation: 'All praise is due to Allah, Lord of all the worlds (al-Alamin).',
                reference: 'Surah al-Fatihah 1:2',
            },
        ],
        layer2Note: 'Important distinction: Angels (Mala’ikah) and Jinn are confirmed realities in the Ghayb (unseen realm) created from light and smokeless fire respectively — they should NOT be casually conflated with biological sci-fi aliens.',
        layer3Views: [
            {
                label: 'Classical View on “dabbah” (42:29)',
                perspective: 'Many classical exegetes (like Ibn Abbas and Ibn Kathir) read “creatures dispersed throughout heavens and earth” primarily as referring to angels in the heavens and living beings on Earth — while Imam Mujahid and others acknowledged Allah’s absolute power to populate realms beyond human sight.',
            },
            {
                label: 'Contemporary Balanced Position — Open Possibility',
                perspective: 'Most modern scholars (including Yasir Qadhi and Hamza Yusuf) hold that finding biological extraterrestrial life would pose zero contradiction to Islamic belief in Allah’s infinite creativity, while emphasizing revelation never obligates believing they exist.',
            },
            {
                label: 'Speculation — UFOs, Ancient Aliens & Alien Prophets',
                perspective: 'Claims that ancient monuments were built by aliens, that modern UFO videos prove alien visitors, or guessing how hypothetical alien civilizations would worship remain pure speculation — never established Islamic theology or ruling.',
                isSpeculation: true,
            },
        ],
        reflectionPrompt: 'If scientists discovered even tiny microbes on another planet tomorrow, why would that increase — not decrease — your awe of Allah?',
    },
    {
        id: 'artificial-intelligence',
        title: 'Artificial Intelligence & Automation',
        titleUr: 'مصنوعی ذہانت اور آٹومیشن',
        category: 'Technology & AI',
        iconName: 'Cpu',
        accentColor: 'bg-sky-600',
        cardBg: 'bg-sky-50/60 border-sky-200',
        badgeClass: 'bg-sky-100 text-sky-900',
        taglineEn: 'Accountability, truth, privacy, deepfakes, and the sacred human soul.',
        taglineUr: 'ذمہ داری، سچائی، پرائیویسی اور انسانی روح کا منفرد مقام۔',
        kidsIntro: 'AI is a clever computer tool trained on huge piles of text and pictures — it does NOT have a heart, feelings, or a soul! When we use AI, we still must be honest, never cheat on homework, and never make fake pictures that hurt someone.',
        adultIntro: 'Large language models, computer vision, and autonomous software transform healthcare, coding, and labor while introducing deep ethical challenges: algorithmic bias, synthetic misinformation (deepfakes), mass surveillance, intellectual property, and responsibility. In Islamic jurisprudence, tools remain morally neutral until judged by human intention, benefit, and harm.',
        layer1ScienceKids: [
            'AI learns math patterns from lots of examples — it predicts likely words or pixels, rather than truly “thinking” like a human.',
            'AI can help translate languages, spot diseases early, and organize information quickly.',
            'AI can make mistakes (hallucinations) and copy unfair biases if humans aren’t careful to check it.',
        ],
        layer1ScienceAdult: [
            'Contemporary generative AI models rely on statistical optimization over massive datasets; they possess zero biological consciousness, subjective feeling, or moral agency.',
            'Documented risks include deepfake fraud, privacy erosion, biased automated decisions, environmental energy costs of data centers, and displacement of routine jobs.',
            'Safety researchers emphasize human-in-the-loop oversight, transparency, and verifiable provenance for synthetic media.',
        ],
        layer2Scriptures: [
            {
                type: 'Quran',
                arabic: 'وَيَسْأَلُونَكَ عَنِ الرُّوحِ ۖ قُلِ الرُّوحُ مِنْ أَمْرِ رَبِّي',
                translation: 'And they ask you about the soul (ruh). Say: The soul is of the affair of my Lord.',
                reference: 'Surah al-Isra 17:85',
            },
            {
                type: 'Quran',
                arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا',
                translation: 'O you who have believed, if there comes to you a disobedient one with information, investigate (verify) it.',
                reference: 'Surah al-Hujurat 49:6',
            },
            {
                type: 'Hadith',
                arabic: 'مَنْ غَشَّنَا فَلَيْسَ مِنَّا',
                translation: 'Whoever deceives us is not one of us.',
                reference: 'Sahih Muslim 101',
                grading: 'Sahih',
            },
        ],
        layer2Note: 'Moral responsibility (taklif) rests solely on conscious beings with free will and a soul — never on silicon chips, meaning humans remain accountable before Allah for what they build or generate.',
        layer3Views: [
            {
                label: 'Contemporary Fiqh Consensus — Tools Are Judged by Use',
                perspective: 'Using AI for healing, education, translation, and research is encouraged (halal/beneficial), while using AI for deepfake defamation, academic fraud, or unjust surveillance is strictly prohibited (haram).',
            },
            {
                label: 'Scholarly Note on Religious Fatwas',
                perspective: 'Major Islamic councils clarify that software may summarize known books for study, yet an algorithm cannot replace a qualified human scholar who reads context, heart, and local harm when issuing a personal religious ruling.',
            },
            {
                label: 'Speculation — Sentient Machines & Robot Souls',
                perspective: 'Claims that future AI systems might spontaneously develop human souls (ruh) or become morally accountable persons remain speculative science fiction outside both verified neuroscience and Islamic theology.',
                isSpeculation: true,
            },
        ],
        reflectionPrompt: 'How can you use AI to become wiser and kinder without letting it replace your own thinking or honesty?',
    },
    {
        id: 'modern-tech-ethics',
        title: 'Digital Life, Media & Ethics',
        titleUr: 'جدید ٹیکنالوجی اور ڈیجیٹل اخلاقیات',
        category: 'Technology & AI',
        iconName: 'Smartphone',
        accentColor: 'bg-teal-600',
        cardBg: 'bg-teal-50/60 border-teal-200',
        badgeClass: 'bg-teal-100 text-teal-900',
        taglineEn: 'Protecting attention, dignity, and truth in an always-connected world.',
        taglineUr: 'ہر وقت جڑی ہوئی دنیا میں توجہ، عزت اور سچائی کی حفاظت۔',
        kidsIntro: 'Phones and tablets are great for learning and calling grandparents! But spending too much time scrolling can tire your brain and steal time from family, play, and prayer. Kindness online counts just as much as kindness in person.',
        adultIntro: 'Social networks connect billions instantly for charity, learning, and family ties — yet attention-capturing algorithms also amplify outrage, envy, gossip (ghibah), cyberbullying, and chronic distraction. Islamic adab applies identically to pixels as it does to physical gatherings.',
        layer1ScienceKids: [
            'Short-video feeds trigger tiny brain rewards (dopamine) that make it hard to stop scrolling.',
            'Bright screens right before bed trick your brain into thinking it is still daytime.',
            'Words typed online still hurt real human hearts on the other side of the screen.',
        ],
        layer1ScienceAdult: [
            'Behavioral research confirms variable-reward notification loops increase compulsive checking, shorten sustained attention spans, and fragment deep focus.',
            'Heavy late-night blue-light exposure suppresses melatonin and degrades sleep architecture.',
            'Algorithmic amplification disproportionately spreads emotionally charged misinformation relative to calm, verified facts.',
        ],
        layer2Scriptures: [
            {
                type: 'Quran',
                arabic: 'وَلَا تَجَسَّسُوا وَلَا يَغْتَب بَّعْضُكُم بَعْضًا',
                translation: 'And do not spy or backbite one another.',
                reference: 'Surah al-Hujurat 49:12',
            },
            {
                type: 'Hadith',
                arabic: 'كَفَى بِالْمَرْءِ كَذِبًا أَنْ يُحَدِّثَ بِكُلِّ مَا سَمِعَ',
                translation: 'It is enough falsehood for a person to pass on everything they hear (without verifying).',
                reference: 'Sahih Muslim 5',
                grading: 'Sahih',
            },
            {
                type: 'Hadith',
                arabic: 'مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ',
                translation: 'Part of the perfection of a person’s Islam is leaving alone that which does not concern them.',
                reference: 'Jami’ at-Tirmidhi 2317',
                grading: 'Hasan (good)',
            },
        ],
        layer2Note: 'Every digital share, comment, and private message counts as speech recorded by the angels — verifying before forwarding is a modern act of worship.',
        layer3Views: [
            {
                label: 'Contemporary Scholarly Guidance — Digital Mindfulness',
                perspective: 'Scholars recommend intentional screen boundaries: phone-free meals, disabling non-essential notifications during Salah and Quran study, and pausing 10 seconds before forwarding breaking news.',
            },
            {
                label: 'Positive Duty — Beneficial Knowledge (Ilm Nafi’)',
                perspective: 'Creating honest educational videos, charity campaigns, and respectful discussions online can earn ongoing reward (sadaqah jariyah) when rooted in sincerity.',
            },
            {
                label: 'Speculation — Living Permanently in Virtual Worlds',
                perspective: 'Debates predicting humanity will abandon physical community entirely for virtual metaverse realms remain speculative cultural forecasts; Islam anchors real community in physical presence, mercy, and embodied worship.',
                isSpeculation: true,
            },
        ],
        reflectionPrompt: 'Which one phone habit could you simplify today to reclaim calm presence with Allah and loved ones?',
    },
    {
        id: 'medicine-bioethics',
        title: 'Medicine, Genetics & Bioethics',
        titleUr: 'طب، جینیات اور حیاتیاتی اخلاقیات',
        category: 'Life & Mind',
        iconName: 'Stethoscope',
        accentColor: 'bg-rose-600',
        cardBg: 'bg-rose-50/60 border-rose-200',
        badgeClass: 'bg-rose-100 text-rose-900',
        taglineEn: 'Healing as an act of faith, vaccines, organ donation, and gene-editing ethics.',
        taglineUr: 'علاج بحیثیت عبادت، ویکسین، اعضا کا عطیہ اور جین ایڈیٹنگ کے اصول۔',
        kidsIntro: 'When we catch a cold or break a bone, seeing a doctor and taking medicine is part of trusting Allah! Long ago, Muslim doctors built the world’s first teaching hospitals so everyone — rich or poor — could receive care.',
        adultIntro: 'Medical science saves millions of lives through clean sanitation, anesthesia, antibiotics, vaccines, transplantation, and targeted genetics. Islamic bioethics (grounded in the preservation of life — hifz an-nafs) actively encourages medical care while establishing careful moral boundaries around human dignity, informed consent, and genetic alteration.',
        layer1ScienceKids: [
            'Vaccines teach your body’s immune defenders how to recognize dangerous germs safely before you get sick.',
            'DNA works like a tiny instruction book inside your cells explaining eye color, height, and body repair.',
            'Washing hands with clean water and soap remains one of the strongest ways to stop germs from spreading.',
        ],
        layer1ScienceAdult: [
            'Randomized controlled trials establish safety and efficacy for modern vaccines, antimicrobials, surgical techniques, and organ transplantation.',
            'CRISPR gene-editing tools can potentially cure devastating single-gene blood disorders such as sickle cell disease — while raising ethical concerns if used for non-therapeutic enhancement.',
            'Clinical medicine relies on evidence-based risk-benefit evaluation alongside strict informed consent.',
        ],
        layer2Scriptures: [
            {
                type: 'Quran',
                arabic: 'وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
                translation: 'And whoever saves one life, it is as if he has saved all of humanity.',
                reference: 'Surah al-Ma’idah 5:32',
            },
            {
                type: 'Hadith',
                arabic: 'تَدَاوَوْا عِبَادَ اللَّهِ فَإِنَّ اللَّهَ لَمْ يَضَعْ دَاءً إِلَّا وَضَعَ لَهُ شِفَاءً',
                translation: 'Seek medical treatment, O servants of Allah, for Allah has not placed a disease without also placing a cure for it.',
                reference: 'Sunan Abi Dawud 3855',
                grading: 'Sahih (authenticated by al-Albani and others)',
            },
            {
                type: 'Hadith',
                arabic: 'إِذَا سَمِعْتُمْ بِالطَّاعُونِ بِأَرْضٍ فَلَا تَدْخُلُوهَا',
                translation: 'If you hear of an outbreak of plague in a land, do not enter it; and if it breaks out where you are, do not leave it.',
                reference: 'Sahih al-Bukhari 5728',
                grading: 'Sahih',
            },
        ],
        layer2Note: 'Quarantine and seeking proven cures directly honor Prophetic precedent; true tawakkul (trust in Allah) combines heartfelt dua with skilled medical care.',
        layer3Views: [
            {
                label: 'Contemporary Fiqh Councils — Therapy vs. Enhancement',
                perspective: 'Bodies such as the Islamic Fiqh Academy generally permit somatic gene therapy aimed at curing genuine illness, while rejecting cosmetic genetic enhancement or heritable redesign until safety and lineage ethics are settled.',
            },
            {
                label: 'Scholarly Discussion — Organ Donation & Vaccines',
                perspective: 'Major contemporary councils permit voluntary organ donation under strict safeguards (no organ selling, verified consent) to save lives, and encourage scientifically validated vaccines for public health; minor scholarly nuances exist on specific definitions of death.',
            },
            {
                label: 'Speculation — Radical Biological Immortality',
                perspective: 'Silicon-valley speculations promising physical immortality on Earth contrast with Islamic teaching that earthly life has an appointed term (ajal) followed by eternal life in the Hereafter.',
                isSpeculation: true,
            },
        ],
        reflectionPrompt: 'Note: For personal medical decisions involving complex bioethics, always consult both a trusted physician and a qualified scholar.',
    },
    {
        id: 'environment-climate',
        title: 'Environment, Climate & Khilafah',
        titleUr: 'ماحولیات، موسم اور زمین کی امانت داری',
        category: 'Society & Earth',
        iconName: 'Leaf',
        accentColor: 'bg-lime-600',
        cardBg: 'bg-lime-50/60 border-lime-200',
        badgeClass: 'bg-lime-100 text-lime-900',
        taglineEn: 'Water conservation, protecting wildlife, reducing waste, and caring for creation.',
        taglineUr: 'پانی کی بچت، جنگلی حیات کا تحفظ، فضول خرچی سے بچاؤ اور مخلوق کی خدمت۔',
        kidsIntro: 'Allah trusted us to be kind caretakers (Khalifahs) of Earth! Saving water even during wudu, recycling, planting trees, and being gentle to cats and birds are all beloved good deeds in Islam.',
        adultIntro: 'Climate science documents rising global temperatures, accelerating biodiversity loss, freshwater stress, and pollution driven largely by industrial emissions and overconsumption. In Islam, ecological care is not a trendy hobby — it is a core moral duty rooted in mizan (balance), avoiding israf (waste), and showing mercy to every living creature.',
        layer1ScienceKids: [
            'Trees clean the air, give cool shade, prevent flooding, and house thousands of birds and insects.',
            'Turning off dripping taps saves dozens of liters of clean drinking water every week.',
            'Single-use plastics can stay in oceans and soil for hundreds of years without breaking down.',
        ],
        layer1ScienceAdult: [
            'Atmospheric CO2 measurements, ice-core records, and global satellite datasets confirm rapid human-influenced warming and shifting extreme-weather patterns.',
            'Renewable energy (solar, wind, hydro), efficient grids, reforestation, and circular reuse measurably reduce emissions and ecological strain.',
            'Water scarcity already affects billions, demanding urgent conservation and fair distribution.',
        ],
        layer2Scriptures: [
            {
                type: 'Quran',
                arabic: 'وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا ۚ إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ',
                translation: 'And eat and drink, but be not excessive (wasteful). Indeed, He does not like those who commit excess.',
                reference: 'Surah al-A’raf 7:31',
            },
            {
                type: 'Hadith',
                arabic: 'لَا تُسْرِفْ فِي الْمَاءِ وَلَوْ كُنْتَ عَلَى نَهْرٍ جَارٍ',
                translation: 'Do not waste water, even if you are performing wudu beside a flowing river.',
                reference: 'Sunan Ibn Majah 425',
                grading: 'Hasan (with supporting chains)',
            },
            {
                type: 'Hadith',
                arabic: 'إِنْ قَامَتِ السَّاعَةُ وَفِي يَدِ أَحَدِكُمْ فَسِيلَةٌ... فَلْيَغْرِسْهَا',
                translation: 'If the Final Hour arrives while one of you holds a sapling in their hand, let them plant it if they can.',
                reference: 'Musnad Ahmad 12902 / al-Adab al-Mufrad 479',
                grading: 'Sahih',
            },
        ],
        layer2Note: 'Wasting water during ablution itself — even beside a flowing river — teaches radical daily restraint against careless consumption.',
        layer3Views: [
            {
                label: 'Classical Jurisprudence — Protected Zones (Hima)',
                perspective: 'Prophet Muhammad ﷺ established protected wildlife and pasture sanctuaries (hima) around Madinah where trees and animals could thrive without over-harvesting.',
            },
            {
                label: 'Contemporary Muslim Environmentalism',
                perspective: 'Scholars worldwide advocate green mosques (solar power, rainwater capture), cutting single-use plastics during Ramadan, ethical consumer habits, and investing in clean community energy.',
            },
            {
                label: 'Speculation — Apocalyptic Date Predictions',
                perspective: 'Linking specific weather events to guessed calendar dates for the end of the world contradicts explicit Prophetic teaching that the Hour’s timing is known solely to Allah.',
                isSpeculation: true,
            },
        ],
        reflectionPrompt: 'What small habit of water saving, sharing, or reusing can your household begin this week?',
    },
    {
        id: 'psychology-mental-health',
        title: 'Psychology, Mental Health & the Soul',
        titleUr: 'نفسیات، ذہنی صحت اور قلب کا سکون',
        category: 'Life & Mind',
        iconName: 'Brain',
        accentColor: 'bg-cyan-600',
        cardBg: 'bg-cyan-50/60 border-cyan-200',
        badgeClass: 'bg-cyan-100 text-cyan-900',
        taglineEn: 'Combining therapy, honest grief, sleep, and remembrance of Allah without shame.',
        taglineUr: 'تھراپی، صبر، نیند اور ذکرِ الٰہی کا باوقار امتزاج۔',
        kidsIntro: 'Just like your tummy or tooth can hurt, sometimes feelings feel heavy, scared, or sad — and that does NOT mean you are a bad Muslim! Talking to parents, trusted teachers, doctors, and making dua to Allah all help your heart shine again.',
        adultIntro: 'Clinical psychology and neuroscience show that depression, anxiety, trauma, and burnout involve real biological, social, and cognitive patterns — not simply “weak faith.” Islam pioneered compassionate mental-health hospitals (bimaristans) centuries ago and invites believers to combine evidence-based counseling, medication when needed, community care, and spiritual remembrance.',
        layer1ScienceKids: [
            'Naming your feelings (“I feel worried” or “I feel sad”) actually helps calm the alarm center inside your brain.',
            'Good sleep, moving outdoors, and talking kindly with someone safe keep your brain healthy.',
            'Doctors and counselors are helpers trained to heal tired minds, just like dentists heal teeth.',
        ],
        layer1ScienceAdult: [
            'Depression, generalized anxiety, OCD (including intrusive thoughts/waswasa), and PTSD have well-documented neurobiological, genetic, and environmental contributors.',
            'Evidence-based interventions — Cognitive Behavioral Therapy (CBT), trauma-informed care, social connection, sleep restoration, and prescribed medications — measurably restore functioning and save lives.',
            'Gratitude journaling, breath-paced prayer, and purposeful community belonging align strongly with validated resilience factors.',
        ],
        layer2Scriptures: [
            {
                type: 'Quran',
                arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
                translation: 'Unquestionably, by the remembrance of Allah do hearts find rest.',
                reference: 'Surah ar-Ra’d 13:28',
            },
            {
                type: 'Quran',
                arabic: 'وَتَوَلَّىٰ عَنْهُمْ وَقَالَ يَا أَسَفَىٰ عَلَىٰ يُوسُفَ وَابْيَضَّتْ عَيْنَاهُ مِنَ الْحُزْنِ',
                translation: 'And he [Prophet Ya’qub] turned away from them and said, “Oh, my sorrow over Yusuf!” and his eyes became white from grief.',
                reference: 'Surah Yusuf 12:84',
            },
            {
                type: 'Hadith',
                arabic: 'مَا أَصَابَ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حُزْنٍ... إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ',
                translation: 'No fatigue, illness, sorrow, sadness, harm, or distress befalls a Muslim — even the prick of a thorn — except that Allah expiates some of their sins by it.',
                reference: 'Sahih al-Bukhari 5641',
                grading: 'Sahih',
            },
        ],
        layer2Note: 'Prophet Ya’qub (AS) wept from deep grief for decades, and Prophet Muhammad ﷺ openly cried at the loss of his son Ibrahim — proving sorrow and pain are deeply human, never signs of weak iman.',
        layer3Views: [
            {
                label: 'Classical Heritage — Early Islamic Bimaristans',
                perspective: 'Muslim physicians such as al-Razi and Ibn Sina integrated talk therapy, restorative rest, warm gardens, and gentle compassion inside hospitals dedicated specifically to mental well-being.',
            },
            {
                label: 'Contemporary Scholars — Destigmatizing Treatment',
                perspective: 'Contemporary scholars strongly reject shaming people struggling with anxiety or depression with “just pray more” — urging both heartfelt spiritual care AND professional therapy or medical treatment when needed.',
            },
            {
                label: 'Speculation — Blaming Every Illness on Jinn',
                perspective: 'Automatically attributing clinical depression, epilepsy, or intrusive thoughts solely to supernatural possession without proper medical evaluation causes serious harm and lacks support from responsible classical and modern scholars.',
                isSpeculation: true,
            },
        ],
        reflectionPrompt: 'Who is one trusted person you can check in with warmly today — just to ask how their heart is truly doing?',
    },
    {
        id: 'time-relativity-quantum',
        title: 'Time, Relativity & Quantum Wonder',
        titleUr: 'وقت، اضافیت اور کائناتی حیرت',
        category: 'Science & Cosmos',
        iconName: 'Clock',
        accentColor: 'bg-amber-600',
        cardBg: 'bg-amber-50/60 border-amber-200',
        badgeClass: 'bg-amber-100 text-amber-900',
        taglineEn: 'Why clocks tick differently near gravity, and keeping theology humble.',
        taglineUr: 'وقت کی اضافیت اور علمِ الٰہی کے سامنے انسانی عاجزی۔',
        kidsIntro: 'Time feels super slow when waiting for Eid, and super fast while playing! Amazingly, real clocks on fast satellites actually tick slightly differently than clocks on Earth — reminding us that Allah created time itself and is never trapped inside it.',
        adultIntro: 'Einstein’s Special and General Relativity proved that measured time is not rigid and absolute across the universe; gravity and velocity shift clock rates measurably (critical for GPS satellites). Quantum mechanics likewise reveals probabilistic behavior at subatomic scales, inviting intellectual humility without distorting physics to claim speculative miracles.',
        layer1ScienceKids: [
            'GPS maps in cars and phones work accurately because engineers correct for clocks ticking faster high above Earth!',
            'At the tiny atom scale, particles behave like fuzzy waves of possibility until measured.',
            'No clock or stopwatch can stop time — yet every second we spend kindly matters deeply.',
        ],
        layer1ScienceAdult: [
            'Gravitational and kinematic time dilation are verified daily by atomic clocks, particle accelerators, and satellite navigation networks.',
            'Quantum mechanics demonstrates extraordinary predictive accuracy via wavefunctions and entanglement, yet physicists still debate competing philosophical interpretations (Copenhagen, pilot-wave, many-worlds).',
            'Relativity applies strictly to physical spacetime — it does not describe transcendent Divine timelessness scientifically.',
        ],
        layer2Scriptures: [
            {
                type: 'Hadith',
                arabic: 'وَلَا تَسُبُّوا الدَّهْرَ فَإِنَّ اللَّهَ هُوَ الدَّهْرُ',
                translation: 'Do not curse time (ad-dahr), for Allah is the Controller/Creator of time.',
                reference: 'Sahih Muslim 2246 (Hadith Qudsi)',
                grading: 'Sahih',
            },
            {
                type: 'Quran',
                arabic: 'وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ',
                translation: 'By time, indeed humanity is in loss — except for those who believe, do righteous deeds, and advise one another to truth and patience.',
                reference: 'Surah al-Asr 103:1–3',
            },
            {
                type: 'Quran',
                arabic: 'وَإِنَّ يَوْمًا عِندَ رَبِّكَ كَأَلْفِ سَنَةٍ مِّمَّا تَعُدُّونَ',
                translation: 'And indeed, a day with your Lord is like a thousand years of those which you count.',
                reference: 'Surah al-Hajj 22:47',
            },
        ],
        layer2Note: 'Classical tafsir already recognized that time is a created dimension whose experience differs across realms — earthly hours, the grave, and the Day of Judgment.',
        layer3Views: [
            {
                label: 'Classical Theology — Allah Transcends Time',
                perspective: 'Scholars across mainstream Sunni theology affirm Allah created time itself and is never bound by past, present, aging, or delay.',
            },
            {
                label: 'Scholarly Caution — Quantum Mysticism',
                perspective: 'Reputable Muslim physicists caution against popular internet videos claiming “quantum entanglement proves telepathy or magic,” urging disciplined respect for actual mathematics.',
            },
            {
                label: 'Speculation — Time Travel & Parallel Realities',
                perspective: 'Sci-fi theories of backward time travel or parallel doppelgängers remain speculative mathematical constructs with zero experimental confirmation or Islamic theological claim.',
                isSpeculation: true,
            },
        ],
        reflectionPrompt: 'Thinking of Surah al-Asr, how can you spend the next hour in a way your future self will thank you for?',
    },
    {
        id: 'ethical-economics-fintech',
        title: 'Ethical Finance & Modern Markets',
        titleUr: 'اسلامی معاشیات اور جدید مالیاتی نظام',
        category: 'Society & Earth',
        iconName: 'Scale',
        accentColor: 'bg-slate-700',
        cardBg: 'bg-slate-50 border-slate-300',
        badgeClass: 'bg-slate-200 text-slate-900',
        taglineEn: 'Fair trade, avoiding exploitation, transparency, and modern fintech.',
        taglineUr: 'منصفانہ تجارت، سود سے اجتناب، شفافیت اور جدید ڈیجیٹل فنانس۔',
        kidsIntro: 'Money should help families live safely and help neighbors through sharing! Islam teaches honest weights, fair prices, never tricking buyers, and giving a share to people who have less.',
        adultIntro: 'Global digital finance introduces cashless payments, algorithmic trading, micro-lending, and decentralized ledgers alongside debt traps and predatory speculation. Islamic economic principles emphasize real asset-backed exchange, risk sharing, full contract clarity, zero riba (exploitative interest), and uplifting circulation of wealth through Zakat and charity.',
        layer1ScienceKids: [
            'A fair trade helps BOTH the buyer and the seller feel respected and happy.',
            'Saving a little money regularly and helping others keeps families strong during hard seasons.',
            'Scams hide real facts — always ask a trusted adult before buying something online.',
        ],
        layer1ScienceAdult: [
            'Empirical economics highlights how excessive leverage and opaque debt structures amplify systemic financial crises and widen wealth inequality.',
            'Transparent disclosure, asset-backed financing, micro-grants, and direct social safety nets consistently strengthen resilient local economies.',
            'Digital assets and algorithmic markets vary widely in volatility, underlying utility, and fraud exposure.',
        ],
        layer2Scriptures: [
            {
                type: 'Quran',
                arabic: 'وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا',
                translation: 'Allah has permitted trade and has forbidden riba (usury/interest).',
                reference: 'Surah al-Baqarah 2:275',
            },
            {
                type: 'Quran',
                arabic: 'وَيْلٌ لِّلْمُطَفِّفِينَ',
                translation: 'Woe to those who give less (cheat in measure and weight).',
                reference: 'Surah al-Mutaffifin 83:1',
            },
            {
                type: 'Hadith',
                arabic: 'التَّاجِرُ الصَّدُوقُ الْأَمِينُ مَعَ النَّبِيِّينَ وَالصِّدِّيقِينَ وَالشُّهَدَاءِ',
                translation: 'The honest, trustworthy merchant will be with the prophets, the truthful, and the martyrs.',
                reference: 'Jami’ at-Tirmidhi 1209',
                grading: 'Hasan / Sahih by supporting chains',
            },
        ],
        layer2Note: 'Every hidden fee, deceptive subscription, or unbacked promise violates the timeless Prophetic standard of transparency in trade.',
        layer3Views: [
            {
                label: 'Contemporary Consensus — Clear Prohibition of Riba & Fraud',
                perspective: 'Across all major Sunni schools, interest-based lending, deceptive contracts (gharar), and gambling-style speculation (maysir) remain prohibited regardless of whether executed on paper or via mobile apps.',
            },
            {
                label: 'Active Scholarly Debate — Modern Digital Currencies',
                perspective: 'Qualified Islamic finance boards hold differing carefully reasoned views on specific cryptocurrencies depending on whether an asset carries real utility, clear ownership, and protection from pure gambling volatility.',
            },
            {
                label: 'Speculation — Guaranteed Quick-Rich Market Schemes',
                perspective: 'Promises of guaranteed effortless wealth through hype coins or unregulated trading bots represent high financial risk and speculative hype — never endorsed Islamic investment.',
                isSpeculation: true,
            },
        ],
        reflectionPrompt: 'Note: For personal banking, mortgages, stocks, or crypto rulings, always consult a qualified Islamic finance scholar.',
    },
];
