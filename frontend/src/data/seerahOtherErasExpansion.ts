import type { SeerahSubHeading } from './seerahExpandedData';
import type { ExpandedSeerahSubUrdu } from './seerahMakkahExpansion';

/**
 * Additional deep chronological headings & rich point-by-point storytelling
 * added to EVERY non-Makkan era so all 10 Seerah eras are comprehensive and deeply detailed.
 */
export const EXTRA_SUBHEADINGS_BY_ERA: Record<string, SeerahSubHeading[]> = {
    'era-pre-prophethood': [
        {
            id: 'pre-qusayy-hashim',
            year: '~400–520 CE',
            title: 'Qusayy ibn Kilab & Hashim — Builders of Makkah’s Hospitality',
            arabicLabel: 'قُصَيُّ بْنُ كِلَابٍ وَهَاشِمٌ',
            category: 'Heritage',
            kidsStory: 'The Prophet’s great-great-grandfathers united the families of Makkah and opened free kitchens and fresh water cisterns for every hungry traveler coming to visit the Ka’bah.',
            adultDetail: 'Long before the Prophet’s birth, Allah prepared his noble lineage with leaders famed for civic vision and generosity. Qusayy ibn Kilab peacefully reunited the fragmented clans of Quraysh around the Sacred Sanctuary, establishing Dar an-Nadwah (Makkah’s assembly hall), Rifadah (tax-funded free meals for pilgrims), and Siqayah (fresh drinking water distribution). Generations later, his grandson Hashim — born Amr — formalized the two great seasonal trade caravans celebrated in Surah Quraysh: the winter journey to Yemen and the summer journey to Syria. During a brutal famine, Hashim broke bread into rich broth (tharid) to feed Makkah’s starving population, earning the timeless name Hashim, The One Who Breaks Bread.',
            storyPoints: [
                'Qusayy structured five civic offices around the Ka’bah: guardianship (Hijabah), water supply (Siqayah), pilgrim meals (Rifadah), council hall (Nadwah), and war banner (Liwa).',
                'Hashim secured bilateral trade treaties (Ilaf) protecting Makkan merchants from robbers in Yemen, Abyssinia, Syria, and Byzantium.',
                'He insisted Makkans eat no luxury feasts while a single pilgrim remained hungry in the sanctuary.',
                'From Hashim’s generosity came the noble house of Banu Hashim, into which the Final Messenger was destined to be born.',
            ],
            lessons: [
                'True leadership means serving the hungry and thirsty before seeking honor.',
                'Strong institutions built on hospitality endure for generations.',
            ],
            reference: 'Sirat Ibn Hisham; Surah Quraysh (106)',
        },
        {
            id: 'pre-abd-al-muttalib-well',
            year: '~540 CE',
            title: 'Abd al-Muttalib’s Dream & Rediscovery of Zamzam',
            arabicLabel: 'حَفْرُ زَمْزَمَ وَعَبْدُ الْمُطَّلِبِ',
            category: 'Heritage',
            kidsStory: 'For centuries the sacred well of Zamzam was buried and lost under the sand. Through clear dreams, the Prophet’s grandfather Abd al-Muttalib dug with only his young son Harith until sweet sparkling water burst back up for everyone!',
            adultDetail: 'After the tribe of Jurhum lost guardianship of Makkah centuries earlier, they buried the sacred well of Zamzam beneath sand and buried Ka’bah treasures inside, leaving the exact spot forgotten for generations. Abd al-Muttalib, the beloved chief of Quraysh, saw four consecutive vivid dreams instructing him to dig at a precise spot marked by a crow pecking near two idols, ants, and spilled blood. Ridiculed initially by Quraysh because he dug alone beside his single son al-Harith, Abd al-Muttalib persevered until the buried stone rim appeared — uncovering ancient golden gazelles, armor, and pure gushing Zamzam water. When rival clans tried claiming exclusive credit, Abd al-Muttalib ensured the miraculous well stayed permanently open as a free endowment for all pilgrims.',
            storyPoints: [
                'The dream appeared on three successive nights commanding him to dig Taybah, Barrah, al-Madnunah, and finally Zamzam.',
                'Mocked for having only one son to help him dig, he vowed to sacrifice one of ten sons if Allah blessed him with ten — leading later to the famous ransom of Abdullah for 100 camels.',
                'The recovered golden ornaments were melted into doors for the Ka’bah rather than kept as personal wealth.',
                'Zamzam still flows continuously to this very day for millions of pilgrims from around the globe.',
            ],
            lessons: [
                'Never fear working humbly alone when pursuing a worthy service.',
                'Sacred blessings discovered through perseverance must remain shared openly with everyone.',
            ],
            reference: 'Sahih Muslim 2473; Sirat Ibn Hisham',
        },
        {
            id: 'pre-abdullah-aminah',
            year: '569 CE',
            title: 'The Marriage of Abdullah & Aminah — Parents of Light',
            arabicLabel: 'زَوَاجُ عَبْدِ اللَّهِ وَآمِنَةَ',
            category: 'Heritage',
            kidsStory: 'Abdullah was the kindest, most handsome young man in Makkah, and Aminah was admired for her gentle wisdom and pure heart. Their happy marriage brought together the finest families of Makkah.',
            adultDetail: 'Following the dramatic fulfillment of Abd al-Muttalib’s vow — where drawing lots spared his youngest beloved son Abdullah in exchange for one hundred camels — Abdullah’s honor shone across all of Arabia. Abd al-Muttalib arranged his marriage with Aminah bint Wahb of Banu Zuhrah, celebrated as the finest young woman in Quraysh for lineage, modesty, and eloquence. Shortly after their wedding, Abdullah departed on a commercial caravan northward to Gaza and Syria to support his new household. Tragically, on the return journey, he fell gravely ill while visiting his maternal uncles of Banu Najjar in Yathrib (later Madinah) and passed away at just twenty-five years old, leaving young Aminah pregnant with the future Mercy to the Worlds.',
            storyPoints: [
                'Abdullah’s life taught the profound dignity of being saved through mercy and sacrifice, mirroring Prophet Ismail (peace be upon him).',
                'Aminah came from Banu Zuhrah — the same noble maternal clan as Sa’d ibn Abi Waqqas, whom the Prophet affectionately called My maternal uncle.',
                'Abdullah passed away in Yathrib before ever meeting his newborn son, preparing the Prophet to empathize deeply with every orphan on earth.',
                'His modest inheritance consisted of only five camels, a small flock of sheep, and a faithful Abyssinian nurse named Barakah (Umm Ayman).',
            ],
            lessons: [
                'Material poverty at birth never limits the greatness Allah writes for a soul.',
                'Orphanhood awakened unmatched tenderness and protection for the vulnerable in the Prophet’s heart.',
            ],
            reference: 'Sirat Ibn Hisham; Sahih Muslim',
        },
    ],
    'era-birth-youth': [
        {
            id: 'by-fijar-shepherd',
            year: '585–590 CE',
            title: 'Shepherding in the Hills & The Lesson of Harb al-Fijar',
            arabicLabel: 'رَعْيُ الْغَنَمِ وَحَرْبُ الْفِجَارِ',
            category: 'Story',
            kidsStory: 'Even as a boy, the Prophet worked hard tending sheep on Makkah’s sunny hills so he could help his uncle Abu Talib. Watching the quiet sheep taught him patience, gentle care, and alertness.',
            adultDetail: 'To lighten the financial load of his generous yet modest uncle Abu Talib, the young Muhammad worked honestly herding flocks of sheep across the rocky grazing valleys surrounding Makkah for small silver wages (qararit). Years later in Madinah, he smiled warmly telling companions: Allah did not send a single prophet except that he shepherded sheep — including myself, tending the flocks of Makkah for a few coins! Around age fifteen to twenty, he also witnessed the tragic Sacrilegious War (Harb al-Fijar) fought during the forbidden sacred months. Rather than striking anyone in tribal vengeance, he strictly handed stray arrows to his uncles defensively — an experience that ignited his lifelong hatred of senseless bloodshed and drew him swiftly into the Hilf al-Fudul peace alliance immediately afterward.',
            storyPoints: [
                'Shepherding cultivated four essential prophetic traits: deep patience, protective awareness over the weak, humility in honest labor, and calm comfort in solitude.',
                'He never looked down on blue-collar manual work; earning with his own hands remained his proud standard.',
                'Witnessing tribal pride ignite Harb al-Fijar over a minor insult taught him early why justice treaties must override revenge.',
            ],
            lessons: [
                'Honest, humble work builds stronger character than idle comfort.',
                'Real leaders learn to protect a flock before guiding nations.',
            ],
            reference: 'Sahih al-Bukhari 2262; Sirat Ibn Hisham',
        },
        {
            id: 'by-syria-bahira',
            year: '582 CE',
            title: 'First Journey to Syria & The Monk Bahira’s Recognition',
            arabicLabel: 'رِحْلَةُ الشَّامِ وَالرَّاهِبُ بَحِيرَى',
            category: 'Story',
            kidsStory: 'At twelve years old, the Prophet traveled north with his uncle Abu Talib’s caravan. At a desert town called Busra, a wise Christian monk noticed a gentle cloud shading the boy and urged Abu Talib to guard him lovingly.',
            adultDetail: 'At around age twelve, yearning to stay close to his devoted uncle, young Muhammad traveled with Abu Talib’s commercial caravan along the historic northern trade route toward Syria. Halting near the ancient town of Busra, the caravan caught the astonished eye of a learned monk named Bahira (Jirjis), who had never bothered greeting passing Arab merchants in decades. Observing a small cloud sheltering the young boy beneath the noon sun and tree branches dipping to shade him, Bahira invited the entire caravan to a meal, spoke carefully with the quiet boy, and observed the Seal of Prophethood resting between his shoulders. Taking Abu Talib aside privately, Bahira urged him warmly: Take your nephew swiftly back to Makkah and guard him carefully — a tremendous future awaits him, and hostile eyes from among jealous men could harm him if they recognize his signs.',
            storyPoints: [
                'Even before reaching teenage years, Muhammad carried serene poise, honesty, and effortless respect toward elders.',
                'Traveling across diverse towns exposed him to desert trade, geography, and neighboring faith communities.',
                'Abu Talib immediately honored the wise advice and turned his nephew safely back home to Makkah.',
            ],
            lessons: [
                'Respectful sincerity catches the notice of wise people across every faith.',
                'Protective guardians recognize potential early and nurture it patiently.',
            ],
            reference: 'Jami at-Tirmidhi 3620; Sirat Ibn Hisham',
        },
        {
            id: 'by-protection-jahiliyyah',
            year: '590–608 CE',
            title: 'Protected from Ignorance — Purity Before Prophethood',
            arabicLabel: 'الْعِصْمَةُ قَبْلَ النُّبُوَّةِ',
            category: 'Heritage',
            kidsStory: 'While other young men in Makkah went to noisy parties and bowed to stone statues, Allah kept Muhammad’s heart completely clean — he never once worshiped an idol, drank wine, lied, or cheated anyone.',
            adultDetail: 'One of the clearest historical proofs of prophethood is the spotless forty-year record preceding revelation. As Allah states in Surah Yunus (10:16): Indeed, I have lived among you a whole lifetime before it — will you not then reason? Twice during his youth, curious to watch a lively wedding celebration in Makkah, young Muhammad set out after asking a friend to watch his flock; both times Allah gently placed deep slumber upon his eyelids right as he reached the gathering until the warm morning sun woke him — shielding his ears and eyes from indecent entertainment. When Zayd ibn Harithah urged him once to share meat offered to idols, he refused firmly and later even cautioned Zayd never to bow to stone statues again. Makkah unanimously nicknamed him as-Sadiq al-Amin — The Truthful, The Trustworthy.',
            storyPoints: [
                'He never tasted intoxicants, gambled, cheated a single dirham, spoke foul language, or broke one promise.',
                'When Khadijah tested his honesty on the Syrian trade caravan through her observant servant Maysarah, he doubled her expected profit through fair transparency.',
                'Because of this forty-year stainless history, not one single Makkan enemy could ever dig up a scandal after he began preaching Islam.',
            ],
            lessons: [
                'Protect your youth’s eyes, ears, and habits — today’s purity is tomorrow’s credibility.',
                'A lifetime of honesty silences critics louder than any argument.',
            ],
            reference: 'Surah Yunus (10:16); Al-Hakim al-Mustadrak; Sahih al-Bukhari',
        },
    ],
    'era-madinah-battles': [
        {
            id: 'md-masjid-muakhat',
            year: '1 AH / 622 CE',
            title: 'Building Masjid an-Nabawi & Historic Brotherhood (Mu’akhat)',
            arabicLabel: 'بِنَاءُ الْمَسْجِدِ النَّبَوِيِّ وَالْمُؤَاخَاةُ',
            category: 'Governance',
            kidsStory: 'As soon as the Prophet arrived in Madinah, everyone worked together carrying clay bricks and singing joyful songs to build the Mosque. Then he paired each newcomer from Makkah with a generous brother from Madinah who shared half his home and orchard!',
            adultDetail: 'Upon entering Madinah amid joyous singing of Tala’ al-Badru Alayna, the Prophet prioritized spiritual and social infrastructure before any fortress or palace. First, he built Masjid Quba — the very first mosque in Islam — then bought the date-drying lot chosen by his camel al-Qaswa to construct Masjid an-Nabawi. Carrying heavy mud bricks alongside ordinary laborers, he turned the mosque into a university (Suffah), court of justice, shelter for homeless guests, and community center. Immediately afterward, inside the home of Anas ibn Malik, he forged the unprecedented Mu’akhat — pairing each penniless Makkan Muhajir with a Madinan Ansar as literal brothers sharing inheritance, homes, and wealth. When Sa’d ibn ar-Rabi offered half of his vast wealth to Abdur-Rahman ibn Awf, Abdur-Rahman graciously declined charity saying: May Allah bless your family and wealth — simply guide me to the marketplace! Within months, he became a prosperous merchant giving back to the entire city.',
            storyPoints: [
                'Masjid an-Nabawi was built modestly of sun-dried brick, palm trunks, and palm-frond roof — proving sacred beauty lives in hearts and justice, not marble luxury.',
                'Ahl as-Suffah — poor students living right along the shaded porch of the mosque — preserved thousands of authentic Hadiths like Abu Hurayrah (may Allah be pleased with him).',
                'The brotherhood of Muhajirun and Ansar permanently dissolved centuries of tribal elitism and ethnic prejudice.',
                'Abdur-Rahman ibn Awf’s reply — Point me to the market — modeled dignity, self-reliance, and productive economic empowerment.',
            ],
            lessons: [
                'Start any community around worship, learning, and mutual brotherhood.',
                'True generosity offers dignity and opportunity, not permanent dependency.',
            ],
            reference: 'Sahih al-Bukhari 2048, 3937, 477',
        },
        {
            id: 'md-adhan-qiblah',
            year: '1–2 AH / 623–624 CE',
            title: 'Institution of the Adhan & Change of Qiblah Toward Makkah',
            arabicLabel: 'تَشْرِيعُ الْأَذَانِ وَتَحْوِيلُ الْقِبْلَةِ',
            category: 'Prophethood',
            kidsStory: 'When Muslims debated using bells or horns for prayer, a companion saw a beautiful dream of a human voice calling Allahu Akbar! Bilal became the very first caller to prayer. Months later, Allah answered the Prophet’s silent wish and turned our prayer direction back toward the Sacred Ka’bah.',
            adultDetail: 'As Madinah’s congregation flourished, companions consulted thoughtfully about how to summon citizens to five daily prayers without imitating church bells, ram horns, or signal fires. That night, Abdullah ibn Zayd beheld the sublime wording of the Adhan in a clear true dream; Umar ibn al-Khattab hurried in reporting the exact same vision! The Prophet joyfully instructed Bilal ibn Rabah — the formerly enslaved Abyssinian tortured on desert sand — to climb the rooftop and proclaim the resonant call of Tawhid across Madinah’s sunrise. In the second year after Hijrah, during prayer inside Masjid al-Qiblatayn, revelation descended fulfilling the Prophet’s silent longing (Surah al-Baqarah 2:144): turn your faces away from Jerusalem northward and back southward toward al-Masjid al-Haram — immediately forging the Ummah’s distinct, unified global identity pointing toward the Ka’bah forever.',
            storyPoints: [
                'Honoring Bilal — a freed Black companion — as the voice of Islam broadcast radical human equality five times every day.',
                'Adhan replaced cold metal instruments with a living human proclamation of Allah’s greatness, mercy, and invitation to success (hayya ala al-falah).',
                'Turning cleanly in unison mid-prayer during the Qiblah shift showed immediate joyful obedience to Allah’s word.',
            ],
            lessons: [
                'Consultation (shura) welcomes good ideas from every member of the community.',
                'Islam honors devotion and sweet character over race or past social status.',
            ],
            reference: 'Sahih al-Bukhari 399, 604; Surah al-Baqarah (2:144)',
        },
        {
            id: 'md-letters-kings',
            year: '6–7 AH / 628 CE',
            title: 'Letters to World Emperors: Heraclius, Khosrow & Muqawqis',
            arabicLabel: 'رَسَائِلُ النَّبِيِّ إِلَى الْمُلُوكِ',
            category: 'Diplomacy',
            kidsStory: 'After making peace at Hudaybiyyah, the Prophet sent polite, respectful letters sealed with Muhammad, Messenger of Allah to the greatest emperors of Rome, Persia, Egypt, and Abyssinia inviting them gently to worship One God.',
            adultDetail: 'Securing ten years of regional peace at Hudaybiyyah freed the Prophet to launch global diplomacy. Crafting a simple silver signet ring engraved in three stacked lines — Allah at the top, Rasul in the middle, Muhammad below — he dispatched fluent, courteous envoys to the superpowers of the known world. Byzantine Emperor Heraclius summoned Abu Sufyan (then still an enemy of Islam!) and questioned him carefully; impressed by the Prophet’s truthfulness, noble lineage, mercy to the weak, and zero defections, Heraclius quietly admitted: If what you say is true, he will soon possess the ground beneath my feet! Persian Emperor Khosrow II tore the letter in arrogance — prompting the prophetic warning that his empire would likewise be torn apart, realized within a single generation. Egyptian ruler Muqawqis responded graciously with warm gifts, while the Negus of Abyssinia wept and kissed the letter in faith.',
            storyPoints: [
                'Each envoy mastered the language, court protocol, and diplomacy of the empire he entered.',
                'The ring placed Allah’s Name highest above the Messenger’s — symbolizing humility even in official state documents.',
                'Even fierce opponent Abu Sufyan refused to lie before Heraclius, admitting Arabs detested calling a liar trustworthy.',
                'Historical contrasts revealed a universal law: arrogant rulers crumble while respectful, just leaders find peace.',
            ],
            lessons: [
                'Approach world leaders and diverse cultures with dignity, clarity, and gentle invitation.',
                'Integrity holds firm even when speaking about a rival.',
            ],
            reference: 'Sahih al-Bukhari 7, 2939, 4424',
        },
    ],
    'era-prophet-passing': [
        {
            id: 'pp-last-sermon-usama',
            year: 'Safar 11 AH / 632 CE',
            title: 'Equipping Usamah’s Expedition & Warning Against Shirk',
            arabicLabel: 'بَعْثُ أُسَامَةَ وَالتَّحْذِيرُ مِنَ الشِّرْكِ',
            category: 'Passing',
            kidsStory: 'Even while feeling very tired from fever, the Prophet gently reminded everyone to love both the Ansar and the weak, to treat young leaders fairly, and to keep praying directly to Allah alone.',
            adultDetail: 'In his final two weeks, despite intense fever, the Prophet resolved to honor the northern frontier by appointing young Usamah ibn Zayd — barely eighteen or twenty years old, son of Zayd who fell at Mu’tah — to lead seasoned veterans including Abu Bakr and Umar. When whispers criticized Usamah’s youth, the Prophet walked out supported with a bandaged head to defend youth leadership from the pulpit: You criticize his command just as you criticized his father before him! By Allah, he is worthy of leadership and among the most beloved of people to me! During those final days he also visited the martyrs of Uhud and Baqi graveyard praying forgiveness for them, and warned explicitly: Do not turn my grave into a place of idolatrous worship — truly Allah curses those who turn prophets’ graves into temples.',
            storyPoints: [
                'Appointing Usamah proved Islam values competence, merit, and character over age or family seniority.',
                'He repeatedly asked the community to forgive any unpaid debt or accidental wrong, offering his own bare back if anyone claimed a grievance.',
                'He praised the Ansar tenderly, commanding future leaders to always honor their good-doers and overlook their slips.',
            ],
            lessons: [
                'Empower trustworthy youth early rather than locking leadership behind age.',
                'Leave the world with pure Tawhid, settled debts, and gratitude for loyal friends.',
            ],
            reference: 'Sahih al-Bukhari 3730, 4420, 4462',
        },
        {
            id: 'pp-burial-elegy',
            year: '12–14 Rabi al-Awwal 11 AH',
            title: 'Abu Bakr’s Steadying Speech & The Noble Burial in Aishah’s Chamber',
            arabicLabel: 'خُطْبَةُ أَبِي بَكْرٍ وَدَفْنُ النَّبِيِّ',
            category: 'Passing',
            kidsStory: 'When news spread that the beloved Prophet had passed away, everyone wept in shock. Calm Abu Bakr kissed his forehead gently and reminded the whole city: Muhammad was human, and Allah lives forever! Then he was buried peacefully right inside Aishah’s simple room.',
            adultDetail: 'In the stunned grief following the Prophet’s final breath, Madinah plunged into silence and disbelief. Umar ibn al-Khattab drew his sword crying he would return like Moses. Into that shattering storm stepped Abu Bakr as-Siddiq — kissing his dearest friend’s forehead with tears streaming down while speaking softly: May my father and mother be sacrificed for you — you were pure in life and pure in death! Walking calmly to the mosque, he delivered the immortal anchor speech: Whoever worshiped Muhammad, know that Muhammad has passed away; whoever worships Allah, know that Allah is Ever-Living and never dies! Reciting Surah Ali Imran (3:144), he instantly steadied the trembling Ummah. Companions washed the blessed body fully clothed out of modesty, prayed individually in loving waves without a single imam, and buried him right beneath the floor of Aishah’s humble chamber following his own rule that prophets are buried where they depart.',
            storyPoints: [
                'Surah Ali Imran (3:144) sounded as though revealed for the very first time to hearts stunned by loss.',
                'Fatimah (may Allah be pleased with her) wept softly: O Father, who answered a Lord who called him! O Father, whose home is Paradise of Firdaws!',
                'Anas ibn Malik recalled: The day he entered Madinah everything shone bright; the day he departed everything felt shadowed in sorrow.',
            ],
            lessons: [
                'Tie your ultimate attachment to the Eternal Allah — even the greatest human teachers depart.',
                'Steady, compassionate clarity in a crisis saves entire communities from collapse.',
            ],
            reference: 'Sahih al-Bukhari 1241, 4454, 4462; Surah Ali Imran (3:144)',
        },
    ],
    'era-abubakr': [
        {
            id: 'ab-usama-army',
            year: '11 AH / 632 CE',
            title: 'Fulfilling the Prophet’s Final Order — Dispatching Usamah’s Army',
            arabicLabel: 'إِنْفَاذُ جَيْشِ أُسَامَةَ',
            category: 'Governance',
            kidsStory: 'Even when rebel tribes threatened Madinah, Abu Bakr refused to cancel the last command of the Prophet. Walking humbly beside young Usamah’s horse, he gave the famous ten golden rules of mercy: never harm women, children, elders, or fruit trees!',
            adultDetail: 'Within days of becoming Caliph while desert rebellions surged dangerously close to Madinah, senior companions begged Abu Bakr to cancel Usamah’s expedition or replace the young commander. Abu Bakr answered fiercely: By Him in whose Hand is my soul, even if wolves dragged me away in Madinah, I would never undo a knot tied by the Messenger of Allah! Walking humbly on foot beside mounted young Usamah, he politely requested permission for Umar to remain beside him in counsel — showing unmatched humility before authority he himself respected. Before sending the army off, Abu Bakr issued the timeless Ten Rules of Ethical Conduct in Warfare: do not betray, do not mutilate, do not kill children, women, or the elderly, do not cut down fruit trees or slaughter sheep except for food, and leave peaceful monks undisturbed in their monasteries.',
            storyPoints: [
                'Sending Usamah signaled unshakable stability to surrounding empires and discouraged opportunistic raids.',
                'Walking beside Usamah’s horse while refusing to ride taught that true caliphs lead through humility, not royal pride.',
                'His Ten Golden Rules preceded modern Geneva humanitarian conventions by over thirteen centuries.',
            ],
            lessons: [
                'Honor sound commitments with courage even when short-term pressure rises.',
                'Ethical restraint remains binding even in moments of conflict.',
            ],
            reference: 'Tarikh at-Tabari; Al-Muwatta',
        },
        {
            id: 'ab-humility-service',
            year: '11–13 AH / 632–634 CE',
            title: 'The Blind Widow of Madinah — Abu Bakr’s Quiet Night Service',
            arabicLabel: 'خِدْمَةُ أَبِي بَكْرٍ لِلْعَجُوزِ الْعَمْيَاءِ',
            category: 'Story',
            kidsStory: 'Every single morning before sunrise, Caliph Abu Bakr quietly swept the house, cooked bread, and milked goats for a lonely blind widow — without ever telling anyone he was the ruler of the Muslim world!',
            adultDetail: 'Though commanding armies stretching from Yemen to the Levant, Abu Bakr never lost a fraction of his neighborly tenderness. Before sunrise each morning, future Caliph Umar noticed Abu Bakr slipping silently into a modest hut on the edge of Madinah. Curious after Abu Bakr’s passing, Umar entered and found a frail, blind elderly woman who sighed: I know not his name — he used to come before dawn to sweep my home, knead my dough, cook my breakfast, and milk my sheep! Bursting into tears, Umar whispered: You have exhausted those who come after you, O Abu Bakr! During his own final illness, Abu Bakr even insisted his family repay every single dirham drawn from the public treasury by selling his personal garden.',
            storyPoints: [
                'At the start of his caliphate, he continued carrying cloth bolts to the market to feed his children until companions convinced him to accept a modest living stipend.',
                'On his deathbed he famously told Aishah: Wash my old garment and bury me in it — the living need new cloth more than the dead!',
                'Returning every treasury coin left behind zero inherited wealth — only a camel, a servant, and a coarse blanket.',
            ],
            lessons: [
                'The highest measure of leadership is hidden kindness done when nobody is filming.',
                'Guard public funds with stricter care than your own wallet.',
            ],
            reference: 'Tarikh al-Khulafa; Sahih al-Bukhari 3907',
        },
    ],
    'era-umar': [
        {
            id: 'um-night-patrol',
            year: '13–23 AH / 634–644 CE',
            title: 'Night Patrols, The Hungry Mother & Carrying Flour on His Back',
            arabicLabel: 'عُسُسُ عُمَرَ وَقِصَّةُ الْأُمِّ الْجَائِعَةِ',
            category: 'Governance',
            kidsStory: 'Caliph Umar walked through dark alleys every night checking that nobody went hungry. One night he found a mother boiling plain pebbles to calm her crying children — Umar ran back, carried a heavy flour sack on his own shoulders, cooked the meal, and refused to let anyone help!',
            adultDetail: 'Umar ibn al-Khattab famously remarked: If a single mule trips on a rough road in Iraq, I fear Allah will question me why I did not level the path for it! Walking incognito at night alongside his servant Aslam, he spotted a campfire flickering on Madinah’s outskirts. Approaching gently, he found a mother stirring empty stones in boiling water while hungry toddlers cried themselves to sleep — cursing Umar for failing to know her poverty! Trembling with remorse, Umar sprinted to the state storehouse, hoisted a heavy sack of flour and jar of cooking fat onto his own back, and when Aslam offered to carry it, roared tearfully: Will you carry my sins for me on the Day of Judgment? Kneeling before the fire, he blew smoke into his own beard until hot bread baked, fed the laughing children with his own hands, and placed the widow on the permanent state stipend.',
            storyPoints: [
                'During the Year of Famine (Am ar-Ramadah), Umar refused butter, meat, and oil, living strictly on coarse barley and olive oil until his skin turned dark from malnutrition.',
                'He established Diwan registries paying monthly living stipends directly to widows, orphans, elders, and even nursing infants.',
                'When asked why he slept beneath a plain tree with zero bodyguards, a Persian envoy marveled: You ruled with justice, so you slept in peace!',
            ],
            lessons: [
                'Real authority owns responsibility personally instead of passing blame downward.',
                'A leader who never tastes the suffering of the poor can never truly serve them.',
            ],
            reference: 'Tarikh at-Tabari; Al-Bidayah wan-Nihayah',
        },
        {
            id: 'um-jerusalem-covenant',
            year: '15–16 AH / 637 CE',
            title: 'Journey to Jerusalem & The Covenant of Umar (Al-Uhda al-Umariyyah)',
            arabicLabel: 'فَتْحُ بَيْتِ الْمَقْدِسِ وَالْعُهْدَةُ الْعُمَرِيَّةُ',
            category: 'Diplomacy',
            kidsStory: 'When Jerusalem peacefully surrendered, Patriarch Sophronius asked to hand the keys only to Caliph Umar himself. Umar rode all the way taking turns walking so his servant could ride! He refused to pray inside the grand church so Muslims would never take it away from Christians.',
            adultDetail: 'In 15 AH, Patriarch Sophronius agreed to surrender Jerusalem peacefully on one unique condition: the supreme Caliph Umar must receive the keys personally. Umar traveled roughly six hundred miles in patched robes with a single camel shared equally in alternating turns with his servant — arriving on foot leading the reins as his servant rode! Entering Jerusalem, Umar drafted the landmark Covenant of Umar guaranteeing complete security of life, property, churches, crosses, and freedom of worship for all Christian citizens. Invited by Sophronius to pray inside the Church of the Holy Sepulchre when prayer time arrived, Umar gracefully stepped outside onto the courtyard steps — explaining gently that if he prayed inside, future generations might mistakenly claim the church as a mosque! Instead, he cleared trash from the sacred precinct of Masjid al-Aqsa with his own bare cloak.',
            storyPoints: [
                'When Abu Ubaydah urged him to wear finer robes before dignitaries, Umar uttered his immortal words: We are a people whom Allah honored with Islam; if we seek honor elsewhere, Allah will humiliate us!',
                'His covenant guaranteed zero forced conversions and zero destruction of places of worship.',
                'The Mosque of Umar still stands opposite the Holy Sepulchre today as a living monument to mutual religious respect.',
            ],
            lessons: [
                'True dignity lives in humble justice and honored covenants, never royal glitter.',
                'Protecting minority houses of worship strengthens peace across centuries.',
            ],
            reference: 'Tarikh at-Tabari; Al-Mustadrak al-Hakim',
        },
    ],
    'era-uthman': [
        {
            id: 'ut-army-hardship',
            year: '9 AH & 24–35 AH',
            title: 'Generosity of Tabuk, Bir Rumah & Expanding Masjid an-Nabawi',
            arabicLabel: 'جَيْشُ الْعُسْرَةِ وَبِئْرُ رُومَةَ',
            category: 'Governance',
            kidsStory: 'Whenever Madinah needed drinking water or help for the needy, gentle Uthman ibn Affan raised his hand first! He bought the Well of Rumah so everyone could drink completely free and built a bigger, brighter Masjid an-Nabawi.',
            adultDetail: 'Known across history as Dhun-Nurayn (Possessor of Two Lights — having married two beloved daughters of the Prophet, Ruqayyah and Umm Kulthum), Uthman ibn Affan exemplified how immense wealth becomes a river of mercy when held loosely in the hand rather than tightly inside the heart. In Madinah’s drought, he bought the prized freshwater Well of Rumah for 35,000 dirhams as a perpetual charity (waqf) still yielding date-palm endowments today. During the desperate Tabuk campaign, he donated 300 fully equipped camels plus 1,000 gold dinars poured gently into the Prophet’s lap — prompting the radiant praise: Nothing Uthman does after today can ever harm him! As Caliph, witnessing soaring pilgrim crowds, he funded the expansive marble and carved-stone reconstruction of Masjid an-Nabawi from his own purse and commissioned Islam’s very first naval fleet protecting the Mediterranean coast.',
            storyPoints: [
                'His charitable waqf account for Bir Rumah remains legally active in modern Saudi Arabia centuries after his passing.',
                'He was so deeply modest that the Prophet noted even the angels in heaven show modesty before Uthman.',
                'He doubled stipends for frontier citizens, paved regional wells, and appointed inspectors defending travelers along distant trade highways.',
            ],
            lessons: [
                'Wealth is a glorious blessing when spent invisibly to solve human thirst and build enduring schools and mosques.',
                'Modesty and gentle manners command deeper respect than harsh pride.',
            ],
            reference: 'Sahih al-Bukhari 3695; Jami at-Tirmidhi 3701; Sahih Muslim 2401',
        },
        {
            id: 'ut-restraint-fitnah',
            year: '35 AH / 656 CE',
            title: 'Refusing Civil War — Uthman’s 40-Day Siege & Patience',
            arabicLabel: 'صَبْرُ عُثْمَانَ وَاسْتِشْهَادُهُ',
            category: 'Passing',
            kidsStory: 'When rebels surrounded elderly Uthman’s house cutting off water, brave companions wanted to fight them off. Uthman refused to let even one drop of Muslim blood spill to save his own life — staying calmly reading his Quran until martyrdom.',
            adultDetail: 'When organized agitators exploited rapid imperial expansion to lay a ruthless forty-day siege around Uthman’s home — cutting off drinking water while he fasted in blazing heat — heroic youths including Hasan, Husayn, Abdullah ibn az-Zubayr, and hundreds of Madinans drew swords outside his door begging permission to scatter the rebels. At eighty-two years old, remembering the Prophet’s private prophecy that Allah would clothe him in a garment (the caliphate) that hypocrites would try ripping off, Uthman ordered every defender to sheath their weapons and return home: I will never be the first to spill Muslim blood for the sake of my own chair! Calmly reciting Surah al-Baqarah while fasting on Friday the 18th of Dhu al-Hijjah 35 AH, he achieved tranquil martyrdom — his blood falling softly upon the verse: So Allah will suffice you against them (2:137).',
            storyPoints: [
                'His own wife Na’ilah lost fingers shielding him courageously against the attackers’ blade.',
                'Even during the siege, he stayed generous and gentle, forbidding retaliation against fellow citizens.',
                'His sacrifice fulfilled the Prophet’s exact glad tidings promising Uthman Paradise after a severe calamity.',
            ],
            lessons: [
                'True leadership refuses to burn a community down just to cling to personal power.',
                'Living and departing with the Quran in hand is the noblest ending.',
            ],
            reference: 'Sahih al-Bukhari 3674, 3695; Tarikh at-Tabari',
        },
    ],
    'era-ali': [
        {
            id: 'al-court-armor',
            year: '36–40 AH / 656–661 CE',
            title: 'The Missing Coat of Mail — Judge Shurayh & Pure Equality Under Law',
            arabicLabel: 'قَضَاءُ شُرَيْحٍ وَدِرْعُ عَلِيٍّ',
            category: 'Governance',
            kidsStory: 'Caliph Ali noticed a man in the market selling his lost iron armor. Instead of taking it by force, Ali calmly took him to court! When the judge asked for witnesses, Ali smiled, lost the case fairly, and amazed the man so deeply he gave the armor back and became Muslim!',
            adultDetail: 'No episode captures Islamic judicial independence brighter than the famous case of Caliph Ali’s missing armor. Spotting a Christian citizen offering his dropped coat of mail for sale inside Kufah’s marketplace, Ali never used presidential guards or seized it forcefully. Instead, he summoned the man before Judge Shurayh ibn al-Harith, sitting humbly side by side as equal litigants! When Judge Shurayh asked the supreme Caliph for two witnesses verifying ownership, Ali smiled gently: Only my freedman Qanbar and my son Hasan know! Rejecting a son’s testimony for a father under strict evidence rules, Shurayh ruled squarely in favor of the non-Muslim citizen! Stunned breathless as the ruler of half the world walked calmly away accepting defeat, the man cried out: The Commander of the Faithful brings me before his own judge, and his own judge rules against him! By Allah, this is the morality of prophets — the armor is yours, O Ali, and I bear witness there is no god except Allah!',
            storyPoints: [
                'Islamic jurisprudence enforces blind equality — even the head of state cannot outrank an ordinary citizen in court.',
                'Judge Shurayh never feared losing his salary for ruling against the Caliph; Ali later praised Shurayh warmly for upholding pure justice.',
                'When power bows voluntarily to law, hearts convert faster than any sword could dream.',
            ],
            lessons: [
                'Never stand above the very rules you ask others to obey.',
                'Independent, fair justice is the proudest ornament of any civilization.',
            ],
            reference: 'Tarikh Dimashq; Al-Bidayah wan-Nihayah',
        },
        {
            id: 'al-letter-malik',
            year: '38 AH / 658 CE',
            title: 'The Historic Governance Charter to Malik al-Ashtar',
            arabicLabel: 'عَهْدُ الْإِمَامِ عَلِيٍّ لِمَالِكِ الْأَشْتَرِ',
            category: 'Governance',
            kidsStory: 'When Ali sent his governor Malik to rule Egypt, he wrote a wise handbook teaching that every single human being is either a brother in faith or an equal in humanity — so treat everyone with mercy, fairness, and honesty!',
            adultDetail: 'Widely honored across global political philosophy (even cited by modern international charters), Caliph Ali’s comprehensive epistle instructing Malik al-Ashtar as Governor of Egypt lays out timeless ethics for every leader and manager. Its centerpiece endures as a jewel of human brotherhood: Infuse your heart with mercy, love, and kindness toward your subjects — do not act like a ravenous beast toward them! For they are of two kinds: either your brothers in religion, or your equals in creation! Ali detailed strict anti-corruption audits, transparent salaries removing temptation for bribes, timely payment to laborers, independent courts insulated from flattery, protection for farmers and merchants against monopolies, and keeping open doors for critics to voice grievances without fear.',
            storyPoints: [
                'Warned rulers strictly against surrounding themselves with yes-men who applaud mistakes.',
                'Commanded taxing land fairly to grow prosperity rather than squeezing citizens into poverty.',
                'Urged leaders to respond quickly to letters from ordinary citizens rather than hiding behind thick walls.',
            ],
            lessons: [
                'Every human being carries sacred dignity deserving fairness and mercy.',
                'Great leaders welcome honest feedback and protect the weak against abuse.',
            ],
            reference: 'Nahj al-Balaghah (Letter 53); Classical Islamic Governance Heritage',
        },
    ],
    'era-ghazwat-treaties': [
        {
            id: 'gt-hamra-asad',
            year: 'Shawwal 3 AH / 625 CE',
            title: 'Ghazwah Hamra al-Asad — Turning Wounds into Strategic Deterrence',
            arabicLabel: 'غَزْوَةُ حَمْرَاءِ الْأَسَدِ',
            category: 'Battle',
            kidsStory: 'The very morning after the painful Battle of Uhud, wounded companions bravely marched out again with the Prophet so Makkah’s army would know Muslims never lose hope or give up!',
            adultDetail: 'Barely twenty-four hours after the harrowing setback at Uhud, anticipating that Abu Sufyan might regret leaving Madinah unassaulted and double back to wipe out the recovering city, the Prophet issued a bold psychological counter-move: summon ONLY those warriors who fought at Uhud the day before to march immediately out to Hamra al-Asad (eight miles south). Nursing broken bones and aching limbs, every survivor rallied joyfully — lighting massive campfires along the ridge to signal vast numbers. Receiving reports from friendly Bedouin scout Ma’bad al-Khuza’i that Muhammad (peace be upon him) stood roaring in the field refreshed and undefeated, Abu Sufyan panicked and retreated permanently back toward Makkah! Allah praised this unmatched resilience directly in Surah Ali Imran (3:172–173).',
            storyPoints: [
                'Restricting the march strictly to Uhud veterans honored their devotion and prevented morale fractures.',
                'Lighting hundreds of wide campfires projected calm strength without firing a single arrow.',
                'When taunted that Quraysh had regrouped to crush them, believers answered immortal words: Hasbunallahu wa ni’mal-wakil — Allah is sufficient for us, and the best Disposer of affairs!',
            ],
            lessons: [
                'Never let a painful setback define you — rise the very next morning with steady dignity.',
                'Calm resilience often prevents far bigger crises without any bloodshed.',
            ],
            reference: 'Sahih al-Bukhari 4077, 4563; Surah Ali Imran (3:172–174)',
        },
        {
            id: 'gt-umrat-qada',
            year: 'Dhu al-Qi’dah 7 AH / 629 CE',
            title: 'Umrat al-Qada — The Peaceful Fulfilled Pilgrimage',
            arabicLabel: 'عُمْرَةُ الْقَضَاءِ',
            category: 'Diplomacy',
            kidsStory: 'One year after the Treaty of Hudaybiyyah, two thousand Muslims walked peacefully into Makkah with sheathed swords, smiling and making joyful Talbiyah around the Ka’bah — proving peace opens doors faster than anger!',
            adultDetail: 'Exactly one year after patiently honoring the seemingly bitter terms of Hudaybiyyah, the Prophet led two thousand joyful companions peacefully back inside the valleys of Makkah to perform the Make-Up Umrah (Umrat al-Qada). Quraysh vacated the city onto surrounding hillsides watching in stunned amazement as disciplined rows of believers circumambulated the Ka’bah peacefully — keeping every single weapon strictly sheathed and completing their three permitted days without harming a single Makkan soul. Honoring every letter of the contract, they departed promptly right on day four — leaving behind thousands of admiring hearts across Makkah ready to open their gates freely during the Conquest just months later!',
            storyPoints: [
                'Bilal climbed atop the roof of the Sacred Ka’bah itself to proclaim the Adhan aloud across Makkah for the very first time in history!',
                'Strict compliance with the 3-day truce limit proved Muslims keep treaties down to the final hour.',
                'Observing their radiant brotherhood, several leading Makkans soon rode voluntarily to Madinah to accept Islam — including Khalid ibn al-Walid and Amr ibn al-As!',
            ],
            lessons: [
                'Patient discipline and honored treaties win enemies’ admiration better than force.',
                'Always honor agreements even when you hold enough strength to break them.',
            ],
            reference: 'Sahih al-Bukhari 4251, 4252; Sirat Ibn Hisham',
        },
        {
            id: 'gt-dumat-jandal',
            year: '5–9 AH',
            title: 'Northern Frontier Security: Dumat al-Jandal & Peace Pacts',
            arabicLabel: 'دُومَةُ الْجَنْدَلِ وَالْمُعَاهَدَاتُ',
            category: 'Diplomacy',
            kidsStory: 'To stop desert raiders from robbing peaceful travelers, the Prophet marched gently north to distant oasis towns and signed friendly peace treaties with tribes promising mutual safety and fair trade.',
            adultDetail: 'Far beyond Makkah and Madinah, the Prophet understood that lasting peace requires safe trade arteries stretching across Arabia. Through calm, preemptive expeditions toward Dumat al-Jandal and regional oases — often ending entirely through peaceful treaties without a single battle — he secured vital caravan corridors linking Arabia with Syria and Iraq. Tribes like Juhaynah, Ashja, Khuza’ah, and Damrah signed written mutual-defense charters (Saha’if) guaranteeing religious freedom, open marketplaces, and zero highway banditry. Later during the Expedition of Tabuk, Khalid ibn al-Walid successfully negotiated a peaceful covenant with Ukaydir, the Christian ruler of Dumat al-Jandal, preserving lives and extending stable civic order across northern Arabia.',
            storyPoints: [
                'Deterrence combined with immediate diplomatic olive branches stopped bandit raids before full-scale wars could ignite.',
                'The Prophet personally dictated written peace covenants protecting non-Muslim northern tribes and merchants.',
                'Over dozens of expeditions across a decade, total combined battlefield fatalities on all sides remained astonishingly tiny compared to contemporary empires.',
            ],
            lessons: [
                'Wise diplomacy secures peace proactively before conflict reaches your doorstep.',
                'Clear written agreements foster trust among diverse tribes and religions.',
            ],
            reference: 'Sirat Ibn Hisham; Kitab al-Amwal',
        },
    ],
};

/**
 * Clean Urdu Nastaliq Companions for ALL extra headings across non-Makkan eras
 * (zero stray Latin abbreviations, zero confusing combining diacritics).
 */
export const EXTRA_URDU_BY_ID: Record<string, ExpandedSeerahSubUrdu> = {
    'pre-qusayy-hashim': {
        title: 'قصی بن کلاب اور ہاشم — مکہ کی مہمان نوازی کے معمار',
        detail: 'نبی کریم صلی اللہ علیہ وسلم کی ولادت سے بہت پہلے اللہ تعالی نے آپ کے آباء و اجداد کو شرافت، خدمت اور مہمان نوازی سے نوازا۔ قصی بن کلاب نے بکھرے ہوئے قریش کو خانہ کعبہ کے گرد متحد کیا اور دار الندوہ، حجاج کے لیے مفت کھانے (رفادہ) اور پینے کے پانی (سقایہ) کا نظام قائم کیا۔ ان کے پوتے ہاشم نے یمن اور شام کے تجارتی معاہدے کیے اور قحط کے زمانے میں بھوکوں کے لیے روٹی کے ٹکڑے شوربے میں بھگو کر کھلائے جس کی وجہ سے وہ ہاشم کہلائے۔',
        storyPoints: [
            'قصی نے کعبہ کی خدمت کے پانچ مستقل عہدے قائم کیے جن سے پورا شہر منظم ہوا۔',
            'ہاشم نے سورہ قریش میں مذکور سردیوں اور گرمیوں کے تجارتی قافلوں کو محفوظ بنایا۔',
            'وہ خود اس وقت تک شاہانہ کھانا نہیں کھاتے تھے جب تک کوئی بھوکا حاجی شہر میں موجود ہو۔',
            'اسی معزز اور سخی گھرانے بنو ہاشم میں رحمت للعالمین کی ولادت ہوئی۔',
        ],
        lessons: [
            'سچی قیادت عزت طلب کرنے سے پہلے بھوکوں اور پیاسوں کی خدمت کرتی ہے۔',
            'مہمان نوازی اور عدل پر بنی ہوئی روایتیں صدیوں تک زندہ رہتی ہیں۔',
        ],
    },
    'pre-abd-al-muttalib-well': {
        title: 'حضرت عبد المطلب کا خواب اور زمزم کی دوبارہ دریافت',
        detail: 'صدیوں قبل قبیلہ جرہم کے جانے کے بعد چاہ زمزم ریت کے نیچے دفن ہو کر گم ہو چکا تھا۔ رسول اللہ صلی اللہ علیہ وسلم کے دادا حضرت عبد المطلب نے مسلسل خواب دیکھے جن میں انہیں زمزم کی ٹھیک جگہ کھودنے کی ہدایت ملی۔ ابتدا میں قریش نے طنز کیا کیونکہ ان کا صرف ایک بیٹا حارث ساتھ تھا، مگر وہ استقامت سے کھودتے رہے یہاں تک کہ سونے کے ہرن اور میٹھے زمزم کا چشمہ دوبارہ پھوٹ پڑا۔ انہوں نے یہ مقدس پانی قیامت تک تمام حجاج کے لیے مفت وقف رکھا۔',
        storyPoints: [
            'مسلسل تین راتوں کے سچے خوابوں میں زمزم کا مقام واضح کیا گیا۔',
            'کم ساتھیوں کے طعنوں نے انہیں اپنے عزم سے نہیں ہٹایا۔',
            'برآمد شدہ سونا اپنے لیے رکھنے کے بجائے کعبہ کے دروازے کی زینت بنایا گیا۔',
            'زمزم کا مبارک چشمہ آج تک کروڑوں حاجیوں کی پیاس بجھا رہا ہے۔',
        ],
        lessons: [
            'نیکی کے کام میں اگر ابتدا میں اکیلا بھی چلنا پڑے تو کبھی گھبرانا نہیں چاہیے۔',
            'اجتماعی نعمت کو ہمیشہ تمام لوگوں کے لیے عام اور مفت رکھنا چاہیے۔',
        ],
    },
    'pre-abdullah-aminah': {
        title: 'حضرت عبد اللہ اور حضرت آمنہ کا مبارک نکاح',
        detail: 'سو اونٹوں کے فدیے سے اللہ کی رحمت کے ساتھ محفوظ ہونے کے بعد حضرت عبد اللہ کا نکاح بنو زہرہ کی نیک اور باوقار خاتون حضرت آمنہ بنت وہب سے ہوا۔ نکاح کے کچھ عرصے بعد حضرت عبد اللہ تجارت کے سلسلے میں شام روانہ ہوئے، مگر واپسی پر مدینہ منورہ میں اپنے ننھیال کے ہاں شدید بیمار ہو گئے اور صرف پچیس سال کی عمر میں وفات پا گئے۔ اس وقت نبی کریم صلی اللہ علیہ وسلم ابھی دنیا میں تشریف نہیں لائے تھے۔',
        storyPoints: [
            'حضرت عبد اللہ کی جان بچنا حضرت اسماعیل علیہ السلام کے فدیے کی یاد تازہ کرتا ہے۔',
            'حضرت آمنہ بنو زہرہ سے تھیں جن کے خاندان میں حضرت سعد بن ابی وقاص شامل تھے۔',
            'ولادت سے قبل یتیم ہونے کی کیفیت نے آپ کے دل میں یتیموں کے لیے بے مثال شفقت پیدا کی۔',
            'ورثے میں صرف پانچ اونٹ، چند بکریاں اور وفادار خادمہ ام ایمن باقی تھیں۔',
        ],
        lessons: [
            'ظاہری مفلسی کبھی اس عظمت کو نہیں روک سکتی جو اللہ نے کسی روح کے لیے لکھ دی ہو۔',
            'یتیمی کے درد نے نبی کریم کے دل کو ہر بے سہارا کے لیے رحم کا سمندر بنا دیا۔',
        ],
    },
    'by-fijar-shepherd': {
        title: 'بکریاں چرانا اور حرب الفجار سے امن کا سبق',
        detail: 'بچپن میں اپنے مشفق چچا ابو طالب کا بوجھ ہلکا کرنے کے لیے آپ صلی اللہ علیہ وسلم مکہ کی پہاڑیوں پر چند سکوں کے بدلے بکریاں چرایا کرتے تھے۔ بعد ازاں آپ نے فخر سے فرمایا کہ ہر نبی نے بکریاں چرائی ہیں۔ جوانی کے آغاز میں آپ نے حرمت والے مہینوں میں ہونے والی جنگ فجار دیکھی اور کسی پر حملہ کرنے کے بجائے صرف دفاعی طور پر اپنے چچاؤں کو گرے ہوئے تیر اٹھا کر دیے۔ اسی خونریزی کی نفرت نے انہیں حلف الفضول امن معاہدے میں شامل کر دیا۔',
        storyPoints: [
            'بکریاں چرانے نے صبر، عاجزی، کمزوروں کی نگہبانی اور تنہائی میں غور و فکر سکھایا۔',
            'آپ نے محنت مزدوری کو ہمیشہ عزت کی نگاہ سے دیکھا۔',
            'قبائلی ضد سے بھڑکنے والی جنگ نے سکھایا کہ انصاف ہر تعصب سے بالاتر ہونا چاہیے۔',
        ],
        lessons: [
            'حلال محنت کا سبق انسان کے کردار کو سونے کی طرح کندن بنا دیتا ہے۔',
            'قوموں کی رہنمائی سے پہلے کمزوروں کی نگہداشت کا ہنر سیکھنا ضروری ہے۔',
        ],
    },
    'by-syria-bahira': {
        title: 'شام کا پہلا تجارتی سفر اور راہب بحیرا کی گواہی',
        detail: 'بارہ برس کی عمر میں آپ اپنے چچا ابو طالب کے ساتھ شام کے تجارتی قافلے میں روانہ ہوئے۔ بصری کے مقام پر بحیرا نامی عالم مسیحی راہب نے ایک بادل کو مسلسل آپ پر سایہ کرتے اور درختوں کو جھکتے دیکھا۔ اس نے پورے قافلے کو کھانے پر بلایا، آپ سے گفتگو کی اور کندھوں کے درمیان مہر نبوت دیکھی۔ اس نے ابو طالب کو تنہائی میں نصیحت کی کہ اپنے بھتیجے کو حفاظت کے ساتھ فوراً مکہ واپس لے جاؤ کیونکہ ان کا مستقبل بہت عظیم ہے۔',
        storyPoints: [
            'کم سنی میں بھی آپ کے چہرے پر کمال سکون اور بڑوں کا ادب جھلکتا تھا۔',
            'اس سفر سے آپ کو مختلف علاقوں اور ثقافتوں کا مشاہدہ حاصل ہوا۔',
            'ابو طالب نے دانشمندانہ مشورہ مانتے ہوئے آپ کو بحفاظت مکہ واپس پہنچا دیا۔',
        ],
        lessons: [
            'سچائی اور ادب ہر مذہب کے صاحب بصیرت لوگوں کو متاثر کر لیتا ہے۔',
            'بزرگوں کی شفقت اور بروقت احتیاط قیمتی صلاحیتوں کی حفاظت کرتی ہے۔',
        ],
    },
    'by-protection-jahiliyyah': {
        title: 'بعثت سے قبل چالیس سالہ بے داغ کردار اور عصمت',
        detail: 'جاہلیت کے دور میں جہاں نوجوان شراب، جوا اور بت پرستی میں ڈوبے رہتے تھے وہیں اللہ تعالی نے اپنے حبیب کا دل اور آنکھیں بالکل محفوظ رکھیں۔ آپ نے زندگی میں کبھی کسی بت کے آگے سر نہیں جھکایا، نہ کبھی شراب چکھی اور نہ کبھی جھوٹ بولا۔ مکہ کے تمام لوگ آپ کو الصادق الامین کہتے تھے — اسی وجہ سے جب آپ نے نبوت کا اعلان کیا تو کوئی بدترین دشمن بھی آپ کے ماضی میں کوئی ایک داغ تلاش نہ کر سکا۔',
        storyPoints: [
            'نوجوانی میں دو مرتبہ شادی کی محفل دیکھنے کا ارادہ ہوا تو اللہ نے گہری نیند بھیج کر آپ کو محفوظ رکھا۔',
            'حضرت خدیجہ کے تجارتی قافلے میں دیانت اور شفافیت نے توقع سے دگنا نفع حاصل کروایا۔',
            'چالیس سال کی پاکیزہ زندگی سورہ یونس کے مطابق نبوت کی سب سے مضبوط دلیل تھی۔',
        ],
        lessons: [
            'جوانی میں اپنی آنکھوں، کانوں اور عادات کی حفاظت کرو، آج کی پاکیزگی کل کا وقار ہے۔',
            'عمر بھر کی سچائی مخالفین کی زبانیں دلیل سے زیادہ جلدی بند کر دیتی ہے۔',
        ],
    },
    'md-masjid-muakhat': {
        title: 'مسجد نبوی کی تعمیر اور تاریخی مواخات',
        detail: 'مدینہ پہنچتے ہی آپ صلی اللہ علیہ وسلم نے سب سے پہلے مسجد قبا اور پھر مسجد نبوی کی تعمیر کا آغاز فرمایا اور خود مزدوروں کے ساتھ کچی اینٹیں اٹھائیں۔ مسجد صرف عبادت گاہ نہیں بلکہ مدرسہ، عدالت اور مہمان خانہ بنی۔ اس کے فوراً بعد آپ نے بے گھر مکی مہاجرین اور مدنی انصار کے درمیان تاریخی بھائی چارہ قائم کیا۔ حضرت عبد الرحمن بن عوف نے مفت دولت لینے کے بجائے عزت سے کہا بھائی بس مجھے بازار کا راستہ دکھا دو۔',
        storyPoints: [
            'مسجد نبوی کی سادہ تعمیر نے سکھایا کہ روحانیت سنگ مرمر میں نہیں بلکہ دلوں اور انصاف میں ہے۔',
            'اہل صفہ کے غریب طلبہ نے مسجد کے چبوترے پر بیٹھ کر ہزاروں احادیث محفوظ کیں۔',
            'مواخات نے صدیوں کی قبائلی نفرت کو ایک ہی دن میں محبت میں بدل دیا۔',
            'حضرت عبد الرحمن بن عوف کا بازار مانگنا خود انحصاری اور وقار کی سنہری مثال ہے۔',
        ],
        lessons: [
            'ہر کامیاب معاشرے کی بنیاد عبادت، تعلیم اور سچے بھائی چارے پر رکھی جاتی ہے۔',
            'سچی سخاوت کسی کو محتاج بنانے کے بجائے اس کے پاؤں پر کھڑا کرتی ہے۔',
        ],
    },
    'md-adhan-qiblah': {
        title: 'اذان کا آغاز اور قبلہ کی خانہ کعبہ کی طرف تبدیلی',
        detail: 'نماز کے لیے بلانے کے طریقے پر مشورے کے بعد ایک صحابی نے خواب میں اذان کے خوبصورت الفاظ سنے جن کی حضرت عمر نے بھی تصدیق فرمائی۔ آپ نے سابق غلام حضرت بلال رضی اللہ عنہ کو پہلا مؤذن مقرر فرما کر نسلی مساوات کا لازوال اعلان فرمایا۔ دوسرے ہجری میں نماز کے دوران ہی وحی نازل ہوئی اور قبلہ بیت المقدس سے خانہ کعبہ کی طرف تبدیل ہو گیا جس نے امت کا الگ اور متحد مرکز متعین کر دیا۔',
        storyPoints: [
            'حضرت بلال کی آواز کا دن میں پانچ بار گونجنا مساوات انسانی کا عالمی پیغام تھا۔',
            'گھنٹیوں اور سینگوں کے بجائے انسانی آواز میں اللہ کی بڑائی اور فلاح کی پکار رائج ہوئی۔',
            'نماز کے درمیان صفوں کا فوراً رخ بدل لینا اللہ کے حکم کی فوری تعمیل کی روشن مثال تھی۔',
        ],
        lessons: [
            'مشاورت کے ذریعے ہر فرد کی اچھی تجویز کا احترام کرنا چاہیے۔',
            'اسلام میں بلند مقام رنگ یا حسب نسب سے نہیں بلکہ تقوی اور محبت سے ملتا ہے۔',
        ],
    },
    'md-letters-kings': {
        title: 'عالمی بادشاہوں کے نام دعوتی خطوط',
        detail: 'صلح حدیبیہ کے بعد جب امن قائم ہو گیا تو آپ صلی اللہ علیہ وسلم نے روم کے قیصر ہرقل، ایران کے کسری، مصر کے مقوقس اور حبشہ کے نجاشی کو نہایت شائستہ اور باادب خطوط ارسال فرمائے۔ چاندی کی مہر پر سب سے اوپر اللہ، درمیان میں رسول اور نیچے محمد لکھا ہوا تھا۔ ہرقل نے ابو سفیان سے گواہی لے کر آپ کی سچائی کا اعتراف کیا، نجاشی نے خط چوم کر ایمان کی تصدیق کی جبکہ کسری نے غرور میں خط پھاڑ دیا جس کی سلطنت جلد ہی ٹکڑے ٹکڑے ہو گئی۔',
        storyPoints: [
            'ہر سفیر اس ملک کی زبان اور سفارتی آداب سے پوری طرح واقف تھا۔',
            'مہر میں اللہ کا نام سب سے اوپر رکھنا کمال عاجزی کی علامت تھا۔',
            'مخالف ابو سفیان نے بھی ہرقل کے سامنے جھوٹ بولنے سے شرم محسوس کی۔',
        ],
        lessons: [
            'دنیا کی مختلف اقوام اور حکمرانوں سے ہمیشہ وقار، نرمی اور واضح دلیل سے بات کرو۔',
            'غرور سلطنتوں کو مٹا دیتا ہے جبکہ شائستگی اور عدل امن کا دروازہ کھولتے ہیں۔',
        ],
    },
    'pp-last-sermon-usama': {
        title: 'جیش اسامہ کی روانگی اور توحید کی آخری نصیحت',
        detail: 'شدید بخار کی حالت میں بھی نبی کریم صلی اللہ علیہ وسلم نے کم عمر نوجوان حضرت اسامہ بن زید کی قیادت میں لشکر روانہ کرنے کی تاکید فرمائی تاکہ نوجوانوں کے اعتماد کو فروغ ملے۔ آپ نے انصار کی خدمت، قرضوں کی ادائیگی اور اپنی قبر کو بت یا پوجا کی جگہ نہ بنانے کی سخت وصیت فرما کر خالص توحید کی حفاظت کا بندوبست کیا۔',
        storyPoints: [
            'نوجوان اسامہ کو کبار صحابہ پر قائد بنانا اہلیت اور کردار کے معیار کا اعلان تھا۔',
            'آپ نے لوگوں سے معافی مانگتے ہوئے فرمایا کہ اگر کسی کا حق باقی ہو تو آج وصول کر لے۔',
            'انصار کی نیکیوں کو یاد رکھنے کی وصیت وفاداری کا اعلی نمونہ ہے۔',
        ],
        lessons: [
            'باصلاحیت اور دیانت دار نوجوانوں پر عمر کی قید لگائے بغیر اعتماد کرو۔',
            'دنیا سے جاتے وقت خالص توحید، صاف معاملات اور شکر گزاری باقی رہنی چاہیے۔',
        ],
    },
    'pp-burial-elegy': {
        title: 'حضرت ابو بکر کا سنبھالنے والا خطاب اور تدفین مبارک',
        detail: 'وصال نبوی کی خبر سن کر پورا مدینہ صدمے سے لرز اٹھا۔ حضرت ابو بکر صدیق رضی اللہ عنہ نے روتے ہوئے آپ کی پیشانی چومی اور مسجد میں جا کر تاریخی الفاظ کہے: جو محمد کی عبادت کرتا تھا جان لے کہ محمد دنیا سے تشریف لے جا چکے ہیں، اور جو اللہ کی عبادت کرتا ہے جان لے کہ اللہ ہمیشہ زندہ رہنے والا ہے۔ سورہ آل عمران کی آیت پڑھ کر انہوں نے پوری امت کو سنبھالا اور آپ کو حضرت عائشہ کے سادہ حجرے میں سپرد خاک کیا گیا۔',
        storyPoints: [
            'سورہ آل عمران کی آیت سن کر ایسا لگا جیسے صحابہ نے پہلی بار یہ حقیقت سنی ہو۔',
            'حضرت فاطمہ رضی اللہ عنہا نے شدت غم میں فرمایا ابا جان آپ نے اس رب کو لبیک کہا جس نے آپ کو بلایا۔',
            'حضرت انس فرماتے ہیں آپ کے آنے کے دن پورا مدینہ روشن ہوا اور جانے کے دن اداس ہو گیا۔',
        ],
        lessons: [
            'انسان کی آخری امید صرف ہمیشہ زندہ رہنے والے اللہ کے ساتھ جڑی رہنی چاہیے۔',
            'سخت صدمے میں پرسکون اور بصیرت افروز رہنمائی پوری امت کو بکھرنے سے بچا لیتی ہے۔',
        ],
    },
    'ab-usama-army': {
        title: 'آخری نبوی حکم کی تکمیل اور جیش اسامہ کی روانگی',
        detail: 'بغاوتوں کے خطرے کے باوجود حضرت ابو بکر صدیق رضی اللہ عنہ نے نبی کریم کے آخری حکم کو منسوخ کرنے سے صاف انکار کر دیا۔ آپ خود پیدل چلتے رہے جبکہ نوجوان اسامہ گھوڑے پر سوار تھے۔ روانہ کرتے وقت آپ نے دس سنہری اخلاقی اصول سکھائے کہ بچوں، عورتوں، بوڑھوں، راہبوں اور پھل دار درختوں کو کبھی نقصان مت پہنچانا۔',
        storyPoints: [
            'اس جرات مندانہ فیصلے نے آس پاس کی سلطنتوں کو اسلامی ریاست کی مضبوطی کا پیغام دیا۔',
            'سوار قائد کے ساتھ پیدل چلنا عاجزی اور احترام کی لازوال مثال تھی۔',
            'یہ دس جنگی اصول جدید انسانی حقوق کے قوانین سے تیرہ صدی قبل دیے گئے۔',
        ],
        lessons: [
            'دباؤ کے باوجود درست اور امانت والے فیصلوں پر ڈٹے رہنا چاہیے۔',
            'اخلاقی حدود اور رحم دلی ہر حالت میں لازم رہتی ہے۔',
        ],
    },
    'ab-humility-service': {
        title: 'مدینہ کی نابینا بڑھیا اور ابو بکر کی خاموش خدمت',
        detail: 'عظیم اسلامی سلطنت کا خلیفہ ہونے کے باوجود حضرت ابو بکر صدیق ہر صبح فجر سے پہلے ایک بے سہارا نابینا بڑھیا کے گھر جا کر صفائی کرتے، آٹا گوندھتے اور بکریوں کا دودھ دوہتے تھے، اور کسی کو اپنا نام تک نہ بتاتے۔ جب وفات کے بعد حضرت عمر نے یہ راز جانا تو رو پڑے اور کہا اے ابو بکر، آپ نے اپنے بعد آنے والوں کو تھکا دیا۔',
        storyPoints: [
            'خلافت کے آغاز تک وہ خود بازار جا کر کپڑا بیچتے تاکہ بچوں کا حلال رزق کمائیں۔',
            'وصیت فرمائی کہ مجھے میرے پرانے کپڑے میں دفنایا جائے کیونکہ نئے کپڑے کی ضرورت زندوں کو زیادہ ہے۔',
            'بیت المال کا ایک ایک درہم اپنی زمین بیچ کر واپس لوٹا دیا۔',
        ],
        lessons: [
            'سب سے بڑی قیادت وہ خاموش نیکی ہے جس کا کوئی کیمرا یا گواہ نہ ہو۔',
            'عوام کے مال کی حفاظت اپنے ذاتی مال سے زیادہ احتیاط سے کرنی چاہیے۔',
        ],
    },
    'um-night-patrol': {
        title: 'رات کی گشت، بھوکی ماں اور کاندھے پر آٹے کی بوری',
        detail: 'حضرت عمر فاروق فرمایا کرتے تھے اگر عراق کے راستے میں ایک خچر بھی ٹھوکر کھائے تو مجھے ڈر ہے قیامت کے دن اللہ مجھ سے پوچھے گا۔ ایک رات گشت کے دوران ایک ماں کو پتھر ابالتے اور روتے بچوں کو دیکھ کر خود سرکاری گودام سے آٹے کی بھاری بوری اپنی پیٹھ پر اٹھا کر لائے اور رو کر فرمایا کیا قیامت کے دن میرا بوجھ تم اٹھاؤ گے۔ اپنے ہاتھوں سے روٹیاں پکائیں اور بچوں کو ہنستا دیکھ کر واپس لوٹے۔',
        storyPoints: [
            'قحط کے سال میں انہوں نے گوشت اور گھی چھوڑ دیا یہاں تک کہ خود ان کا رنگ کمزوری سے بدل گیا۔',
            'بیواؤں، یتیموں، بزرگوں اور شیرخوار بچوں تک کے لیے ماہانہ وظائف مقرر فرمائے۔',
            'فارسی سفیر نے درخت کے نیچے پہرہ داروں کے بغیر سوتے دیکھ کر کہا آپ نے عدل کیا اس لیے امن سے سو رہے ہیں۔',
        ],
        lessons: [
            'سچا ذمہ دار غلطی دوسروں پر ڈالنے کے بجائے خود آگے بڑھ کر اصلاح کرتا ہے۔',
            'جو حکمران غریب کا دکھ نہیں محسوس کرتا وہ واقعی خدمت نہیں کر سکتا۔',
        ],
    },
    'um-jerusalem-covenant': {
        title: 'بیت المقدس کا سفر اور تاریخی عہد عمریہ',
        detail: 'بیت المقدس کی پرامن فتح کے وقت جب چرچ کے سربراہ نے چابیاں صرف خلیفہ عمر کو دینے کی شرط رکھی تو آپ سادہ لباس میں غلام کے ساتھ باری باری اونٹ پر سوار ہو کر پہنچے۔ داخلے کے وقت غلام سوار تھا اور خلیفہ لگام پکڑے پیدل چل رہے تھے۔ آپ نے عیسائیوں کی جان، مال اور گرجا گھروں کی مکمل حفاظت کا معاہدہ لکھا اور گرجا گھر کے اندر نماز پڑھنے سے صرف اس لیے معذرت کی تاکہ بعد میں مسلمان اس پر قبضہ نہ کر لیں۔',
        storyPoints: [
            'فرمایا ہمیں اللہ نے اسلام سے عزت دی ہے، اگر کہیں اور عزت ڈھونڈیں گے تو رسوا ہوں گے۔',
            'کسی بھی مذہبی عبادت گاہ کو گرانے یا زبردستی مذہب بدلنے کی سخت ممانعت کی گئی۔',
            'آج بھی مسجد عمر چرچ کے سامنے رواداری کی زندہ یادگار ہے۔',
        ],
        lessons: [
            'اصل وقار شاہی لباس میں نہیں بلکہ عاجزی، انصاف اور معاہدے کی پاسداری میں ہے۔',
            'اقلیتوں کی عبادت گاہوں کی حفاظت صدیوں تک امن کی ضمانت بنتی ہے۔',
        ],
    },
    'ut-army-hardship': {
        title: 'جیش عسرہ، بئر رومہ اور مسجد نبوی کی توسیع',
        detail: 'حضرت عثمان غنی رضی اللہ عنہ کی سخاوت قیامت تک روشن رہے گی۔ آپ نے پینتیس ہزار درہم میں میٹھے پانی کا کنواں بئر رومہ خرید کر تمام شہریوں کے لیے مفت وقف کر دیا۔ غزوہ تبوک میں تین سو سامان سے لدے اونٹ اور ایک ہزار اشرفیاں پیش کیں جس پر نبی کریم نے فرمایا آج کے بعد عثمان کے کسی عمل سے ان کو نقصان نہیں پہنچ سکتا۔ اپنے دور خلافت میں مسجد نبوی کو وسعت دی اور پہلا اسلامی بحری بیڑہ تیار کیا۔',
        storyPoints: [
            'بئر رومہ کا وقف کھاتہ آج بھی جدید دور میں خیراتی طور پر جاری ہے۔',
            'آپ کی حیا اس قدر بلند تھی کہ نبی کریم نے فرمایا فرشتے بھی عثمان سے حیا کرتے ہیں۔',
            'مسافروں اور سرحدی شہروں کے لیے کنویں، سڑکیں اور حفاظتی انتظامات مضبوط بنائے۔',
        ],
        lessons: [
            'دولت اس وقت عظیم نعمت بنتی ہے جب اسے دل کے بجائے ہاتھ میں رکھ کر بانٹا جائے۔',
            'نرمی اور حیا انسان کو تکبر سے کہیں زیادہ بلند مقام دلاتے ہیں۔',
        ],
    },
    'ut-restraint-fitnah': {
        title: 'خانہ جنگی سے انکار اور حضرت عثمان کی صبر بھری شہادت',
        detail: 'جب بلوائیوں نے چالیس روز تک بیاسی سالہ حضرت عثمان کے گھر کا محاصرہ کر کے پانی تک بند کر دیا تو حضرت حسن، حسین اور زبیر سمیت سینکڑوں صحابہ نے دفاع کے لیے تلواریں نکالیں۔ مگر حضرت عثمان نے سختی سے روک کر فرمایا میں اپنی کرسی کے لیے کسی ایک مسلمان کا خون بہانے والا پہلا شخص نہیں بنوں گا۔ بالآخر روزے کی حالت میں قرآن کی تلاوت کرتے ہوئے آپ نے جام شہادت نوش فرمایا۔',
        storyPoints: [
            'آپ کی اہلیہ حضرت نائلہ نے حملہ آور کی تلوار روکنے میں اپنی انگلیاں قربان کر دیں۔',
            'محاصرے کے دوران بھی آپ نے انتقامی کارروائی کی اجازت نہ دی۔',
            'شہادت کے وقت آپ کا خون قرآن کی اس آیت پر گرا: پس اللہ تمہیں ان کے مقابلے میں کافی ہوگا۔',
        ],
        lessons: [
            'سچا لیڈر اپنی کرسی بچانے کے لیے قوم کو آگ میں کبھی نہیں جھونکتا۔',
            'قرآن کی تلاوت اور صبر کے ساتھ رخصت ہونا سب سے بابرکت انجام ہے۔',
        ],
    },
    'al-court-armor': {
        title: 'گمشدہ زرہ، قاضی شریح اور قانون کے سامنے مکمل برابری',
        detail: 'کوفہ کے بازار میں حضرت علی رضی اللہ عنہ نے اپنی گمشدہ زرہ ایک عیسائی شہری کے پاس دیکھی تو طاقت استعمال کرنے کے بجائے اسے اپنے ہی قاضی شریح کی عدالت میں بلایا۔ جب قاضی نے دو گواہ مانگے اور بیٹے حسن کی گواہی قبول کرنے سے انکار کر دیا تو فیصلہ عیسائی کے حق میں آ گیا۔ خلیفہ کو سر جھکا کر فیصلہ مانتے دیکھ کر وہ شہری حیران رہ گیا، زرہ واپس کر دی اور فوری طور پر اسلام قبول کر لیا۔',
        storyPoints: [
            'اسلامی انصاف میں حکمران اور عام شہری برابر کے فریق ہوتے ہیں۔',
            'قاضی شریح نے بلا خوف قانون کا ساتھ دیا اور حضرت علی نے خود ان کی دیانت کو سراہا۔',
            'جب طاقت خود قانون کے سامنے جھکتی ہے تو دل بغیر تلوار کے جیت لیے جاتے ہیں۔',
        ],
        lessons: [
            'اپنے آپ کو ان اصولوں سے بالاتر نہ سمجھو جن کی پابندی تم دوسروں سے مانگتے ہو۔',
            'آزاد اور غیر جانبدار عدالت کسی بھی مہذب ریاست کا فخر ہوتی ہے۔',
        ],
    },
    'al-letter-malik': {
        title: 'مالک اشتر کے نام عدل اور انسانی وقار کا تاریخی خط',
        detail: 'مصر کے گورنر مالک اشتر کے نام حضرت علی کا تاریخی خط دنیا کے عظیم ترین حکمرانی کے اصولوں میں شمار ہوتا ہے۔ اس میں آپ نے فرمایا کہ لوگوں کے ساتھ ہمیشہ رحم اور محبت کا سلوک کرو کیونکہ وہ یا تو تمہارے دینی بھائی ہیں یا تخلیق میں تمہارے برابر انسان ہیں۔ آپ نے رشوت کے خاتمے، مزدوروں کی بروقت اجرت، خوشامدیوں سے دوری اور عام شہریوں کی شکایات سننے کے لیے کھلے دروازوں کی سخت تاکید فرمائی۔',
        storyPoints: [
            'خوشامدی مشیروں سے بچنے اور سچی تنقید سننے کا اصول واضح کیا۔',
            'ٹیکس کے ذریعے عوام کو نچوڑنے کے بجائے زراعت اور تجارت کو فروغ دینے کی ہدایت دی۔',
            'مزدوروں اور غریبوں کے حقوق کو ریاست کی پہلی ذمہ داری قرار دیا۔',
        ],
        lessons: [
            'ہر انسان بلا تفریق عزت، انصاف اور رحمت کا حقدار ہے۔',
            'بڑا قائد سچی بات سن کر اصلاح کرتا ہے اور کمزور کی حفاظت کرتا ہے۔',
        ],
    },
    'gt-hamra-asad': {
        title: 'غزوہ حمرا الاسد — زخموں میں بھی بے مثال استقامت',
        detail: 'غزوہ احد کے سخت زخموں کے اگلے ہی روز نبی کریم صلی اللہ علیہ وسلم نے صرف انہی مجاہدوں کے ساتھ حمرا الاسد کی طرف کوچ کا حکم دیا جو کل جنگ میں شریک تھے۔ رات کو پہاڑیوں پر بڑے الاؤ جلائے گئے جس سے ابو سفیان کا دل کانپ اٹھا اور وہ مدینہ پر پلٹ کر حملہ کرنے کے بجائے مکہ لوٹ گیا۔ اسی استقامت کی تعریف قرآن نے سورہ آل عمران میں فرمائی۔',
        storyPoints: [
            'صرف احد کے شریک صحابہ کو بلانا ان کے حوصلے کو دوبارہ بلند کرنے کی عظیم تدبیر تھی۔',
            'بڑے الاؤ جلانے سے بغیر کسی خونریزی کے دشمن پر نفسیاتی رعب طاری ہو گیا۔',
            'صحابہ کا نعرہ تھا: حسبنا اللہ ونعم الوکیل یعنی اللہ ہمارے لیے کافی ہے۔',
        ],
        lessons: [
            'کسی تکلیف دہ ناکامی کو اپنی پہچان مت بننے دو، اگلی صبح اور مضبوط ہو کر اٹھو۔',
            'پرسکون عزم اکثر بڑی جنگوں کو بغیر خون بہے ٹال دیتا ہے۔',
        ],
    },
    'gt-umrat-qada': {
        title: 'عمرۃ القضا — امن اور معاہدے کی تکمیل',
        detail: 'صلح حدیبیہ کے ٹھیک ایک سال بعد دو ہزار مسلمان میان میں رکھی ہوئی تلواروں کے ساتھ مکہ مکرمہ داخل ہوئے اور پرسکون ماحول میں عمرہ ادا کیا۔ حضرت بلال نے کعبہ کی چھت پر چڑھ کر پہلی بار اذان دی۔ ٹھیک تین دن بعد معاہدے کی پاسداری کرتے ہوئے تمام مسلمان خاموشی سے واپس لوٹ گئے جسے دیکھ کر مکہ کے بڑے بڑے سرداروں کے دل اسلام کی طرف کھنچ آئے۔',
        storyPoints: [
            'کعبہ کی چھت پر حضرت بلال کی پہلی اذان تاریخی فتح دلوں کا آغاز تھی۔',
            'تین دن کی حد کی سخت پابندی نے ثابت کیا کہ مسلمان ہر عہد کے پکے ہیں۔',
            'اس حسن اخلاق سے متاثر ہو کر حضرت خالد بن ولید اور حضرت عمرو بن عاص جلد ہی ایمان لے آئے۔',
        ],
        lessons: [
            'صبر، نظم و ضبط اور وعدے کی پابندی طاقت سے زیادہ دل جیتتی ہے۔',
            'معاہدے کا احترام اس وقت بھی واجب ہے جب تم طاقتور ہو چکے ہو۔',
        ],
    },
    'gt-dumat-jandal': {
        title: 'دومۃ الجندل اور شمالی تجارتی راستوں پر امن معاہدے',
        detail: 'مکہ اور مدینہ سے بہت دور شمالی علاقوں میں قافلوں اور عام شہریوں کو ڈاکوؤں سے محفوظ رکھنے کے لیے نبی کریم صلی اللہ علیہ وسلم نے متعدد سفارتی و حفاظتی اقدامات فرمائے جو عموماً بغیر کسی جنگ کے امن معاہدوں پر ختم ہوئے۔ ان معاہدات نے شام اور عراق جانے والے راستوں کو محفوظ بنایا اور غیر مسلم قبائل کو بھی مکمل امن اور آزادی کی ضمانت دی۔',
        storyPoints: [
            'بروقت سفارت کاری سے بڑی جنگیں بھڑکنے سے پہلے ہی رک گئیں۔',
            'مختلف قبائل کے ساتھ باقاعدہ تحریری امن و تحفظ کے معاہدے کیے گئے۔',
            'پوری دہائی میں ہونے والے واقعات میں کل انسانی جانوں کا نقصان اس دور کی بادشاہتوں کے مقابلے میں نہ ہونے کے برابر تھا۔',
        ],
        lessons: [
            'دانشمندانہ سفارت کاری جنگ کے دروازے پر پہنچنے سے پہلے امن قائم کر لیتی ہے۔',
            'صاف تحریری معاہدے مختلف اقوام کے درمیان اعتماد مضبوط کرتے ہیں۔',
        ],
    },
};
