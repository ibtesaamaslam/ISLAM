import type { SeerahSubHeading } from './seerahExpandedData';
import type { ExpandedSeerahSubUrdu } from './seerahMakkahExpansion';

/**
 * PART 2: Ultra-detailed chronological story-box expansions for:
 * - era-prophet-passing (+5 -> 9 total)
 * - era-abubakr (+5 -> 10 total)
 * - era-umar (+6 -> 11 total)
 * - era-uthman (+5 -> 10 total)
 * - era-ali (+6 -> 11 total)
 * - era-ghazwat-treaties (+4 -> 21 total)
 */
export const DEEP_PART2_SUBHEADINGS: Record<string, SeerahSubHeading[]> = {
    'era-prophet-passing': [
        {
            id: 'pp-ramadan-review',
            year: 'Ramadan 10 AH / 632 CE',
            title: 'The Double Quran Review & Twenty-Day Final Itikaf',
            arabicLabel: 'مُعَارَضَةُ الْقُرْآنِ مَرَّتَيْنِ',
            category: 'Prophethood',
            kidsStory: 'In his very last Ramadan, the Prophet sat with Angel Jibril and reviewed the whole Quran twice from start to finish — instead of once — and stayed twenty peaceful days praying inside the mosque.',
            adultDetail: 'Every Ramadan throughout his prophethood, Angel Jibril had reviewed the entire revealed Quran with the Messenger of Allah once, and the Prophet observed ten days of spiritual seclusion (itikaf). In the blessed Ramadan of 10 AH, however, Jibril reviewed the complete Book twice carefully from beginning to end, and the Prophet remained twenty full days in quiet itikaf. Whispering affectionately later to his beloved daughter Fatimah (may Allah be pleased with her), he revealed why: I can only conclude that my appointed term has drawn near! That final double recitation ensured every single verse, sequence, and recitation rule stood locked cleanly in the living memory of the Ummah before his departure.',
            storyPoints: [
                'Reviewing the complete Quran twice sealed its exact order with zero missing or altered words.',
                'He spent twenty full days of serene devotion inside Masjid an-Nabawi modeling how believers should prepare spiritually for meeting Allah.',
                'He shared this gentle hint privately with Fatimah first, demonstrating his tender bond with his daughter.',
            ],
            lessons: [
                'Make the Quran your closest companion in every stage of life, especially as time matures.',
                'Peaceful preparation replaces fear of departing this world with loving longing for Allah.',
            ],
            reference: 'Sahih al-Bukhari 4998, 3623',
        },
        {
            id: 'pp-baqi-uhud-visit',
            year: 'Safar 11 AH / 632 CE',
            title: 'Last Midnight Visit to al-Baqi & Martyrs of Uhud',
            arabicLabel: 'زِيَارَةُ الْبَقِيعِ وَشُهَدَاءِ أُحُدٍ',
            category: 'Passing',
            kidsStory: 'Late one quiet night before getting sick, the Prophet walked out to al-Baqi graveyard to say salam and pray warmly for all his old friends resting there — and also visited the brave martyrs of Uhud to say a tender goodbye.',
            adultDetail: 'Shortly before his final illness began, in the stillness of night, the Prophet slipped quietly to Jannat al-Baqi accompanied by his servant Abu Muwayhibah. Standing peacefully among the graves of departed companions, he offered a moving farewell prayer: Peace be upon you, people of the graves! Rejoice in what Allah has spared you from — for trials approach like patches of dark night! He also rode to Mount Uhud eight years after the battle to pray the funeral prayer over his uncle Hamzah and the martyrs once more, as though bidding goodbye to both the living and the dead. Turning back to Madinah, he assured companions gently: I do not fear that you will fall back into idol worship after me; rather, I fear you will compete passionately for the world!',
            storyPoints: [
                'He explicitly named his deepest worry for future Muslims: ruthless worldly materialism and rivalry, not merely external enemies.',
                'He reminded the Ummah that he would arrive ahead at the Heavenly Fountain (Hawd al-Kawthar) eagerly awaiting them.',
                'His quiet farewell honored both buried elders and humble friends equally.',
            ],
            lessons: [
                'Never forget departed loved ones in your quiet nightly prayers.',
                'Guard your heart against greed and competition for fleeting worldly glamour.',
            ],
            reference: 'Sahih al-Bukhari 1344, 4042; Sahih Muslim 974',
        },
        {
            id: 'pp-abu-bakr-imam',
            year: 'Rabi al-Awwal 11 AH',
            title: 'Asking Abu Bakr to Lead the Five Daily Prayers',
            arabicLabel: 'اسْتِخْلَافُ أَبِي بَكْرٍ فِي الصَّلَاةِ',
            category: 'Governance',
            kidsStory: 'When fever made the Prophet too weak to stand up in the mosque, he warmly asked his best friend Abu Bakr to lead the prayers in his place — showing everyone how deeply he trusted him.',
            adultDetail: 'As the fever intensified inside Aishah’s modest room, the Prophet fainted briefly three times while washing himself trying to step out to lead prayer. Realizing he could not stand unaided, he instructed firmly: Tell Abu Bakr to lead the people in prayer! Gently worrying her tender-hearted father might weep uncontrollably standing on the Prophet’s mat, Aishah suggested Umar instead; the Prophet repeated three times with serene finality: Indeed you are like the companions of Yusuf — tell Abu Bakr to lead the prayer! When Umar briefly began chanting Allahu Akbar once before Abu Bakr arrived, the Prophet immediately stopped him: Allah and the believers refuse anyone but Abu Bakr! Abu Bakr went on to lead seventeen consecutive congregational prayers, silently preparing the Ummah for calm leadership transition.',
            storyPoints: [
                'Leading seventeen daily prayers placed Abu Bakr naturally at the moral center of the community during the crisis.',
                'When the Prophet briefly felt lighter and walked out supported by Ali and al-Abbas, he humbly sat down praying beside Abu Bakr rather than dismissing him.',
                'Every companion later recognized that assigning the prayer mat carried profound institutional wisdom.',
            ],
            lessons: [
                'True friendship is proven by trust during humanity’s hardest hours.',
                'Never let grief or exhaustion cause you to miss keeping prayer alive in the community.',
            ],
            reference: 'Sahih al-Bukhari 678, 682, 712; Sahih Muslim 418',
        },
        {
            id: 'pp-final-smile',
            year: '12 Rabi al-Awwal 11 AH (Fajr)',
            title: 'The Final Smile Behind the Curtain at Dawn Prayer',
            arabicLabel: 'تَبَسُّمُ النَّبِيِّ فِي صَلَاةِ الْفَجْرِ',
            category: 'Story',
            kidsStory: 'On his very last Monday morning, the Prophet lifted the cloth curtain of his door and saw his beloved friends standing straight and peaceful in Fajr prayer. He smiled the brightest, happiest smile — warming every single heart in the mosque!',
            adultDetail: 'On Monday dawn, the 12th of Rabi al-Awwal, while Abu Bakr led Fajr prayer inside a quiet, anxious Masjid an-Nabawi, the Prophet lifted the curtain hanging across Aishah’s doorway. Anas ibn Malik described his face shining radiantly like a crisp page of the Quran (waraqat mushaf). Seeing his community standing shoulder to shoulder in straight, disciplined rows worshipping Allah alone even while he lay dying, a glowing smile spread across his blessed face! So overwhelmed with joy were the praying companions that they nearly broke their rows thinking he was stepping out healed; gesturing tenderly with his hand to finish their prayer, he lowered the curtain peacefully for the final time — leaving behind a lifelong vision of united, prayerful faith.',
            storyPoints: [
                'Anas ibn Malik swore the entire mosque had never seen a sight more beautiful than the Prophet’s radiant dawn smile.',
                'His last visual memory of his Ummah was straight, united rows worshipping Allah sincerely.',
                'That silent gesture conveyed deep peace: My mission is fulfilled — my community stands firmly with Allah.',
            ],
            lessons: [
                'Uniting happily in dawn prayer brings joy to the very legacy of the Prophet.',
                'May our final smiles come from seeing loved ones close to Allah.',
            ],
            reference: 'Sahih al-Bukhari 680, 754',
        },
        {
            id: 'pp-final-counsel',
            year: '12 Rabi al-Awwal 11 AH (Morning)',
            title: 'Final Words: Prayer, Kindness to the Weak & The Highest Companion',
            arabicLabel: 'آخِرُ وَصَايَا النَّبِيِّ ﷺ',
            category: 'Passing',
            kidsStory: 'Even in his very last breaths, the Prophet repeated gentle advice for all of us: Guard your daily prayers, and always be kind to helpers and the weak! Then looking peacefully upward, he whispered: O Allah, the Highest Companion!',
            adultDetail: 'As the Monday morning sun rose warmly over Madinah, the Messenger of Allah rested softly against Aishah’s chest dipping his blessed fingers occasionally into a small leather bowl of cool water to wipe his face, murmuring: La ilaha illallah — truly death has its agonies! Yet even at that sacred threshold, his voice stayed focused entirely on protecting our welfare: As-Salah, as-Salah, wa ma malakat aymanukum — Guard the prayer, guard the prayer, and treat gently those under your care! Given the prophet-exclusive choice between living perpetually in this world or returning home to his Lord, he whispered softly while gazing heavenward: Rather, the Highest Companion (Bal ar-Rafiq al-A’la)! Thus returned the purest human soul ever created cleanly to its Creator.',
            storyPoints: [
                'His last earthly testament paired our relationship with Allah (prayer) directly with our treatment of vulnerable humans (workers, dependents, weak).',
                'Aishah remarked warmly that among Allah’s blessings to her was that his final breath rested between her chin and chest.',
                'Before departing, he cleansed his teeth gently with a fresh siwak gifted through Abdur-Rahman ibn Abi Bakr — honoring purity to his final minute.',
            ],
            lessons: [
                'Never claim love for the Prophet while neglecting daily prayer or mistreating vulnerable workers.',
                'Cleanliness, calm remembrance, and trust in Allah sweeten even life’s final transition.',
            ],
            reference: 'Sahih al-Bukhari 4449, 4451, 4463; Sunan Abi Dawud 5156',
        },
    ],
    'era-abubakr': [
        {
            id: 'ab-early-siddiq',
            year: '573–622 CE',
            title: 'Abu Bakr’s Early Life, Integrity & Earning the Title as-Siddiq',
            arabicLabel: 'أَبُو بَكْرٍ الصِّدِّيقُ قَبْلَ الْخِلَافَةِ',
            category: 'Heritage',
            kidsStory: 'Even before Islam, Abu Bakr was known as Makkah’s kindest, most honest friend — he hated idols and wine, loved helping poor families, and believed every single word of the Prophet right away without doubting even once!',
            adultDetail: 'Two years younger than the Prophet, Abdullah ibn Abi Quhafah (Abu Bakr) shared Makkah’s cleanest moral profile prior to revelation: refusing intoxicants completely, upholding kinship, mastering Arab genealogy, and building a prosperous cloth trade through spotless honesty. As the very first adult free man to embrace Islam instantly without asking a single miracle, he spent over 40,000 dirhams rescuing enslaved believers like Bilal, accompanied the Prophet inside Cave Thawr, financed Tabuk generously, and immediately affirmed al-Isra’ wal-Mi’raj — earning the timeless title as-Siddiq (The Steadfastly Truthful).',
            storyPoints: [
                'He famously brought five of the Ten Promised Paradise directly into Islam through warm, trustworthy friendship.',
                'He donated his entire household savings at Tabuk, answering the Prophet’s question What did you leave for your family? with: I left them Allah and His Messenger!',
                'His unmatched composure made him the natural anchor when the Prophet departed this earth.',
            ],
            lessons: [
                'Lifelong trustworthiness builds quiet moral authority stronger than loud speeches.',
                'Standing unconditionally beside truth defines sincere friendship.',
            ],
            reference: 'Sahih al-Bukhari 3661; Sunan Abi Dawud 1678',
        },
        {
            id: 'ab-inaugural-speech',
            year: '11 AH / 632 CE',
            title: 'The Inaugural Speech: “Obey Me As Long As I Obey Allah”',
            arabicLabel: 'خُطْبَةُ أَبِي بَكْرٍ بَعْدَ الْبَيْعَةِ',
            category: 'Governance',
            kidsStory: 'Right after becoming the very first Caliph, Abu Bakr humbly stood before everyone and said: I am not better than you! Help me when I do good, and fix me right away if I ever make a mistake!',
            adultDetail: 'Following consensus allegiance at Saqifah and public bay’ah inside Masjid an-Nabawi, Abu Bakr delivered one of the greatest democratic and moral constitutional addresses in human history: O people! I have been given authority over you, though I am not the best among you. If I do well, assist me; if I err, straighten me! Truthfulness is a sacred trust, and lying is treason. The weak among you is strong in my sight until I restore their rightful claim, and the strong among you is weak in my sight until I take the rightful claim from them! Obey me so long as I obey Allah and His Messenger; if I disobey them, you owe me zero obedience!',
            storyPoints: [
                'He rejected royal thrones, palaces, and personal immunity on day one of Islamic governance.',
                'He explicitly made public accountability and citizen correction a religious duty.',
                'His formula for weak and strong flipped corrupt power dynamics completely upside down.',
            ],
            lessons: [
                'Real authority invites honest correction rather than silencing dissent.',
                'A leader’s true job is defending the powerless against the powerful.',
            ],
            reference: 'Sirat Ibn Hisham; Tarikh at-Tabari',
        },
        {
            id: 'ab-yamamah-prophets',
            year: '11–12 AH / 632–633 CE',
            title: 'Confronting False Prophets & The Battle of Yamamah',
            arabicLabel: 'حُرُوبُ الرِّدَّةِ وَالْيَمَامَةِ',
            category: 'Battle',
            kidsStory: 'After the Prophet passed away, some greedy pretenders falsely claimed to be prophets and tried breaking apart the community. Brave Abu Bakr stood firm for truth and kept all of Arabia united in peace.',
            adultDetail: 'Within months of the Prophet’s passing, widespread tribal revolts (Ridda) erupted across Arabia — ranging from political refusal of Zakat to charismatic imposters like Musaylimah the Liar in Yamamah, Tulayhah, and al-Aswad al-Ansi. Deploying eleven disciplined corps under brilliant leaders including Khalid ibn al-Walid, Abu Bakr decisively preserved both the doctrinal purity of finality of prophethood and the unity of the state. The ferocious Battle of Yamamah witnessed over 700 memorized Huffaz of the Quran attain martyrdom — igniting the historic urgent project to gather the entire Quran securely between two covers.',
            storyPoints: [
                'Abu Bakr famously refused separating prayer from Zakat: By Allah, if they withhold even a young goat’s tether they gave the Prophet, I will defend the needy’s right!',
                'Forgiving repentant tribes swiftly after order returned healed civil divisions rapidly.',
                'Over 700 martyred Quran memorizers at Yamamah directly sparked the official written compilation of the Mushaf.',
            ],
            lessons: [
                'Never allow the core rights of the poor (Zakat) to be quietly erased.',
                'Firmness in crisis paired with swift mercy afterward preserves lasting unity.',
            ],
            reference: 'Sahih al-Bukhari 1399, 4986; Tarikh at-Tabari',
        },
        {
            id: 'ab-quran-compilation',
            year: '12 AH / 633 CE',
            title: 'Compiling the Quran: Zayd ibn Thabit’s Gold Standard',
            arabicLabel: 'جَمْعُ الْقُرْآنِ الْكَرِيمِ',
            category: 'Prophethood',
            kidsStory: 'Worried that precious Quran memorizers were passing away, Umar convinced Abu Bakr to collect every single written verse into one safe master book — checked carefully by two witnesses plus living memory!',
            adultDetail: 'Deeply alarmed after losing scores of Huffaz at Yamamah, Umar ibn al-Khattab urged Abu Bakr to compile all scattered parchments, palm stalks, leather strips, and shoulder-blades carrying Quranic verses into one unified bound master codex (Suhuf). Initially cautious not to invent something the Prophet had not ordered, Allah opened Abu Bakr’s heart to its immense wisdom. Summoning young, brilliant chief scribe Zayd ibn Thabit — who had witnessed the Prophet’s final double review with Jibril — Abu Bakr required strict dual verification for every single verse: both memorized oral mastery AND two independent written witnesses recorded in the Prophet’s presence! The completed master sheets remained safe with Abu Bakr, then Umar, then Hafsah (may Allah be pleased with them all).',
            storyPoints: [
                'Zayd remarked movingly that shifting an entire mountain would have felt lighter than the sacred trust of compiling Allah’s Book!',
                'Every verse required rigorous dual verification combining memory AND written evidence.',
                'Preserving those exact master sheets laid the unbroken foundation for Uthman’s global Mushaf distribution years later.',
            ],
            lessons: [
                'Preserve sacred knowledge with obsessive accuracy and rigorous verification.',
                'Wise leaders listen warmly to forward-thinking counsel from younger experts.',
            ],
            reference: 'Sahih al-Bukhari 4986, 4679',
        },
        {
            id: 'ab-levant-iraq',
            year: '12–13 AH / 633–634 CE',
            title: 'Opening Frontiers in Iraq & Syria with Fair Civic Protection',
            arabicLabel: 'فُتُوحُ الْعِرَاقِ وَالشَّامِ',
            category: 'Diplomacy',
            kidsStory: 'When neighboring empires threatened Arabia’s borders, Abu Bakr sent disciplined commanders like Abu Ubaydah and Khalid to defend peace and promise local farmers full safety for their homes, farms, and churches.',
            adultDetail: 'As northern Sasanian and Byzantine armies mobilized aggressively along Arab frontier communities, Abu Bakr organized coordinated defensive campaigns under seasoned generals: Abu Ubaydah ibn al-Jarrah, Amr ibn al-As, Yazid ibn Abi Sufyan, Shurahbil ibn Hasanah, and Khalid ibn al-Walid. Marching rapidly across the waterless desert track to reinforce Syria ahead of Yarmouk, Khalid’s tactical brilliance helped liberate oppressed border towns from crushing imperial taxes — honoring Abu Bakr’s strict orders that ordinary peasants, women, monks, and churches stay completely unharmed.',
            storyPoints: [
                'Local populations often welcomed the newcomers warmly because tax burdens dropped sharply and worship stayed free.',
                'Appointing humble, compassionate Abu Ubaydah alongside bold Khalid balanced military excellence with gentle diplomacy.',
                'Throughout his two short years, Abu Bakr transformed a fragile peninsular community into a stable, compassionate commonwealth.',
            ],
            lessons: [
                'Pair sharp strategic capability with gentle, principled moral leadership.',
                'Justice toward ordinary farmers and citizens wins peace deeper than force.',
            ],
            reference: 'Tarikh at-Tabari; Al-Bidayah wan-Nihayah',
        },
    ],
    'era-umar': [
        {
            id: 'um-inaugural-justice',
            year: '13 AH / 634 CE',
            title: 'Umar’s Inaugural Pledge & Fear of Accountability Before Allah',
            arabicLabel: 'خُطْبَةُ عُمَرَ وَالْعَدْلُ الْمُطْلَقُ',
            category: 'Governance',
            kidsStory: 'When Umar became Caliph, he raised his hands asking Allah to make him soft toward gentle people, brave against bullies, and fair to every single citizen — rich or poor!',
            adultDetail: 'Assuming leadership right after Abu Bakr’s gentle passing, Umar ibn al-Khattab openly acknowledged his fiery temperament and begged Allah aloud before the congregation: O Allah, I am stern, so soften me! I am weak, so strengthen me! I am cautious, so make me generous! Adopting the modest new title Amir al-Mu’minin (Commander of the Faithful) instead of piling up grander titles, he established zero-tolerance anti-nepotism laws, declaring that public property was like orphan’s wealth — untouched except strictly for dire necessity.',
            storyPoints: [
                'He famously warned citizens: By Allah, if I bend slightly off the straight path, straighten me! A simple Bedouin shouted: We will straighten you with our swords! Umar smiled thanking Allah!',
                'He prohibited governors from riding luxury steeds, wearing silk, sifting fine flour, or installing locked gates hiding them from ordinary citizens.',
                'He inventoried every governor’s personal wealth BEFORE appointment and confiscated unexplained excess gains upon retirement!',
            ],
            lessons: [
                'Self-awareness and inviting accountability keep powerful leaders grounded.',
                'Zero-tolerance asset transparency stops corruption before it starts.',
            ],
            reference: 'Tarikh at-Tabari; Sirat Umar ibn al-Khattab',
        },
        {
            id: 'um-qadisiyyah',
            year: '15 AH / 636 CE',
            title: 'Battle of al-Qadisiyyah & Rib’i ibn Amir’s Immortal Words',
            arabicLabel: 'الْقَادِسِيَّةُ وَكَلِمَةُ رِبْعِيِّ بْنِ عَامِرٍ',
            category: 'Battle',
            kidsStory: 'Before a huge battle with Persia, humble envoy Rib’i walked into the golden silk palace on a plain horse and explained peacefully: Allah sent us to free people from serving humans so they serve only the One God!',
            adultDetail: 'During the decisive Iraqi campaign of al-Qadisiyyah led by veteran Sa’d ibn Abi Waqqas, Persian General Rustam invited a Muslim envoy inside his dazzling silk-carpeted pavilion expecting to intimidate him. Entering calmly wearing a coarse wool cloak, humble companion Rib’i ibn Amir refused to bow, rested the tip of his worn spear lightly upon the gold cushion, and uttered words echoing across human history: Allah has sent us to bring whomever He wills out of the worship of servants into the worship of Allah alone; out of the narrowness of this world into its vast expanse; and out of the injustice of corrupt religions into the justice of Islam! Following four fierce days including the Night of Clamor (Laylat al-Harir), Qadisiyyah decisively broke Sasanian dominance over Iraq.',
            storyPoints: [
                'Rib’i’s unforgettable manifesto articulated liberation of the human soul from tyranny, never lust for gold or territory.',
                'When Sasanian royal treasures poured into Madinah afterward, Umar burst out weeping fearing luxury might corrupt future generations.',
                'Even defeated Persian citizens received fair agricultural rights and protection under Caliph Umar’s instructions.',
            ],
            lessons: [
                'Never get dazzled or intimidated by superficial glitter and palaces.',
                'True dignity stands calmly rooted in purpose, fairness, and simplicity.',
            ],
            reference: 'Tarikh at-Tabari; Al-Bidayah wan-Nihayah',
        },
        {
            id: 'um-yarmouk-homs',
            year: '15 AH / 636 CE',
            title: 'Yarmouk & Returning Every Coin of Jizyah to Homs',
            arabicLabel: 'الْيَرْمُوكُ وَرَدُّ الْجِزْيَةِ لِأَهْلِ حِمْصَ',
            category: 'Diplomacy',
            kidsStory: 'When Muslim armies had to leave the town of Homs before a giant battle, Commander Abu Ubaydah returned every single penny of tax money back to its Christian and Jewish townspeople saying: We could not protect you today, so take your money back!',
            adultDetail: 'Ahead of the monumental Battle of Yarmouk facing vast Byzantine forces, Muslim commander Abu Ubaydah ibn al-Jarrah ordered a tactical withdrawal from the newly sheltered city of Homs to consolidate defensive lines. Unwilling to keep tax revenue without fulfilling the contractual obligation of civic defense, he summoned every Christian and Jewish elder in Homs and refunded every single dirham of collected Jizyah tax right back to the treasury of the town! Stunned citizens wept aloud in disbelief, praying passionately: May Allah restore you over us — your rule and justice are dearer to us than the tyranny we endured before! Days later, victorious Muslims stood welcomed home with open gates.',
            storyPoints: [
                'Refunding taxes unconditionally during an active military emergency remains virtually unmatched in world history.',
                'It proved Jizyah functioned strictly as a contractual civic protection fee (mirroring Zakat for Muslims), never an unfair penalty.',
                'Justice turned former skeptics into loyal, grateful defenders of the state.',
            ],
            lessons: [
                'Never accept payment or trust without faithfully delivering the promised service.',
                'Extraordinary fairness wins hearts faster than any army.',
            ],
            reference: 'Kitab al-Kharaj (Abu Yusuf); Futuh al-Buldan (al-Baladhuri)',
        },
        {
            id: 'um-famine-plague',
            year: '18 AH / 639 CE',
            title: 'Year of Famine (Am ar-Ramadah) & The Plague of Emmaus',
            arabicLabel: 'عَامُ الرَّمَادَةِ وَطَاعُونُ عَمَوَاسَ',
            category: 'Trial',
            kidsStory: 'When a terrible drought turned the ground as gray as ash, Umar stopped eating butter and meat until every poor family had food again! When sickness struck Syria, he wisely stopped travelers from entering or leaving to keep everyone safe.',
            adultDetail: 'In 18 AH, a relentless drought scorched Arabia so severely winds blew gray ash-like dust — earning the name Am ar-Ramadah (Year of Ashes). Umar immediately suspended theft punishments against desperate starving families, summoned grain caravans from Egypt and Syria, cooked huge daily pots personally, and swore an iron vow never to taste butter, oil, or meat until the poorest child tasted them again. Simultaneously, when the devastating Plague of Emmaus struck Syria claiming noble companions including Abu Ubaydah and Mu’adh ibn Jabal, Umar applied the Prophet’s timeless quarantine directive — halting his own party from entering infected towns so the epidemic could be contained calmly.',
            storyPoints: [
                'Suspending theft penalties during extreme starvation reflected supreme Islamic legal mercy (maqasid ash-shari’ah).',
                'Recalling the prophetic quarantine Hadith prevented mass transmission into Arabia — centuries before modern germ theory!',
                'Egypt’s governor Amr ibn al-As dispatched grain fleets stretching from Cairo right down to Madinah’s port.',
            ],
            lessons: [
                'Real leaders tighten their own belts first whenever citizens face hardship.',
                'Science, caution, and prophetic guidance work harmoniously to protect human lives.',
            ],
            reference: 'Sahih al-Bukhari 5729; Tarikh at-Tabari',
        },
        {
            id: 'um-abu-musa-letter',
            year: '17 AH / 638 CE',
            title: 'Epistle to Judge Abu Musa — Classic Charter of Fair Courts',
            arabicLabel: 'رِسَالَةُ عُمَرَ فِي الْقَضَاءِ',
            category: 'Governance',
            kidsStory: 'Caliph Umar wrote a wise guide for judges teaching them to treat a shy poor person and a famous rich leader with the exact same smile, same seat, and same fair listening ear!',
            adultDetail: 'Umar’s famous judicial epistle to Judge Abu Musa al-Ash’ari laid down principles taught inside legal faculties globally: Treat all litigants equally in your gaze, your seating arrangement, and your tone of voice — lest a powerful man hope for favoritism or a weak person despair of justice! Burden of proof rests upon the claimant; oath rests upon the denier; reconciliation is welcome unless it makes the forbidden lawful. And crucially: Never hesitate to revisit yesterday’s ruling if sincere reflection guides you back to truth — for returning to truth is far nobler than persisting stubbornly in error!',
            storyPoints: [
                'Even subtle eye contact or seat height favoring a wealthy litigant is strictly forbidden.',
                'Admitting a mistake and correcting a past ruling elevates a judge’s honor rather than shaming it.',
                'Established independent salaried judgeships insulated from executive pressure.',
            ],
            lessons: [
                'Fairness shows up in tiny details: tone, eye contact, patience, and equal time.',
                'Have the courage to correct your own mistake the moment truth becomes clear.',
            ],
            reference: 'Al-Bayan wat-Tabyin; Sunan ad-Daraqutni',
        },
        {
            id: 'um-egypt-freedom',
            year: '20 AH / 641 CE',
            title: 'Opening Egypt & Famous Rebuke: “Since When Did You Enslave Free Humans?”',
            arabicLabel: 'مَتَى اسْتَعْبَدْتُمُ النَّاسَ',
            category: 'Diplomacy',
            kidsStory: 'When a governor’s proud son unfairly whipped an ordinary Egyptian boy after losing a horse race, Umar flew into righteous anger, handed the whip to the poor boy for justice, and asked: Since when do you enslave people born free by their mothers?',
            adultDetail: 'After Amr ibn al-As liberated Egypt from heavy Byzantine oppression and guaranteed full safety for Coptic churches, a famous incident crystallized Umar’s fearless egalitarianism. During a race in Egypt, Amr’s son lost to a young Coptic Christian competitor and arrogantly struck him shouting: How dare you beat the son of nobles! Refusing silence, the victim traveled weeks across the desert directly to Madinah to appeal to Caliph Umar. Summoning both Governor Amr and his son straight from Egypt to stand humbly before him, Umar handed the whip directly to the Coptic citizen declaring: Strike the son of the nobles as he struck you! Then turning to Egypt’s powerful governor, he thundered history’s immortal line: Since when have you enslaved people when their mothers bore them free?',
            storyPoints: [
                'A humble non-Muslim youth traveled across countries confident the Caliph would personally defend his dignity.',
                'Zero privilege protected a governor’s son from equal legal accountability.',
                'Umar’s famous quote predated modern universal human-rights declarations by more than thirteen centuries.',
            ],
            lessons: [
                'True equality defends minority citizens fiercely even against the families of rulers.',
                'Every human being enters this world born free with sacred, untouchable dignity.',
            ],
            reference: 'Tarikh al-Khulafa; Kanz al-Ummal',
        },
    ],
    'era-uthman': [
        {
            id: 'ut-dhun-nurayn',
            year: '576–624 CE',
            title: 'Dhun-Nurayn: Early Faith, Modesty & Marriages to Two Daughters',
            arabicLabel: 'ذُو النُّورَيْنِ وَحَيَاءُ عُثْمَانَ',
            category: 'Story',
            kidsStory: 'Uthman ibn Affan was so gentle, shy, and polite that the Prophet married two of his beloved daughters to him one after the other — earning him the shining nickname Possessor of Two Lights!',
            adultDetail: 'Born into the wealthy Umayyad clan of Quraysh, Uthman ibn Affan embraced Islam swiftly through Abu Bakr despite brutal punishment from his own uncle who bound him inside palm mats over choking smoke. Yet Uthman never wavered, leading the historic couple migration to Abyssinia with the Prophet’s daughter Ruqayyah. After Ruqayyah passed away during Badr, the Prophet honored Uthman again with his daughter Umm Kulthum — famously noting later that had he possessed a third daughter, he would have married her to Uthman too! The Prophet warmly observed Aishah once asking why he adjusted his cloak when Uthman entered: Should I not feel modesty before a man whom even the angels feel shy before?',
            storyPoints: [
                'Renowned across Makkah for impeccable manners, cleanliness, gentleness, and zero harshness.',
                'Sacrificed immense aristocratic comfort voluntarily to stand alongside persecuted believers.',
                'Known across all Muslim history forever as Dhun-Nurayn (Possessor of Two Lights).',
            ],
            lessons: [
                'Gentle modesty and refined manners elevate a wealthy person higher than arrogance ever could.',
                'True honor comes from character approved by Allah and His Messenger.',
            ],
            reference: 'Sahih Muslim 2401; Sahih al-Bukhari 3695',
        },
        {
            id: 'ut-shura-election',
            year: '24 AH / 644 CE',
            title: 'The Six-Man Shura Council & Transparent Public Consultation',
            arabicLabel: 'الشُّورَى وَبَيْعَةُ عُثْمَانَ',
            category: 'Governance',
            kidsStory: 'Before leaving this world, Umar asked six trusted friends to pick the next leader carefully. Abdur-Rahman ibn Awf walked door to door asking men, women, scholars, and merchants across Madinah before peacefully choosing gentle Uthman!',
            adultDetail: 'Demonstrating unprecedented constitutional fairness, Caliph Umar appointed a six-member Shura council — Uthman, Ali, Talhah, az-Zubayr, Sa’d ibn Abi Waqqas, and Abdur-Rahman ibn Awf — instructing them strictly to consult freely within three days. Abdur-Rahman ibn Awf voluntarily withdrew his own candidacy to act purely as honest arbiter. For three tireless days and nights, he polled every demographic of Madinah: scholars, soldiers, merchants, elders, and even women inside their homes — discovering wide consensus appreciating Uthman’s calm administrative continuity. Standing publicly beside the pulpit, Uthman swore allegiance to rule strictly by the Quran, Sunnah, and the upright path of Abu Bakr and Umar, with Ali joyfully offering the very first supporting pledge.',
            storyPoints: [
                'Polling ordinary citizens — including women — showcased remarkably inclusive civic consultation.',
                'Voluntarily stepping aside from power to mediate honestly modeled supreme public service.',
                'Peaceful transfer of leadership preserved stability across a vast multi-continental realm.',
            ],
            lessons: [
                'Listen broadly to every voice in a community before choosing shared leaders.',
                'Stepping back voluntarily to unify people often serves greater good than competing for title.',
            ],
            reference: 'Sahih al-Bukhari 3700, 7207',
        },
        {
            id: 'ut-first-navy',
            year: '27–31 AH / 647–652 CE',
            title: 'Building Islam’s First Naval Fleet & Global Civic Prosperity',
            arabicLabel: 'أَوَّلُ أُسْطُولٍ بَحْرِيٍّ وَرَخَاءُ عُثْمَانَ',
            category: 'Governance',
            kidsStory: 'During Uthman’s calm leadership, Muslims built their very first safe ships protecting coastal towns, expanded roads and schools, and life grew so comfortable and generous that every family had plenty of food and water!',
            adultDetail: 'Under Uthman’s twelve-year caliphate, the Islamic commonwealth reached its zenith of early economic prosperity stretching from Tunisia (North Africa) to Armenia and eastern Khurasan. Responding prudently to coastal raids threatening Levant and Egyptian harbors, Uthman authorized Mu’awiyah and Abdullah ibn Abi Sarh to construct Islam’s very first organized naval fleet — winning the pivotal defensive Battle of the Masts (Dhat as-Sawari) and securing peaceful Mediterranean trade. Meanwhile inside Arabia and Iraq, he doubled public stipends, built fresh canals, shaded pilgrim resting stations, expanded both al-Masjid al-Haram and Masjid an-Nabawi, and maintained transparent, booming markets.',
            storyPoints: [
                'He carefully ordered naval enlistment strictly voluntary — never forcing reluctant families onto open seas.',
                'Trade flourished across Africa, Levant, Persia, and Arabia simultaneously, drastically lifting ordinary living standards.',
                'He also instituted the extra second Adhan on Fridays inside crowded marketplaces so working citizens never missed Jumu’ah prayer!',
            ],
            lessons: [
                'Forward-looking infrastructure (roads, water, ports, education) blesses generations.',
                'Voluntary participation honors human choice while protecting communal safety.',
            ],
            reference: 'Sahih al-Bukhari 912; Tarikh at-Tabari',
        },
        {
            id: 'ut-fitnah-origins',
            year: '33–35 AH / 654–656 CE',
            title: 'Rising Rumors & Agitation — Uthman’s Gentle Self-Defense',
            arabicLabel: 'ظُهُورُ الْفِتْنَةِ وَالْإِشَاعَاتِ',
            category: 'Trial',
            kidsStory: 'Some troublemakers traveled between cities spreading unfair rumors and forged letters trying to make people angry at gentle Caliph Uthman. He stayed calm, explained every single fact honestly in public, and refused to hurt anyone unfairly.',
            adultDetail: 'Rapid geographic expansion brought thousands of new citizens unfamiliar with early companions’ sacrifices, creating fertile soil for coordinated misinformation and political agitation. Discontented factions forged fake letters carrying Uthman’s seal to spark riots across Egypt, Kufah, and Basrah. Rather than sending secret police to crush critics, Uthman invited delegates calmly inside Masjid an-Nabawi, addressed every accusation transparently point by point with open books — proving he drew zero salary from the state treasury and spent strictly from his own immense fortune — and forgave demonstrators repeatedly. His mercy, however, was sadly exploited by extremists who surrounded his home.',
            storyPoints: [
                'Forged correspondence and coordinated propaganda ignited the first major internal political crisis (Fitnah) in Islamic history.',
                'Uthman responded with open transparency and forgiveness, refusing authoritarian crackdowns.',
                'Companions learned forever the lethal danger of anonymous rumors dividing brother against brother.',
            ],
            lessons: [
                'Verify viral accusations and forged messages rigorously before taking sides.',
                'Never let outsiders or agitators turn disagreements among believers into violence.',
            ],
            reference: 'Tarikh at-Tabari; Al-Bidayah wan-Nihayah',
        },
        {
            id: 'ut-quran-legacy',
            year: '35 AH & Forever',
            title: 'Legacy of the Preserved Mushaf — One Book Uniting Billions',
            arabicLabel: 'خُلُودُ الْمُصْحَفِ الْعُثْمَانِيِّ',
            category: 'Prophethood',
            kidsStory: 'Even after Uthman passed away, his greatest gift lived on forever: every single Quran in Pakistan, Egypt, America, Indonesia, and Makkah today carries the exact same pure words he sent safely around the world!',
            adultDetail: 'When regional accents caused disputes among distant Muslim armies reciting differently, companion Hudhayfah ibn al-Yaman hurried back alarmed warning Uthman: Save this Ummah before they differ over the Book like nations before them! Drawing upon the exact master sheets compiled earlier by Abu Bakr and safeguarded by Hafsah, Uthman appointed Zayd ibn Thabit alongside three noble Quraysh scribes to produce flawless standardized master copies (al-Mushaf al-Uthmani), sending them with certified living teachers straight to Makkah, Syria, Kufah, Basrah, and keeping one in Madinah. Over fourteen centuries later, every single printed Quran across every continent matches word for word and letter for letter — securing Uthman an ocean of perpetual charity (sadaqah jariyah).',
            storyPoints: [
                'Master copies were ALWAYS dispatched alongside certified oral reciters — proving written text and living recitation safeguard each other.',
                'Ali ibn Abi Talib personally praised Uthman’s monumental step saying: Had I been in charge, I would have done the exact same thing!',
                'Billions of reciters today still earn Uthman ongoing reward every single Ramadan and every single dawn.',
            ],
            lessons: [
                'Investing in preserving authentic knowledge creates charity that outlives centuries.',
                'Unifying around the Word of Allah dissolves regional and cultural arrogance.',
            ],
            reference: 'Sahih al-Bukhari 4987; Tarikh at-Tabari',
        },
    ],
    'era-ali': [
        {
            id: 'al-childhood-faith',
            year: '600–622 CE',
            title: 'Ali’s Early Childhood in the Prophet’s Home & First Youth Believer',
            arabicLabel: 'عَلِيٌّ أَوَّلُ الْفِتْيَانِ إِسْلَامًا',
            category: 'Story',
            kidsStory: 'Raised right inside Prophet Muhammad’s loving home from little boyhood, Ali watched his cousin pray every day and happily became the very first young boy to believe in Allah alone — growing up brave, wise, and honest!',
            adultDetail: 'When severe drought struck Makkah before revelation, Prophet Muhammad compassionately took five-year-old Ali directly into his own household to ease Uncle Abu Talib’s burden — raising him personally beside loving Khadijah. Thus Ali never bowed even once to a single stone idol in his entire life (honored with Karramallahu Wajhahu — May Allah honor his face). At roughly age ten, walking in silently to witness the Prophet and Khadijah praying, bright Ali asked curiously what they did; hearing the invitation to worship the One unseen Creator, he paused thoughtfully for one night and joyfully took the Shahadah the next morning — growing up absorbing Quranic eloquence directly from the Prophet’s lips.',
            storyPoints: [
                'Having grown up directly inside the Prophet’s household gave Ali unparalleled intimacy with revelation’s warmth and everyday mercy.',
                'He famously slept wrapped in the Prophet’s green cloak on the perilous Night of Hijrah risking his own life cleanly.',
                'Returning every single trust deposited by hostile Makkans after the Prophet left showed extraordinary courage and honesty.',
            ],
            lessons: [
                'Mentoring a young child with warmth shapes a pillar of character for generations.',
                'Courage begins in doing the right thing even when you are young and afraid.',
            ],
            reference: 'Sirat Ibn Hisham; Musnad Ahmad',
        },
        {
            id: 'al-fatimah-family',
            year: '2–11 AH / 624–632 CE',
            title: 'Home of Light — Marriage to Fatimah & Raising Hasan and Husayn',
            arabicLabel: 'بَيْتُ عَلِيٍّ وَفَاطِمَةَ وَالْحَسَنَيْنِ',
            category: 'Story',
            kidsStory: 'Ali married the Prophet’s dearest daughter Fatimah with a simple wedding gift — a coat of armor! Together they lived simply, shared their last loaf of bread with hungry neighbors, and raised joyful Hasan and Husayn with boundless love.',
            adultDetail: 'In 2 AH, following the Prophet’s tender inquiry and Fatimah’s shy smile, Ali sold his trusty iron shield to fund the simplest, most blessed wedding in history. Their modest household knew zero luxury — Fatimah ground barley grain until her palms blistered, and Ali drew well water for neighbors to support them honestly. One blessed Ramadan, three consecutive nights in a row as they broke their fast, a poor beggar, an orphan, and a captive knocked quietly at their door; each night the family handed over their entire meal happily breaking fast on plain water — forever praised by Allah in Surah al-Insan (76:8–9): We feed you only for the Face of Allah — we seek from you neither reward nor thanks! Together they raised al-Hasan and al-Husayn, honored by the Prophet as Masters of the Youth of Paradise.',
            storyPoints: [
                'When Fatimah asked for a helper because her hands hurt from milling grain, the Prophet taught her the golden Tasbih Fatimah (33 SubhanAllah, 33 Alhamdulillah, 34 Allahu Akbar) as better than a servant!',
                'Their household proved joy and spiritual royalty require zero golden furniture.',
                'Surah al-Insan (76:8–9) immortalized feeding strangers purely for Allah without seeking applause.',
            ],
            lessons: [
                'Simple, loving homes filled with remembrance outshine empty mansions.',
                'Give charity expecting nothing back — not even a thank-you.',
            ],
            reference: 'Sahih al-Bukhari 3705, 5361; Surah al-Insan (76:8–9)',
        },
        {
            id: 'al-knowledge-judge',
            year: '11–35 AH',
            title: 'The Gate of Knowledge — Chief Jurist & Advisor to Three Caliphs',
            arabicLabel: 'عَلِيٌّ بَابُ الْعِلْمِ وَأَقْضَى الصَّحَابَةِ',
            category: 'Prophethood',
            kidsStory: 'Whenever a tricky puzzle or court problem came up, Abu Bakr, Umar, and Uthman all smiled and called wise Ali! Caliph Umar even used to pray: O Allah, never leave me in a tough problem without Abul-Hasan beside me!',
            adultDetail: 'Beyond unmatched bravery in battle, Ali ibn Abi Talib shone as one of the sharpest legal minds and deepest spiritual sages of the Sahabah. The Prophet himself prayed while appointing him judge to Yemen: O Allah, guide his heart and steady his tongue! Throughout the reigns of Abu Bakr, Umar, and Uthman, Ali served consistently as supreme constitutional and legal counselor — solving intricate inheritance formulas instantly, preventing unfair punishments through sharp compassion, and authoring timeless aphorisms on humility, ethics, and wisdom.',
            storyPoints: [
                'Umar exclaimed repeatedly: Had it not been for Ali, Umar would have perished! — acknowledging his brilliant legal rescues.',
                'He famously warned students: Knowledge is better than wealth — knowledge guards you, while you must guard wealth!',
                'He always combined razor-sharp intellect with deep humility and poetic eloquence.',
            ],
            lessons: [
                'Seeking wisdom, fairness, and clarity of speech elevates an entire generation.',
                'Great leaders happily credit wise friends who keep them on the right track.',
            ],
            reference: 'Sahih al-Bukhari 4351; Sunan Ibn Majah 118; Al-Mustadrak',
        },
        {
            id: 'al-unity-trials',
            year: '35–38 AH / 656–658 CE',
            title: 'Trials of Camel & Siffin — Reluctant Defense of Unity',
            arabicLabel: 'مَوْقِعَةُ الْجَمَلِ وَصِفِّينَ',
            category: 'Trial',
            kidsStory: 'After Uthman passed away, sad misunderstandings caused painful arguments among good Muslims. Ali wept with sorrow, tried every peaceful way to make friends again, and always reminded his army never to harm a wounded person or chase anyone leaving!',
            adultDetail: 'Ascending to the caliphate amidst the explosive turmoil following Uthman’s tragic martyrdom, Caliph Ali inherited an empire fractured by grief, rumor, and competing demands for instant retribution versus immediate stability. Reluctantly confronting the painful internal clashes of the Camel (36 AH) and Siffin (37 AH), Ali wept bitterly burying fallen rivals on both sides, commanded absolute chivalry — forbidding chasing retreating brothers, looting belongings, harming families, or cutting water access — and prayed openly for reconciliation across the entire Ummah. These heartbreaking chapters taught generations why guarding unity and verifying rumor matter more than pride.',
            storyPoints: [
                'Right before the Camel clash erupted, Ali and senior companions came within hours of signing a complete peace accord until extremists sabotaged the night.',
                'He prayed the funeral prayer warmly over opponents alongside allies, reminding everyone they remained Muslim brothers.',
                'Strict humanitarian rules protected women, property, and wounded souls even amidst tragic internal strife.',
            ],
            lessons: [
                'Protect unity ruthlessly before disagreements harden into painful conflict.',
                'Never dehumanize someone who disagrees with you — even in your toughest test.',
            ],
            reference: 'Tarikh at-Tabari; Al-Bidayah wan-Nihayah',
        },
        {
            id: 'al-arabic-grammar',
            year: '36–40 AH / 656–661 CE',
            title: 'Safeguarding the Quran: Birth of Arabic Grammar (Nahw)',
            arabicLabel: 'تَأْسِيسُ عِلْمِ النَّحْوِ وَأَبُو الْأَسْوَدِ',
            category: 'Governance',
            kidsStory: 'When many new non-Arab families began learning the Quran and accidentally mixed up vowel sounds, Caliph Ali thoughtfully wrote out the very first grammar rules so every child in the world could read Arabic accurately!',
            adultDetail: 'As thousands of Persian, Roman, and Berber communities entered Islam across rapidly growing cities like Kufah and Basrah, Caliph Ali noticed occasional vowel slips creeping into everyday recitation of Quranic Arabic. Concerned that misread grammar changes divine meaning, he drafted a concise foundational framework outlining the three parts of speech — noun (ism), verb (fi’l), and particle (harf) — handing it directly to brilliant scholar Abu al-Aswad ad-Du’ali with the gentle directive: Unhu hadha an-nahw — Follow this path! Thus was born Arabic Grammar (Ilm an-Nahw), pioneering the vowel dots and diacritics that empower billions of non-Arab believers across Pakistan, Indonesia, Africa, and the West to recite the Quran flawlessly today!',
            storyPoints: [
                'The entire science of Arabic grammar derives its name (Nahw) directly from Ali’s famous phrase Follow this path!',
                'His proactive foresight safeguarded Quranic meaning for future global non-Arab generations.',
                'Ali simultaneously nurtured calligraphy, logical philosophy, rhetoric, and ethical poetry inside Kufah.',
            ],
            lessons: [
                'Education protects truth across centuries better than anger ever could.',
                'Solve language and learning barriers kindly so every newcomer feels at home with the Quran.',
            ],
            reference: 'Al-Kamil (Ibn al-Athir); Classical Arabic Linguistic Heritage',
        },
        {
            id: 'al-ramadan-martyrdom',
            year: '19–21 Ramadan 40 AH / 661 CE',
            title: 'Ramadan Martyrdom, Mercy to His Attacker & Immortal Will',
            arabicLabel: 'اسْتِشْهَادُ عَلِيٍّ رَضِيَ اللَّهُ عَنْهُ',
            category: 'Passing',
            kidsStory: 'One calm Ramadan dawn while walking happily to lead Fajr prayer, Caliph Ali was attacked. Even while hurt, he told his sons gently to share cool milk with the prisoner and never harm anyone else unfairly — dying with Allah’s Name on his lips!',
            adultDetail: 'In the peaceful dawn of the 19th of Ramadan 40 AH, waking citizens gently saying As-Salah, as-Salah! while entering Kufah’s mosque, Caliph Ali was struck with a poisoned blade by Kharijite extremist Abdur-Rahman ibn Muljam. Even as life ebbed swiftly away, Ali demonstrated dazzling mercy and fairness: he ordered his weeping sons Hasan and Husayn strictly to feed and treat the captive humanely, forbidding torture or collective retaliation against innocent family members! Dictating his immortal final will advising fear of Allah, kindness toward orphans, standing beside the oppressed, holding firm to the Quran, and guarding the daily prayer, he breathed his last on the 21st of Ramadan — forever crowned among the Four Rightly Guided Caliphs.',
            storyPoints: [
                'His famous cry upon being struck was Fuztu wa Rabbil-Ka’bah — By the Lord of the Ka’bah, I have succeeded!',
                'He forbade collective punishment strictly: One blow for one blow if justice requires it — zero cruelty and zero vengeance against innocents!',
                'His last testament to Hasan and Husayn urged them forever: Be an enemy to the oppressor and a helper to the oppressed!',
            ],
            lessons: [
                'True strength reveals itself in mercy and restraint even toward the one who hurt you.',
                'Live your entire life so you can face Allah smiling, knowing you stood by the oppressed.',
            ],
            reference: 'Tarikh at-Tabari; Nahj al-Balaghah (Will 47); Al-Bidayah wan-Nihayah',
        },
    ],
    'era-ghazwat-treaties': [
        {
            id: 'gt-abwa-buwat',
            year: '2 AH / 623 CE',
            title: 'Early Deterrence Patrols: al-Abwa, Buwat & First Non-Violence Pacts',
            arabicLabel: 'سَرَايَا وَغَزَوَاتُ مَا قَبْلَ بَدْرٍ',
            category: 'Diplomacy',
            kidsStory: 'Before any big battle happened, the Prophet walked out peacefully signing friendly treaties with desert tribes around Madinah so everyone would stay safe and protect one another!',
            adultDetail: 'Long before the Battle of Badr, facing relentless threats from Quraysh who had seized Muslim homes and openly plotted invasion, the Prophet organized cautious defensive reconnaissance patrols (Waddan/al-Abwa, Buwat, al-Ushayrah) totaling zero battles and zero casualties. Instead, each patrol forged written peace and mutual non-aggression treaties with neighboring coastal tribes such as Banu Damrah and Banu Mudlij — establishing strategic buffer security around Madinah and sending Makkah a clear signal that the fleeing refugees were now a dignified, coordinated sovereign community.',
            storyPoints: [
                'Every early expedition ended completely peacefully with zero blood spilled.',
                'Written covenants secured trade corridors and guaranteed neutrality with surrounding non-Muslim tribes.',
                'Proved diplomacy and vigilance always precede defense.',
            ],
            lessons: [
                'Build calm friendships with neighbors before crises arise.',
                'Peaceful strength deters aggression far better than reckless conflict.',
            ],
            reference: 'Sirat Ibn Hisham; Sahih al-Bukhari',
        },
        {
            id: 'gt-sawiq-karkarah',
            year: '2–3 AH / 624 CE',
            title: 'Ghazwah as-Sawiq — Defending Madinah’s Farmers Calmly',
            arabicLabel: 'غَزْوَةُ السَّوِيقِ',
            category: 'Battle',
            kidsStory: 'Still angry after losing at Badr, Abu Sufyan sneaked near Madinah at night burning date palms and hurting two peaceful farmers. When the Prophet marched out to protect them, Abu Sufyan ran away so fast he dropped all his bags of barley flour!',
            adultDetail: 'Humiliated after Badr, Abu Sufyan vowed not to wash until raiding Madinah. Slipping quietly to the outskirts with 200 riders under darkness, he raided an outlying farm killing two innocent laborers and torching date-palm groves before swiftly retreating. Immediately marching out to deter attacks against unprotected citizens, the Prophet pursued the raiders — who panicked and hurled heavy sacks of roasted barley meal (sawiq) along the sand to lighten their camels and escape faster, giving the patrol its humorous name Ghazwah as-Sawiq.',
            storyPoints: [
                'Demonstrated Madinah’s instant commitment to protecting even two humble outlying farmers.',
                'Strict Muslim discipline forbade destroying crops or harming innocent civilians even in retaliation.',
                'Panicking raiders threw heavy sacks of roasted barley meal (sawiq) into the sand to lighten fleeing camels.',
                'Deterred future nighttime guerrilla raids against Madinah’s peaceful outer orchards for months.',
            ],
            lessons: [
                'A community’s strength shows in how quickly it defends its humblest workers.',
                'Cowardly raids against crops and civilians collapse swiftly before firm courage.',
            ],
            reference: 'Sirat Ibn Hisham; Al-Bidayah wan-Nihayah',
        },
        {
            id: 'gt-fadak-treaty',
            year: '7 AH / 628 CE',
            title: 'Treaty of Fadak & Fair Share-Cropping Agreements',
            arabicLabel: 'صُلْحُ فَدَكَ وَالْأَمَانُ',
            category: 'Diplomacy',
            kidsStory: 'Seeing how fairly the Prophet treated farmers at Khaybar, the peaceful town of Fadak sent friendly messengers offering half their orchard harvest to live safely under Madinah’s protection — with zero fighting!',
            adultDetail: 'Witnessing the Prophet’s astonishing fairness allowing Khaybar’s Jewish farmers to continue working their ancestral orchards peacefully rather than being expelled, the neighboring oasis town of Fadak proactively sent envoys offering a peaceful treaty. Accepting joyfully without dispatching a single soldier, the Prophet guaranteed complete protection of lives, property, and freedom of worship under a balanced 50% share-cropping covenant — allocating the state’s portion strictly to feeding poor travelers, orphans, and stranded wayfarers (ibn as-sabil).',
            storyPoints: [
                'Fadak fell purely through diplomatic reputation for justice — zero swords drawn.',
                'Revenues funded social welfare for travelers and orphans rather than personal royal palaces.',
                'Fair agricultural covenants kept local communities prosperous and harmonious.',
            ],
            lessons: [
                'A reputation for honest fairness opens doors without fighting.',
                'Shared wealth belongs in service of travelers, orphans, and struggling families.',
            ],
            reference: 'Sahih al-Bukhari 3094; Sunan Abi Dawud 2967',
        },
        {
            id: 'gt-letters-hudaybiyyah-peace',
            year: '6–10 AH',
            title: 'Charter of Rights, Prisoner Mercy & Universal Rules of Peace',
            arabicLabel: 'مَبَادِئُ السِّلْمِ وَالْأَمَانِ النَّبَوِيِّ',
            category: 'Diplomacy',
            kidsStory: 'Whenever an expedition ended, the Prophet taught the same golden rules of mercy: never hurt children, women, or farmers; free prisoners kindly; plant trees even on hard days; and always pick peace first!',
            adultDetail: 'Stepping back across all ten years of Ghazwat and treaties reveals an astonishing ethical revolution compared to ancient warfare. While Roman, Persian, and medieval armies routinely razed cities and massacred civilians, the Prophet laid down immutable binding laws: absolute prohibition of killing women, children, elders, peasants, or peaceful monks; forbidding mutilation, torture, poisoning wells, or burning fruit orchards; honoring safe-passage pledges even if given by the humblest citizen; returning ransom prisoners after literacy service (teaching ten Muslim children to read at Badr!); and accepting peace the very moment an opponent inclined toward peace (Surah al-Anfal 8:61).',
            storyPoints: [
                'Badr prisoners could earn complete freedom by teaching ten children literacy — proving education outranked gold!',
                'Surah al-Anfal (8:61) sets an eternal rule: If they incline to peace, then incline to it also and place your trust in Allah!',
                'Across the entire decade of Arabia’s transformation, peaceful diplomacy always remained the Prophet’s first, preferred, and final goal.',
            ],
            lessons: [
                'Judge any civilization not by its victories, but by how mercifully it treats the vulnerable and defeated.',
                'Peace anchored in justice and literacy builds the most enduring legacy on earth.',
            ],
            reference: 'Sahih Muslim 1731; Surah al-Anfal (8:61); Sunan Abi Dawud 2669',
        },
    ],
};

export const DEEP_PART2_URDU: Record<string, ExpandedSeerahSubUrdu> = {
    'pp-ramadan-review': {
        title: 'آخری رمضان میں دو مرتبہ دورہ قرآن اور بیس دن کا اعتکاف',
        detail: 'ہر رمضان میں حضرت جبریل علیہ السلام ایک مرتبہ قرآن مجید کا دورہ فرماتے تھے مگر دسویں ہجری کے آخری رمضان میں دو مرتبہ مکمل قرآن کریم کا دورہ فرمایا گیا اور آپ نے بیس دن کا مسنون اعتکاف کیا۔ آپ نے راز داری سے حضرت فاطمہ کو فرمایا کہ میرا گمان ہے اب میرا وقت قریب آ چکا ہے۔',
        storyPoints: [
            'دو مرتبہ مکمل دورے نے ہر آیت اور سورت کی ترتیب کو مکمل طور پر محفوظ فرما دیا۔',
            'بیس دن کا اعتکاف اس بات کا درس تھا کہ اللہ سے ملاقات کی تیاری سکون اور عبادت سے ہوتی ہے۔',
            'یہ محبت بھرا اشارہ سب سے پہلے اپنی پیاری بیٹی فاطمہ کے ساتھ بانٹا۔',
        ],
        lessons: [
            'زندگی کے ہر مرحلے میں قرآن مجید کو اپنا سب سے قریبی ساتھی بنا لو۔',
            'عبادت اور روحانی تیاری آخرت کے خوف کو محبت اور شوق میں بدل دیتی ہے۔',
        ],
    },
    'pp-baqi-uhud-visit': {
        title: 'جنت البقیع اور شہداء احد کو آخری الوداع',
        detail: 'مرض الوفات سے قبل ایک رات آپ جنت البقیع تشریف لے گئے اور مرحوم صحابہ کے لیے دعا فرمائی، پھر کوہ احد جا کر شہداء احد کے لیے دوبارہ دعائے مغفرت کی۔ آپ نے امت کو نصیحت فرمائی کہ مجھے تم پر بت پرستی کا خوف نہیں بلکہ مجھے ڈر ہے کہ کہیں تم دنیا کی لالچ میں ایک دوسرے سے مقابلہ نہ کرنے لگو۔',
        storyPoints: [
            'آپ کی سب سے بڑی فکر بیرونی دشمن نہیں بلکہ دنیا کی ہوس اور باہمی حسد تھا۔',
            'آپ نے خوشخبری سنائی کہ میں تم سے پہلے حوض کوثر پر تمہارا انتظار کروں گا۔',
            'زندوں اور مرحومین دونوں کو دعا اور احترام سے الوداع کہا۔',
        ],
        lessons: [
            'اپنی رات کی خاموش دعاؤں میں رخصت ہو جانے والے پیاروں کو ہمیشہ یاد رکھو۔',
            'دنیا کی ہوس اور بے جا دوڑ سے اپنے دل کی حفاظت کرو۔',
        ],
    },
    'pp-abu-bakr-imam': {
        title: 'حضرت ابو بکر صدیق رضی اللہ عنہ کو امامت کا حکم',
        detail: 'جب شدید بخار کی وجہ سے کھڑے ہونا مشکل ہو گیا تو آپ نے تین مرتبہ واضح حکم فرمایا کہ ابو بکر لوگوں کو نماز پڑھائیں۔ حضرت ابو بکر نے آپ کی حیات مبارکہ میں سترہ نمازیں پڑھائیں جس نے امت کو پرسکون اور باوقار قیادت کی منتقلی کے لیے تیار کر دیا۔',
        storyPoints: [
            'سترہ نمازوں کی امامت نے نازک وقت میں حضرت ابو بکر کے وقار کو مضبوط رکھا۔',
            'طبیعت ہلکی ہونے پر آپ خود بھی حضرت ابو بکر کے پہلو میں بیٹھ کر نماز میں شریک ہوئے۔',
            'تمام صحابہ نے بعد میں اس نبوی حکمت کو دل سے تسلیم کیا۔',
        ],
        lessons: [
            'سچی دوستی زندگی کی مشکل ترین گھڑی میں اعتماد کی صورت میں سامنے آتی ہے۔',
            'کمزوری یا غم کے وقت بھی جماعت کی نماز کو کبھی نہیں چھوڑنا چاہیے۔',
        ],
    },
    'pp-final-smile': {
        title: 'آخری فجر کے وقت پردہ اٹھا کر مسکراہٹ مبارک',
        detail: 'بارہ ربیع الاول پیر کی فجر میں جب صحابہ سیدھی صفوں میں نماز ادا کر رہے تھے تو آپ نے حجرہ عائشہ کا پردہ اٹھا کر باہر جھانکا۔ آپ کا چہرہ قرآن کے روشن صفحے کی طرح چمک رہا تھا۔ امت کو توحید پر متحد دیکھ کر ایک بے مثال خوشی بھری مسکراہٹ لبوں پر پھیل گئی اور ہاتھ سے اشارہ کر کے نماز مکمل کرنے کی تاکید فرمائی۔',
        storyPoints: [
            'حضرت انس نے فرمایا پوری زندگی مسجد میں اس سے خوبصورت منظر کبھی نہیں دیکھا گیا۔',
            'آپ کی آخری نگاہ امت کی متحد اور صاف ستھری صفوں پر پڑی۔',
            'یہ مسکراہٹ اس اطمینان کا اعلان تھی کہ پیغام کامیابی سے دلوں میں اتر چکا ہے۔',
        ],
        lessons: [
            'فجر کی نماز میں محبت اور اتحاد کے ساتھ کھڑا ہونا سیرت کی زندہ تصویر ہے۔',
            'کاش ہماری آخری مسکراہٹ بھی پیاروں کو اللہ کی بندگی میں دیکھ کر آئے۔',
        ],
    },
    'pp-final-counsel': {
        title: 'آخری وصیتیں: نماز، کمزوروں سے حسن سلوک اور رفیق اعلی',
        detail: 'آخری سانسوں میں آپ نے ٹھنڈے پانی میں انگلیاں بھگو کر چہرہ مبارک تر فرمایا اور بار بار یہی نصیحت کرتے رہے: نماز کی حفاظت کرو، نماز کی حفاظت کرو اور اپنے ماتحتوں اور کمزوروں کے ساتھ نرمی سے پیش آؤ۔ پھر آسمان کی طرف دیکھ کر فرمایا: یا اللہ، اب سب سے بلند ساتھی کی رفاقت عطا فرما۔',
        storyPoints: [
            'آخری پیغام میں اللہ کا حق یعنی نماز اور بندوں کا حق یعنی کمزوروں سے نرمی ساتھ بیان فرمائے۔',
            'آخری وقت میں بھی مسواک کر کے پاکیزگی اور طہارت کا اہتمام فرمایا۔',
            'حضرت عائشہ کے مطابق آپ کا سر مبارک نہایت سکون کے ساتھ ان کے سینے پر تھا۔',
        ],
        lessons: [
            'نماز اور ماتحتوں سے حسن سلوک کے بغیر محبت رسول کا دعوی نامکمل رہتا ہے۔',
            'پاکیزگی، ذکر اور رب پر کامل بھروسا آخری سفر کو آسان بنا دیتے ہیں۔',
        ],
    },
    'ab-early-siddiq': {
        title: 'حضرت ابو بکر کی ابتدائی پاکیزگی اور لقب صدیق',
        detail: 'اسلام سے قبل بھی حضرت ابو بکر صدیق نے کبھی شراب یا بت پرستی کے قریب قدم نہیں رکھا۔ بالغ مردوں میں سب سے پہلے بغیر ایک لمحہ رکے ایمان لائے، چالیس ہزار درہم غریب غلاموں کی آزادی پر خرچ کیے اور واقعہ معراج کی فوری تصدیق پر صدیق کا لازوال لقب حاصل فرمایا۔',
        storyPoints: [
            'آپ کی دعوت سے عشرہ مبشرہ کے پانچ عظیم صحابہ ایمان کی روشنی میں داخل ہوئے۔',
            'تبوک میں گھر کا تمام سامان پیش کر کے فرمایا میں ان کے لیے اللہ اور اس کا رسول چھوڑ آیا ہوں۔',
            'اسی بے مثال ثابت قدمی نے انہیں امت کا پہلا خلیفہ بنایا۔',
        ],
        lessons: [
            'عمر بھر کی سچائی شور شرابے سے بڑھ کر خاموش وقار پیدا کرتی ہے۔',
            'سچا دوست ہر آزمائش میں بے لوث ساتھ دیتا ہے۔',
        ],
    },
    'ab-inaugural-speech': {
        title: 'خطبہ خلافت: اگر میں غلطی کروں تو مجھے سیدھا کر دو',
        detail: 'پہلے خلیفہ بنتے ہی حضرت ابو بکر نے فرمایا لوگو میں تم سے بہتر نہیں ہوں، اگر اچھا کام کروں تو مدد کرو اور اگر غلطی کروں تو میری اصلاح کرو۔ میرے نزدیک کمزور شخص اس وقت تک طاقتور ہے جب تک اسے اس کا حق نہ دلا دوں اور طاقتور کمزور ہے جب تک اس سے حق وصول نہ کر لوں۔ جب تک اللہ اور اس کے رسول کی اطاعت کروں میرا ساتھ دو۔',
        storyPoints: [
            'اقتدار کے پہلے دن ہی شاہی تکبر اور خصوصی تحفظ کو مسترد کر دیا۔',
            'عوام کو کھل کر احتساب اور اصلاح کی ذمہ داری سونپی۔',
            'انصاف میں کمزور کو ترجیح دے کر عدل کا عالمی معیار قائم کیا۔',
        ],
        lessons: [
            'سچا قائد تنقید دبانے کے بجائے دیانت دار اصلاح کا خیر مقدم کرتا ہے۔',
            'حکمرانی کا اصل مقصد مظلوم کی حفاظت اور ظالم سے حساب لینا ہے۔',
        ],
    },
    'ab-yamamah-prophets': {
        title: 'فتنہ ارتداد، جھوٹے مدعیان نبوت اور جنگ یمامہ',
        detail: 'وصال نبوی کے بعد بعض قبائل نے زکوۃ سے انکار کیا اور مسیلمہ کذاب جیسے جھوٹے نبی اٹھے۔ حضرت ابو بکر نے جرات کے ساتھ فرمایا اگر انہوں نے ایک رسی بھی روکی تو میں غریبوں کا حق دلا کر رہوں گا۔ جنگ یمامہ میں سات سو سے زائد حفاظ قرآن کی شہادت نے قرآن کریم کو ایک جلد میں جمع کرنے کی راہ کھولی۔',
        storyPoints: [
            'نماز اور زکوۃ کو الگ کرنے کے فتنہ کو سختی سے ختم فرمایا۔',
            'بغاوت تھمنے پر توبہ کرنے والے قبائل کو فوراً معاف کر کے اتحاد بحال رکھا۔',
            'یمامہ کے حفاظ کی شہادت تدوین قرآن کا براہ راست سبب بنی۔',
        ],
        lessons: [
            'غریبوں کے قانونی حق یعنی زکوۃ پر کبھی سمجھوتہ نہیں کرنا چاہیے۔',
            'آزمائش میں ثابت قدمی اور بعد میں معافی دیرپا امن قائم کرتی ہے۔',
        ],
    },
    'ab-quran-compilation': {
        title: 'تدوین قرآن اور حضرت زید بن ثابت کا سنہری معیار',
        detail: 'حضرت عمر کے بروقت مشورے پر حضرت ابو بکر نے نوجوان ماہر کاتب حضرت زید بن ثابت کو تمام آیات یکجا کرنے کی ذمہ داری دی۔ ہر آیت کے لیے حافظے کے ساتھ دو تحریری گواہوں کی سخت شرط رکھی گئی اور مکمل صحیفے نہایت حفاظت کے ساتھ محفوظ کیے گئے۔',
        storyPoints: [
            'حضرت زید نے فرمایا میرے لیے ایک پہاڑ کھسکانا قرآن جمع کرنے کے بوجھ سے آسان تھا۔',
            'دہرے ثبوت کے سخت علمی اصول نے ہر شک و شبہ کا دروازہ بند کر دیا۔',
            'یہی محفوظ صحیفے بعد ازاں مصحف عثمانی کی بنیاد بنے۔',
        ],
        lessons: [
            'مقدس علم کی حفاظت میں انتہائی احتیاط اور دیانت دار تحقیق لازم ہے۔',
            'بزرگ رہنماؤں کو قابل نوجوان ماہرین کے مشورے کا دل سے احترام کرنا چاہیے۔',
        ],
    },
    'ab-levant-iraq': {
        title: 'عراق اور شام کی سرحدوں پر عدل اور امن کا نظام',
        detail: 'جب بیرونی سلطنتوں نے سرحدوں کو خطرے میں ڈالا تو حضرت ابو بکر نے حضرت ابو عبیدہ اور حضرت خالد بن ولید جیسے قائدین کو بھیجا اور سخت حکم دیا کہ عام کسانوں، عورتوں، راہبوں اور عبادت گاہوں کو ہرگز نقصان نہ پہنچایا جائے۔ عدل اور کم ٹیکس کی بدولت مقامی شہریوں نے خود دل سے ان کا استقبال کیا۔',
        storyPoints: [
            'مقامی آبادی کو بھاری شاہی ٹیکسوں اور جبر سے نجات ملی۔',
            'نرم دل ابو عبیدہ اور نڈر خالد کی جوڑی نے حکمت اور وقار کا توازن قائم رکھا۔',
            'محض دو برس میں ایک مستحکم اور ہمدرد اسلامی ریاست کھڑی ہو گئی۔',
        ],
        lessons: [
            'جنگی مہارت کے ساتھ رحم دل اور بااصول قیادت کا ہونا ناگزیر ہے۔',
            'عام شہریوں سے انصاف طاقت سے بڑھ کر دلوں کو فتح کرتا ہے۔',
        ],
    },
    'um-inaugural-justice': {
        title: 'حضرت عمر کا خطبہ اور اللہ کے سامنے جواب دہی کا خوف',
        detail: 'خلافت سنبھالتے ہی حضرت عمر نے عاجزی سے دعا مانگی کہ یا اللہ میں سخت مزاج ہوں مجھے نرم کر دے، کمزور ہوں مجھے قوت دے۔ آپ نے گورنروں کے لیے سخت احتساب نافذ کیا کہ نہ ریشمی کپڑے پہنیں، نہ بند دروازوں کے پیچھے چھپیں اور عہدہ سنبھالنے سے پہلے تمام ذاتی اثاثے ظاہر کریں۔',
        storyPoints: [
            'ایک شہری نے کہا اگر آپ ٹیڑھے چلیں گے تو ہم تلوار سے سیدھا کر دیں گے، اس پر عمر نے اللہ کا شکر ادا کیا۔',
            'گورنروں کے غیر واضح اضافی مال کی فوری جانچ پڑتال اور واپسی کا نظام قائم کیا۔',
            'شاہانہ القاب کے بجائے امیر المومنین کا سادہ لقب اختیار فرمایا۔',
        ],
        lessons: [
            'اپنی کمزوری کا اعتراف اور احتساب کی دعوت بڑے قائد کو عاجز رکھتی ہے۔',
            'شفاف اثاثوں کا نظام بدعنوانی کو جڑ سے ختم کر دیتا ہے۔',
        ],
    },
    'um-qadisiyyah': {
        title: 'جنگ قادسیہ اور حضرت ربعی بن عامر کے سنہری الفاظ',
        detail: 'فارس کے عظیم دربار میں سادہ کپڑوں میں داخل ہو کر حضرت ربعی بن عامر نے تاریخی پیغام سنایا: اللہ نے ہمیں اس لیے بھیجا ہے کہ لوگوں کو انسانوں کی غلامی سے نکال کر ایک اللہ کی بندگی، دنیا کی تنگی سے اس کی وسعت اور جھوٹے نظاموں کے ظلم سے اسلام کے عدل کی طرف لے آئیں۔',
        storyPoints: [
            'حضرت ربعی کا جواب ثابت کرتا ہے کہ اصل مقصد سونا چاندی نہیں بلکہ انسانی روح کی آزادی تھا۔',
            'فتح کے خزانے دیکھ کر حضرت عمر رو پڑے کہ کہیں یہ آسائش امت کو کمزور نہ کر دے۔',
            'مقامی فارسی شہریوں کو زرعی تحفظ اور مکمل انصاف دیا گیا۔',
        ],
        lessons: [
            'دنیا کی ظاہری چمک دمک سے کبھی مرعوب نہیں ہونا چاہیے۔',
            'سچا وقار سادگی، حق گوئی اور صاف مقصد میں ہوتا ہے۔',
        ],
    },
    'um-yarmouk-homs': {
        title: 'یرموک اور اہل حمص کو پورا ٹیکس واپس لوٹانا',
        detail: 'جنگ یرموک سے قبل جب حفاظتی حکمت عملی کے تحت شہر حمص چھوڑنا پڑا تو حضرت ابو عبیدہ نے عیسائی اور یہودی شہریوں کو جمع کیا اور وصول کیا گیا تمام جزیہ ٹیکس ایک ایک درہم واپس کر دیا کہ آج ہم آپ کی حفاظت نہیں کر سکتے۔ شہری حیرت سے رو پڑے اور دعا دی کہ اللہ آپ کو ہی واپس لوٹا دے۔',
        storyPoints: [
            'جنگ کے درمیان پورا ٹیکس واپس لوٹانے کی مثال تاریخ انسانی میں نایاب ہے۔',
            'اس واقعے نے ثابت کیا کہ جزیہ محض حفاظت اور شہری سہولتوں کا معاہدہ تھا۔',
            'عدل نے مخالف شہریوں کو بھی دل سے وفادار بنا دیا۔',
        ],
        lessons: [
            'وعدہ پورا کیے بغیر کسی کی رقم یا اعتماد رکھنا دیانت کے خلاف ہے۔',
            'بے مثال انصاف ہر دل کو بغیر دباؤ کے جیت لیتا ہے۔',
        ],
    },
    'um-famine-plague': {
        title: 'عام الرمادہ کا قحط اور طاعون عمواس میں احتیاط',
        detail: 'اٹھارہ ہجری کے شدید قحط میں جب زمین راکھ جیسی خشک ہو گئی تو حضرت عمر نے خود گوشت اور گھی چھوڑ دیا اور بھوکے لوگوں کے لیے چوری کی سزا معطل کر کے مصر و شام سے اناج منگوایا۔ اسی سال شام میں طاعون پھیلنے پر نبی کریم کے حکم کے مطابق قرنطینہ نافذ کیا تاکہ وبا مزید نہ پھیلے۔',
        storyPoints: [
            'شدید بھوک میں چوری کی حد معطل کرنا اسلامی فقہ کی گہری رحمت کا اظہار ہے۔',
            'قرنطینہ کے نبوی اصول نے ہزاروں معصوم جانیں محفوظ بنائیں۔',
            'خود بھوکا رہ کر عوام کے برتن بھرنا سچی قیادت کی پہچان ہے۔',
        ],
        lessons: [
            'بحران کے وقت قائد کو سب سے پہلے خود آسائشیں ترک کرنی چاہئیں۔',
            'سائنس، احتیاط اور نبوی ہدایات مل کر انسانی زندگی کی حفاظت کرتی ہیں۔',
        ],
    },
    'um-abu-musa-letter': {
        title: 'قاضی ابو موسی اشعری کے نام عدل اور عدالتی آداب کا خط',
        detail: 'حضرت عمر نے قاضی کے لیے اصول مقرر کیے کہ امیر و غریب سب کو برابر نشست، برابر نگاہ اور برابر توجہ دو تاکہ طاقتور سفارش کی امید نہ رکھے اور کمزور انصاف سے مایوس نہ ہو۔ اور اگر کل کے فیصلے میں غلطی کا احساس ہو جائے تو حق کی طرف پلٹ آنا ضد پر قائم رہنے سے کہیں بہتر ہے۔',
        storyPoints: [
            'لہجے یا نگاہ کی معمولی طرف داری بھی عدالت میں ممنوع قرار پائی۔',
            'غلطی تسلیم کر کے اصلاح کرنا قاضی کے وقار کو اور بلند کرتا ہے۔',
            'آزاد اور خود مختار عدالتیں قائم کر کے عدل کو مضبوط کیا گیا۔',
        ],
        lessons: [
            'انصاف چھوٹی چیزوں سے ظاہر ہوتا ہے: لہجہ، نگاہ اور برابر وقت۔',
            'سچائی واضح ہونے پر اپنی غلطی مان لینا اعلی ظرفی ہے۔',
        ],
    },
    'um-egypt-freedom': {
        title: 'مصر کا عدل اور تاریخی سوال: لوگوں کو کب سے غلام بنایا',
        detail: 'جب مصر کے گورنر کے بیٹے نے گھڑ دوڑ ہارنے پر ایک عام قبطی لڑکے کو کوڑا مارا تو حضرت عمر نے دونوں کو مدینہ طلب کیا، مظلوم کو خود کوڑا تھمایا اور گورنر سے فرمایا: تم نے لوگوں کو کب سے غلام بنا لیا ہے حالانکہ ان کی ماؤں نے انہیں آزاد جنا تھا۔',
        storyPoints: [
            'ایک عام غیر مسلم نوجوان کو پورا یقین تھا کہ مدینہ میں اس کا حق ضرور ملے گا۔',
            'کسی بڑے عہدیدار کے بیٹے کو بھی قانون سے کوئی استثنی حاصل نہیں تھا۔',
            'یہ جملہ انسانی حقوق کے عالمی چارٹر سے تیرہ صدی قبل بلند ہوا۔',
        ],
        lessons: [
            'سچی برابری ہر اقلیت کے حقوق طاقتوروں کے سامنے کھڑے ہو کر بچاتی ہے۔',
            'ہر انسان پیدائشی طور پر آزاد اور قابل احترام ہے۔',
        ],
    },
    'ut-dhun-nurayn': {
        title: 'ذوالنورین — ابتدائی ایمان، حیا اور دو صاحبزادیوں سے نکاح',
        detail: 'حضرت عثمان غنی رضی اللہ عنہ نہایت شائستہ، باحیا اور سخی انسان تھے۔ نبی کریم نے اپنی دو پیاری صاحبزادیوں حضرت رقیہ اور ان کے بعد حضرت ام کلثوم کا نکاح آپ سے فرمایا جس کی وجہ سے آپ ذوالنورین کہلائے۔ آپ کے بارے میں فرمایا گیا کہ فرشتے بھی عثمان سے حیا کرتے ہیں۔',
        storyPoints: [
            'ابتدائی مظالم کے باوجود حضرت عثمان اپنے ایمان پر چٹان کی طرح قائم رہے۔',
            'پہلی ہجرت حبشہ میں اپنی اہلیہ رقیہ کے ساتھ قربانی پیش فرمائی۔',
            'ان کی نرمی اور وقار نے پوری امت میں ان کی عزت کو دوگنا کر دیا۔',
        ],
        lessons: [
            'دولت اور طاقت میں عاجزی اور حیا انسان کو فرشتوں کا محبوب بنا دیتی ہے۔',
            'اصل شرف کردار اور اللہ کے رسول کی رضا سے حاصل ہوتا ہے۔',
        ],
    },
    'ut-shura-election': {
        title: 'چھ رکنی شوری اور شفاف عوامی مشاورت',
        detail: 'حضرت عمر کی وصیت کے مطابق چھ جلیل القدر صحابہ کی شوری بنی۔ حضرت عبد الرحمن بن عوف نے اپنا حق چھوڑ کر تین دن تک مدینہ کے مردوں، عورتوں، تاجروں اور علماء سے رائے معلوم کی اور عوامی اکثریت کے ساتھ حضرت عثمان کے ہاتھ پر بیعت کی، جن کی سب سے پہلے حضرت علی نے تائید فرمائی۔',
        storyPoints: [
            'عام شہریوں اور خواتین تک کی رائے شامل کرنا جمہوری مشاورت کی سنہری مثال تھی۔',
            'ذاتی مفاد چھوڑ کر امت کے اتحاد کے لیے ثالث بننا بڑا اخلاق تھا۔',
            'اقتدار کی پرامن منتقلی نے پورے اسلامی ملک کو محفوظ رکھا۔',
        ],
        lessons: [
            'اجتماعی فیصلوں میں سبھی طبقوں کی رائے کا احترام کرو۔',
            'کبھی امت کے اتحاد کے لیے پیچھے ہٹ جانا آگے بڑھنے سے بہتر ہوتا ہے۔',
        ],
    },
    'ut-first-navy': {
        title: 'پہلا اسلامی بحری بیڑہ اور معاشی خوشحالی',
        detail: 'حضرت عثمان کے بارہ سالہ پرامن دور میں اسلامی ریاست تیونس سے خراسان تک پھیل گئی۔ ساحلی شہروں کی حفاظت کے لیے پہلا بحری بیڑہ تیار کیا گیا، نہریں، سڑکیں اور مسافرخانے بنائے گئے اور ہر شہری کے وظیفے میں اضافہ ہوا۔ جمعہ کے روز بازاروں کی بھیڑ کی سہولت کے لیے دوسری اذان بھی آپ نے رائج فرمائی۔',
        storyPoints: [
            'بحری سفر میں شرکت کو بالکل رضاکارانہ رکھا گیا اور کسی کو مجبور نہیں کیا گیا۔',
            'تجارت اور زراعت کی ترقی سے عام گھروں میں خوشحالی عام ہو گئی۔',
            'مسجد نبوی اور مسجد حرام دونوں کی شاندار توسیع کی گئی۔',
        ],
        lessons: [
            'پانی، سڑک اور تعلیم جیسے منصوبے صدیوں تک لوگوں کو نفع پہنچاتے ہیں۔',
            'حکمرانی کا حسن شہریوں کی خوشحالی اور سہولت میں نظر آتا ہے۔',
        ],
    },
    'ut-fitnah-origins': {
        title: 'افواہوں اور جعلی خطوط سے اٹھنے والا فتنہ',
        detail: 'تیز پھیلاؤ کے دور میں شرپسندوں نے جعلی خطوط اور جھوٹی افواہوں کے ذریعے شہروں میں بے چینی پھیلائی۔ حضرت عثمان نے طاقت استعمال کرنے کے بجائے مسجد میں کھل کر ہر اعتراض کا شفاف جواب دیا، ثابت کیا کہ وہ بیت المال سے ایک سکہ بھی نہیں لیتے اور معترضین کو بار بار معاف فرمایا۔',
        storyPoints: [
            'جھوٹے پروپیگنڈے اور جعلی خطوط نے تاریخ کی پہلی داخلی آزمائش کو ہوا دی۔',
            'حضرت عثمان نے جبر کے بجائے کھلی وضاحت اور درگزر کا راستہ اپنایا۔',
            'یہ واقعہ ہمیشہ کے لیے سکھاتا ہے کہ بلا تحقیق افواہیں قوموں کو توڑ دیتی ہیں۔',
        ],
        lessons: [
            'کسی بھی بڑے الزام کو ماننے سے پہلے سخت تحقیق لازم ہے۔',
            'باہمی اختلاف کو کبھی شرپسندوں کے ہاتھوں خونریزی میں نہ بدلنے دو۔',
        ],
    },
    'ut-quran-legacy': {
        title: 'مصحف عثمانی کی لازوال میراث — پوری امت کے لیے ایک کتاب',
        detail: 'مختلف لہجوں کے اختلاف کے خدشے پر حضرت عثمان نے حضرت ابو بکر کے محفوظ صحیفوں کی بنیاد پر معیاری مصاحف تیار کروائے اور ماہر قاریوں کے ہمراہ مکہ، شام، کوفہ اور بصرہ بھجوا دیے۔ آج دنیا کے ہر کونے میں ایک ہی حرف بہ حرف محفوظ قرآن کریم حضرت عثمان کی ہمیشہ جاری رہنے والی نیکی ہے۔',
        storyPoints: [
            'ہر لکھے ہوئے مصحف کے ساتھ ایک سند یافتہ معلم بھی روانہ کیا گیا۔',
            'حضرت علی نے فرمایا اگر میں خلیفہ ہوتا تو یہی کام انجام دیتا۔',
            'آج اربوں قاریوں کی تلاوت کا ثواب حضرت عثمان کے نامہ اعمال میں جاری ہے۔',
        ],
        lessons: [
            'صحیح علم کو محفوظ کرنا ایسا صدقہ جاریہ ہے جو صدیوں تک زندہ رہتا ہے۔',
            'کتاب اللہ کے گرد اتحاد ہر لسانی و علاقائی تفرقے کو مٹا دیتا ہے۔',
        ],
    },
    'al-childhood-faith': {
        title: 'نبوی گھرانے میں پرورش اور بچوں میں سب سے پہلے ایمان',
        detail: 'پانچ برس کی عمر سے نبی کریم صلی اللہ علیہ وسلم نے حضرت علی کو اپنے گھر میں رکھ کر پرورش فرمائی اس لیے آپ نے پوری زندگی کبھی کسی بت کے آگے سر نہیں جھکایا۔ دس سال کی عمر میں بچوں میں سب سے پہلے ایمان لائے اور شب ہجرت بستر نبوی پر سو کر تمام امانتیں واپس کیں۔',
        storyPoints: [
            'براہ راست نبوی تربیت نے آپ کے دل کو حکمت اور رحمت کا سرچشمہ بنا دیا۔',
            'ہجرت کی رات اپنی جان کی پروا کیے بغیر سبز چادر اوڑھ کر لیٹے رہے۔',
            'دشمنوں کی رکھی ہوئی ہر امانت اگلی صبح ایمان داری سے لوٹائی۔',
        ],
        lessons: [
            'کم سنی کی اچھی صحبت اور تربیت انسان کو عمر بھر کے لیے مضبوط بنا دیتی ہے۔',
            'سچی بہادری خطرناک وقت میں حق کا ساتھ دینے سے ظاہر ہوتی ہے۔',
        ],
    },
    'al-fatimah-family': {
        title: 'سیدنا علی اور سیدہ فاطمہ کا سادہ گھر اور ایثار کی مثال',
        detail: 'نبی کریم کی پیاری بیٹی فاطمہ کے ساتھ نہایت سادگی سے نکاح ہوا۔ وہ دونوں چکی پیستے اور پانی بھرتے مگر خوش رہتے۔ ایک رمضان میں مسلسل تین روز افطار کا پورا کھانا یتیم، مسکین اور قیدی کو کھلا کر خود پانی سے روزہ کھولا — جس پر سورہ دہر کی آیات نازل ہوئیں اور حسن و حسین جیسے جنت کے سردار پروان چڑھے۔',
        storyPoints: [
            'تھکن کی شکایت پر نبی کریم نے انہیں تسبیح فاطمہ کا انمول تحفہ عطا فرمایا۔',
            'ان کے سادہ گھر نے سکھایا کہ خوشی قیمتی فرنیچر میں نہیں بلکہ محبت اور صبر میں ہے۔',
            'سورہ دہر میں صرف اللہ کی رضا کے لیے کھانا کھلانے کی ابدی تعریف فرمائی گئی۔',
        ],
        lessons: [
            'ذکر اور محبت سے آباد سادہ گھر خالی محلوں سے کہیں بہتر ہوتا ہے۔',
            'نیکی کرتے وقت بدلے یا شکریے کی توقع نہ رکھو۔',
        ],
    },
    'al-knowledge-judge': {
        title: 'باب علم — تین خلفاء کے سب سے بڑے قانونی مشیر',
        detail: 'جرات کے ساتھ ساتھ حضرت علی علم و حکمت اور عدل کے سمندر تھے۔ حضرت ابو بکر، حضرت عمر اور حضرت عثمان مشکل ترین قانونی فیصلوں میں حضرت علی سے مشورہ فرماتے تھے۔ حضرت عمر فرمایا کرتے اگر علی نہ ہوتے تو عمر مشکل میں پڑ جاتا۔ آپ کا قول تھا: علم مال سے بہتر ہے، علم تمہاری حفاظت کرتا ہے اور مال کی تمہیں کرنی پڑتی ہے۔',
        storyPoints: [
            'یمن جاتے وقت نبی کریم نے دعا کی کہ یا اللہ ان کے دل کو ہدایت اور زبان کو ثابت قدمی عطا فرما۔',
            'وراثت اور انصاف کے پیچیدہ مسائل لمحوں میں حکمت کے ساتھ حل فرما دیتے۔',
            'آپ کی نصیحتیں آج بھی عربی ادب اور اخلاقیات کا قیمتی سرمایہ ہیں۔',
        ],
        lessons: [
            'علم اور دانائی پوری نسل کو روشن کر دیتی ہے۔',
            'باصلاحیت اور مخلص دوستوں کا مشورہ بڑے قائدین کو صحیح راہ پر رکھتا ہے۔',
        ],
    },
    'al-unity-trials': {
        title: 'جمل اور صفین کی آزمائش — امت کے اتحاد کی تڑپ',
        detail: 'حضرت عثمان کی شہادت کے بعد پھیلنے والی بدگمانیوں اور فتنوں نے سخت اندرونی آزمائش پیدا کی۔ حضرت علی دونوں طرف گرنے والوں پر روتے تھے اور اپنے لشکر کو سخت حکم دیتے کہ پیٹھ پھیرنے والے کا پیچھا نہ کرو، زخمی پر وار نہ کرو، مال نہ لوٹو اور کسی گھر کی حرمت پامال نہ کرو۔',
        storyPoints: [
            'شرپسندوں کی رات کی سازش نہ ہوتی تو صلح چند گھنٹوں کے اندر مکمل ہونے والی تھی۔',
            'آپ نے مخالفین کی نماز جنازہ بھی محبت کے ساتھ ادا کی۔',
            'مشکل ترین داخلی حالات میں بھی اخلاقی اور انسانی حدیں قائم رکھیں۔',
        ],
        lessons: [
            'اختلاف کو نفرت اور خونریزی میں بدلنے سے پہلے ہی محبت سے ختم کر دو۔',
            'مخالفین کا انسانی وقار اور عزت ہر حالت میں محفوظ رہنی چاہیے۔',
        ],
    },
    'al-arabic-grammar': {
        title: 'عربی گرامر (علم النحو) کی بنیاد اور قرآن کی خدمت',
        detail: 'جب نئے غیر عرب مسلمان قرآن پڑھتے ہوئے اعراب کی غلطیاں کرنے لگے تو حضرت علی نے اسم، فعل اور حرف کے بنیادی قواعد لکھ کر ابو الاسود الدؤلی کو دیے اور فرمایا اس راستے پر چلو۔ اسی جملے سے علم نحو کا آغاز ہوا جس نے آج پوری دنیا کے کروڑوں غیر عرب مسلمانوں کے لیے قرآن پڑھنا آسان کر دیا۔',
        storyPoints: [
            'علم نحو کا نام ہی حضرت علی کے تاریخی مشورے سے ماخوذ ہے۔',
            'اس بروقت قدم نے غیر عرب قوموں میں قرآن کا صحیح مفہوم محفوظ رکھا۔',
            'کوفہ اور بصرہ اس دور میں علم و ادب کے عظیم مرکز بن گئے۔',
        ],
        lessons: [
            'غصے کے بجائے تعلیم اور سہولت سے حقیقت کی حفاظت صدیوں تک قائم رہتی ہے۔',
            'نئے سیکھنے والوں کے لیے زبان کی مشکلیں نرمی سے آسان کر دینی چاہئیں۔',
        ],
    },
    'al-ramadan-martyrdom': {
        title: 'رمضان چالیس ہجری میں شہادت اور حملہ آور کے لیے رحمت',
        detail: 'انیس رمضان کی فجر میں نماز کے لیے آواز دیتے ہوئے ایک خارجی حملہ آور نے آپ پر زہریلی تلوار سے وار کیا۔ اس حال میں بھی آپ نے بیٹوں حسن و حسین کو سخت وصیت فرمائی کہ قیدی کو ٹھنڈا دودھ پلایا جائے، کسی معصوم رشتہ دار کو نہ ستایا جائے اور ہمیشہ ظالم کے دشمن اور مظلوم کے مددگار بن کر رہو۔',
        storyPoints: [
            'ضرب لگتے ہی زبان سے نکلا: رب کعبہ کی قسم میں کامیاب ہو گیا۔',
            'اجتماعی انتقام کی سختی سے ممانعت فرمائی اور صرف قانونی انصاف کی حدود مقرر کیں۔',
            'آخری وصیت میں تقوی، یتیموں کی خدمت، نماز اور قرآن پر مضبوطی سے قائم رہنے کا حکم دیا۔',
        ],
        lessons: [
            'اصل بہادری اس وقت نظر آتی ہے جب انسان زخمی ہو کر بھی رحم اور عدل نہ چھوڑے۔',
            'ایسی زندگی گزارو کہ آخری سانس میں رب کی ملاقات کا اطمینان ہو۔',
        ],
    },
    'gt-abwa-buwat': {
        title: 'بدر سے قبل کی حفاظتی گشتیں اور امن معاہدے',
        detail: 'جنگ بدر سے قبل مدینہ کے گرد و نواح کے غیر مسلم قبائل کے ساتھ متعدد پرامن دورے اور تحریری معاہدے کیے گئے جن میں ایک قطرہ خون بھی نہیں بہا اور تمام علاقے میں پرامن تحفظ قائم ہو گیا۔',
        storyPoints: [
            'ابتدائی تمام حفاظتی مہمات مکمل طور پر پرامن معاہدوں پر اختتام پذیر ہوئیں۔',
            'بنو ضمرہ اور بنو مدلج سمیت کئی قبائل سے باقاعدہ دوستی کے معاہدے ہوئے۔',
            'یہ حکمت عملی ثابت کرتی ہے کہ دفاع سے پہلے ہمیشہ سفارت کاری کو ترجیح دی گئی۔',
        ],
        lessons: [
            'مصیبت آنے سے پہلے پڑوسیوں کے ساتھ امن اور اعتماد کے رشتے مضبوط کرو۔',
            'پرسکون عزم بغیر لڑے بڑی جارحیت کو روک دیتا ہے۔',
        ],
    },
    'gt-sawiq-karkarah': {
        title: 'غزوہ سویق — مدینہ کے عام کسانوں کی حفاظت',
        detail: 'جنگ بدر کی شکست کے بعد ابو سفیان نے رات کو چپکے سے مدینہ کے باہر کھجوروں کے باغات جلا کر دو مزدوروں کو شہید کیا۔ نبی کریم فوراً حفاظت کے لیے نکلے تو ابو سفیان اس قدر گھبرا کر بھاگا کہ راستے میں ستو کے تھیلے پھینکتا گیا۔',
        storyPoints: [
            'اس اقدام نے ثابت کیا کہ ریاست اپنے دو عام مزدوروں کی حفاظت کے لیے بھی فوراً کھڑی ہوتی ہے۔',
            'اسلامی فوج کو جوابی کارروائی میں بھی باغات یا معصوم شہریوں کو نقصان پہنچانے کی اجازت نہ تھی۔',
            'بھاگتے ہوئے حملہ آوروں نے بوجھ ہلکا کرنے کے لیے ستو کے تھیلے ریت میں پھینک دیے اسی لیے غزوہ سویق کہلایا۔',
            'اس فوری اور پرامن تعاقب نے مہینوں تک مدینہ کے بیرونی باغات کو رات کے حملوں سے محفوظ رکھا۔',
        ],
        lessons: [
            'کسی بھی قوم کی عظمت اس کے عام اور کمزور مزدوروں کی حفاظت سے ناپی جاتی ہے۔',
            'بزدلانہ حملے حق اور ہمت کے سامنے جلدی پسپا ہو جاتے ہیں۔',
        ],
    },
    'gt-fadak-treaty': {
        title: 'صلح فدک اور منصفانہ زراعتی معاہدہ',
        detail: 'خیبر کے کسانوں کے ساتھ نبی کریم کے شاندار انصاف کو دیکھ کر فدک کی بستی نے خود آگے بڑھ کر بغیر کسی لڑائی کے امن معاہدہ کر لیا۔ انہیں مکمل تحفظ اور مذہبی آزادی ملی اور ریاستی حصہ غریب مسافروں اور یتیموں پر خرچ ہوتا رہا۔',
        storyPoints: [
            'فدک میں ایک بھی تلوار نہیں اٹھی بلکہ صرف انصاف کی شہرت سے صلح مکمل ہوئی۔',
            'آدھی آمدنی مسافروں اور بے سہارا یتیموں کی فلاح کے لیے وقف رکھی گئی۔',
            'مقامی کسانوں کو اپنی آبائی زمینوں پر امن کے ساتھ کام کرنے کا مکمل حق برقرار رہا۔',
            'یہ معاہدہ ثابت کرتا ہے کہ معاشی انصاف اور مذہبی آزادی دلوں کو آسانی سے متحد کر دیتے ہیں۔',
        ],
        lessons: [
            'سچائی اور انصاف کی شہرت لڑائی کے بغیر بھی دل اور راستے کھول دیتی ہے۔',
            'اجتماعی وسائل کی اصل جگہ یتیموں اور مسافروں کی خدمت ہے۔',
        ],
    },
    'gt-letters-hudaybiyyah-peace': {
        title: 'جنگی اخلاقیات، قیدیوں پر رحمت اور امن کے عالمگیر اصول',
        detail: 'تمام غزوات اور معاہدوں کا خلاصہ یہ ہے کہ نبی کریم نے تاریخ میں پہلی بار واضح اصول نافذ کیے: عورتوں، بچوں، بوڑھوں، کسانوں اور راہبوں کو کبھی نقصان مت پہنچاؤ، درخت مت کاٹو، قیدیوں کے ساتھ نرمی برتو اور اگر دشمن امن کی طرف جھکے تو فوراً امن قبول کر لو۔ بدر کے قیدیوں کی رہائی کے لیے دس بچوں کو پڑھانا سکھانے کی شرط علم کی عظمت کی لازوال مثال ہے۔',
        storyPoints: [
            'بدر کے قیدیوں سے دس بچوں کو پڑھنا سکھانے کا فدیہ ثابت کرتا ہے کہ علم دولت سے بڑا ہے۔',
            'سورہ انفال کا اصول ہے: اگر وہ صلح کی طرف مائل ہوں تو تم بھی صلح کی طرف مائل ہو جاؤ۔',
            'پوری دہائی میں امن اور سفارت کاری ہمیشہ پہلی اور آخری ترجیح رہی۔',
        ],
        lessons: [
            'کسی بھی تہذیب کی اصل جانچ اس کے طاقت کے وقت رحم اور انصاف سے ہوتی ہے۔',
            'علم اور انصاف پر مبنی امن ہی دنیا میں سب سے پائیدار ہوتا ہے۔',
        ],
    },
};
