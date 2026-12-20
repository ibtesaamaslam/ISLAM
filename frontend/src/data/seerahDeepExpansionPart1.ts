import type { SeerahSubHeading } from './seerahExpandedData';
import type { ExpandedSeerahSubUrdu } from './seerahMakkahExpansion';

/**
 * PART 1: Ultra-detailed chronological story-box expansions for:
 * - era-pre-prophethood (+5 new boxes -> 13 total)
 * - era-birth-youth (+5 new boxes -> 14 total)
 * - era-madinah-battles (+5 new boxes -> 18 total)
 */
export const DEEP_PART1_SUBHEADINGS: Record<string, SeerahSubHeading[]> = {
    'era-pre-prophethood': [
        {
            id: 'pre-adam-bakkah',
            year: 'Ancient Heritage',
            title: 'The Sacred Origins of Makkah — First Sanctuary on Earth',
            arabicLabel: 'أَوَّلُ بَيْتٍ وُضِعَ لِلنَّاسِ',
            category: 'Heritage',
            kidsStory: 'Long before any city stood on earth, Allah chose the peaceful valley of Makkah to be the very first house built for remembering Him alone — a safe, blessed home open to every single family in the world.',
            adultDetail: 'The Quran establishes Makkah’s cosmic antiquity in Surah Ali Imran (3:96): Indeed, the first House established for mankind was that at Bakkah — blessed and a guidance for the worlds. Located in a rugged valley surrounded by dark volcanic hills, its foundations were laid for pure monotheism since the earliest human era, long before Ibrahim (peace be upon him) raised its stone walls anew. That sacred designation meant Makkah was never merely a regional marketplace; it was appointed as the spiritual axis of human history — protected by divine sanctity (haram) where even cutting green trees or hunting harmless birds was forbidden.',
            storyPoints: [
                'Surah Ali Imran (3:96) calls Makkah by its ancient name Bakkah, symbolizing a sacred place where crowds gather in humble devotion.',
                'The sanctuary is demarcated by physical boundary markers (hudud al-haram) honored continuously for millennia.',
                'Within the Haram, violence, hunting, and uprooting natural trees are strictly prohibited to reflect universal peace.',
                'Prophet Ibrahim (peace be upon him) later uncovered and elevated these very ancient foundations upon Allah’s direct command.',
            ],
            lessons: [
                'Every true house of worship serves as a sanctuary of peace and guidance for all humanity.',
                'Respecting sacred spaces extends even to protecting living trees and creatures around them.',
            ],
            reference: 'Surah Ali Imran (3:96); Sahih al-Bukhari 1587',
        },
        {
            id: 'pre-jurhum-khuzaah',
            year: '~1800 BCE – 400 CE',
            title: 'Jurhum, Khuza’ah & How Idol Worship Entered Arabia',
            arabicLabel: 'جُرْهُمُ وَخُزَاعَةُ وَأَصْلُ الْأَصْنَامِ',
            category: 'Heritage',
            kidsStory: 'For many generations after Prophet Ibrahim, the people of Makkah prayed only to One God. Sadly, one traveler named Amr ibn Luhayy brought a carved statue from Syria, and little by little people forgot to pray directly to Allah until the Final Prophet came back to remind them!',
            adultDetail: 'Following the era of Ismail (peace be upon him), his maternal in-laws of the Yemeni Jurhum tribe became Makkah’s honored custodians for centuries, upholding pure Abrahamic monotheism (hanifiyyah). Eventually, corruption and arrogance crept into Jurhum’s leadership, leading to their expulsion by the Khuza’ah tribe — right after Jurhum buried Zamzam beneath the sand. A century later, Khuza’ah chieftain Amr ibn Luhayy traveled northward to Syria, admired stone statues locals prayed to for rain, and brought the idol Hubal back to stand beside the Ka’bah. Gradually, travelers carried pebbles from Makkah as souvenirs and began venerating stones alongside idols like al-Lat, al-Uzza, and Manat — plunging Arabia into centuries of spiritual forgetfulness while leaving faint traces of Ibrahim’s rituals (Hajj, Tawaf, sacrifice) buried underneath superstition.',
            storyPoints: [
                'Ismail married a noble woman from Jurhum, blending pure Abrahamic faith with eloquent Classical Arabic.',
                'When Jurhum dishonored the sanctuary by taking pilgrim gifts greedily, Allah removed their custodianship.',
                'Amr ibn Luhayy was specifically condemned in authentic Hadith for being the first to alter the pure monotheism of Ismail.',
                'By 600 CE, roughly 360 idols stood ringing the sacred courtyard of the Ka’bah — yet faithful seekers (hunafa) like Waraqah and Zayd ibn Amr still rejected idols privately.',
            ],
            lessons: [
                'Small compromises in pure belief quietly grow into major darkness across generations.',
                'Even in eras of widespread confusion, Allah preserves sincere hearts seeking pure truth.',
            ],
            reference: 'Sahih al-Bukhari 3521, 4623; Sirat Ibn Hisham',
        },
        {
            id: 'pre-hanifs-seekers',
            year: '~550–609 CE',
            title: 'The Hunafa — Quiet Seekers Who Rejected Idols Before Islam',
            arabicLabel: 'الْحُنَفَاءُ قَبْلَ الْإِسْلَامِ',
            category: 'Heritage',
            kidsStory: 'Even when everyone around them bowed to stone statues, a few brave, thoughtful people like Zayd ibn Amr and Waraqah refused! They stood by the Ka’bah asking Allah to show them the true way of Prophet Ibrahim.',
            adultDetail: 'Makkah before prophethood was not entirely devoid of spiritual longing. A small circle of upright truth-seekers known as the Hunafa (pure monotheists following the legacy of Ibrahim) — including Waraqah ibn Nawfal, Zayd ibn Amr ibn Nufayl, Ubaydullah ibn Jahsh, and Uthman ibn al-Huwayrith — walked out of an annual idol feast whispering to one another: Our people stand upon nothing! Since when could a carved stone hear our prayers or protect us? Zayd ibn Amr leaned his back against the Ka’bah wall crying loudly: O Allah, if I knew which way of worship You loved best, I would worship You in it! He rescued newborn baby girls destined for burial alive (wa’d) and foretold the imminent arrival of a prophet from Makkah.',
            storyPoints: [
                'Zayd ibn Amr personally paid to rescue baby girls from cruel pre-Islamic burial customs, raising them safely at his own expense.',
                'Waraqah ibn Nawfal mastered Hebrew and Gospel manuscripts, faithfully awaiting the promised Final Messenger.',
                'The Prophet later honored Zayd ibn Amr saying he would be raised on the Day of Judgment as a distinct nation (ummah) unto himself.',
                'Their existence proves human conscience instinctively rejects worshipping helpless stone objects.',
            ],
            lessons: [
                'Never blindly imitate harmful customs simply because the crowd calls them tradition.',
                'Courageous moral dissent preserves hope before great spiritual renewal arrives.',
            ],
            reference: 'Sahih al-Bukhari 3826, 3827; Sirat Ibn Hisham',
        },
        {
            id: 'pre-byzantine-persia',
            year: '~500–570 CE',
            title: 'The World Before 570 CE — Empires, Darkness & Awaiting Light',
            arabicLabel: 'أَحْوَالُ الْعَالَمِ قَبْلَ الْبَعْثَةِ',
            category: 'Heritage',
            kidsStory: 'Before the Prophet’s birth, huge empires fought endless wars and forgot fairness — women, poor workers, and orphans were treated harshly almost everywhere. The whole world was silently waiting for a gentle guide bringing peace and justice.',
            adultDetail: 'Understanding the global landscape just before 570 CE highlights why divine revelation chose Arabia at that exact historic hour. To the northwest, the mighty Byzantine (Eastern Roman) Empire was exhausted by brutal taxation, bitter sectarian schisms, and unending border wars. To the northeast, Sasanian Persia suffered rigid caste divisions, royal decadence, and crushing inequality. South Asia and Europe faced deep feudal stratification where ordinary peasants held almost zero legal voice. Meanwhile, Arabia itself had no unifying emperor or corrupt state church — it stood untouched at the strategic crossroads linking Africa, Europe, and Asia, carrying a remarkably precise, expressive language (Arabic) capable of preserving the Final Revelation letter for letter for all time.',
            storyPoints: [
                'Byzantium and Persia bled each other dry in centuries-long wars, exhausting their civic institutions.',
                'Across many pre-Islamic societies, women held minimal inheritance rights and enslaved laborers lacked basic dignity.',
                'Arabia possessed unmatched oral memory, rich poetic vocabulary, and geographic neutrality between continents.',
                'Every global trade artery converged near Hijaz — allowing the future message to radiate rapidly to three continents simultaneously.',
            ],
            lessons: [
                'Allah prepares both timing and geography with infinite wisdom before every great renewal.',
                'When humanity hits moral darkness, divine mercy shines brightest.',
            ],
            reference: 'Classical Seerah Geography & Historical Introductions',
        },
        {
            id: 'pre-omen-light-570',
            year: 'Rabi al-Awwal 570 CE',
            title: 'The Year of the Elephant Aftermath & Signs Preceding the Birth',
            arabicLabel: 'بَرَكَةُ مَا قَبْلَ الْمَوْلِدِ',
            category: 'Story',
            kidsStory: 'Right after Allah protected the Ka’bah from Abrahah’s huge elephant army, gentle Mother Aminah dreamed of a radiant light shining from her home all the way toward distant castles in Syria — showing a baby of mercy was almost here!',
            adultDetail: 'Only roughly fifty to fifty-five days after Allah annihilated Abrahah’s arrogant elephant army with flocks of birds carrying baked clay stones (Surah al-Fil), Makkah hummed with renewed awe for the Sacred House. During her tranquil pregnancy — remarkably free of heaviness or pain — Aminah bint Wahb recounted hearing a calming glad tiding: You are pregnant with the master of this nation; when you give birth, say I seek refuge for him in the One God from the evil of every envier, and name him Muhammad! In a luminous dream, she beheld a vast beam of light illuminating the magnificent palaces of Busra in Syria — symbolizing that this orphan born in humble Makkah would illuminate civilizations far beyond the desert.',
            storyPoints: [
                'Allah’s defeat of Abrahah happened in the very same year (570 CE), ensuring Makkah stayed spiritually revered and free from foreign subjugation.',
                'Naming the newborn Muhammad (The Praised One) was remarkably rare in Arabia at that time, chosen by divine inspiration.',
                'Abd al-Muttalib rejoiced hearing the dream, feeling deep gratitude that something extraordinary approached his widowed daughter-in-law.',
            ],
            lessons: [
                'Humility in worldly power never stops divine light from illuminating the whole world.',
                'Gratitude and prayer safeguard every newborn child from day one.',
            ],
            reference: 'Surah al-Fil (105); Sirat Ibn Hisham; Musnad Ahmad 17163',
        },
    ],
    'era-birth-youth': [
        {
            id: 'by-naming-joy',
            year: '12 Rabi al-Awwal 570 CE',
            title: 'Joyful Naming by Abd al-Muttalib Inside the Ka’bah',
            arabicLabel: 'تَسْمِيَةُ مُحَمَّدٍ فِي الْكَعْبَةِ',
            category: 'Story',
            kidsStory: 'When baby Muhammad was born, his proud grandfather Abd al-Muttalib gently carried him right into the Sacred Ka’bah, thanked Allah with a big smile, and named him Muhammad — meaning The Most Praised One!',
            adultDetail: 'When news reached elderly Abd al-Muttalib that Aminah had delivered a healthy son on Monday morning in the Year of the Elephant, he hurried joyfully to her home, cradled the newborn tenderly in his arms, and carried him directly inside al-Masjid al-Haram to give heartfelt thanks to Allah. On the seventh day, he hosted a generous feast for all of Quraysh and announced the child’s name: Muhammad. Astonished elders asked why he broke from ancestor names like Hashim or Qusayy. Abd al-Muttalib answered with prophetic radiance: I desired that he be praised by Allah in the heavens and praised by people upon the earth! His father’s faithful servant Barakah (Umm Ayman) cared for him like a second mother throughout his childhood — and decades later, the Prophet always honored her warmly saying: She is my mother after my mother!',
            storyPoints: [
                'The Prophet was born on a Monday — a day he later loved fasting weekly in quiet gratitude to Allah for his birth and first revelation.',
                'Both names carried by the Messenger — Muhammad and Ahmad — signify immense praiseworthiness.',
                'Umm Ayman (Barakah) stayed devoted from birth all the way past the Prophet’s passing, becoming a revered elder of the Ummah.',
            ],
            lessons: [
                'Begin a child’s life with gratitude to Allah, generous community joy, and a noble name.',
                'Never forget the humble caregivers who loved you in childhood.',
            ],
            reference: 'Sahih Muslim 1162; Sirat Ibn Hisham',
        },
        {
            id: 'by-shaqq-sadr',
            year: '574 CE (Age 4)',
            title: 'Opening of the Chest (Shaqq as-Sadr) in the Desert',
            arabicLabel: 'شَقُّ الصَّدْرِ الشَّرِيفِ',
            category: 'Prophethood',
            kidsStory: 'While four-year-old Muhammad played peacefully with his foster brother near Halimah’s tents, Angel Jibril gently visited, washed his heart sparkling clean with Zamzam water, and filled it with pure light and wisdom!',
            adultDetail: 'During the Prophet’s fourth blissful year living among Banu Sa’d, an awe-inspiring miraculous event occurred behind the tents. Halimah’s young son rushed back crying that two men dressed in pure white had laid his foster brother down, gently opened his chest, and washed it with a golden basin of pure snow-like water. Running frantically outside, Halimah and her husband found the young boy standing calm and unharmed, though pale from awe. As Anas ibn Malik narrated authentically in Sahih Muslim, Angel Jibril extracted a tiny dark clot — announcing: This was Satan’s portion within you! — purified the heart thoroughly with Zamzam, and restored it brimming with faith and wisdom. Fearing harm might strike the precious trust, Halimah lovingly returned him soon afterward to his mother Aminah in Makkah.',
            storyPoints: [
                'This sacred cleansing occurred again on the blessed Night of al-Isra’ wal-Mi’raj before ascending past the seven heavens.',
                'Halimah returned Muhammad reluctantly out of pure protective love, saying blessings disappeared from nothing he touched.',
                'Even the Prophet’s foster siblings remained cherished in his heart forever — decades later he spread his own blessed cloak on the ground for Halimah’s visiting daughter Shayma!',
            ],
            lessons: [
                'Pure hearts are the strongest vessels for divine wisdom and mercy.',
                'Honor those who nurtured you in early childhood with lifelong respect.',
            ],
            reference: 'Sahih Muslim 162; Sirat Ibn Hisham',
        },
        {
            id: 'by-abwa-loss',
            year: '576 CE (Age 6)',
            title: 'Journey to Yathrib & Mother Aminah’s Passing at al-Abwa',
            arabicLabel: 'وَفَاةُ الْأُمِّ آمِنَةَ بِالْأَبْوَاءِ',
            category: 'Passing',
            kidsStory: 'At age six, Aminah took little Muhammad to visit his father’s grave and happy uncles in Yathrib where he even learned how to swim! On the walk home, his mother grew very sick at al-Abwa and passed away peacefully, leaving gentle nurse Umm Ayman to hold his hand back to Makkah.',
            adultDetail: 'When Muhammad turned six, his devoted mother Aminah longed to let him meet his father’s maternal relatives of Banu an-Najjar in Yathrib and visit Abdullah’s resting place. Accompanied by faithful Umm Ayman, they stayed a joyful month during which the lively boy happily learned swimming inside a clean family pool and flew desert kites with cousins. Tragically, on the dusty return journey near a lonely stopover called al-Abwa, Aminah fell gravely ill and breathed her last beneath the desert sky — leaving six-year-old Muhammad a double orphan who would forever treasure her memory. Over fifty years later, stopping at al-Abwa on the way to Makkah, the Prophet wept silently beside her resting place until every companion around him broke down weeping too.',
            storyPoints: [
                'Spending a month with Banu an-Najjar forged tender early ties with the very city (Madinah) that would one day welcome him home in Hijrah.',
                'Faithful Umm Ayman held the weeping boy’s hand gently across nearly two hundred miles of desert sand all the way back to his grandfather.',
                'Fifty years later, even as head of a flourishing state, his tears at al-Abwa revealed the timeless purity of a son’s love.',
            ],
            lessons: [
                'Love for one’s mother never fades with time, achievement, or age.',
                'Kindness toward orphans mirrors the very life story of the Final Messenger.',
            ],
            reference: 'Sahih Muslim 976; Sirat Ibn Hisham',
        },
        {
            id: 'by-abd-muttalib-care',
            year: '576–578 CE (Ages 6–8)',
            title: 'Tender Care & Passing of Grandfather Abd al-Muttalib',
            arabicLabel: 'كَفَالَةُ عَبْدِ الْمُطَّلِبِ وَأَبِي طَالِبٍ',
            category: 'Story',
            kidsStory: 'Grandfather Abd al-Muttalib loved little Muhammad more than anyone! He let him sit right on his royal carpet beside the Ka’bah. When Grandfather passed away at age eight, kind Uncle Abu Talib promised to guard Muhammad like his very own son.',
            adultDetail: 'Seeing young Muhammad doubly orphaned, elderly Abd al-Muttalib — revered patriarch of Makkah — poured boundless affection upon him. No one, not even his own grown sons, dared sit upon Abd al-Muttalib’s honored crimson mat laid in the Ka’bah’s shade; yet whenever young Muhammad wandered up, the chief smiled warmly, patted the cushion, and murmured: Let my little son sit — by Allah, he holds an extraordinary destiny! Two years later, when Muhammad reached eight, Abd al-Muttalib felt death approaching and carefully entrusted his grandson specifically to Abu Talib — full brother of Abdullah — because of Abu Talib’s warm heart and chivalrous loyalty. Little Muhammad walked weeping softly behind his grandfather’s bier, then entered Abu Talib’s loving home where Aunt Fatimah bint Asad raised him with such tenderness she fed him before her own children!',
            storyPoints: [
                'Abu Talib had modest financial means but an ocean of family love, prioritizing Muhammad’s comfort before his own.',
                'Fatimah bint Asad (Ali’s mother) later embraced Islam; at her funeral the Prophet personally laid his own blessed shirt inside her grave in eternal gratitude.',
                'Growing up inside Abu Talib’s bustling home fostered deep lifelong brotherhood between Muhammad and young Ali.',
            ],
            lessons: [
                'A warm, loving extended family heals the deepest wounds of early loss.',
                'Gratitude for aunties, uncles, and grandparents stays golden for a lifetime.',
            ],
            reference: 'Sirat Ibn Hisham; Al-Tabarani',
        },
        {
            id: 'by-zayd-harithah',
            year: '~595–605 CE',
            title: 'Zayd ibn Harithah — Choosing Love Over Biological Freedom',
            arabicLabel: 'زَيْدُ بْنُ حَارِثَةَ رَضِيَ اللَّهُ عَنْهُ',
            category: 'Story',
            kidsStory: 'Khadijah gifted a young boy named Zayd to help around the home, and the Prophet treated him like a real son! When Zayd’s father finally found him and offered to take him back, Zayd smiled and chose to stay with the Prophet because nobody on earth was kinder.',
            adultDetail: 'Perhaps the most astonishing window into Prophet Muhammad’s everyday household mercy occurred years before revelation. Khadijah gifted him a bright enslaved youth named Zayd ibn Harithah, who had been tragically kidnapped from his tribe during a journey. Rather than treating Zayd as a servant, Muhammad showered him with paternal warmth. Eventually Zayd’s grieving father Harithah tracked him to Makkah offering a huge ransom for his freedom. The Prophet spoke generously without asking a single coin: Let Zayd choose! If he wishes to return with you, he leaves free; if he chooses to stay with me, I will never refuse him! Eyes glistening, Zayd answered without a blink: I would never choose anyone over you — you are both father and uncle to me! Overwhelmed, the Prophet stood immediately beside the Black Stone declaring aloud before all of Makkah: Bear witness that Zayd is my free adopted son and heir! Years later, Zayd became the only companion ever honored by name inside the Noble Quran (Surah al-Ahzab 33:37).',
            storyPoints: [
                'Freedom was offered freely with zero ransom asked — shattering the cruelty of pre-Islamic slavery through sheer love.',
                'Zayd’s own father left Makkah comforted and smiling, witnessing how nobly his son was cherished.',
                'Zayd’s story proved that inside the Prophet’s home, warmth and dignity spoke louder than wealth or status.',
            ],
            lessons: [
                'True love wins hearts freely — never through force or ownership.',
                'How a person treats helpers and vulnerable household members reveals their true character.',
            ],
            reference: 'Sahih al-Bukhari 4000; Surah al-Ahzab (33:37); Sirat Ibn Hisham',
        },
    ],
    'era-madinah-battles': [
        {
            id: 'md-quba-entry',
            year: 'Rabi al-Awwal 1 AH / 622 CE',
            title: 'Arrival at Quba, First Mosque & Singing Tala’ al-Badru Alayna',
            arabicLabel: 'قُبَاءُ وَدُخُولُ الْمَدِينَةِ الْمُنَوَّرَةِ',
            category: 'Story',
            kidsStory: 'When the Prophet finally arrived after the long hot desert ride, families climbed rooftops cheering in pure joy! Children waved happy songs while he built Masjid Quba — the very first mosque in Islam — and let his camel gently choose where to stop!',
            adultDetail: 'On Monday the 8th of Rabi al-Awwal after nearly two weeks traversing rugged coastal deserts under scorching sun, the Messenger of Allah arrived safely at Quba on Madinah’s southern outskirts. Crowds surged out daily shading their eyes awaiting him until a delighted resident spotted two figures in gleaming white garments emerging through the shimmering haze. Staying fourteen blessed days with the hospitable Banu Amr ibn Awf, the Prophet immediately laid the stones of Masjid Quba — celebrated in Surah at-Tawbah (9:108) as the mosque founded upon piety (taqwa) from day one. On Friday, he paused in the valley of Ranuna to lead Islam’s historic very first Jumu’ah prayer! Entering Madinah proper amid soaring joyful chants of welcome, every chief tugged politely at his camel al-Qaswa’s reins inviting him home; smiling gently, he declared: Leave her path clear — for she is commanded by Allah! Al-Qaswa knelt gracefully beside the modest dwelling of Abu Ayyub al-Ansari, where the Prophet warmly stayed upstairs-downstairs until Masjid an-Nabawi rose next door.',
            storyPoints: [
                'Praying two voluntary rak’ahs cleanly inside Masjid Quba still carries the blessed reward of an Umrah according to authentic Hadith.',
                'Abu Ayyub al-Ansari served meals lovingly and refused to sleep directly above the Prophet’s room out of deep reverence.',
                'When al-Qaswa chose a vacant lot belonging to two orphan boys (Sahl and Suhayl), the Prophet insisted on paying full fair market price from Abu Bakr’s purse even when they offered it free!',
            ],
            lessons: [
                'Never exploit orphans’ generosity — always pay full fair price for honest land and labor.',
                'Build worship and community unity as your very first step in any new chapter.',
            ],
            reference: 'Sahih al-Bukhari 3906, 3926; Surah at-Tawbah (9:108)',
        },
        {
            id: 'md-fasting-zakat-eid',
            year: '2 AH / 624 CE',
            title: 'Instituting Ramadan Fasting, Zakat, Eid & Community Mercy',
            arabicLabel: 'فَرْضُ الصِّيَامِ وَالزَّكَاةِ وَالْعِيدِ',
            category: 'Governance',
            kidsStory: 'In the second year in Madinah, Allah gave Muslims three joyful pillars of love: fasting together during Ramadan, sharing Zakat with poor neighbors, and celebrating two bright Eid mornings filled with hugs, smiles, and gifts!',
            adultDetail: 'Once social unity, mosque education, and constitutional citizenship stabilized in Madinah, Allah revealed the institutional pillars transforming individual believers into a compassionate global civilization. In Sha’ban of 2 AH, Surah al-Baqarah (2:183) mandated the blessed month of Ramadan — training every heart in empathy for hunger, self-discipline, nightly Quranic renewal (tarawih), and restraint of speech. Simultaneously, obligatory Zakat (and Zakat al-Fitr before Eid) institutionalized structural poverty alleviation as a guaranteed legal right of the needy rather than optional pity. Replacing pre-Islamic drunken festivals with Eid al-Fitr and Eid al-Adha united every neighborhood beneath open skies praising Allah together — men, women, children, rich, and poor standing shoulder to shoulder in joyful equality.',
            storyPoints: [
                'Ramadan transformed appetite control into deep emotional empathy toward starving families.',
                'Zakat al-Fitr ensured not one single poor child walked hungry on Eid morning.',
                'Public open-air Eid prayer gathered even older women and joyful children to share blessings together.',
            ],
            lessons: [
                'True spirituality always pairs worship of Allah with tangible relief for hungry neighbors.',
                'Healthy celebration strengthens community bonds without harming soul or body.',
            ],
            reference: 'Surah al-Baqarah (2:183); Sahih al-Bukhari 1503, 974',
        },
        {
            id: 'md-ifk-purity',
            year: '5 AH / 627 CE',
            title: 'The Trial of the Slander (Ifk) — Guarding Dignity Against Gossip',
            arabicLabel: 'حَادِثَةُ الْإِفْكِ وَبَرَاءَةُ عَائِشَةَ',
            category: 'Trial',
            kidsStory: 'Cruel gossipers spread a painful lie about Aishah, the Prophet’s beloved wife. Instead of shouting back, she stayed patient asking Allah alone for justice — and Allah revealed ten special Quran verses clearing her honored name forever!',
            adultDetail: 'Returning from the expedition of Banu al-Mustaliq, Aishah (may Allah be pleased with her) accidentally stepped behind to recover a lost necklace as her camel-litter departed unaware it was empty. Finding her stranded asleep, honorable companion Safwan ibn al-Mu’attal placed her respectfully onto his camel and led her safely back on foot. Exploiting this innocent delay, hypocrite leader Abdullah ibn Ubayy launched a vicious smear campaign (al-Ifk) that wounded the entire city for a full agonizing month. Choosing total composure and restraint, Aishah wept silently before her parents reciting Prophet Jacob’s words: Beautiful patience — and Allah is the Helper! Soon, ten soaring verses of Surah an-Nur (24:11–20) descended from heaven permanently exonerating her honor, outlawing careless gossip (qadhf) with stern legal accountability, and teaching Muslims to verify every claim with four eyewitnesses rather than amplifying rumor.',
            storyPoints: [
                'Ordinary believers like Abu Ayyub al-Ansari and his wife modeled pure goodness: asking, Would you ever do that? No! Then Aishah is far nobler than us!',
                'Surah an-Nur forever banned forwarding unverified rumors, turning gossip from casual chatter into a major sin.',
                'Abu Bakr briefly paused supporting relative Mistah who repeated the lie — until Allah revealed verse 24:22 urging forgiveness, and Abu Bakr immediately resumed generosity forever!',
            ],
            lessons: [
                'Never forward or believe hurtful rumors about anyone — think well of fellow believers first.',
                'Forgiving someone who wronged your family reflects the loftiest spiritual maturity.',
            ],
            reference: 'Sahih al-Bukhari 4141; Surah an-Nur (24:11–22)',
        },
        {
            id: 'md-year-delegations',
            year: '9 AH / 630–631 CE',
            title: 'The Year of Delegations (Am al-Wufud) — Arabia Welcomes Peace',
            arabicLabel: 'عَامُ الْوُفُودِ',
            category: 'Diplomacy',
            kidsStory: 'After Makkah opened peacefully, tribes from every corner of Arabia traveled happily to Madinah in colorful tents to ask questions, learn Islam, and walk home singing peace — just as Allah promised in Surah an-Nasr!',
            adultDetail: 'Following the bloodless Conquest of Makkah and the resilience of Tabuk, the entire political tide of Arabia turned peacefully toward faith. Over seventy distinct tribal delegations — from Banu Tamim, Thaqif of Ta’if, Abd al-Qays, Kindah, Hanifah, and distant Yemen — rode into Madinah to learn directly inside Masjid an-Nabawi. Hosting every delegation warmly inside simple tents right near the mosque, the Prophet listened patiently, appointed teachers to accompany them back home, waived punitive vengeance, and sent gentle governors like Mu’adh ibn Jabal to Yemen with immortal counsel: Make things easy and do not make them hard; give glad tidings and do not repel people; and teach Tawhid before charity!',
            storyPoints: [
                'Surah an-Nasr (110) directly captured this joyous wave: seeing people entering the religion of Allah in multitudes.',
                'When delegating Mu’adh to Yemen, the Prophet personally verified his legal reasoning (ijtihad) alongside the Quran and Sunnah.',
                'Even late rival tribe Thaqif from Ta’if — who had pelted stones a decade earlier — was received warmly with full dignity and mercy.',
            ],
            lessons: [
                'Make learning welcoming, joyful, and gentle so hearts run toward Allah willingly.',
                'Investing in sincere local teachers ensures faith blossoms stably across distant towns.',
            ],
            reference: 'Surah an-Nasr (110); Sahih al-Bukhari 1458, 4373',
        },
        {
            id: 'md-hajj-announcement',
            year: 'Dhu al-Qi’dah 10 AH / 632 CE',
            title: 'Preparing the Farewell Hajj — Over 100,000 Walking in Equality',
            arabicLabel: 'حَجَّةُ الْوَدَاعِ وَتَعْلِيمُ الْمَنَاسِكِ',
            category: 'Prophethood',
            kidsStory: 'In the tenth year in Madinah, over one hundred thousand believers wearing plain white robes walked side by side with the Prophet to Makkah — learning every single step of Hajj with kindness, equality, and zero rushing!',
            adultDetail: 'During the final winter of his earthly mission, the Prophet announced his intent to perform the complete pilgrimage — sparking joyful anticipation across every oasis of Arabia. Over 100,000 men and women converged wearing identical unsewn white garments (ihram), erasing every visual trace of king or servant, merchant or laborer. Performing every rite calmly in public view — saying gently Take your pilgrimage rituals from me — he eased unnecessary hardship whenever anxious pilgrims asked about performing steps out of order: Do it — there is no harm! Culminating on the plain of Arafat atop his camel al-Qaswa, he delivered humanity’s timeless Farewell Sermon enshrining the sanctity of life, property, women’s rights, racial equality, and abolishing unjust interest (riba), right before Allah sealed the final revelation: Today I have perfected your religion for you (Surah al-Ma’idah 5:3).',
            storyPoints: [
                'Aisha, Fatimah, and tens of thousands of women traveled alongside men modeling active spiritual citizenship.',
                'When a pilgrim confused the order of shaving, sacrifice, or stoning, the Prophet responded repeatedly with serene mercy: No harm, do it!',
                'Upon hearing Surah al-Ma’idah 5:3, Abu Bakr wept softly understanding that perfection of the message meant his beloved friend’s farewell was drawing near.',
            ],
            lessons: [
                'Stand equal before Allah — white cloth reminds every soul that pride belongs only to Him.',
                'Religion is meant to guide gently with mercy, never suffocate people with harshness.',
            ],
            reference: 'Sahih Muslim 1218; Sahih al-Bukhari 83, 4406; Surah al-Ma’idah (5:3)',
        },
    ],
};

export const DEEP_PART1_URDU: Record<string, ExpandedSeerahSubUrdu> = {
    'pre-adam-bakkah': {
        title: 'مکہ مکرمہ کی مقدس ابتدا — روئے زمین کی پہلی عبادت گاہ',
        detail: 'قرآن کریم سورہ آل عمران میں فرماتا ہے کہ بلاشبہ انسانوں کے لیے سب سے پہلا گھر جو بنایا گیا وہ بکہ یعنی مکہ میں ہے جو باعث برکت اور جہانوں کے لیے ہدایت ہے۔ سیاہ پہاڑیوں کے درمیان اس پرسکون وادی کو روز اول سے خالص توحید اور عالمی امن کے مرکز کے طور پر منتخب کیا گیا، جہاں کسی معصوم جانور کا شکار اور ہرے درخت کا کاٹنا تک منع قرار پایا۔',
        storyPoints: [
            'سورہ آل عمران میں مکہ کو قدیم نام بکہ سے یاد کیا گیا ہے جہاں بندے عاجزی کے ساتھ جمع ہوتے ہیں۔',
            'حرم کی مقدس حدود صدیوں سے امن اور احترام کی ضمانت چلی آ رہی ہیں۔',
            'اس مقدس حدود میں قتل و غارت اور قدرتی درختوں کو نقصان پہنچانا سخت منع ہے۔',
            'حضرت ابراہیم علیہ السلام نے بعد ازاں انہی قدیم بنیادوں پر کعبہ کی دیواریں بلند فرمائیں۔',
        ],
        lessons: [
            'ہر حقیقی عبادت گاہ تمام انسانوں کے لیے امن اور ہدایت کا مرکز ہوتی ہے۔',
            'مقدس جگہ کا احترام ماحول، درختوں اور جانداروں کی حفاظت سے بھی ظاہر ہوتا ہے۔',
        ],
    },
    'pre-jurhum-khuzaah': {
        title: 'جرہم، خزاعہ اور عرب میں بت پرستی کا آغاز',
        detail: 'حضرت اسماعیل علیہ السلام کے بعد کئی صدیوں تک مکہ کے لوگ صرف ایک اللہ کی عبادت کرتے رہے۔ مگر جب قبیلہ جرہم کے سرداروں نے حرم کے آداب پامال کیے تو قبیلہ خزاعہ نے ان سے تولیت چھین لی۔ بعد میں عمرو بن لحی شام کے سفر سے ایک بت ہبل اٹھا کر لایا اور کعبہ کے صحن میں رکھ دیا۔ رفتہ رفتہ جہالت پھیلی اور حضور صلی اللہ علیہ وسلم کی بعثت تک کعبہ میں تین سو ساٹھ بت رکھے جا چکے تھے۔',
        storyPoints: [
            'حضرت اسماعیل کی شادی قبیلہ جرہم میں ہوئی جس سے خالص توحید اور فصیح عربی کا سنگم ہوا۔',
            'حرم کی بے حرمتی اور لالچ کے سبب اللہ نے جرہم سے خدمت کا شرف واپس لے لیا۔',
            'عمرو بن لحی کو صحیح احادیث میں حضرت اسماعیل کے دین میں تبدیلی کا پہلا ذمہ دار قرار دیا گیا۔',
            'بت پرستی کے اندھیرے کے باوجود کچھ سچے دل ہمیشہ ایک اللہ کو یاد کرتے رہے۔',
        ],
        lessons: [
            'عقیدے میں چھوٹا سا سمجھوتہ صدیوں بعد بڑی گمراہی کی شکل اختیار کر لیتا ہے۔',
            'گمراہی کے دور میں بھی اللہ تعالی کچھ سچے اور باضمیر دلوں کو محفوظ رکھتا ہے۔',
        ],
    },
    'pre-hanifs-seekers': {
        title: 'حنفا — اسلام سے پہلے بتوں کا انکار کرنے والے متلاشیان حق',
        detail: 'جاہلیت کے دور میں بھی ورقہ بن نوفل اور زید بن عمرو بن نفیل جیسے چند سچے انسان بتوں کے آگے جھکنے سے انکار کرتے رہے۔ زید بن عمرو خانہ کعبہ سے ٹیک لگا کر روتے ہوئے فرماتے کہ یا اللہ اگر مجھے معلوم ہوتا کہ تجھے کون سا طریقہ پسند ہے تو میں اسی طرح تیری عبادت کرتا۔ وہ زندہ دفن کی جانے والی معصوم بچیوں کی جان بچا کر اپنی پرورش میں لے لیتے تھے۔',
        storyPoints: [
            'زید بن عمرو نے جاہلیت کے ظالمانہ رواج سے متعدد معصوم بچیوں کی جان بچائی۔',
            'ورقہ بن نوفل قدیم الہامی کتابوں کے عالم تھے اور آخری نبی کے منتظر رہتے تھے۔',
            'نبی کریم نے فرمایا کہ زید بن عمرو قیامت کے دن تنہا ایک امت کی صورت میں اٹھائے جائیں گے۔',
            'ان کا وجود اس بات کا ثبوت ہے کہ انسانی فطرت پتھروں کی پوجا کو کبھی قبول نہیں کرتی۔',
        ],
        lessons: [
            'صرف اکثریت کے رواج کی وجہ سے کسی ظالمانہ رسم کی پیروی نہیں کرنی چاہیے۔',
            'اندھیرے کے درمیان بھی ایک سچی آواز امید کا چراغ روشن رکھتی ہے۔',
        ],
    },
    'pre-byzantine-persia': {
        title: 'پانچ سو ستر عیسوی سے قبل کی دنیا اور بڑی سلطنتیں',
        detail: 'نبی کریم کی ولادت سے قبل رومی اور فارسی سلطنتیں آپس کی جنگوں، بھاری ٹیکسوں اور طبقاتی ظلم کی وجہ سے کھوکھلی ہو چکی تھیں۔ عام آدمی، خواتین اور غلاموں کے حقوق پامال تھے۔ ایسے میں اللہ تعالی نے سرزمین عرب کا انتخاب فرمایا جو تین براعظموں کے سنگم پر واقع تھی اور جہاں ایک نہایت فصیح زبان اور بے مثال قوت حافظہ موجود تھی جو قرآن کو ہمیشہ کے لیے محفوظ کر سکتی تھی۔',
        storyPoints: [
            'روم اور فارس کی طویل جنگوں نے دونوں سلطنتوں کے معاشرتی ڈھانچے تباہ کر دیے۔',
            'اکثر معاشروں میں خواتین وراثت اور کمزور لوگ بنیادی انصاف سے محروم تھے۔',
            'عرب کی زبان اور ادبی معیار وحی کی امانت محفوظ کرنے کے لیے بہترین تھے۔',
            'تجارتی قافلوں کے راستوں نے بعد ازاں پیغام کو تیزی سے دنیا بھر میں پھیلانے میں مدد دی۔',
        ],
        lessons: [
            'اللہ تعالی ہر بڑے انقلاب سے پہلے وقت اور جگہ کو کمال حکمت سے تیار فرماتا ہے۔',
            'جب انسانیت ظلم سے تھک جاتی ہے تو آسمانی رحمت نئی صبح لے کر آتی ہے۔',
        ],
    },
    'pre-omen-light-570': {
        title: 'عام الفیل کے بعد اور ولادت باسعادت کی بشارتیں',
        detail: 'ابراہہ کے ہاتھیوں کے لشکر کی عبرتناک تباہی کے محض پچپن دن بعد مکہ میں رحمت کی ہوائیں چلنے لگیں۔ حضرت آمنہ رضی اللہ عنہا کو خواب میں بشارت دی گئی کہ آپ کے ہاں اس امت کے سردار کی ولادت ہونے والی ہے، ان کا نام محمد رکھیے۔ انہیں ایک روشن نور شام کے محلات تک پھیلتا ہوا دکھائی دیا جو آنے والے عالمی انقلاب کی علامت تھا۔',
        storyPoints: [
            'عام الفیل کی نصرت نے خانہ کعبہ کی عظمت کو تمام عرب میں از سر نو روشن کر دیا۔',
            'نام محمد یعنی بے حد تعریف کیا گیا اس وقت عرب میں بہت نایاب نام تھا۔',
            'دادا عبد المطلب نے ان مبارک بشارتوں پر اللہ کا دل سے شکر ادا فرمایا۔',
        ],
        lessons: [
            'دنیاوی طاقت کی کمی کبھی اس نور کو نہیں روک سکتی جسے اللہ پھیلانا چاہے۔',
            'ہر نئی زندگی کا استقبال دعا اور اللہ کے شکر سے کرنا چاہیے۔',
        ],
    },
    'by-naming-joy': {
        title: 'حضرت عبد المطلب کا کعبہ میں لے جا کر محمد نام رکھنا',
        detail: 'ولادت کی خوشخبری سن کر دادا عبد المطلب فوراً تشریف لائے، ننھے نواسے کو محبت سے گود میں اٹھا کر خانہ کعبہ کے اندر لے گئے اور اللہ کا شکر ادا کیا۔ ساتویں دن دعوت کر کے نام محمد رکھا اور پوچھنے پر فرمایا میں چاہتا ہوں کہ آسمان میں اللہ اور زمین پر انسان اس بچے کی تعریف کریں۔ وفادار خادمہ ام ایمن نے تمام عمر ماں کی طرح آپ کی خدمت کی۔',
        storyPoints: [
            'آپ کی ولادت پیر کے دن ہوئی اور اسی شکر میں آپ بعد میں ہر پیر کا روزہ رکھتے تھے۔',
            'محمد اور احمد دونوں اسماء بے پناہ حمد اور تعریف کے مفہوم پر دلالت کرتے ہیں۔',
            'آپ ہمیشہ ام ایمن کا بے حد احترام کرتے اور فرماتے یہ میری ماں کے بعد میری ماں ہیں۔',
        ],
        lessons: [
            'بچے کی زندگی کی ابتدا شکر الہی، خوشی اور خوبصورت نام سے کرنی چاہیے۔',
            'بچپن میں خدمت اور محبت کرنے والوں کا احسان عمر بھر یاد رکھیں۔',
        ],
    },
    'by-shaqq-sadr': {
        title: 'بادیہ بنی سعد میں واقعہ شق صدر',
        detail: 'چار سال کی عمر میں جب آپ حضرت حلیمہ سعدیہ کے پاس کھیل رہے تھے تو حضرت جبریل علیہ السلام سفید لباس میں تشریف لائے، نہایت نرمی سے سینہ مبارک کھولا اور زمزم سے قلب اطہر کو دھو کر نور اور حکمت سے بھر دیا۔ حضرت حلیمہ نے حفاظت کی خاطر محبت کے ساتھ آپ کو والدہ ماجدہ کے سپرد کر دیا، مگر ان کی برکتیں تمام عمر یاد رکھیں۔',
        storyPoints: [
            'دل مبارک کی یہ صفائی بعد ازاں واقعہ معراج کے موقع پر بھی دہرائی گئی۔',
            'آپ کے دودھ شریک بہن بھائی ہمیشہ آپ کے دل کے قریب رہے۔',
            'برسوں بعد جب رضاعی بہن شیما ملنے آئیں تو آپ نے اپنی چادر مبارک ان کے بیٹھنے کے لیے بچھا دی۔',
        ],
        lessons: [
            'اللہ کی حکمت اور رحمت کے لیے دل کی پاکیزگی سب سے پہلی شرط ہے۔',
            'رضاعی خاندان اور محسنوں سے زندگی بھر محبت اور ادب نبھانا نبوی سنت ہے۔',
        ],
    },
    'by-abwa-loss': {
        title: 'یثرب کا سفر اور ابوا میں والدہ حضرت آمنہ کی جدائی',
        detail: 'چھ سال کی عمر میں والدہ آمنہ آپ کو والد کی قبر دکھانے اور ننھیال سے ملوانے یثرب لے گئیں جہاں آپ نے تیراکی بھی سیکھی۔ واپسی پر ابوا کے مقام پر والدہ بیمار ہو کر وفات پا گئیں اور وفادار ام ایمن روتے ہوئے معصوم بچے کا ہاتھ تھام کر مکہ واپس لائیں۔ پچاس سال بعد بھی اس مقام سے گزرتے ہوئے آپ ماں کی یاد میں رو پڑے۔',
        storyPoints: [
            'بنو نجار کے ساتھ ایک ماہ کا قیام بعد میں ہجرت مدینہ کی خوبصورت یادگار بنا۔',
            'ام ایمن نے تقریباً دو سو میل کے صحرائی سفر میں ماں کی طرح آپ کی دیکھ بھال کی۔',
            'نصف صدی بعد بھی والدہ کی قبر پر آنسو بہانا فرزندانہ محبت کی لازوال مثال ہے۔',
        ],
        lessons: [
            'ماں کی محبت عمر، مرتبے یا زمانے کے گزرنے سے کبھی کم نہیں ہوتی۔',
            'یتیموں کے ساتھ شفقت حضور صلی اللہ علیہ وسلم کی اپنی سیرت کی پہچان ہے۔',
        ],
    },
    'by-abd-muttalib-care': {
        title: 'دادا عبد المطلب اور چچا ابو طالب کی مشفق کفالت',
        detail: 'ماں باپ کی جدائی کے بعد دادا عبد المطلب نے آپ کو سب سے زیادہ پیار دیا اور صرف آپ کو کعبہ کے سائے میں اپنے خاص بچھونے پر بٹھاتے۔ آٹھ سال کی عمر میں دادا کے انتقال پر چچا ابو طالب اور چچی فاطمہ بنت اسد نے آپ کو اپنے بچوں سے بڑھ کر محبت اور حفاظت فراہم کی۔',
        storyPoints: [
            'مالی تنگی کے باوجود ابو طالب نے ہر قدم پر بھتیجے کو اپنی اولاد پر ترجیح دی۔',
            'چچی فاطمہ بنت اسد کی محبت کا صلہ یہ تھا کہ آپ نے ان کی قبر میں اپنی قمیض مبارک بچھائی۔',
            'ابو طالب کے گھر میں پرورش سے حضرت علی کے ساتھ عمر بھر کا گہرا رشتہ قائم ہوا۔',
        ],
        lessons: [
            'شفيق خاندان یتیمی اور محرومی کے گہرے زخموں کو بھر دیتا ہے۔',
            'اپنے چچا، پھوپھیوں اور بزرگوں کی خدمات کا شکر کبھی نہیں بھولنا چاہیے۔',
        ],
    },
    'by-zayd-harithah': {
        title: 'حضرت زید بن حارثہ کا غلامی سے بڑھ کر محبت کو چننا',
        detail: 'نبوت سے قبل حضرت خدیجہ نے ایک نوجوان زید کو آپ کی خدمت میں دیا مگر آپ نے انہیں بیٹوں کی طرح چاہا۔ جب زید کے والد نے انہیں ڈھونڈ نکالا اور تاوان کی پیشکش کی تو آپ نے بغیر کسی پیسے کے زید کو اختیار دیا کہ خوشی سے جاؤ یا رکو۔ حضرت زید نے روتے ہوئے کہا میں آپ کو کسی پر ترجیح نہیں دے سکتا کیونکہ آپ میرے لیے باپ اور چچا دونوں ہیں۔ آپ نے فوراً انہیں آزاد کر کے اپنا منہ بولا بیٹا قرار دیا۔',
        storyPoints: [
            'بغیر کسی فدیے کے آزادی دینا جاہلیت کے ظلم پر محبت کی فتح تھی۔',
            'زید کے والد خود نبی کریم کے اخلاق دیکھ کر مطمئن ہو کر واپس لوٹے۔',
            'قرآن کریم میں تمام صحابہ میں سے صرف حضرت زید کا نام مبارک صراحت کے ساتھ آیا ہے۔',
        ],
        lessons: [
            'سچی محبت دل جیت لیتی ہے، زبردستی کبھی دل نہیں جیت سکتی۔',
            'خادموں اور کمزوروں کے ساتھ برتاؤ کسی بھی انسان کے اصل کردار کا آئینہ ہوتا ہے۔',
        ],
    },
    'md-quba-entry': {
        title: 'قبا میں قیام، پہلی مسجد اور مدینہ میں پرتپاک استقبال',
        detail: 'طویل ہجرت کے بعد جب آپ قبا پہنچے تو اہل مدینہ کی خوشی دیدنی تھی۔ آپ نے تقوی پر مبنی پہلی مسجد مسجد قبا تعمیر فرمائی اور جمعہ کے روز پہلی باقاعدہ نماز جمعہ ادا کی۔ مدینہ داخل ہوتے وقت ہر سردار مہمان نوازی کی درخواست کرتا مگر آپ نے مسکرا کر فرمایا اونٹنی کو چھوڑ دو، یہ اللہ کی طرف سے مامور ہے۔ وہ حضرت ابو ایوب انصاری کے گھر کے قریب بیٹھ گئی۔',
        storyPoints: [
            'مسجد قبا میں دو رکعت نماز ادا کرنے کا ثواب ایک عمرے کے برابر ہے۔',
            'حضرت ابو ایوب انصاری نے کمال ادب کے ساتھ آپ کی میزبانی کا شرف پایا۔',
            'مسجد نبوی کی زمین یتیم بچوں نے مفت دینی چاہی مگر آپ نے پوری قیمت ادا کر کے خریدی۔',
        ],
        lessons: [
            'یتیموں کی سخاوت کا ناجائز فائدہ نہ اٹھاؤ بلکہ پورا اور منصفانہ حق ادا کرو۔',
            'ہر نئے شہر اور مرحلے کی ابتدا عبادت اور محبت سے کرنی چاہیے۔',
        ],
    },
    'md-fasting-zakat-eid': {
        title: 'رمضان کے روزے، زکوۃ اور عیدین کی خوشیاں',
        detail: 'مدینہ کے دوسرے سال میں اللہ تعالی نے ماہ رمضان کے روزے، غریبوں کے حق کے طور پر زکوۃ اور خوشیاں بانٹنے کے لیے عید الفطر و عید الاضحی مقرر فرمائیں۔ ان عبادات نے انفرادی ایمان کو ایک ہمدرد، منظم اور خوشحال معاشرے میں تبدیل کر دیا۔',
        storyPoints: [
            'روزے نے نفس پر قابو اور بھوکوں کے درد کا سچا احساس پیدا کیا۔',
            'صدقہ فطر نے یقینی بنایا کہ عید کی صبح کوئی غریب بچہ بھوکا نہ رہے۔',
            'کھلے میدان میں عید کی نماز نے امیر و غریب سب کو ایک صف میں کھڑا کر دیا۔',
        ],
        lessons: [
            'حقیقی عبادت ہمیشہ بندے کو غریبوں کی عملی مدد کی طرف لے جاتی ہے۔',
            'پاکیزہ تہوار اور خوشیاں معاشرے کی محبتوں کو مضبوط بناتی ہیں۔',
        ],
    },
    'md-ifk-purity': {
        title: 'واقعہ افک — جھوٹی تہمت پر صبر اور حضرت عائشہ کی براءت',
        detail: 'منافقوں نے ایک سفر کے دوران حضرت عائشہ رضی اللہ عنہا پر نہایت تکلیف دہ جھوٹی تہمت لگائی جس سے پورا مدینہ ایک ماہ تک غمگین رہا۔ حضرت عائشہ نے لڑنے کے بجائے صبر جمیل کیا اور اللہ سے مدد مانگی۔ بالآخر اللہ تعالی نے سورہ نور کی دس آیات نازل فرما کر ان کی پاکیزگی کی گواہی دی اور قیامت تک کے لیے غیبت و جھوٹی افواہ پھیلانے کو حرام قرار دے دیا۔',
        storyPoints: [
            'حضرت ابو ایوب اور ان کی اہلیہ نے فوراً کہا ہم ایسا گمان بھی نہیں کر سکتے، عائشہ تو ہم سے کہیں بہتر ہیں۔',
            'سورہ نور نے بغیر تحقیق کے افواہ آگے پھیلانے کو بڑا گناہ قرار دیا۔',
            'حضرت ابو بکر نے اللہ کا حکم سن کر اس رشتہ دار کو معاف کر دیا اور دوبارہ مدد جاری رکھی۔',
        ],
        lessons: [
            'کسی بھی شخص کے خلاف بغیر تحقیق کے بری خبر یا افواہ کبھی آگے نہ بڑھاؤ۔',
            'ظلم کرنے والے کو اللہ کی خاطر معاف کر دینا سب سے اونچا روحانی مقام ہے۔',
        ],
    },
    'md-year-delegations': {
        title: 'عام الوفود — پورے عرب کی پرامن آمد',
        detail: 'فتح مکہ کے بعد پورے عرب سے ستر سے زائد قبائل کے وفود خوشی سے مدینہ پہنچ کر اسلام سیکھنے لگے۔ نبی کریم نے ہر وفد کی میزبانی فرمائی، نرمی سے سوالات کے جوابات دیے اور حضرت معاذ بن جبل جیسے مخلص معلمین کو یہ نصیحت کر کے بھیجا کہ لوگوں کے لیے آسانی پیدا کرنا اور خوشخبری سنانا، انہیں متنفر نہ کرنا۔',
        storyPoints: [
            'سورہ نصر میں اسی مبارک منظر کا ذکر آیا ہے کہ لوگ فوج در فوج دین الہی میں داخل ہو رہے ہیں۔',
            'حضرت معاذ کو یمن بھیجتے وقت قرآن و سنت کے ساتھ فہم و اجتہاد کی تربیت دی گئی۔',
            'طائف کے قبیلہ ثقیف کا بھی کمال عزت اور معافی کے ساتھ استقبال کیا گیا۔',
        ],
        lessons: [
            'دین کی تعلیم کو محبت، آسانی اور خوشخبری کے ساتھ پیش کرنا چاہیے۔',
            'مقامی اساتذہ کی تربیت دور دراز علاقوں میں علم کو مضبوط رکھتی ہے۔',
        ],
    },
    'md-hajj-announcement': {
        title: 'حجۃ الوداع کی تیاری — ایک لاکھ سے زائد حاجیوں کا قافلہ',
        detail: 'دسویں ہجری میں ایک لاکھ سے زائد مسلمان ایک ہی جیسے سادہ سفید احرام میں ملبوس ہو کر نبی کریم کے ساتھ حج کے لیے روانہ ہوئے جس نے بادشاہ اور مزدور کے ہر امتیاز کو مٹا دیا۔ آپ نے میدان عرفات میں انسانی حقوق، خواتین کے احترام، رنگ و نسل کے خاتمے اور سود کی حرمت کا تاریخی خطبہ دیا اور اسی روز آیت تکمیل دین نازل ہوئی۔',
        storyPoints: [
            'ہزاروں خواتین نے بھی مردوں کے شانہ بشانہ روحانی ذمہ داریوں کے ساتھ حج ادا کیا۔',
            'مناسک کی ترتیب میں غلطی پر آپ نے بار بار نرمی سے فرمایا کر لو، کوئی حرج نہیں۔',
            'آیت تکمیل دین سن کر حضرت ابو بکر رو پڑے کیونکہ وہ سمجھ گئے کہ اب رخصتی کا وقت قریب ہے۔',
        ],
        lessons: [
            'اللہ کے سامنے سب برابر ہیں، سفید احرام ہر تکبر کو مٹا دیتا ہے۔',
            'دین میں نرمی اور رحمت بنیادی اصول ہے، بے جا سختی نہیں۔',
        ],
    },
};
