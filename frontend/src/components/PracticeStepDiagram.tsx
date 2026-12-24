import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  Droplets,
  HandHeart,
  Heart,
  Moon,
  Scale,
  ShieldCheck,
  Sun,
  Users,
} from 'lucide-react';

export type PracticeDiagramKey =
  | 'wudu-overview'
  | 'wudu-hands'
  | 'wudu-face'
  | 'wudu-arms'
  | 'wudu-head'
  | 'wudu-feet'
  | 'wudu-khuffain'
  | 'ghusl-flow'
  | 'tayammum-flow'
  | 'taharah-flow'
  | 'salah-qiyam'
  | 'salah-rafal'
  | 'salah-ruku'
  | 'salah-sujood'
  | 'salah-qadah'
  | 'salah-salam'
  | 'adhan-flow'
  | 'nafl-times'
  | 'traveler-flow'
  | 'sahw-flow'
  | 'congregation-flow'
  | 'jumuah-flow'
  | 'eid-takbeer'
  | 'special-prayer-flow'
  | 'janazah-standing'
  | 'fasting-day'
  | 'voluntary-fasts'
  | 'itikaf-flow'
  | 'zakat-calc'
  | 'hajj-tawaf'
  | 'hajj-sai'
  | 'qurbani-flow'
  | 'daily-adhkar'
  | 'daily-duas'
  | 'halal-food'
  | 'conduct-adab'
  | 'family-nikah'
  | 'trade-finance'
  | 'shahada-flow'
  | 'calendar-tools';

interface PracticeStepDiagramProps {
  diagramKey: PracticeDiagramKey;
  compact?: boolean;
}

const IMAGE_CONTAINER_CLASS =
  'w-full rounded-2xl bg-[#F0F9FF] border-2 border-sky-200/80 overflow-hidden shadow-sm';

/** Clean horizontal step flow bar rendered with sharp HTML/CSS rather than cramped SVG text. */
function SequenceStrip({
  icon: Icon,
  accent,
  titleEn,
  titleUr,
  steps,
  compact,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  accent: string;
  titleEn: string;
  titleUr: string;
  steps: Array<{ label: string; sub?: string }>;
  compact?: boolean;
}) {
  return (
    <div
      className={`w-full rounded-2xl bg-sky-50/90 border-2 border-sky-200/80 ${
        compact ? 'p-3' : 'p-4 sm:p-5'
      }`}
    >
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-800">
            <span className={`w-6 h-6 rounded-lg ${accent} text-white flex items-center justify-center`}>
              <Icon size={13} />
            </span>
            {titleEn}
          </span>
          <span className="font-nastaliq text-base text-slate-700" lang="ur">
            {titleUr}
          </span>
        </div>
      )}
      <div className="flex flex-wrap items-stretch gap-2">
        {steps.map((s, i) => (
          <React.Fragment key={`${s.label}-${i}`}>
            <div
              className={`flex-1 min-w-[92px] rounded-xl bg-white border border-slate-200 ${
                compact ? 'p-2' : 'p-2.5 sm:p-3'
              } text-center flex flex-col justify-center shadow-xs`}
            >
              <div className="text-[11px] font-black text-slate-900 leading-tight">{s.label}</div>
              {s.sub && !compact && (
                <div className="text-[10px] font-semibold text-slate-500 mt-0.5 leading-snug">
                  {s.sub}
                </div>
              )}
            </div>
            {i < steps.length - 1 && !compact && (
              <div className="hidden sm:flex items-center text-sky-500 shrink-0">
                <ArrowRight size={15} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

/** Shows a zoomed/cropped single panel from one of our generated high-res illustration sheets. */
function CroppedSheetPanel({
  src,
  alt,
  captionEn,
  captionUr,
  panelIndex,
  panelCount,
  compact,
}: {
  src: string;
  alt: string;
  captionEn: string;
  captionUr: string;
  panelIndex: number;
  panelCount: 2 | 3;
  compact?: boolean;
}) {
  const aspectRatio = panelCount === 2 ? '688 / 768' : '459 / 768';
  const widthScale = `${panelCount * 100}%`;
  const shiftPercent = `-${(panelIndex * 100) / panelCount}%`;

  return (
    <figure className={IMAGE_CONTAINER_CLASS}>
      <div
        className={`w-full ${
          compact ? 'h-36' : 'h-60 sm:h-76'
        } bg-[#F0F9FF] flex items-center justify-center p-1 overflow-hidden`}
      >
        <div
          className="relative h-full overflow-hidden rounded-lg"
          style={{ aspectRatio }}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            style={{
              width: widthScale,
              height: '100%',
              maxWidth: 'none',
              transform: `translateX(${shiftPercent})`,
            }}
            className="block select-none"
          />
        </div>
      </div>
      {!compact && (
        <figcaption className="px-4 py-2.5 bg-white border-t border-sky-100 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-slate-800">{captionEn}</span>
          <span className="font-nastaliq text-sm text-sky-900" lang="ur">
            {captionUr}
          </span>
        </figcaption>
      )}
    </figure>
  );
}

/** Shows a full clean generated educational illustration. */
function FullIllustration({
  src,
  alt,
  captionEn,
  captionUr,
  compact,
}: {
  src: string;
  alt: string;
  captionEn: string;
  captionUr: string;
  compact?: boolean;
}) {
  return (
    <figure className={IMAGE_CONTAINER_CLASS}>
      <div className={`w-full ${compact ? 'h-36' : 'h-60 sm:h-76'} bg-[#F0F9FF] flex items-center justify-center p-1`}>
        <img src={src} alt={alt} loading="lazy" className="w-full h-full object-contain rounded-xl" />
      </div>
      {!compact && (
        <figcaption className="px-4 py-2.5 bg-white border-t border-sky-100 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-slate-800">{captionEn}</span>
          <span className="font-nastaliq text-sm text-emerald-900" lang="ur">
            {captionUr}
          </span>
        </figcaption>
      )}
    </figure>
  );
}

export const PracticeStepDiagram: React.FC<PracticeStepDiagramProps> = ({
  diagramKey,
  compact = false,
}) => {
  switch (diagramKey) {
    // REAL GENERATED HIGH-RES ILLUSTRATIONS FOR SALAH & WUDU
    case 'salah-rafal':
      return (
        <CroppedSheetPanel
          src="/assets/practice/salah_rafal_sheet.jpg"
          alt="Raf' al-Yadayn — raising both hands cleanly beside the ears or shoulders"
          captionEn="Raf‘ al-Yadayn — Raise hands to shoulders or ears, palms facing Qiblah"
          captionUr="رفع الیدین — دونوں ہاتھ کندھوں یا کانوں تک اٹھائیں"
          panelIndex={0}
          panelCount={2}
          compact={compact}
        />
      );
    case 'salah-qiyam':
      return (
        <FullIllustration
          src="/assets/practice/salah_qiyam.jpg"
          alt="Qiyam standing posture with right hand over left hand"
          captionEn="Qiyam — Stand straight calmly, right hand over left"
          captionUr="قیام — قبلہ رخ سیدھے کھڑے ہو کر دایاں ہاتھ بائیں پر رکھیں"
          compact={compact}
        />
      );
    case 'salah-ruku':
      return (
        <FullIllustration
          src="/assets/practice/salah_ruku.jpg"
          alt="Ruku bowing posture with flat level back and hands gripping knees"
          captionEn="Ruku — Level flat back aligned with head, hands gripping knees"
          captionUr="رکوع — کمر اور سر برابر سیدھا رکھیں اور ہاتھ گھٹنوں پر جمائیں"
          compact={compact}
        />
      );
    case 'salah-sujood':
      return (
        <FullIllustration
          src="/assets/practice/salah_sujood.jpg"
          alt="Sujood prostration on 7 body contact points with forearms lifted"
          captionEn="Sujood — 7 bones touching floor (forehead/nose, palms, knees, toes); forearms lifted"
          captionUr="سجدہ — پیشانی، ناک، دونوں ہتھیلیاں، گھٹنے اور پنجے زمین پر ٹکیں، کہنیاں اٹھی رہیں"
          compact={compact}
        />
      );
    case 'salah-qadah':
      return (
        <CroppedSheetPanel
          src="/assets/practice/salah_qadah_salam_sheet.jpg"
          alt="Tashahhud sitting posture in Qa'dah with raised right index finger"
          captionEn="Qa‘dah (Tashahhud) — Sit calmly, raise right index finger at testimony"
          captionUr="قعدہ (التحیات) — سکون سے بیٹھ کر شہادت کی انگلی اٹھائیں"
          panelIndex={0}
          panelCount={3}
          compact={compact}
        />
      );
    case 'salah-salam':
      return (
        <FullIllustration
          src="/assets/practice/salah_qadah_salam_sheet.jpg"
          alt="Ending Salah with Tashahhud then Salam turning right and left"
          captionEn="Salam — Turn head gently right first, then left"
          captionUr="سلام — پہلے دائیں طرف اور پھر بائیں طرف سلام پھیریں"
          compact={compact}
        />
      );
    case 'wudu-overview':
      return (
        <FullIllustration
          src="/assets/practice/wudu_hands_face_arms_sheet.jpg"
          alt="Wudu overview showing hands, face, and arms washing"
          captionEn="Wudu — Hands, Mouth/Nose, Full Face, Arms to Elbows, Head/Ears & Feet to Ankles"
          captionUr="وضو — ہاتھ، کلی و ناک، چہرہ، کہنیوں سمیت بازو، سر و کانوں کا مسح اور ٹخنوں سمیت پاؤں"
          compact={compact}
        />
      );
    case 'wudu-hands':
      return (
        <CroppedSheetPanel
          src="/assets/practice/wudu_hands_face_arms_sheet.jpg"
          alt="Washing both hands up to the wrists with interlacing fingers"
          captionEn="Wash both hands up to the wrists & between fingers (3×)"
          captionUr="دونوں ہاتھ گٹوں تک اور انگلیوں کا خلال کرتے ہوئے دھوئیں (تین بار)"
          panelIndex={0}
          panelCount={3}
          compact={compact}
        />
      );
    case 'wudu-face':
      return (
        <CroppedSheetPanel
          src="/assets/practice/wudu_hands_face_arms_sheet.jpg"
          alt="Washing complete face from hairline to chin and ear to ear"
          captionEn="Wash complete face: hairline to chin, ear to ear (3×)"
          captionUr="پورا چہرہ پیشانی کے بالوں سے ٹھوڑی اور ایک کان سے دوسرے کان تک دھوئیں"
          panelIndex={1}
          panelCount={3}
          compact={compact}
        />
      );
    case 'wudu-arms':
      return (
        <CroppedSheetPanel
          src="/assets/practice/wudu_hands_face_arms_sheet.jpg"
          alt="Washing forearm thoroughly including the elbow joint"
          captionEn="Wash right then left arm from fingertips INCLUDING elbows (3×)"
          captionUr="دونوں بازو انگلیوں سے کہنیوں سمیت دھوئیں (تین بار)"
          panelIndex={2}
          panelCount={3}
          compact={compact}
        />
      );
    case 'wudu-head':
      return (
        <FullIllustration
          src="/assets/practice/wudu_masah_ears.jpg"
          alt="Wiping head front to back and wiping inside and behind ears"
          captionEn="Masah — Wipe head from front hairline to nape & wipe inner/outer ears (1×)"
          captionUr="مسح — سر کا مسح پیشانی سے گردن تک اور کانوں کا اندر باہر سے مسح کریں"
          compact={compact}
        />
      );
    case 'wudu-feet':
      return (
        <FullIllustration
          src="/assets/practice/wudu_feet.jpg"
          alt="Washing feet thoroughly including heels, toes, and ankle bones"
          captionEn="Wash right then left foot thoroughly INCLUDING ankle bones & heels (3×)"
          captionUr="پہلے دایاں پھر بایاں پاؤں ٹخنوں، ایڑیوں اور انگلیوں سمیت اچھی طرح دھوئیں"
          compact={compact}
        />
      );

    // CLEAN MODERN BILINGUAL SEQUENCE VISUALS FOR ALL OTHER GUIDES
    case 'wudu-khuffain':
      return (
        <SequenceStrip
          icon={Droplets}
          accent="bg-sky-600"
          titleEn="Masah Over Leather Socks (Khuffain)"
          titleUr="موزوں پر مسح کا طریقہ"
          compact={compact}
          steps={[
            { label: 'Worn in Wudu', sub: 'Put on after full wudu' },
            { label: '24h / 72h Limit', sub: 'Resident 1 day · Traveler 3 days' },
            { label: 'Wipe Top Only', sub: 'Wet fingers from toes to shin' },
          ]}
        />
      );
    case 'ghusl-flow':
      return (
        <SequenceStrip
          icon={Droplets}
          accent="bg-cyan-600"
          titleEn="Complete Ghusl Sequence"
          titleUr="غسل کی مکمل ترتیب"
          compact={compact}
          steps={[
            { label: '1. Niyyah & Hands', sub: 'Intention + wash hands 3×' },
            { label: '2. Cleanse Impurity', sub: 'Wash affected areas' },
            { label: '3. Full Wudu', sub: 'Rinse mouth & nose' },
            { label: '4. Whole Body', sub: 'Head → Right → Left' },
          ]}
        />
      );
    case 'tayammum-flow':
      return (
        <SequenceStrip
          icon={Compass}
          accent="bg-amber-600"
          titleEn="Tayammum Sequence"
          titleUr="تیمم کی ترتیب"
          compact={compact}
          steps={[
            { label: '1. Niyyah', sub: 'No safe water available' },
            { label: '2. Strike Earth', sub: 'Blow off excess dust' },
            { label: '3. Wipe Face', sub: 'Hairline to chin once' },
            { label: '4. Wipe Hands', sub: 'To wrists / elbows (per school)' },
          ]}
        />
      );
    case 'taharah-flow':
      return (
        <SequenceStrip
          icon={ShieldCheck}
          accent="bg-teal-600"
          titleEn="Purification & Cleanliness"
          titleUr="طہارت و پاکیزگی کے اصول"
          compact={compact}
          steps={[
            { label: 'Enter with Left', sub: 'Read toilet entry dua' },
            { label: 'Istinja', sub: 'Cleanse gently with left hand' },
            { label: 'Clean Clothes', sub: 'Wash off najasah spots' },
            { label: 'Exit with Right', sub: 'Say Ghufranaka' },
          ]}
        />
      );
    case 'adhan-flow':
      return (
        <SequenceStrip
          icon={Moon}
          accent="bg-emerald-600"
          titleEn="Adhan & Iqamah"
          titleUr="اذان اور اقامت کی ترتیب"
          compact={compact}
          steps={[
            { label: 'Face Qiblah', sub: 'Stand in wudu calmly' },
            { label: 'Call Adhan', sub: 'Slow & clear pauses' },
            { label: 'Repeat Softly', sub: 'Say La hawla at Hayya ala' },
            { label: 'Dua After Adhan', sub: 'Al-Wasila supplication' },
          ]}
        />
      );
    case 'nafl-times':
      return (
        <SequenceStrip
          icon={Sun}
          accent="bg-emerald-600"
          titleEn="Recommended Voluntary Prayers"
          titleUr="مسنون اور نفل نمازوں کے اوقات"
          compact={compact}
          steps={[
            { label: 'Tahajjud', sub: 'Last third of night' },
            { label: 'Ishraq / Duha', sub: '15 min after sunrise → midday' },
            { label: 'Tahiyyat al-Masjid', sub: '2 rak’ahs upon entering' },
            { label: 'Witr', sub: 'Odd rak’ahs after Isha' },
          ]}
        />
      );
    case 'traveler-flow':
      return (
        <SequenceStrip
          icon={Compass}
          accent="bg-sky-700"
          titleEn="Qasr & Jam‘ (Traveler’s Ease)"
          titleUr="قصر اور جمع کی سہولت"
          compact={compact}
          steps={[
            { label: '4 → 2 Rak’ahs', sub: 'Dhuhr, Asr & Isha shortened' },
            { label: 'Fajr & Maghrib', sub: 'Remain 2 & 3 rak’ahs' },
            { label: 'Combine if Needed', sub: 'Dhuhr+Asr or Maghrib+Isha' },
          ]}
        />
      );
    case 'sahw-flow':
      return (
        <SequenceStrip
          icon={BookOpen}
          accent="bg-indigo-600"
          titleEn="Sujood as-Sahw & at-Tilawah"
          titleUr="سجدہ سہو اور سجدہ تلاوت"
          compact={compact}
          steps={[
            { label: 'Finish Tashahhud', sub: 'In final sitting' },
            { label: '2 Extra Prostrations', sub: 'Say Subhana Rabbiyal-A‘la' },
            { label: 'Conclude with Salam', sub: 'Right & left (school timing varies)' },
          ]}
        />
      );
    case 'congregation-flow':
      return (
        <SequenceStrip
          icon={Users}
          accent="bg-emerald-700"
          titleEn="Congregational Prayer (Jama‘ah)"
          titleUr="باجماعت نماز اور صف بندی"
          compact={compact}
          steps={[
            { label: 'Straighten Rows', sub: 'Shoulder to shoulder calmly' },
            { label: 'Follow Imam', sub: 'Never precede Imam' },
            { label: 'Latecomer (Masbuq)', sub: 'Stand after Salam to finish missed' },
          ]}
        />
      );
    case 'jumuah-flow':
      return (
        <SequenceStrip
          icon={Users}
          accent="bg-purple-600"
          titleEn="Friday Jumu‘ah Sequence"
          titleUr="نمازِ جمعہ کی ترتیب"
          compact={compact}
          steps={[
            { label: 'Ghusl & Kahf', sub: 'Clean dress & Salawat' },
            { label: 'Two Khutbahs', sub: 'Listen silently (no phone)' },
            { label: '2 Fard Aloud', sub: 'Behind the Imam' },
            { label: 'Sunnah & Dua', sub: 'Seek Friday’s accepted hour' },
          ]}
        />
      );
    case 'eid-takbeer':
      return (
        <SequenceStrip
          icon={Sun}
          accent="bg-amber-500"
          titleEn="Eid Prayer Sequence"
          titleUr="نمازِ عید کی ترتیب"
          compact={compact}
          steps={[
            { label: 'No Adhan / Iqamah', sub: 'Takbeerat before prayer' },
            { label: 'Rak’ah 1 + Takbeers', sub: '3 extra (H) · 7 (Sh/M/Hb)' },
            { label: 'Rak’ah 2 + Takbeers', sub: '3 before Ruku (H) · 5 before Fatihah' },
            { label: '2 Eid Khutbahs', sub: 'Listen AFTER the prayer' },
          ]}
        />
      );
    case 'special-prayer-flow':
      return (
        <SequenceStrip
          icon={Moon}
          accent="bg-indigo-700"
          titleEn="Special Sunnah Prayers"
          titleUr="خاص مسنون نمازیں"
          compact={compact}
          steps={[
            { label: 'Istikhara', sub: '2 rak’ahs + guidance dua' },
            { label: 'Kusuf / Khusuf', sub: '2 rak’ahs with double Ruku' },
            { label: 'Istisqa', sub: 'Humility & prayer for rain' },
            { label: 'Taraweeh', sub: '8 or 20 rak’ahs in Ramadan' },
          ]}
        />
      );
    case 'janazah-standing':
      return (
        <SequenceStrip
          icon={Heart}
          accent="bg-slate-700"
          titleEn="Salat al-Janazah (Standing Only — NO Ruku / NO Sujood)"
          titleUr="نمازِ جنازہ — چار تکبیریں، صرف قیام"
          compact={compact}
          steps={[
            { label: 'Takbeer 1', sub: 'Fatihah / Sana' },
            { label: 'Takbeer 2', sub: 'Durood Ibrahim' },
            { label: 'Takbeer 3', sub: 'Sincere dua for deceased' },
            { label: 'Takbeer 4', sub: 'Brief pause & Salam' },
          ]}
        />
      );
    case 'fasting-day':
      return (
        <SequenceStrip
          icon={Moon}
          accent="bg-orange-500"
          titleEn="Fasting Day Timeline"
          titleUr="روزے کا یومیہ نظام"
          compact={compact}
          steps={[
            { label: 'Suhoor', sub: 'Eat before Fajr + Niyyah' },
            { label: 'Fajr → Maghrib', sub: 'Fast + guard tongue & heart' },
            { label: 'Iftar at Sunset', sub: 'Dates/water + closing dua' },
            { label: 'Tarawih / Qiyam', sub: 'Night worship & Quran' },
          ]}
        />
      );
    case 'voluntary-fasts':
      return (
        <SequenceStrip
          icon={Calendar}
          accent="bg-orange-600"
          titleEn="Beloved Voluntary Fasts"
          titleUr="نفلی اور مسنون روزے"
          compact={compact}
          steps={[
            { label: 'Mon & Thu', sub: 'Deeds raised weekly' },
            { label: '13, 14, 15th', sub: 'White Days (Ayyam al-Bid)' },
            { label: '6 of Shawwal', sub: 'Reward of fasting all year' },
            { label: 'Arafah & Ashura', sub: 'Major expiation of sins' },
          ]}
        />
      );
    case 'itikaf-flow':
      return (
        <SequenceStrip
          icon={Moon}
          accent="bg-indigo-600"
          titleEn="I‘tikaf & Laylatul Qadr"
          titleUr="اعتکاف اور شبِ قدر"
          compact={compact}
          steps={[
            { label: 'Last 10 Nights', sub: 'Enter before sunset of 20th' },
            { label: 'Stay in Masjid', sub: 'Quran, dhikr & sincere dua' },
            { label: 'Odd Nights', sub: 'Seek 21, 23, 25, 27, 29th' },
          ]}
        />
      );
    case 'zakat-calc':
      return (
        <SequenceStrip
          icon={HandHeart}
          accent="bg-green-700"
          titleEn="Zakat Formula (2.5%)"
          titleUr="زکوٰۃ کا نصاب اور حساب"
          compact={compact}
          steps={[
            { label: 'Net Savings ≥ Nisab', sub: 'Gold ~87.48g · Silver ~612.36g' },
            { label: '1 Lunar Year', sub: '354 Hijri days passed' },
            { label: 'Multiply × 2.5%', sub: 'Divide net wealth by 40' },
            { label: '8 Eligible Groups', sub: 'Surah at-Tawbah 9:60' },
          ]}
        />
      );
    case 'hajj-tawaf':
      return (
        <SequenceStrip
          icon={Compass}
          accent="bg-teal-700"
          titleEn="Tawaf & Pilgrimage Core Steps"
          titleUr="طواف اور حج کے ارکان"
          compact={compact}
          steps={[
            { label: 'Ihram at Miqat', sub: 'Talbiyah & pure intent' },
            { label: '7× Tawaf', sub: 'Counter-clockwise around Ka‘bah' },
            { label: '7× Sa‘i', sub: 'Safa → Marwah (ends Marwah)' },
            { label: 'Halq / Taqsir', sub: 'Shave or trim hair' },
          ]}
        />
      );
    case 'hajj-sai':
      return (
        <SequenceStrip
          icon={Compass}
          accent="bg-amber-600"
          titleEn="Sa‘i Between Safa & Marwah"
          titleUr="صفا اور مروہ کی سعی"
          compact={compact}
          steps={[
            { label: 'Start at Safa', sub: 'Face Ka‘bah & make dua' },
            { label: '7 Trips Total', sub: 'Safa → Marwah = 1 trip' },
            { label: 'Green Lights', sub: 'Men jog briskly between markers' },
            { label: 'End at Marwah', sub: 'Finish 7th walk with dua' },
          ]}
        />
      );
    case 'qurbani-flow':
      return (
        <SequenceStrip
          icon={HandHeart}
          accent="bg-emerald-700"
          titleEn="Qurbani & Aqiqah Distribution"
          titleUr="قربانی اور عقیقہ کی تقسیم"
          compact={compact}
          steps={[
            { label: '1/3 Family', sub: 'Keep for household' },
            { label: '1/3 Relatives', sub: 'Gift to friends & neighbors' },
            { label: '1/3 The Poor', sub: 'Share joyfully with needy' },
          ]}
        />
      );
    case 'daily-adhkar':
      return (
        <SequenceStrip
          icon={BookOpen}
          accent="bg-emerald-600"
          titleEn="Daily Quran & Adhkar Rhythm"
          titleUr="تلاوتِ قرآن اور روزمرہ اذکار"
          compact={compact}
          steps={[
            { label: 'Wudu & Respect', sub: 'Clean hands & calm heart' },
            { label: 'Tajweed Pace', sub: 'Clear letters & pauses' },
            { label: 'Morning / Evening', sub: 'Ayat al-Kursi & 3 Quls' },
          ]}
        />
      );
    case 'daily-duas':
      return (
        <SequenceStrip
          icon={Heart}
          accent="bg-rose-600"
          titleEn="Duas Through the Day"
          titleUr="صبح و شام اور روزمرہ کی دعائیں"
          compact={compact}
          steps={[
            { label: 'Waking & Sleeping', sub: 'Start & end remembering Allah' },
            { label: 'Meals & Home', sub: 'Bismillah & Alhamdulillah' },
            { label: 'Travel & Stress', sub: 'Place trust in Allah' },
          ]}
        />
      );
    case 'halal-food':
      return (
        <SequenceStrip
          icon={ShieldCheck}
          accent="bg-lime-700"
          titleEn="Halal, Tayyib & Adab of Eating"
          titleUr="حلال، طیب اور کھانے کے آداب"
          compact={compact}
          steps={[
            { label: 'Wash & Bismillah', sub: 'Eat with right hand' },
            { label: 'Nearest Side', sub: 'Never criticize food' },
            { label: 'Moderation', sub: '1/3 food · 1/3 water · 1/3 air' },
            { label: 'Alhamdulillah', sub: 'Thank Allah afterward' },
          ]}
        />
      );
    case 'conduct-adab':
      return (
        <SequenceStrip
          icon={Users}
          accent="bg-teal-600"
          titleEn="Islamic Social Character"
          titleUr="اسلامی معاشرتی اخلاق"
          compact={compact}
          steps={[
            { label: 'Salam First', sub: 'Spread peace warmly' },
            { label: 'Honor Parents', sub: 'Gentlest tone & service' },
            { label: 'Neighbors & Guests', sub: 'Generosity & zero harm' },
            { label: 'Visit the Sick', sub: 'Short visit & healing dua' },
          ]}
        />
      );
    case 'family-nikah':
      return (
        <SequenceStrip
          icon={Heart}
          accent="bg-pink-600"
          titleEn="Nikah Pillars & Family Mercy"
          titleUr="نکاح اور خاندانی زندگی"
          compact={compact}
          steps={[
            { label: 'Consent & Wali', sub: 'Clear mutual agreement' },
            { label: '2 Witnesses', sub: 'Public announcement' },
            { label: 'Mahr & Walima', sub: 'Wife’s honored gift & feast' },
            { label: 'Mercy & Rights', sub: 'Kindness to spouse & child' },
          ]}
        />
      );
    case 'trade-finance':
      return (
        <SequenceStrip
          icon={Scale}
          accent="bg-slate-700"
          titleEn="Ethical Trade & Contracts"
          titleUr="تجارت، قرض اور وراثت کے اصول"
          compact={compact}
          steps={[
            { label: 'Full Honesty', sub: 'Disclose defects clearly' },
            { label: 'Written Loans', sub: 'Record debts (2:282)' },
            { label: 'Zero Riba', sub: 'Avoid exploitative interest' },
            { label: 'Fair Inheritance', sub: 'Honor Quranic shares' },
          ]}
        />
      );
    case 'shahada-flow':
      return (
        <SequenceStrip
          icon={Heart}
          accent="bg-emerald-600"
          titleEn="Embracing Islam (Shahada)"
          titleUr="شہادت اور قبولِ اسلام"
          compact={compact}
          steps={[
            { label: 'Heart’s Belief', sub: 'Oneness of Allah & Messenger' },
            { label: 'Say Shahada', sub: 'With understanding & sincerity' },
            { label: 'Ghusl & First Salah', sub: 'Fresh start — past sins forgiven' },
          ]}
        />
      );
    case 'calendar-tools':
    default:
      return (
        <SequenceStrip
          icon={Calendar}
          accent="bg-indigo-600"
          titleEn="Hijri Calendar, Qiblah & Prayer Times"
          titleUr="اسلامی کیلنڈر، قبلہ اور اوقاتِ نماز"
          compact={compact}
          steps={[
            { label: '12 Lunar Months', sub: 'Muharram → Dhul-Hijjah' },
            { label: 'Qiblah Direction', sub: 'Face Masjid al-Haram' },
            { label: '5 Daily Windows', sub: 'Fajr · Dhuhr · Asr · Maghrib · Isha' },
          ]}
        />
      );
  }
};

export default PracticeStepDiagram;
