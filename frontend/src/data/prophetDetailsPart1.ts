export interface ProphetExtraDetail {
    extraEn: string[];
    extraUr: string[];
}

/**
 * Rich documentary paragraphs (English + Urdu) appended to every timeline point
 * for Prophets 1–9 (Adam, Idris, Nuh, Hud, Salih, Ibrahim, Lut, Ismail, Ishaq).
 * Combined with each point's opening paragraph, every stage reads as 3 detailed paragraphs.
 */
export const PROPHET_DETAILS_PART_1: Record<string, ProphetExtraDetail> = {
    // 1. ADAM (AS)
    'adam-1': {
        extraEn: [
            'Classical scholars like Imam Ibn Kathir highlight that the angels were not objecting to Allah’s decree—their nature makes disobedience impossible. Instead, they humbly sought wisdom regarding a creature granted genuine moral agency, having previously witnessed corruption upon the Earth before humankind. Their words reflected awe at Allah’s majesty and absolute devotion to His glorification.',
            'Allah’s reply established a foundational principle of Islamic theology: apparent harm does not negate supreme divine wisdom. Out of humanity would emerge Prophets, martyrs, truthful scholars, and sincere worshippers whose voluntary love for Allah fulfills a purpose unreachable by beings without choice. Every human soul carries this noble trust (Amanah) from the very first announcement in the heavens.',
        ],
        extraUr: [
            'مفسرینِ کرام مثلاً امام ابن کثیر رحمہ اللہ واضح فرماتے ہیں کہ فرشتوں کا سوال اعتراض یا سرکشی ہرگز نہیں تھا، کیونکہ فرشتے معصوم ہوتے ہیں۔ وہ صرف حکمتِ الٰہی جاننا چاہتے تھے کہ آزاد ارادہ رکھنے والی مخلوق زمین پر کیسے رہے گی، کیونکہ وہ اس سے پہلے کی مخلوقات کے فساد کا مشاہدہ کر چکے تھے۔',
            'اللہ تعالیٰ کا جواب انسانی شرف کی عظیم دلیل بن گیا۔ اسی انسانی نسل سے انبیاء، صدیقین، شہداء اور اولیاء پیدا ہوئے جنہوں نے اختیار اور آزادی کے باوجود اپنی رضا سے اللہ کی بندگی کو چنا۔ یہ اعلان اس حقیقت کی یاد دہانی ہے کہ ہر انسان زمین پر اللہ کی امانت اور عظیم ذمہ داری کا امین ہے۔',
        ],
    },
    'adam-2': {
        extraEn: [
            'Authentic narrations in Sahih al-Bukhari and Sunan Abi Dawud describe how dust from across the entire Earth—white, black, red, brown, soft, and firm—was gathered to shape Adam (AS). This single origin explains why his descendants exhibit remarkable diversity in complexion, language, and temperament while belonging strictly to one shared human family.',
            'According to Sahih Muslim, Allah shaped Adam on a Friday, making that blessed day the crown of the week for believers. When the soul entered Adam’s body and reached his chest, he sneezed and instinctively uttered “Alhamdulillah” (All praise is due to Allah), and Allah replied “Yarhamukallah” (May Allah have mercy upon you)—establishing the earliest Sunnah of gratitude and mercy.',
        ],
        extraUr: [
            'صحیح احادیث میں آتا ہے کہ حضرت آدم علیہ السلام کی تخلیق کے لیے زمین کے مختلف خطوں سے مٹی جمع کی گئی—سفید، سیاہ، سرخ، نرم اور سخت۔ یہی وجہ ہے کہ اولادِ آدم رنگ، زبان اور مزاج میں مختلف ہونے کے باوجود حقیقت میں ایک ہی خاندان اور ایک ہی اصل سے تعلق رکھتی ہے۔',
            'صحیح مسلم کے مطابق یہ مبارک تخلیق جمعہ کے دن مکمل ہوئی، اسی لیے جمعہ تمام دنوں کا سردار قرار پایا۔ جب روح جسم میں داخل ہوئی تو حضرت آدم علیہ السلام نے سب سے پہلا کلمہ ”الحمد للہ“ ادا فرمایا اور اللہ تعالیٰ نے ”یرحمک اللہ“ فرما کر رحمت و شکر کی پہلی سنت جاری فرمائی۔',
        ],
    },
    'adam-3': {
        extraEn: [
            'The Quran places immense weight on knowledge as the defining criterion of human leadership. By teaching Adam the names and realities of created things, Allah demonstrated that true stewardship requires intellect, discernment, and ethical awareness—not merely physical power or blind ritual.',
            'When the angels acknowledged their limit—“Glory be to You; we have no knowledge except what You have taught us”—they modeled timeless intellectual humility. In Islam, every scholar and student is invited to honor this same spirit: pursue understanding earnestly while remembering that all true wisdom originates from Allah alone.',
        ],
        extraUr: [
            'قرآن مجید علم کو خلافتِ ارضی اور انسانی شرف کی اصل بنیاد قرار دیتا ہے۔ اللہ تعالیٰ نے حضرت آدم علیہ السلام کو اشیاء کے نام اور حقائق سکھا کر واضح فرمایا کہ زمین کی رہنمائی کے لیے محض طاقت نہیں بلکہ علم، شعور اور بصیرت لازمی شرط ہے۔',
            'فرشتوں کا عاجزانہ اعتراف—”سبحانک لا علم لنا الا ما علمتنا“—قیامت تک تمام اہلِ علم اور طلبہ کے لیے اخلاقی نمونہ ہے۔ حقیقی عالم وہی ہے جو جستجو و تحقیق میں محنت کرے مگر ہمیشہ تسلیم کرے کہ تمام علم اور حکمت کا سرچشمہ صرف اللہ تعالیٰ کی ذات ہے۔',
        ],
    },
    'adam-4': {
        extraEn: [
            'This prostration (sujud at-tahiyyah) was strictly an act of honor commanded by Allah—not worship of Adam, for worship belongs exclusively to the Creator. By obeying immediately, the angels proved that real nobility lies in submitting one’s intellect and will to divine command.',
            'Iblis, created from smokeless fire, committed the very first sin of pride and racism when he boasted “I am better than him.” His downfall teaches Muslims a sobering lesson: decades of worship mean nothing if the heart harbors arrogance, jealousy, or contempt toward others whom Allah has honored.',
        ],
        extraUr: [
            'فرشتوں کا سجدہ عبادت نہیں بلکہ تعظیمی سجدہ تھا جو خالص اللہ کے حکم کی تعمیل کے لیے تھا، کیونکہ عبادت صرف خالق کا حق ہے۔ فرشتوں نے بلا چون و چرا سرِ تسلیم خم کر کے ثابت کیا کہ اصل بزرگی اللہ کی فرمانبرداری میں ہے۔',
            'ابلیس، جو آگ سے پیدا کیا گیا تھا، تکبر اور نسلی برتری کے زعم میں مبتلا ہو کر کہنے لگا کہ ”میں اس سے بہتر ہوں۔“ اس واقعے میں قیامت تک یہ سبق پوشیدہ ہے کہ طویل عبادت بھی تکبر، حسد اور دوسروں کی تحقیر کے ساتھ بے کار ہو جاتی ہے۔',
        ],
    },
    'adam-5': {
        extraEn: [
            'The bond between Adam (AS) and Hazrat Hawwa (AS) establishes the foundational Islamic philosophy of marriage: companionship, mutual protection, emotional tranquility (sakinah), and shared spiritual responsibility. Neither was placed above the other in human dignity before Allah.',
            'Allah surrounded them with effortless provision so they would experience the sweetness of obedience inside Paradise. The solitary forbidden tree was not meant to deprive them, but to nurture conscious gratitude and teach that genuine freedom always thrives inside wise boundaries set by a loving Creator.',
        ],
        extraUr: [
            'حضرت آدم علیہ السلام اور حضرت حوا علیہا السلام کی رفاقت اسلامی ازدواجی فلسفے کی بنیاد رکھتی ہے: محبت، سکون، باہمی تحفظ اور مشترکہ دینی ذمہ داری۔ انسانی شرف اور اللہ کے قرب کے معیار میں دونوں ایک دوسرے کے بہترین ساتھی اور ہمدرد تھے۔',
            'جنت کی تمام نعمتوں کے درمیان ایک درخت کی ممانعت محرومی کے لیے نہیں بلکہ بندگی کے شعور اور شکر گزاری کی تربیت کے لیے تھی۔ اس سے یہ حقیقت واضح ہوتی ہے کہ حقیقی آزادی اور اطمینان اللہ تعالیٰ کی مقرر کردہ خوبصورت حدود کے اندر ہی پروان چڑھتا ہے۔',
        ],
    },
    'adam-6': {
        extraEn: [
            'Satan’s strategy has remained virtually unchanged across human history: he rarely invites sincere believers to blatant evil right away. Instead, he disguises temptation as wisdom, self-care, or harmless curiosity, using solemn-sounding promises to lower moral guardrails.',
            'Islamic creed preserves Adam’s honor strictly as a Prophet: his slip arose from forgetfulness and longing for enduring closeness to Paradise—not rebellion or malice. The instant the veil lifted, his conscience awakened deeply, proving that pure hearts immediately recoil from error once they recognize it.',
        ],
        extraUr: [
            'شیطان کا حربہ انسانی تاریخ کے ہر دور میں ایک جیسا رہا ہے: وہ مومن کو سیدھا کھلے گناہ کی دعوت نہیں دیتا بلکہ وسوسے کو خیر خواہی، فائدے اور ہمدردی کا لباس پہناتا ہے۔ جھوٹی قسموں اور پرکشش وعدوں سے انسان کی احتیاط کمزور کرنا اس کا پرانا طریقہ ہے۔',
            'اسلامی عقیدہ حضرت آدم علیہ السلام کی نبوی عظمت کی بھرپور حفاظت کرتا ہے: ان کی لغزش سرکشی یا ضد کے بجائے بشری بھول چوک اور ہمیشہ جنت میں رہنے کی خواہش کا نتیجہ تھی۔ جیسے ہی حقیقت کھلی، ان کے دل میں فوراً ندامت اور شرمندگی پیدا ہوئی۔',
        ],
    },
    'adam-7': {
        extraEn: [
            'Notice how deeply personal and sincere Adam’s repentance was: he did not blame Iblis, circumstances, or Hazrat Hawwa (AS). In direct humility before Allah, both spouses owned their mistake together and asked solely for forgiveness and mercy.',
            'Allah’s immediate acceptance of their repentance shatters despair for every generation. No matter how grievous a mistake may appear, the door of tawbah remains wide open until one’s final breath. True Islam views repentance not as a rare emergency, but as a joyful pathway back into divine embrace.',
        ],
        extraUr: [
            'حضرت آدم علیہ السلام اور حضرت حوا علیہا السلام کی توبہ کی سب سے بڑی خوبی کامل اعتراف اور عاجزی ہے: انہوں نے اپنی غلطی شیطان یا حالات پر ڈالنے کے بجائے خالص ندامت کے ساتھ اللہ کے حضور معافی اور رحمت کی التجا کی۔',
            'اللہ تعالیٰ کا فوراً توبہ قبول فرما لینا تمام نسلوں کے لیے امید کی کرن ہے۔ انسان کی خطا کتنی ہی بڑی کیوں نہ ہو، جب وہ سچے دل سے پلٹتا ہے تو رب کی رحمت اس سے کہیں زیادہ وسیع ہوتی ہے اور اسے دوبارہ بلند مقام عطا فرماتی ہے۔',
        ],
    },
    'adam-8': {
        extraEn: [
            'Descending to Earth marked the beginning of humanity’s purposeful stewardship, complete with agriculture, family building, seasons, craftsmanship, and moral tests. Every Prophet sent after Adam carried forward the same reassuring covenant: Allah never abandons His creation to walk alone in darkness.',
            'In authentic Islamic understanding, newborns arrive in a state of pure fitrah—innocent, untainted by ancestral blame, and naturally inclined toward recognizing One Creator. Life on Earth is therefore a dignified arena where faith, kindness, and perseverance ripen into everlasting reward.',
        ],
        extraUr: [
            'زمین پر نزول انسان کے لیے سزا نہیں بلکہ ایک باوقار آزمائش اور ذمہ داری کا آغاز تھا۔ یہاں عبادت کے ساتھ زراعت، ہنر، خاندان اور معاشرتی انصاف کے تمام پہلو شروع ہوئے اور اللہ نے ہدایت کا سلسلہ ہمیشہ جاری رکھنے کا وعدہ فرمایا۔',
            'اسلامی تعلیمات کے مطابق ہر بچہ فطرتِ سلیمہ پر یعنی بے گناہ اور پاک پیدا ہوتا ہے؛ کسی پر موروثی گناہ کا بوجھ نہیں۔ دنیا کی زندگی دراصل ایمان، نیکی، صبر اور خدمتِ خلق کے ذریعے ہمیشہ کی جنت کمانے کا سنہری موقع ہے۔',
        ],
    },
    'adam-9': {
        extraEn: [
            'The Quran recounts the tragedy of Qabil and Habil without romanticizing envy, showing how unchecked jealousy corrodes brotherhood, prayer, and conscience. Habil’s noble response—“If you raise your hand against me to kill me, I will not raise my hand against you”—exemplifies courageous restraint grounded in fear of Allah.',
            'When the raven scratched the earth to show Qabil how to bury his brother’s body, Qabil tasted bitter regret yet realized how weak human arrogance truly is. Islam honors the sanctity of every single innocent life, teaching that killing one unjustly resembles destroying all humankind.',
        ],
        extraUr: [
            'قرآن مجید نے قابیل اور ہابیل کے واقعے کے ذریعے واضح کیا کہ حسد اور انا کس طرح بھائی چارے، تقویٰ اور ضمیر کو تباہ کر دیتے ہیں۔ ہابیل کا پرامن اور باوقار جواب—کہ میں اللہ کے خوف سے تم پر ہاتھ نہیں اٹھاؤں گا—تقویٰ کی بلند ترین مثال ہے۔',
            'جب کوے نے زمین کھود کر دفنانے کا طریقہ سکھایا تو قابیل کو اپنی بے بسی اور پشیمانی کا شدید احساس ہوا۔ اسی واقعے کے بعد قرآن نے انسانی جان کی حرمت کا ابدی اصول بیان فرمایا کہ ایک بے گناہ کا قتل پوری انسانیت کے قتل کے مترادف ہے۔',
        ],
    },
    'adam-10': {
        extraEn: [
            'According to authentic Hadith in Sahih al-Bukhari, Allah granted Adam (AS) a vast lifespan of nearly a thousand years—after Adam graciously gifted forty years from his own appointed span to a bright future descendant, Prophet Dawud (AS). Throughout those centuries, Adam remained an active teacher of Tawhid.',
            'Upon his passing, angels themselves descended to teach humanity how to wash, shroud, and respectfully bury the deceased, establishing the funeral rites (janazah) observed worldwide to this day. Thus human civilization’s very first farewell was marked with dignity, prayer, and hope in the Hereafter.',
        ],
        extraUr: [
            'صحیح احادیث کے مطابق حضرت آدم علیہ السلام کی عمر تقریباً ایک ہزار سال کے قریب تھی۔ روایت میں آتا ہے کہ آپ نے اپنے نیک فرزند حضرت داؤد علیہ السلام کو اپنی عمر میں سے چالیس سال خوشی سے عطا فرما دیے تھے۔ صدیوں پر محیط زندگی آپ نے توحید کی تعلیم میں گزاری۔',
            'جب آپ کا وصال ہوا تو فرشتوں نے زمین پر اتر کر غسل، کفن اور تدفین کا باعزت طریقہ سکھایا تاکہ آئندہ نسلیں اپنے مرحومین کی تکریم کریں۔ یوں انسانیت کا پہلا الوداعی سفر بھی دعا، وقار اور آخرت کی امید کے ساتھ مکمل ہوا۔',
        ],
    },

    // 2. IDRIS (AS)
    'idris-1': {
        extraEn: [
            'Idris (AS) arose several generations after Adam (AS) and Shith (AS), preserving the pure monotheistic message during an era when early settlements began growing more complex and prosperous. His lineage kept revelation alive before the first great divergence into idolatry.',
            'Scholars note that his Arabic name Idris carries roots connected to studying (darasa), reflecting a lifetime devoted to learning revealed scrolls, reflecting on creation, and teaching others clearly without ever growing weary of truth.',
        ],
        extraUr: [
            'حضرت ادریس علیہ السلام حضرت آدم علیہ السلام اور حضرت شیث علیہ السلام کے چند پشتوں بعد تشریف لائے۔ اس دور میں انسانی بستیاں پھیل رہی تھیں اور آپ نے خالص توحید و ہدایت کی روشنی کو نہایت حکمت اور استقامت سے محفوظ رکھا۔',
            'مفسرین فرماتے ہیں کہ ”ادریس“ کا نام ”درس“ سے مناسبت رکھتا ہے جو اس بات کی دلیل ہے کہ آپ نے صحیفوں کے مطالعے، غور و فکر اور علم کی اشاعت میں پوری زندگی وقف کر رکھی تھی۔',
        ],
    },
    'idris-2': {
        extraEn: [
            'As cities expanded, subtle forgetfulness, pride, and neglect of the poor began creeping into human societies. Idris (AS) met these early cracks with gentle firmness—reminding communities that worship, prayer, fasting, and fairness in daily dealings belong inseparably together.',
            'His leadership modeled balance between spiritual devotion and social justice: he urged believers to remember Allah continuously while remaining honest, generous, and disciplined in how they spoke, traded, and cared for their families.',
        ],
        extraUr: [
            'بستیاں بڑھنے کے ساتھ معاشرتی غفلت، تکبر اور حقوق العباد سے لاپرواہی کے آثار نمایاں ہونے لگے۔ حضرت ادریس علیہ السلام نے نرمی مگر مضبوطی سے لوگوں کو نماز، روزے، ذکرِ الٰہی اور باہمی انصاف کی طرف متوجہ فرمایا۔',
            'آپ کی دعوت عبادت اور اخلاق کا حسین سنگم تھی: آپ نے سمجھایا کہ سچا دین صرف زبان کا اقرار نہیں بلکہ دیانت داری، سخاوت، حیا اور معاشرے کے کمزور طبقات کے ساتھ ہمدردی کا نام ہے۔',
        ],
    },
    'idris-3': {
        extraEn: [
            'Islamic historical tradition honors Idris (AS) as one of the earliest masters of writing with a reed pen, tailoring garments cleanly with a needle, and observing the precise order of celestial motion. Rather than viewing skill as worldly distraction, he turned every craft into remembrance of Allah.',
            'This legacy offers profound inspiration to modern learners, engineers, artisans, and professionals: excellence in useful knowledge and earning halal livelihood by one’s own hands is deeply beloved in Islam when anchored in sincerity and humility.',
        ],
        extraUr: [
            'اسلامی روایات میں حضرت ادریس علیہ السلام کو قلم سے لکھنے، سوئی دھاگے سے لباس سینے اور فلکیات و حساب کے ابتدائی ماہرین میں شمار کیا جاتا ہے۔ آپ نے دنیاوی ہنر اور فن کو اللہ کے ذکر سے جوڑ کر باوقار بنایا۔',
            'آج کے طلبہ، کاریگروں اور پیشہ ور افراد کے لیے آپ کی سیرت روشن مثال ہے کہ مفید علم سیکھنا اور اپنے ہاتھوں سے حلال روزی کمانا اسلام میں نہایت پسندیدہ اور باعثِ برکت عمل ہے۔',
        ],
    },
    'idris-4': {
        extraEn: [
            'Authentic Quranic praise joins Idris (AS) alongside Isma’il and Dhul-Kifl among the patient (as-Sabirin). Such patience was not passive endurance; it meant returning day after day to prayer, truthfulness (siddiq), and mercy even when societies drifted away.',
            'Whenever Allah names a servant as “Siddiq” (deeply truthful) and “Nabi” (Prophet), it signifies complete alignment between private conscience, spoken word, and outward deed—an inner beauty that invites Allah’s special mercy.',
        ],
        extraUr: [
            'قرآن مجید نے حضرت ادریس علیہ السلام کا ذکر حضرت اسماعیل اور حضرت ذوالکفل کے ساتھ صابرین کی صف میں فرمایا ہے۔ یہ صبر محض خاموشی نہیں بلکہ ہر حال میں سچائی، عبادت اور رحمت پر ثابت قدم رہنے کا نام تھا۔',
            'اللہ تعالیٰ نے آپ کو ”صدیق“ اور ”نبی“ جیسے بلند القاب سے نوازا جو اس بات کی گواہی ہے کہ آپ کا ظاہر، باطن، قول اور عمل ہر لحاظ سے سچائی اور اخلاص کے پیکر تھے۔',
        ],
    },
    'idris-5': {
        extraEn: [
            'Surah Maryam Ayat 57 summarizes his divine honor in breathtaking brevity: “And We raised him to a high station” (makanan ‘aliyya). Whether understood in spiritual rank, heavenly honor, or both, scholars agree it marks extraordinary closeness to Allah earned through sincerity and truth.',
            'His exalted ending reminds believers that genuine elevation is never measured by wealth, applause, or palaces on Earth, but by the rank a humble, truthful soul holds in the court of the Almighty.',
        ],
        extraUr: [
            'سورہ مریم آیت 57 میں اللہ تعالیٰ نے آپ کی عظمت کو مختصر مگر جامع الفاظ میں بیان فرمایا: ”اور ہم نے اسے بلند مقام پر اٹھا لیا۔“ مفسرین اسے روحانی بلندی اور آسمانی عزت دونوں معنوں میں غیر معمولی قربِ الٰہی قرار دیتے ہیں۔',
            'اس واقعے سے معلوم ہوتا ہے کہ انسان کا حقیقی مرتبہ دنیاوی شہرت یا دولت سے نہیں بلکہ اللہ کے حضور سچائی، تقویٰ اور عاجزی کے مقام سے طے ہوتا ہے۔',
        ],
    },
    'idris-6': {
        extraEn: [
            'During the miraculous Night Journey and Ascension (Isra wal-Mi’raj), Prophet Muhammad ﷺ ascended through the seven heavens, greeting chosen Prophets at each station. At the fourth heaven, he met Prophet Idris (AS), who warmly welcomed him saying: “Welcome, O righteous Prophet and righteous brother!”',
            'That timeless greeting across millennia reveals the unbroken unity of all Prophets: from Adam and Idris to Muhammad ﷺ, every single Messenger preached one faith, honored one God, and celebrated the same brotherhood of light.',
        ],
        extraUr: [
            'معراج کی مبارک رات جب حضور اکرم صلی اللہ علیہ وسلم ساتوں آسمانوں کے سفر پر تشریف لے گئے تو چوتھے آسمان پر حضرت ادریس علیہ السلام سے ملاقات ہوئی۔ آپ نے بڑی محبت سے فرمایا: ”خوش آمدید، اے نیک نبی اور نیک بھائی!“',
            'صدیوں بعد ہونے والی یہ ملاقات تمام انبیاء کی ابدی وحدت کا ثبوت ہے۔ حضرت آدم اور حضرت ادریس سے لے کر خاتم النبیین صلی اللہ علیہ وسلم تک سب انبیاء ایک ہی توحید اور ایک ہی پیغام کے علمبردار تھے۔',
        ],
    },

    // 3. NUH (AS)
    'nuh-1': {
        extraEn: [
            'Sahih al-Bukhari preserves the remarkable historical root of idol worship: righteous men named Wadd, Suwa‘, Yaghuth, Ya‘uq, and Nasr lived among Nuh’s ancestors. When they passed away, grieving people first made statues solely to remember their piety—without worshipping them.',
            'Once that first generation died and authentic knowledge faded, Satan gradually whispered to their descendants that their forefathers had actually prayed to those images. This cautionary history explains why Islam safeguards Tawhid strictly against exaggerating or venerating even the most righteous human beings.',
        ],
        extraUr: [
            'صحیح بخاری میں بت پرستی کے آغاز کی نہایت چشم کشا تاریخ محفوظ ہے۔ ود، سواع، یغوث، یعوق اور نسر دراصل پانچ نیک بزرگ تھے۔ ان کی وفات کے بعد لوگوں نے صرف ان کی یادگار کے طور پر مجسمے بنائے، شروع میں ان کی پوجا نہیں کی جاتی تھی۔',
            'مگر جب پہلی نسل گزر گئی اور علم ختم ہوا تو شیطان نے نئی نسل کے دل میں ڈال دیا کہ ان کے آبا انہی کی عبادت کرتے تھے۔ یہی وجہ ہے کہ اسلام بزرگوں کے احترام کے ساتھ توحید کی حفاظت پر انتہائی سختی سے زور دیتا ہے۔',
        ],
    },
    'nuh-2': {
        extraEn: [
            'Whereas Adam (AS) was the first Prophet guiding his own believing family, Nuh (AS) holds the historic honor of being the first Messenger (Rasul) dispatched to a society immersed in idol worship. His task was monumental: rebuilding belief from its very foundation.',
            'He began not by condemning people harshly, but by establishing sincere trust: he spoke clearly as a plain warner, demanded zero wealth or worldly rank, and kept his gaze fixed on rescuing souls from spiritual blindness.',
        ],
        extraUr: [
            'حضرت آدم علیہ السلام پہلے نبی تھے جن کا خاندان پہلے ہی موحد تھا، مگر حضرت نوح علیہ السلام تاریخ کے پہلے رسول ہیں جو باقاعدہ شرک و بت پرستی میں ڈوبی ہوئی قوم کی اصلاح کے لیے مبعوث فرمائے گئے۔',
            'آپ نے دعوت کا آغاز نفرت یا غصے کے بجائے خیر خواہی اور سچائی کے ساتھ فرمایا: آپ نے کوئی اجرت، شہرت یا حکومت طلب نہ کی اور واضح طور پر صرف اللہ کی توحید کی طرف بلایا۔',
        ],
    },
    'nuh-3': {
        extraEn: [
            'Surah Nuh paints an astonishing portrait of tireless da’wah across nine hundred and fifty years: Nuh (AS) called his people night and day, publicly in gatherings and privately door to door, gently pointing to rainfall, gardens, stars, and human creation as proofs of Allah’s mercy.',
            'Yet the elite leaders plugged their ears with their fingers and pulled their cloaks over their heads in stubborn defiance. Nuh’s unmatched perseverance sets the gold standard for every parent, teacher, and believer: results belong to Allah; our honor lies in sincere, patient effort.',
        ],
        extraUr: [
            'سورہ نوح میں ساڑھے نو سو سال کی مسلسل دعوت کا نہایت دل سوز نقشہ کھینچا گیا ہے۔ آپ نے دن رات، خفیہ اور علانیہ، ہر انداز سے قوم کو سمجھایا اور بارش، باغات، آسمان اور انسان کی تخلیق کے ذریعے اللہ کی رحمت کی نشانیاں دکھائیں۔',
            'مگر تکبر میں ڈوبے سردار کانوں میں انگلیاں ٹھونس لیتے اور کپڑے اوڑھ کر منہ پھیر لیتے تھے۔ حضرت نوح کا یہ بے مثال صبر ہر مومن اور معلم کو سکھاتا ہے کہ ہدایت دینا اللہ کے اختیار میں ہے؛ بندے کا کام صرف خلوص کے ساتھ کوشش کرنا ہے۔',
        ],
    },
    'nuh-4': {
        extraEn: [
            'The arrogant chieftains openly sneered at the poor, humble believers gathered around Nuh (AS), demanding he expel them before they would even consider listening. Nuh firmly refused to trade sincere humble souls for wealthy arrogance—proving that honor in Islam belongs to faith, never bank accounts.',
            'Only after nearly a millennium, when Allah revealed directly that no additional person from that hardened nation would ever believe, did Nuh raise his hands in final supplication—not out of personal vengeance, but solely because every future child born into that corrupt culture was being doomed to disbelief.',
        ],
        extraUr: [
            'مغرور سرداروں نے ایمان لانے کی شرط یہ رکھی کہ حضرت نوح پہلے ان غریب اور مسکین مومنوں کو اپنے پاس سے ہٹا دیں۔ آپ نے نہایت جرات سے انکار فرمایا اور ثابت کیا کہ اللہ کی نظر میں عزت دولت سے نہیں بلکہ ایمان اور اخلاص سے ہے۔',
            'جب تقریباً ایک ہزار برس گزرنے کے بعد وحی کے ذریعے یقین ہو گیا کہ اب اس قوم میں سے مزید کوئی ایمان نہیں لائے گا، تب آپ نے ذاتی غصے کے بجائے حق و انصاف کی بقا کے لیے فیصلہ کن دعا فرمائی۔',
        ],
    },
    'nuh-5': {
        extraEn: [
            'Under direct divine instruction (“under Our Eyes and Our revelation”), Nuh (AS) constructed a massive wooden vessel far from any ocean or rushing sea. Day after day, passersby erupted in laughter, mocking an aging Prophet hammering planks on dry earth.',
            'Nuh’s calm reply echoed through eternity: “If you ridicule us, then we will ridicule you just as you ridicule.” True faith never needs immediate applause—it trusts Allah’s blueprint even when skies look cloudless and the surrounding crowd calls obedience foolish.',
        ],
        extraUr: [
            'اللہ کے حکم اور براہِ راست وحی کی نگرانی میں حضرت نوح علیہ السلام نے سمندر سے دور خشک زمین پر ایک عظیم کشتی تیار کرنا شروع کی۔ آتے جاتے سردار ہنستے اور مذاق اڑاتے کہ صحرا میں کشتی کیوں بنا رہے ہو۔',
            'مگر آپ نے کمال اطمینان سے جواب دیا کہ آج تم ہم پر ہنستے ہو، کل تم دیکھو گے کہ انجام کس کا ہوتا ہے۔ سچا ایمان دنیا کی واہ واہ کا محتاج نہیں بلکہ اللہ کے حکم پر مکمل بھروسے کا نام ہے۔',
        ],
    },
    'nuh-6': {
        extraEn: [
            'The appointed sign was unmistakably clear: when water began gushing upward from the clay baking oven (at-tannur), the decree had arrived. Alongside relentless rain from torn skies, springs burst open from the very heart of the earth.',
            'With calm precision, Nuh (AS) boarded every believer—only a small faithful band after centuries of preaching—along with pairs of every species so life would renew harmoniously afterward. Not one creature boarded by chance; every breath was preserved by divine mercy.',
        ],
        extraUr: [
            'فیصلے کی نشانی یہ مقرر تھی کہ جب تنور سے پانی ابلنے لگے تو فوراً کشتی میں سوار ہو جانا۔ پھر وہ وقت آیا کہ آسمان سے موسلادھار بارش برسی اور زمین کے چشمے بھی پوری قوت سے پھٹ پڑے۔',
            'صدیوں کی دعوت کے بعد ایمان لانے والے چند مخلص افراد اور ہر جاندار کا ایک ایک جوڑا کشتی میں محفوظ کر لیا گیا تاکہ طوفان کے بعد زمین پر زندگی کا سلسلہ نئے سرے سے رحمت کے ساتھ شروع ہو سکے۔',
        ],
    },
    'nuh-7': {
        extraEn: [
            'As mountain-high waves roared around the Ark, Nuh’s fatherly heart broke at the sight of his own son refusing to board, shouting back arrogantly that he would climb a tall mountain for safety. Nuh pleaded desperately: “O my son, come aboard with us and do not be with the disbelievers!”',
            'No wave, peak, or human fortress can shelter anyone who runs away from Allah’s mercy. The roaring waters swept the stubborn son away in an instant—reminding every parent and child alike that true safety is found only inside faith, never in pride or worldly status.',
        ],
        extraUr: [
            'پہاڑوں جیسی موجوں کے درمیان حضرت نوح علیہ السلام نے اپنے بیٹے کو کنارے پر دیکھا تو باپ کی شفقت تڑپ اٹھی۔ آپ نے پکار کر کہا: ”اے میرے بیٹے! ہمارے ساتھ سوار ہو جا اور کافروں کا ساتھی مت بن!“ مگر بیٹا غرور میں بولا کہ میں اونچے پہاڑ پر چڑھ کر بچ جاؤں گا۔',
            'مگر اللہ کے عذاب کے سامنے نہ کوئی پہاڑ کام آیا اور نہ کوئی دنیاوی سہارا۔ پل بھر میں موجیں ان دونوں کے درمیان حائل ہو گئیں—یہ منظر قیامت تک سکھاتا ہے کہ حقیقی پناہ صرف اللہ کی فرمانبرداری میں ہے۔',
        ],
    },
    'nuh-8': {
        extraEn: [
            'When Nuh (AS) humbly reminded Allah of the promise to save his family, Allah corrected him with tender firmness: “Indeed, he is not of your family; indeed, he is one whose work was unrighteous.” Thus the Quran elevated spiritual kinship far above blood ties when faith is severed.',
            'Immediately, Nuh sought refuge and forgiveness from Allah without hesitation—a breathtaking example of prophetic humility. Once the divine command rang out—“O Earth, swallow your water, and O sky, withhold”—the entire storm fell silent in perfect obedience.',
        ],
        extraUr: [
            'جب حضرت نوح علیہ السلام نے عاجزی سے اپنے بیٹے کو ”اپنا گھر والا“ کہہ کر دعا کی تو اللہ تعالیٰ نے محبت بھری تنبیہ فرمائی کہ ”وہ تمہارے اہل میں سے نہیں، اس کا عمل غیر صالح ہے۔“ یوں قرآن نے ایمان کے رشتے کو خون کے رشتے سے مقدم قرار دیا۔',
            'آپ نے فوراً معذرت اور استغفار فرمایا۔ پھر اللہ کا جلالی حکم جاری ہوا: ”اے زمین اپنا پانی نگل لے اور اے آسمان تھم جا!“ اور لمحوں میں طوفان تھم کر کشتی کوہِ جودی پر جا ٹہری۔',
        ],
    },
    'nuh-9': {
        extraEn: [
            'Coming to rest upon Mount Judi, Allah greeted Nuh (AS) and his tiny community with enduring peace: “O Nuh, disembark in peace from Us and blessings upon you and upon nations from those with you.” Every living human today descends from those grateful survivors.',
            'That sacred second dawn stands as a lasting promise for believers facing overwhelming odds: darkness may appear endless for a season, yet Allah always preserves truth, calms the storm, and plants fresh peace after the hardest trials.',
        ],
        extraUr: [
            'کوہِ جودی پر اترتے وقت اللہ تعالیٰ نے سلامتی اور برکت کا مژدہ سنایا: ”اے نوح! ہماری طرف سے سلامتی اور برکتوں کے ساتھ اترو۔“ آج دنیا میں آباد پوری انسانیت انہی شکر گزار اور باایمان بچنے والوں کی نسل سے ہے۔',
            'یہ نیا آغاز ہر اس مومن کے لیے تسلی ہے جو مشکلات کے طوفان میں گھرا ہو: آزمایش کتنی ہی طویل کیوں نہ لگے، آخرکار اللہ تعالیٰ حق کو بچا لیتا ہے اور صبر کرنے والوں کو امن اور برکت عطا فرماتا ہے۔',
        ],
    },

    // 4. HUD (AS)
    'hud-1': {
        extraEn: [
            'Living in the fertile crescent of al-Ahqaf in southern Arabia, the mighty people of ‘Ad were renowned for towering stature, unmatched architecture, lush orchards, and immense wealth. The Quran describes their lost metropolis of Iram as adorned with pillars unlike anything else created in the lands.',
            'Yet material abundance gradually blinded them to their Creator. Instead of bowing in gratitude for strength and prosperity, they grew arrogant—boasting loudly: “Who is greater than us in strength?” forgetting that the One who shaped them was infinitely stronger.',
        ],
        extraUr: [
            'جنوبی عرب کے زرخیز خطے احقاف میں آباد قومِ عاد اپنے غیر معمولی قد کاٹھ، عظیم الشان عمارات، ہرے بھرے باغات اور بے پناہ طاقت کے لیے مشہور تھی۔ قرآن نے ان کے شہر ارم ذات العماد کو بے مثل تعمیر قرار دیا ہے۔',
            'مگر خوشحالی اور قوت نے انہیں شکر گزار بنانے کے بجائے تکبر میں مبتلا کر دیا۔ وہ فخر سے پکارنے لگے کہ ”ہم سے زیادہ طاقتور کون ہے؟“ اور یہ بھول گئے کہ جس خالق نے انہیں طاقت دی وہ سب سے زیادہ غالب ہے۔',
        ],
    },
    'hud-2': {
        extraEn: [
            'Sent directly from among their own kinsmen, Prophet Hud (AS) addressed them with warm brotherhood: “O my people, worship Allah; you have no deity other than Him.” He never sounded like an outsider seeking power, insisting openly that his reward rested solely with Allah.',
            'Remarkably, Hud connected spiritual repentance directly to worldly blessing: he promised that turning back to Allah in istighfar would unlock abundant rain and multiply their strength—showing that true faith elevates both heart and civilization.',
        ],
        extraUr: [
            'حضرت ہود علیہ السلام انہی کی برادری میں سے ایک نہایت خیر خواہ رہنما بن کر اٹھے اور محبت سے فرمایا: ”اے میری قوم! صرف اللہ کی عبادت کرو، اس کے سوا تمہارا کوئی معبود نہیں۔“ آپ نے کسی اجرت یا دنیاوی فائدے کا مطالبہ نہ کیا۔',
            'آپ نے توبہ و استغفار کو دنیاوی برکت سے بھی جوڑا کہ اگر تم اللہ کی طرف پلٹو گے تو وہ تم پر بھرپور بارش نازل فرمائے گا اور تمہاری قوت میں مزید اضافہ کرے گا۔',
        ],
    },
    'hud-3': {
        extraEn: [
            'Hud (AS) bravely exposed a timeless sickness of wealthy empires: erecting towering landmarks on every hilltop solely for vanity, and striking weaker neighbors ruthlessly like merciless tyrants. Faith in Islam never ignores economic exploitation or cruelty.',
            'He reminded them pointedly that they were building fortresses as if they would live forever on Earth—warning that every brick laid upon arrogance eventually crumbles unless grounded in justice, humility, and fear of the Day of Judgment.',
        ],
        extraUr: [
            'حضرت ہود علیہ السلام نے قوم کے دو بڑے امراض کی نشاندہی فرمائی: محض نمائش اور فخر کے لیے بلند عمارتیں کھڑی کرنا، اور کمزوروں پر بے رحم جابروں کی طرح ظلم ڈھانا۔ اسلام عبادت کو معاشرتی انصاف سے الگ نہیں کرتا۔',
            'آپ نے انہیں یاد دلایا کہ تم ایسے مضبوط قلعے بناتے ہو گویا ہمیشہ دنیا میں زندہ رہو گے، حالانکہ تکبر اور ظلم پر قائم کوئی بھی سلطنت اللہ کے عدل کے سامنے ٹک نہیں سکتی۔',
        ],
    },
    'hud-4': {
        extraEn: [
            'Threatened, mocked as foolish, and even accused of being struck mad by their false idols, Hud (AS) never retreated an inch. His famous challenge stands among the bravest speeches in human history: “Call all your false gods together and plot against me right now—for I have relied solely upon Allah, my Lord and your Lord!”',
            'Such fearless serenity arises from unshakable Tawhid: when a believer knows that not a single creature moves except by Allah’s permission, intimidation loses all power over the heart.',
        ],
        extraUr: [
            'جب سرداروں نے آپ کو بے وقوف کہا اور جھوٹے بتوں کے غضب سے ڈرایا تو حضرت ہود علیہ السلام نے کمال جرات سے للکار کر فرمایا: ”تم سب اور تمہارے معبود مل کر میرے خلاف جو تدبیر کرنا چاہو کر لو، میں نے صرف اللہ پر بھروسہ کیا ہے جو میرا اور تمہارا رب ہے!“',
            'یہ بے خوفی خالص توحید کا ثمر ہے۔ جب بندے کو یقین ہو جائے کہ اللہ کی مرضی کے بغیر کوئی ذرہ بھی حرکت نہیں کر سکتا تو دنیا کی ہر دھمکی دل سے نکل جاتی ہے۔',
        ],
    },
    'hud-5': {
        extraEn: [
            'After prolonged drought softened nothing in their stubborn hearts, a dark, massive cloud swept across the horizons toward their valleys. Instantly they celebrated with foolish relief: “This is a cloud bringing us rain!”',
            'Hud (AS) revealed the chilling truth: it was not gentle rain—it was the very punishment they had mocked and dared to hasten. How easily arrogant souls mistake divine warning signs for reassurance when conscience has grown numb.',
        ],
        extraUr: [
            'مسلسل خشک سالی کے بعد جب ایک سیاہ گھٹا ان کی وادیوں کی طرف بڑھتی دکھائی دی تو وہ خوشی سے چلا اٹھے کہ ”یہ تو بادل ہے جو ہم پر بارش برسائے گا!“',
            'حضرت ہود علیہ السلام نے حقیقت واضح فرمائی کہ یہ رحمت کی بارش نہیں بلکہ وہی عذاب ہے جس کی تم جلدی مچا رہے تھے۔ تکبر انسان کی بصیرت چھین لیتا ہے اور وہ تنبیہ کو بھی خوشخبری سمجھ بیٹھتا ہے۔',
        ],
    },
    'hud-6': {
        extraEn: [
            'For seven consecutive freezing nights and eight relentless days, a furious howling wind roared over ‘Ad, lifting strong men off the ground and hurling them down like hollowed palm trunks. Yet inside that very storm, Allah wrapped Hud (AS) and his humble believers in complete safety.',
            'Today, only silent ruins beneath shifting desert sands bear witness to an empire that once deemed itself invincible. The story of ‘Ad teaches every generation that no wealth, muscle, or skyline can ever shield arrogance from the decree of Allah.',
        ],
        extraUr: [
            'مسلسل سات راتیں اور آٹھ دن ایک خوفناک اور تند و تیز آندھی چلتی رہی جس نے طاقتور لوگوں کو کھجور کے کھوکھلے تنوں کی طرح اٹھا کر پٹخ دیا، جبکہ حضرت ہود علیہ السلام اور ان کے باایمان ساتھی اللہ کی رحمت سے بالکل محفوظ رہے۔',
            'آج صرف ریت کے نیچے خاموش کھنڈرات ان لوگوں کی عبرت کا نشان ہیں جو خود کو ناقابلِ شکست سمجھتے تھے۔ یہ واقعہ ہر دور کو یاد دلاتا ہے کہ حقیقی طاقت اور حفاظت صرف اللہ کی اطاعت میں ہے۔',
        ],
    },

    // 5. SALIH (AS)
    'salih-1': {
        extraEn: [
            'Inheriting the legacy after ‘Ad, the tribe of Thamud carved astonishing palaces, meeting halls, and tombs directly into the solid sandstone cliffs of Al-Hijr (modern-day Mada’in Salih). Their engineering skills drew admiration from travelers passing along Arabian caravan routes.',
            'Yet just as before, blessing bred forgetfulness. Instead of learning humility from the ruined monuments of ‘Ad, Thamud placed false gods inside magnificent stone chambers and believed solid mountains would protect them forever.',
        ],
        extraUr: [
            'قومِ عاد کے بعد ثمود نے الحجر (مدائن صالح) کی مضبوط چٹانوں کو تراش کر شاندار محلات اور مسکن تعمیر کیے۔ ان کی تعمیراتی مہارت عرب کے قافلوں کے لیے حیرت کا باعث تھی۔',
            'مگر افسوس کہ انہوں نے قومِ عاد کے انجام سے عبرت نہیں پکڑی اور اپنی مضبوط پہاڑی بستیوں پر غرور کرتے ہوئے بت پرستی اور تکبر کی راہ اپنا لی۔',
        ],
    },
    'salih-2': {
        extraEn: [
            'Before prophethood, young Salih (AS) was admired across Thamud for his honesty, sharp wisdom, and spotless character—they literally said: “O Salih, you were among us a figure of hope before this!” His clean reputation gave his message undeniable moral weight.',
            'The moment he called them away from ancestral idols toward pure Tawhid, however, their admiration flipped into bitter resistance. Truth often faces the loudest pushback not when a speaker lacks character, but when truth challenges cherished pride.',
        ],
        extraUr: [
            'نبوت سے قبل حضرت صالح علیہ السلام پوری قوم میں دیانت داری، دانائی اور بلند اخلاق کی وجہ سے نہایت محبوب تھے؛ خود قوم نے کہا: ”اے صالح! اس سے پہلے تو ہم تم سے بڑی امیدیں وابستہ کیے ہوئے تھے!“',
            'مگر جیسے ہی آپ نے آبائی بتوں کو چھوڑ کر صرف ایک اللہ کی بندگی کا پیغام دیا، وہی تعریف مخالفت میں بدل گئی۔ حق کی مخالفت اس لیے نہیں ہوتی کہ داعی میں کمی ہے بلکہ اس لیے کہ حق تکبر کو چوٹ پہنچاتا ہے۔',
        ],
    },
    'salih-3': {
        extraEn: [
            'Demanding an impossible sign to silence him, the leaders pointed to a towering solid rock and challenged Salih (AS) to bring forth a pregnant she-camel from inside it. After sincere prayer, the stone split open and a magnificent living she-camel emerged before their stunned eyes.',
            'Allah set a crystal-clear fairness test: the well water would be shared equitably—one full day for the miraculous she-camel, and one full day for the entire town. The miracle served both as proof of prophethood and a daily lesson in respecting sacred boundaries.',
        ],
        extraUr: [
            'سرداروں نے خاموش کرنے کے لیے شرط رکھی کہ اگر سچے ہو تو اس ٹھوس چٹان سے ایک حاملہ اونٹنی نکال دکھاؤ۔ حضرت صالح کی دعا سے سب کے سامنے چٹان پھٹی اور ایک شاندار زندہ اونٹنی برآمد ہوئی۔',
            'اللہ تعالیٰ نے انصاف کا آسان امتحان مقرر فرمایا کہ ایک دن اونٹنی پانی پئے گی اور اگلے دن پوری بستی۔ یہ معجزہ نبوت کی دلیل بھی تھا اور اللہ کی حدود کے احترام کی روزانہ آزمائش بھی۔',
        ],
    },
    'salih-4': {
        extraEn: [
            'Rather than bow in awe before an unmistakable miracle, nine brazen ringleaders conspired behind closed doors to spread chaos across Al-Hijr. Driven by arrogance and hatred for limits, they convinced a reckless outlaw to ambush and hamstring Allah’s peaceful she-camel.',
            'Even after committing that brutal crime, they dared Salih openly: “Bring upon us what you threaten, if you are truly among the messengers!” Such defiance shows how quickly pride turns from doubting truth to openly mocking divine justice.',
        ],
        extraUr: [
            'ایسا کھلا معجزہ دیکھ کر ایمان لانے کے بجائے نو بدنام سرغنوں نے خفیہ سازش کی اور ایک شقی انسان کو آمادہ کر کے اللہ کی اس بے ضرر اونٹنی کو بے دردی سے ہلاک کر ڈالا۔',
            'اس ظلم پر نادم ہونے کے بجائے وہ ڈھٹائی سے پکارے: ”اگر تم واقعی رسول ہو تو وہ عذاب لے آؤ جس کی دھمکی دیتے ہو!“ جب تکبر حد سے بڑھ جائے تو انسان خود اپنی تباہی کو آواز دینے لگتا ہے۔',
        ],
    },
    'salih-5': {
        extraEn: [
            'Salih (AS) delivered a sobering countdown: “Enjoy yourselves in your homes for three days—that is a promise not to be belied.” Scholars record that day by day, the faces of the defiant transformed—turning pale yellow, then crimson red, then jet black—yet still they plotted murder.',
            'Under cover of darkness, the nine conspirators swore secretly to assassinate Salih and his innocent family at night. Allah Himself shielded His Prophet, making the plot collapse directly onto the heads of those who devised it.',
        ],
        extraUr: [
            'حضرت صالح علیہ السلام نے تنبیہ فرمائی کہ ”اپنے گھروں میں صرف تین دن اور فائدہ اٹھا لو، یہ وہ وعدہ ہے جو ہرگز جھوٹا نہ ہو گا۔“ روایات کے مطابق ہر دن نافرمانوں کے چہرے کا رنگ بدلتا رہا، مگر سرکشی نہ تھمی۔',
            'اندھیری رات میں ان نو سازشیوں نے حضرت صالح اور ان کے گھر والوں کو قتل کرنے کی قسم کھائی، مگر اللہ تعالیٰ نے اپنے نبی کو مکمل حفاظت عطا فرمائی اور سازش کرنے والے خود اپنی ہی چال میں تباہ ہوئے۔',
        ],
    },
    'salih-6': {
        extraEn: [
            'At sunrise following the third night, a shattering sonic blast (as-sayhah) tore through the valleys alongside a violent tremor, silencing every stone palace in a single moment. No fortress carved into solid rock could offer even one second of protection.',
            'As Salih (AS) turned away safely with his faithful followers, he paused with aching compassion saying: “O my people, I had certainly conveyed to you the message of my Lord and advised you, but you do not like advisors.” Centuries later, Prophet Muhammad ﷺ cautioned travelers passing Al-Hijr to enter only weeping with humility.',
        ],
        extraUr: [
            'چوتھی صبح ایک زبردست اور ہولناک چیخ اور زلزلے نے پوری بستی کو لمحوں میں خاموش کر دیا۔ چٹانوں میں تراشے گئے مضبوط قلعے بھی اللہ کے فیصلے کو ایک لمحے کے لیے نہ روک سکے۔',
            'روانگی کے وقت حضرت صالح نے نہایت غمگینی سے فرمایا: ”اے میری قوم! میں نے تمہیں اپنے رب کا پیغام پہنچایا اور خیر خواہی کی، مگر تمہیں خیر خواہ پسند ہی نہ تھے۔“ صدیوں بعد حضور صلی اللہ علیہ وسلم نے بھی اس مقام سے عبرت اور عاجزی کے ساتھ گزرنے کی تلقین فرمائی۔',
        ],
    },

    // 6. IBRAHIM (AS)
    'ibrahim-1': {
        extraEn: [
            'Growing up in a society—and even a household—that profited directly from carving and selling idols, young Ibrahim (AS) refused to surrender his conscience to blind tradition. Gently yet courageously, he asked his father Azar: “Why do you worship what neither hears nor sees nor benefits you at all?”',
            'His celebrated contemplation of the star, moon, and sun was never personal doubt—as Tafsir scholars clarify, it was a brilliant rhetorical lesson dismantling star-worship step by step. When each celestial body set, he declared clearly: “I have turned my face toward He who created the heavens and the earth!”',
        ],
        extraUr: [
            'ایسے معاشرے اور گھرانے میں پرورش پاتے ہوئے جہاں بت تراشنا ہی پیشہ تھا، نوجوان حضرت ابراہیم علیہ السلام نے اندھی تقلید کو مسترد کر دیا اور نہایت ادب سے والد آذر سے پوچھا: ”آپ اس چیز کی عبادت کیوں کرتے ہیں جو نہ سنتی ہے، نہ دیکھتی ہے اور نہ کوئی فائدہ پہنچاتی ہے؟“',
            'ستارے، چاند اور سورج کے ڈوبنے پر آپ کا استدلال شک نہیں بلکہ شرک کے خلاف ایک زبردست عقلی دلیل تھی۔ آخر میں آپ نے اعلان فرمایا: ”میں نے اپنا رخ پوری طرح اس ذات کی طرف کر لیا جس نے آسمانوں اور زمین کو پیدا کیا۔“',
        ],
    },
    'ibrahim-2': {
        extraEn: [
            'Waiting until the city emptied for its grand festival, Ibrahim (AS) entered the idol temple and shattered every statue except the largest one—draping the heavy axe around its neck. When furious priests dragged him forward demanding who had done this, Ibrahim delivered a piercing logical trap.',
            '“Rather, this biggest one did it—so ask them, if they can speak!” Exposed before the whole crowd, their heads dropped in embarrassment as they admitted: “You already know these cannot speak!” Ibrahim’s fearless wit proves that pure truth requires zero violence against conscience—only clear reason.',
        ],
        extraUr: [
            'جب پورا شہر تہوار کے لیے باہر نکل گیا تو حضرت ابراہیم علیہ السلام نے بت خانے میں جا کر چھوٹے تمام بت توڑ دیے اور کلہاڑی سب سے بڑے بت کے کندھے پر لٹکا دی۔ واپس آ کر لوگوں نے غصے سے سوال کیا تو آپ نے نہایت ذہانت سے جواب دیا۔',
            'آپ نے فرمایا: ”یہ کام اسی بڑے بت نے کیا ہو گا، اگر یہ بول سکتے ہیں تو انہی سے پوچھ لو!“ اس دلیل سے سب کے سر شرم سے جھک گئے اور انہیں خود ماننا پڑا کہ یہ پتھر بول نہیں سکتے۔',
        ],
    },
    'ibrahim-3': {
        extraEn: [
            'Defeated in logic, tyrants always resort to brute force. The rulers piled timber for weeks into a roaring furnace so ferocious no bird could fly above it, then catapulted young Ibrahim straight into the flames. At that breathtaking instant, Angel Jibril offered help—yet Ibrahim replied: “Hasbunallahu wa ni‘mal-wakil — Allah is sufficient for me!”',
            'Allah Himself issued one of history’s most unforgettable decrees: “O fire, be coolness and peace upon Ibrahim!” Only the ropes binding his wrists burned away; scholars relate those days in the furnace were among the sweetest, calmest days of his entire life.',
        ],
        extraUr: [
            'دلیل میں شکست کھا کر ظالموں نے تشدد کا سہارا لیا اور ہفتوں لکڑیاں جمع کر کے خوفناک الاؤ جلایا اور آپ کو منجنیق کے ذریعے آگ میں پھینک دیا۔ اس نازک لمحے میں حضرت ابراہیم کا کامل توکل دیکھ کر ”حسبنا اللہ ونعم الوکیل“ کی شان روشن ہوئی۔',
            'اللہ تعالیٰ نے براہِ راست آگ کو حکم فرمایا: ”اے آگ! ابراہیم پر ٹھنڈی اور سلامتی والی بن جا۔“ صرف رسیوں کے بندھن جلے، اور حضرت ابراہیم کے لیے وہ لمحے زندگی کے پرسکون ترین لمحوں میں شمار ہوئے۔',
        ],
    },
    'ibrahim-4': {
        extraEn: [
            'Summoned before the arrogant King Nimrod who claimed absolute control over life and death, Ibrahim (AS) refused to be dazzled by crowns or guards. When Nimrod foolishly spared one prisoner and executed another to mimic divine power, Ibrahim didn’t waste breath arguing semantics.',
            'Instead, he shifted to a cosmic reality no king could imitate: “Indeed, Allah brings up the sun from the east—so bring it up from the west!” Instantly Nimrod stood utterly stunned and speechless (fa-buhital-ladhi kafara), proving that worldly power crumbles before simple divine truth.',
        ],
        extraUr: [
            'جب مغرور بادشاہ نمرود نے خود کو زندگی اور موت کا مالک ثابت کرنے کے لیے ایک قیدی کو چھوڑ دیا اور دوسرے کو قتل کروا دیا تو حضرت ابراہیم علیہ السلام نے الجھنے کے بجائے ایک فیصلہ کن دلیل پیش فرمائی۔',
            'آپ نے فرمایا: ”بے شک اللہ سورج کو مشرق سے نکالتا ہے، اب تم اسے مغرب سے نکال کر دکھاؤ!“ یہ سن کر نمرود ہکا بکا اور لاجواب رہ گیا۔ دنیاوی اقتدار سادہ اور روشن حق کے سامنے ہمیشہ بے بس ہو جاتا ہے۔',
        ],
    },
    'ibrahim-5': {
        extraEn: [
            'Choosing pure faith over comfort in Babylon, Ibrahim (AS) migrated westward with his devoted wife Hazrat Sarah (AS) and his nephew Prophet Lut (AS). His hijrah established an enduring pattern: whenever homeland hostility chokes faith, moving for Allah’s sake opens unimaginable doors of blessing.',
            'In Egypt, when a corrupt tyrant attempted to harm Hazrat Sarah (AS), Allah paralyzed the tyrant’s hand thrice in answer to her sincere prayer. Struck with awe, the king released her honorably and gifted the righteous Egyptian noblewoman Hazrat Hajra (AS)—who would become the honored mother of Ismail (AS).',
        ],
        extraUr: [
            'بابل کا وطن اور آرام چھوڑ کر حضرت ابراہیم علیہ السلام نے اپنی شریکِ حیات حضرت سارہ علیہا السلام اور بھتیجے حضرت لوط علیہ السلام کے ساتھ اللہ کی راہ میں ہجرت فرمائی۔ یہ ہجرت آئندہ نسلوں کے لیے ایمان پر قربانی کی روشن مثال بن گئی۔',
            'مصر کے سفر کے دوران جب ایک ظالم بادشاہ نے حضرت سارہ علیہا السلام کو نقصان پہنچانا چاہا تو آپ کی دعا سے اللہ نے اسے تین بار بے بس کر دیا۔ خوفزدہ ہو کر بادشاہ نے آپ کو باعزت رخصت کیا اور نیک خاتون حضرت ہاجرہ علیہا السلام کو خدمت کے لیے عطا فرمایا جو آگے چل کر حضرت اسماعیل علیہ السلام کی والدہ بنیں۔',
        ],
    },
    'ibrahim-6': {
        extraEn: [
            'Standing in the barren, sun-baked valley of Bakkah with only a waterskin and a small pouch of dates, Ibrahim (AS) obeyed a command that broke every ordinary human instinct. Walking away silently, his heartfelt prayer in Surah Ibrahim Ayat 37 begged Allah to make that desolate valley a sanctuary of prayer and provision.',
            'When Hazrat Hajra (AS) ran seven urgent laps between Safa and Marwah searching for water for crying baby Ismail, her blend of absolute trust and determined action earned the eternal miracle of Zamzam—and to this very day, millions of pilgrims retrace her courageous footsteps during every Hajj and Umrah.',
        ],
        extraUr: [
            'مکہ کی بے آب و گیاہ وادی میں صرف ایک مشکیزہ اور تھوڑی کھجوریں چھوڑ کر واپس مڑنا عام انسانی بساط سے باہر تھا، مگر حضرت ابراہیم علیہ السلام نے اللہ کے حکم پر مکمل تسلیم کیا اور سورہ ابراہیم آیت 37 میں اس وادی میں نماز اور رزق کی دعا فرمائی۔',
            'حضرت ہاجرہ علیہا السلام نے کامل توکل کے ساتھ عملی کوشش کی انتہا کرتے ہوئے صفا اور مروہ کے درمیان سات چکر لگائے۔ اللہ نے ان کی قربانی کو ایسا قبول فرمایا کہ زمزم کا لازوال چشمہ جاری ہوا اور آج کروڑوں حاجی ہر سال ان کی سنت ادا کرتے ہیں۔',
        ],
    },
    'ibrahim-7': {
        extraEn: [
            'In his twilight years, after praying faithfully for a righteous heir, Allah tested Ibrahim (AS) with the hardest command a father could imagine: sacrificing his beloved, long-awaited son Ismail (AS). Both father and son demonstrated breathtaking submission—Ismail responding calmly: “O my father, do as you are commanded; you will find me patient!”',
            'At the razor’s edge of complete obedience, Allah immediately stopped the blade and redeemed Ismail with a magnificent ram from Paradise. That supreme moment gave the Ummah Eid al-Adha and the timeless reminder: Allah never wants human suffering—He cherishes hearts willing to place Him above every worldly love.',
        ],
        extraUr: [
            'بڑھاپے میں طویل دعاؤں کے بعد ملنے والے پیارے بیٹے کی قربانی کا حکم ایک باپ کے لیے تاریخ کی سخت ترین آزمائش تھی۔ مگر باپ اور بیٹے دونوں نے بے مثال فرمانبرداری دکھائی؛ حضرت اسماعیل بولے: ”ابا جان! آپ کو جو حکم دیا گیا ہے کر گزریے، آپ مجھے ان شاء اللہ صبر کرنے والا پائیں گے۔“',
            'جیسے ہی دونوں امتحان میں پورے اترے، اللہ تعالیٰ نے فوراً حضرت اسماعیل کو بچا کر جنتی مینڈھا فدیہ عطا فرمایا۔ اسی عظیم قربانی کی یاد میں امت ہر سال عیدالاضحیٰ مناتی ہے اور دل میں اللہ کی محبت کو ہر شے سے بلند رکھنے کا عہد دہراتی ہے۔',
        ],
    },
    'ibrahim-8': {
        extraEn: [
            'Working side by side—father carrying heavy stones, son handing them up—Ibrahim and Ismail (AS) raised the sacred walls of the Ka’bah upon its ancient foundations. Even while completing the greatest architectural honor in history, they wept in humility: “Our Lord, accept this from us!”',
            'When Allah commanded Ibrahim to proclaim Hajj to all humankind, Ibrahim wondered how his voice could reach distant lands. Allah promised simply: “Call out—and We will deliver it!” Over four millennia later, that solitary cry from a quiet desert valley still gathers millions in white garments every year.',
        ],
        extraUr: [
            'باپ اور بیٹے نے مل کر خانہ کعبہ کی مقدس دیواریں بلند کیں اور تاریخ کی سب سے عظیم نیکی انجام دیتے ہوئے بھی عاجزی سے دعا کرتے رہے: ”اے ہمارے رب! ہم سے یہ خدمت قبول فرما۔“ یہ اخلاص کی معراج ہے کہ نیکی کر کے بھی قبولیت کی فکر رہے۔',
            'جب اللہ نے حج کا اعلان کرنے کا حکم دیا تو حضرت ابراہیم کی عاجزانہ پکار اللہ کے حکم سے پوری دنیا تک پہنچ گئی۔ چار ہزار سال گزرنے کے بعد بھی آج ہر سال کروڑوں مسلمان لبیک پکارتے ہوئے اسی مقدس گھر کی طرف کھچے چلے آتے ہیں۔',
        ],
    },

    // 7. LUT (AS)
    'lut-1': {
        extraEn: [
            'Lut (AS) holds the remarkable distinction of being among the earliest sincere believers in Prophet Ibrahim’s mission, declaring immediately: “Indeed, I will emigrate for the sake of my Lord.” His loyalty never wavered even when migration meant leaving behind comfort and familiar tribes.',
            'Allah rewarded his faithful companionship by appointing him as a full Prophet to the prosperous yet deeply corrupt cities of Sodom and Gomorrah near the Dead Sea—entrusting him with a solo mission amid fierce moral hostility.',
        ],
        extraUr: [
            'حضرت لوط علیہ السلام ان خوش نصیب اولین مؤمنین میں سے تھے جنہوں نے فوراً حضرت ابراہیم علیہ السلام کی تصدیق کی اور فرمایا: ”میں بے شک اپنے رب کی خاطر ہجرت کرنے والا ہوں۔“',
            'اللہ تعالیٰ نے ان کے خلوص اور استقامت کے صلے میں انہیں نبوت سے سرفراز فرمایا اور بحیرہ مردار کے قریب سدوم اور عمورہ کی خوشحال مگر اخلاقی بگاڑ کا شکار بستیوں کی اصلاح کے لیے مبعوث کیا۔',
        ],
    },
    'lut-2': {
        extraEn: [
            'The cities of Lut combined multiple layers of open corruption: highway robbery against helpless travelers, humiliating mockery in public assemblies, and unprecedented indecency openly boasted about rather than hidden in shame. Conscience had been completely inverted.',
            'Standing almost entirely alone, Lut (AS) called them back to dignity, purity, and natural honor without demanding a single coin—proving that a Prophet measures truth by divine revelation, never by majority votes or trending desires.',
        ],
        extraUr: [
            'حضرت لوط علیہ السلام کی قوم کئی سنگین برائیوں میں مبتلا تھی: مسافروں کو لوٹنا، بھری محفلوں میں فحش حرکتیں کرنا اور شرم و حیا کی تمام حدود کو فخر کے ساتھ پامال کرنا۔ ان کا معاشرتی ضمیر مکمل طور پر مسخ ہو چکا تھا۔',
            'تقریباً تنہا ہونے کے باوجود آپ نے بے خوف ہو کر انہیں حیا، پاکیزگی اور فطرت کی طرف بلایا۔ حق کا معیار اکثریت کی خواہش نہیں بلکہ اللہ تعالیٰ کا نازل کردہ صاف اور پاکیزہ قانون ہوتا ہے۔',
        ],
    },
    'lut-3': {
        extraEn: [
            'In biting sarcasm, the townspeople actually threatened to expel Lut and his household solely because they wanted to remain pure (“Indeed, they are people who keep themselves pure!”). When evil dominates a culture, purity itself begins to look offensive.',
            'Lut’s heaviest personal grief unfolded inside his own home: his wife secretly sympathized with the corrupt townsfolk and leaked private news to them. Like Nuh’s son, her tragic choice underscores that salvation depends strictly on personal faith—never mere proximity to a Prophet.',
        ],
        extraUr: [
            'بے حیائی میں ڈوبے لوگوں نے طنزاً دھمکی دی کہ لوط اور اس کے گھر والوں کو شہر سے نکال دو کیونکہ یہ بڑے پاک باز بنتے ہیں۔ جب معاشرے میں برائی غالب ہو جائے تو پاکیزگی اور حیا خود لوگوں کو کھٹکنے لگتی ہے۔',
            'سب سے بڑا ذاتی غم یہ تھا کہ حضرت لوط کی اپنی بیوی بھی خفیہ طور پر نافرمانوں کی ہمدرد تھی اور ان تک خبریں پہنچاتی تھی۔ اس واقعے سے واضح ہوتا ہے کہ نجات خاندانی رشتے سے نہیں بلکہ ذاتی ایمان اور عمل سے ملتی ہے۔',
        ],
    },
    'lut-4': {
        extraEn: [
            'Before reaching Lut’s doorstep, the angelic visitors stopped first at Ibrahim’s home, revealing the imminent decree. Out of boundless compassion, Ibrahim pleaded for the cities—until the angels reassured him that Lut and every sincere believer would be guided out completely safe.',
            'Arriving in Sodom in the likeness of handsome young travelers to fulfill the test of hospitality, the angels watched as Lut frantically tried to shield his guests—even longing for strong worldly support before the angels gently revealed their true identity: “Do not fear; we are the messengers of your Lord!”',
        ],
        extraUr: [
            'حضرت لوط تک پہنچنے سے پہلے یہی فرشتے حضرت ابراہیم کے ہاں تشریف لائے تھے۔ حضرت ابراہیم نے بے پناہ شفقت سے دعا و التجا کی تو فرشتوں نے اطمینان دلایا کہ حضرت لوط اور تمام مؤمنین بالکل محفوظ نکال لیے جائیں گے۔',
            'جب فرشتے خوبصورت نوجوان مسافروں کے روپ میں سدوم پہنچے تو حضرت لوط مہمانوں کی حفاظت کے لیے نہایت پریشان ہو گئے۔ تب فرشتوں نے حقیقت کھولی کہ ”گھبرائیے مت، ہم آپ کے رب کے بھیجے ہوئے فرشتے ہیں اور یہ لوگ آپ کا کچھ نہیں بگاڑ سکتے!“',
        ],
    },
    'lut-5': {
        extraEn: [
            'When the aggressive mob smashed against the door refusing every plea for honor, the angels struck their eyes blind so they stumbled blindly in chaos. Under divine command, Lut departed silently before dawn with his believing daughters—warned never to look back toward the doomed cities.',
            'At sunrise, Allah flipped the earth upside down over Sodom and rained down marked stones of hardened clay. Today, the barren, sunken Dead Sea stands as a haunting geological monument reminding humanity that crossing moral red lines always invites serious consequence.',
        ],
        extraUr: [
            'جب بے قابو ہجوم نے دروازہ توڑنے کی کوشش کی تو فرشتوں نے ان کی آنکھیں بے نور کر دیں اور وہ اندھوں کی طرح ٹھوکریں کھاتے پھرے۔ فجر سے پہلے حضرت لوط اپنی باایمان بیٹیوں کے ساتھ پیچھے مڑے بغیر شہر سے بحفاظت نکل گئے۔',
            'صبح ہوتے ہی اللہ کے حکم سے پوری بستی کو الٹ دیا گیا اور پکی ہوئی مٹی کے پتھروں کی بارش برسا دی گئی۔ آج بحیرہ مردار کی ویرانی قیامت تک تمام انسانوں کے لیے عبرت کی زندہ نشانی ہے۔',
        ],
    },

    // 8. ISMAIL (AS)
    'ismail-1': {
        extraEn: [
            'After decades of patient prayer without children, Ibrahim (AS) asked Allah humbly: “My Lord, grant me from among the righteous.” When Allah answered with glad tidings of a “forbearing boy” (ghulam halim), every word described Ismail’s lifelong character—calm, courageous, deeply patient, and merciful.',
            'Born through Hazrat Hajra (AS), Ismail became the radiant link uniting the Abrahamic covenant with the Arabian Peninsula and ultimately with the Final Messenger, Prophet Muhammad ﷺ, over two thousand years later.',
        ],
        extraUr: [
            'دہائیوں تک اولاد نہ ہونے کے بعد حضرت ابراہیم علیہ السلام نے عاجزی سے دعا فرمائی: ”اے میرے رب! مجھے نیک اولاد عطا فرما۔“ اللہ نے ایک نہایت بردبار لڑکے (غلام حلیم) کی بشارت عطا فرمائی—یہی حلم و صبر حضرت اسماعیل کی پوری زندگی کی پہچان بن گیا۔',
            'حضرت ہاجرہ علیہا السلام کے بطن سے پیدا ہونے والے حضرت اسماعیل علیہ السلام وہ مبارک کڑی تھے جن کی نسل سے صدیوں بعد سید المرسلین حضرت محمد مصطفیٰ صلی اللہ علیہ وسلم تشریف لائے۔',
        ],
    },
    'ismail-2': {
        extraEn: [
            'Growing up beside the gushing well of Zamzam gave infant Ismail a childhood surrounded by faith, gratitude, and maternal courage. When the honorable Yemeni tribe of Jurhum spotted desert birds circling overhead, they immediately recognized fresh water existed in the valley.',
            'Rather than seize the spring by force, Jurhum respectfully requested Hazrat Hajra’s permission to settle alongside her while acknowledging her ownership of Zamzam. Thus Makkah blossomed from quiet devotion into a flourishing crossroads of Arabian honor.',
        ],
        extraUr: [
            'زمزم کے مبارک چشمے کے کنارے پرورش نے حضرت اسماعیل علیہ السلام کے بچپن کو ایمان، شکر اور ماں کی بے مثال ہمت کے سائے میں پروان چڑھایا۔ پرندوں کو اڑتا دیکھ کر یمن کا معزز قبیلہ جرہم اس وادی میں پہنچا۔',
            'قبیلہ جرہم نے طاقت کے بجائے ادب سے حضرت ہاجرہ علیہا السلام سے آباد ہونے کی اجازت مانگی اور زمزم کی ملکیت انہیں کے لیے تسلیم کی۔ یوں مکہ مکرمہ ایک خاموش وادی سے باوقار انسانی بستی بن گیا۔',
        ],
    },
    'ismail-3': {
        extraEn: [
            'Living closely with the tribe of Jurhum, young Ismail mastered pure classical Arabic so eloquently that Islamic tradition remembers him as the ancestor of the Arabized Arabs (al-Arab al-Musta‘ribah). He also became widely admired for archery, horsemanship, and serene hospitality.',
            'Prophet Muhammad ﷺ later passed archers practicing in Madinah and smiled warmly telling them: “Shoot, O sons of Ismail, for your father was a master archer!” His youthful vigor united deep worship with athletic discipline and noble chivalry.',
        ],
        extraUr: [
            'قبیلہ جرہم کے ساتھ رہتے ہوئے حضرت اسماعیل علیہ السلام نے ایسی فصیح و بلیغ عربی زبان سیکھی کہ آپ عربِ مستعربہ کے جدِ امجد کہلائے۔ ساتھ ہی آپ تیر اندازی، گھڑ سواری اور مہمان نوازی میں بھی بے مثال تھے۔',
            'مدینہ منورہ میں حضور صلی اللہ علیہ وسلم نے تیر اندازی کی مشق کرتے صحابہ کو محبت سے فرمایا: ”اے اولادِ اسماعیل! تیر چلاؤ، تمہارے والد بھی ماہر تیر انداز تھے۔“ آپ کی جوانی عبادت، ہمت اور شجاعت کا خوبصورت نمونہ تھی۔',
        ],
    },
    'ismail-4': {
        extraEn: [
            'What makes Ismail’s submission so extraordinary is his fearless clarity as a young boy: he did not hesitate, negotiate, or plead for delay. His peaceful confidence—“You will find me, if Allah wills, of the steadfast”—strengthened even his own father’s heart.',
            'When the golden ram replaced him and Allah praised both father and son (“Indeed, this was the clear trial”), Ismail carried forward the eternal lesson that true obedience never loses—whatever a servant surrenders for Allah is returned with richer honor and protection.',
        ],
        extraUr: [
            'قربانی کے موقع پر کم عمر حضرت اسماعیل علیہ السلام کی استقامت نے تاریخ رقم کر دی۔ آپ نے بغیر کسی جھجک یا خوف کے فرمایا: ”ان شاء اللہ آپ مجھے صبر کرنے والوں میں پائیں گے۔“ ان کے اس جملے نے خود والد کے دل کو مضبوطی عطا فرمائی۔',
            'جب اللہ تعالیٰ نے ان کی جان بچا کر فدیہ عطا فرمایا تو یہ ابدی اصول ثابت ہو گیا کہ اللہ کی رضا کے لیے جو کچھ قربان کیا جائے، اللہ اس کے بدلے کہیں زیادہ عزت، برکت اور حفاظت عطا فرماتا ہے۔',
        ],
    },
    'ismail-5': {
        extraEn: [
            'After raising the Ka’bah alongside his father, Allah sent Ismail (AS) as a dedicated Prophet reminding his family and surrounding tribes to establish salah, give zakah, and keep covenants faithfully. Surah Maryam Ayat 54 crowns him with the shining title “Sadiq al-Wa‘d” (True to His Promise).',
            'Tradition relates he once waited patiently at an appointed spot for days simply to honor a promise made to a companion. In an age when casual excuses break commitments easily, Ismail’s unwavering integrity remains a radiant beacon for every Muslim.',
        ],
        extraUr: [
            'خانہ کعبہ کی تعمیر کے بعد اللہ تعالیٰ نے حضرت اسماعیل علیہ السلام کو نبوت سے سرفراز فرمایا۔ آپ نے اپنے گھر والوں اور آس پاس کے قبائل کو نماز، زکوٰۃ اور ایفائے عہد کی تاکید فرمائی۔ سورہ مریم آیت 54 میں آپ کو ”صادق الوعد“ (وعدے کا سچا) کا لقب دیا گیا۔',
            'روایات میں آتا ہے کہ آپ ایک ساتھی سے کیے گئے وعدے کو نبھانے کے لیے ایک مقام پر طویل انتظار کرتے رہے۔ آج کے دور میں جب وعدہ خلافی عام ہو چکی ہے، آپ کی یہ صفت ہر مومن کے لیے مشعلِ راہ ہے۔',
        ],
    },

    // 9. ISHAQ (AS)
    'ishaq-1': {
        extraEn: [
            'When the heavenly messengers visited Ibrahim’s tent and received lavish roasted hospitality, their glad tidings felt almost impossible by ordinary biology: elderly Hazrat Sarah (AS), who had remained barren for decades, would soon cradle a blessed son.',
            'Her amazed laugh and the angels’ gentle reply—“Are you amazed at the decree of Allah?”—instantly reassure every believer carrying a long-delayed prayer: no human calendar or impossibility can restrict the limitless generosity of Allah.',
        ],
        extraUr: [
            'جب فرشتوں نے حضرت ابراہیم کی ضیافت کے دوران حضرت سارہ علیہا السلام کو بڑھاپے میں بیٹے کی خوشخبری سنائی تو ظاہری اسباب کے لحاظ سے یہ معجزہ ناقابلِ یقین محسوس ہوا اور آپ حیرت سے ہنس پڑیں۔',
            'فرشتوں کا پیارا جواب—”کیا آپ اللہ کے حکم پر تعجب کرتی ہیں؟“—ہر اس بندے کے لیے حوصلہ ہے جس کی کوئی دعا برسوں سے منتظر ہو، کیونکہ اللہ کی قدرت کسی انسانی حد یا عمر کی پابند نہیں۔',
        ],
    },
    'ishaq-2': {
        extraEn: [
            'In one sweeping promise, Allah didn’t only announce the birth of Ishaq (AS)—He simultaneously promised a grandson, Yaqub (AS), who would carry prophethood right into the next generation. That single sentence guaranteed an unbroken spiritual line stretching forward for centuries.',
            'From the blessed branch of Ishaq sprang a galaxy of renowned Prophets guiding Bani Isra’il—Yusuf, Musa, Harun, Dawud, Sulayman, Zakariyya, Yahya, and Isa (AS)—making both branches of Ibrahim’s family fountains of divine light.',
        ],
        extraUr: [
            'اللہ تعالیٰ نے صرف حضرت اسحاق علیہ السلام کی ولادت ہی کی خوشخبری نہیں دی بلکہ ساتھ ہی ان کے بیٹے حضرت یعقوب علیہ السلام کی بشارت بھی عطا فرمائی، جس سے اگلی نسلوں میں نبوت کے تسلسل کی ضمانت مل گئی۔',
            'حضرت اسحاق کی اسی بابرکت نسل سے بنی اسرائیل کے جلیل القدر انبیاء—حضرت یوسف، موسیٰ، ہارون، داؤد، سلیمان، زکریا، یحییٰ اور عیسیٰ علیہم السلام—مبعوث ہوئے۔',
        ],
    },
    'ishaq-3': {
        extraEn: [
            'While his elder brother Ismail carried the Abrahamic faith in Makkah and the Hijaz, Ishaq (AS) nurtured the sacred sanctuary of Tawhid across Canaan and Palestine. Both brothers honored the exact same pure message without rivalry, jealousy, or division.',
            'Ishaq taught communities to unite deep prayer with generous hospitality, honest dealings, and unwavering defense of the vulnerable—laying strong spiritual roots in the land later blessed by Masjid al-Aqsa.',
        ],
        extraUr: [
            'ایک طرف حضرت اسماعیل علیہ السلام مکہ اور حجاز میں توحید کا پرچم بلند کر رہے تھے اور دوسری طرف حضرت اسحاق علیہ السلام کنعان اور فلسطین میں اسی خالص ابراہیمی پیغام کی آبیاری فرما رہے تھے۔ دونوں بھائیوں کے درمیان محبت اور وحدت تھی۔',
            'آپ نے لوگوں کو نماز، سخاوت، دیانت اور کمزوروں کی حمایت کی تعلیم دی اور اس مبارک خطے میں توحید کی مضبوط بنیادیں استوار فرمائیں جو آگے چل کر مسجدِ اقصیٰ کا مرکز بنا۔',
        ],
    },
    'ishaq-4': {
        extraEn: [
            'The Quran praises Ishaq (AS) alongside Ibrahim and Yaqub as “men of strength (ulul-aydi) and clear vision (al-absar).” Scholars explain this as unwavering energy in worship combined with deep spiritual clarity that sees straight through worldly illusions.',
            'Honored as an Imam guiding others strictly by Allah’s command, he proved that quiet, steady faithfulness leaves a far deeper imprint on history than loud ambition or fleeting political conquest.',
        ],
        extraUr: [
            'قرآن مجید نے حضرت اسحاق علیہ السلام کو حضرت ابراہیم اور حضرت یعقوب کے ساتھ ”طاقت اور بصیرت والے“ (اولی الابصار) کے لقب سے سراہا ہے، یعنی عبادت میں قوت اور دین کی گہری سمجھ رکھنے والے۔',
            'اللہ نے آپ کو ایسا امام بنایا جو صرف وحی کے مطابق لوگوں کی رہنمائی فرماتا تھا۔ آپ کی زندگی سکھاتی ہے کہ خاموش مگر مستقل استقامت تاریخ پر طاقتور سلطنتوں سے کہیں گہرا اثر چھوڑتی ہے۔',
        ],
    },
    'ishaq-5': {
        extraEn: [
            'Passing the sacred torch gently to his son Yaqub (AS), Ishaq ensured that the home of Ibrahim remained anchored firmly in pure Tawhid without deviation. Their household stands as a shining proof that righteous parenting and faithful prayer echo across generations.',
            'Buried peacefully alongside his father Ibrahim and mother Hazrat Sarah in Hebron (Al-Khalil), Prophet Ishaq’s legacy continues to inspire believers worldwide to treasure integrity, knowledge, and unbroken devotion to the One God.',
        ],
        extraUr: [
            'وفات سے قبل حضرت اسحاق علیہ السلام نے نبوت اور توحید کی امانت نہایت شفقت سے اپنے فرزند حضرت یعقوب علیہ السلام کے سپرد فرمائی تاکہ خاندانِ ابراہیم کا روحانی سفر بغیر کسی لغزش کے جاری رہے۔',
            'آپ کو الخلیل (حبرون) میں اپنے والد حضرت ابراہیم اور والدہ حضرت سارہ کے پہلو میں دفن کیا گیا۔ آپ کی پاکیزہ سیرت آج بھی اہلِ ایمان کو علم، تقویٰ اور خالص توحید کی دعوت دیتی ہے۔',
        ],
    },
};
