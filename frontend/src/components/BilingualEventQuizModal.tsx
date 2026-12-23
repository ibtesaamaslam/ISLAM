import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Award, RotateCcw, BookOpen, AlertTriangle, Globe } from 'lucide-react';
import { BilingualQuizQuestion } from '../data/seerahEventQuizBuilder';

interface BilingualEventQuizModalProps {
    titleEn: string;
    titleUr: string;
    subtitleEn: string;
    subtitleUr: string;
    questions: BilingualQuizQuestion[];
    initialLang?: 'ur' | 'en';
    onClose: () => void;
    onComplete: (score: number, total: number) => void;
}

export default function BilingualEventQuizModal({
    titleEn,
    titleUr,
    subtitleEn,
    subtitleUr,
    questions,
    onClose,
    onComplete,
}: BilingualEventQuizModalProps) {
    const [quizLang, setQuizLang] = useState<'ur' | 'en' | null>(null);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [showExitConfirm, setShowExitConfirm] = useState(false);

    useEffect(() => {
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prev;
        };
    }, []);

    const isUr = quizLang === 'ur';
    const currentQ = questions[currentIdx];
    const progressPct = questions.length > 0 ? Math.round(((currentIdx + (selectedOption !== null ? 1 : 0)) / questions.length) * 100) : 0;

    const handleBackClick = () => {
        if (quizLang === null || finished) {
            onClose();
            return;
        }
        setShowExitConfirm(true);
    };

    const handleSelectOption = (idx: number) => {
        if (selectedOption !== null || !currentQ) return;
        setSelectedOption(idx);
        if (idx === currentQ.correctIndex) {
            setScore(prev => prev + 1);
        }
    };

    const handleNext = () => {
        if (currentIdx + 1 < questions.length) {
            setCurrentIdx(prev => prev + 1);
            setSelectedOption(null);
        } else {
            const finalScore = score;
            setFinished(true);
            onComplete(finalScore, questions.length);
        }
    };

    const handleRestart = (lang: 'ur' | 'en') => {
        setQuizLang(lang);
        setCurrentIdx(0);
        setSelectedOption(null);
        setScore(0);
        setFinished(false);
    };

    const passed = questions.length > 0 && score / questions.length >= 0.7;

    return (
        <div className="fixed inset-0 z-[120] bg-gradient-to-b from-sky-100 via-white to-emerald-50 overflow-y-auto flex flex-col">
            {/* Sticky Full-Screen Header — Clean: Back button + Title only (counter moved into question card) */}
            <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b-4 border-sky-200 shadow-sm">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
                    <button
                        type="button"
                        onClick={handleBackClick}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 border-2 border-slate-200 cursor-pointer shrink-0 transition-colors"
                    >
                        <ArrowLeft size={16} />
                        {isUr ? (
                            <span className="font-nastaliq text-lg leading-none -mt-0.5" lang="ur">واپس جائیں</span>
                        ) : (
                            <span className="font-black text-xs sm:text-sm">Back</span>
                        )}
                    </button>

                    <div className="min-w-0 text-center flex-1">
                        {isUr ? (
                            <p className="font-nastaliq text-base text-purple-800 leading-relaxed" lang="ur">
                                بیس سوالات کا مستند امتحان
                            </p>
                        ) : (
                            <p className="text-[10px] font-black uppercase tracking-wider text-purple-700">
                                20-Question Seerah Event Exam
                            </p>
                        )}
                        <h1
                            className={`text-slate-900 truncate ${
                                isUr ? 'font-nastaliq text-xl sm:text-2xl leading-[2.1]' : 'text-sm sm:text-base font-black'
                            }`}
                            dir={isUr ? 'rtl' : 'ltr'}
                            lang={isUr ? 'ur' : 'en'}
                        >
                            {isUr ? titleUr : titleEn}
                        </h1>
                    </div>

                    <div className="w-20 shrink-0 hidden sm:block" />
                </div>

                {quizLang && !finished && (
                    <div className="h-2 bg-slate-200 w-full">
                        <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-300"
                            style={{ width: `${progressPct}%` }}
                        />
                    </div>
                )}
            </header>

            {/* Body */}
            <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col justify-center">
                {/* STEP 1: LANGUAGE SELECTION SCREEN */}
                {quizLang === null && (
                    <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 border-4 border-white shadow-[0_12px_0_rgba(0,0,0,0.08)] space-y-8 text-center">
                        <div className="space-y-3">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-purple-900 font-black text-xs tracking-wide">
                                <Globe size={14} />
                                <span>Choose Quiz Language</span>
                                <span>·</span>
                                <span className="font-nastaliq text-base leading-none" lang="ur">زبان منتخب کریں</span>
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
                                {titleEn}
                            </h2>
                            <p className="font-nastaliq text-2xl sm:text-3xl text-emerald-900 leading-[2.2]" dir="rtl" lang="ur">
                                {titleUr}
                            </p>
                            <p className="text-xs sm:text-sm font-bold text-slate-500 flex flex-wrap items-center justify-center gap-2">
                                <span>{subtitleEn} · {questions.length} Questions</span>
                                <span>·</span>
                                <span className="font-nastaliq text-base text-slate-600" lang="ur">{subtitleUr}</span>
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setQuizLang('ur')}
                                className="group rounded-[2rem] p-7 border-4 border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 shadow-[0_8px_0_#047857] hover:-translate-y-1 transition-all cursor-pointer space-y-3"
                            >
                                <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-600 text-white text-xs font-black">
                                    URDU · <span className="font-nastaliq text-sm" lang="ur">اردو</span>
                                </span>
                                <p className="font-nastaliq text-3xl text-emerald-950 leading-[2.2]" dir="rtl" lang="ur">
                                    اردو میں کوئز شروع کریں
                                </p>
                                <p className="font-nastaliq text-lg text-slate-700 leading-[2.2]" dir="rtl" lang="ur">
                                    تمام بیس سوالات، جوابات، نکات اور مستند حوالے اردو میں
                                </p>
                            </button>

                            <button
                                type="button"
                                onClick={() => setQuizLang('en')}
                                className="group rounded-[2rem] p-7 border-4 border-sky-300 bg-gradient-to-br from-sky-50 to-indigo-50 hover:from-sky-100 hover:to-indigo-100 shadow-[0_8px_0_#0369a1] hover:-translate-y-1 transition-all cursor-pointer space-y-3"
                            >
                                <span className="inline-block px-3.5 py-1 rounded-full bg-sky-600 text-white text-xs font-black">
                                    ENGLISH
                                </span>
                                <p className="text-2xl sm:text-3xl font-black text-sky-950">
                                    Start Quiz in English
                                </p>
                                <p className="text-sm font-bold text-slate-700">
                                    All 20 questions, answers, detailed bullet points &amp; references in English
                                </p>
                            </button>
                        </div>

                        <p className="text-xs font-bold text-slate-500">
                            Pass mark: 70% (14 / 20) · Every answer shows red/green highlighting, bullet-point details, and authentic references.
                        </p>
                    </div>
                )}

                {/* STEP 2: ACTIVE 20-QUESTION QUIZ */}
                {quizLang !== null && !finished && currentQ && (
                    <div
                        className="bg-white rounded-[2.5rem] p-6 sm:p-10 border-4 border-white shadow-[0_12px_0_rgba(0,0,0,0.08)] space-y-6"
                        dir={isUr ? 'rtl' : 'ltr'}
                    >
                        {/* Clean single live counter inside card (1 / 20, 2 / 20, ...) — duplicate pills removed */}
                        <div className="flex items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
                            <span
                                dir="ltr"
                                className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-black text-sm tabular-nums shadow-sm"
                            >
                                {currentIdx + 1} / {questions.length}
                            </span>
                            <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold">
                                {isUr ? (
                                    <span className="font-nastaliq text-base leading-none" lang="ur">صحیح جواب کا انتخاب کریں</span>
                                ) : (
                                    'Select the best answer'
                                )}
                            </span>
                        </div>

                        <h2
                            className={`text-slate-900 ${
                                isUr ? 'font-nastaliq text-2xl sm:text-3xl leading-[2.45] text-right' : 'text-xl sm:text-2xl font-black leading-snug'
                            }`}
                            lang={isUr ? 'ur' : 'en'}
                        >
                            {isUr ? currentQ.questionUr : currentQ.questionEn}
                        </h2>

                        <div className="space-y-3">
                            {(isUr ? currentQ.optionsUr : currentQ.optionsEn).map((opt, idx) => {
                                const isPicked = selectedOption === idx;
                                const isCorrect = idx === currentQ.correctIndex;
                                let cls = 'bg-slate-50 border-slate-200 text-slate-900 hover:bg-sky-50 hover:border-sky-300';

                                if (selectedOption !== null) {
                                    if (isCorrect) {
                                        cls = 'bg-emerald-100 border-emerald-600 text-emerald-950 ring-2 ring-emerald-300';
                                    } else if (isPicked && !isCorrect) {
                                        cls = 'bg-rose-100 border-rose-600 text-rose-950 ring-2 ring-rose-300';
                                    } else {
                                        cls = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                                    }
                                }

                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        disabled={selectedOption !== null}
                                        onClick={() => handleSelectOption(idx)}
                                        className={`w-full flex items-center gap-3.5 p-4 rounded-2xl border-2 transition-all cursor-pointer disabled:cursor-default ${cls} ${
                                            isUr ? 'text-right' : 'text-left'
                                        }`}
                                    >
                                        <span className="w-8 h-8 rounded-full bg-white border-2 border-current flex items-center justify-center text-xs font-black shrink-0 font-sans">
                                            {String.fromCharCode(65 + idx)}
                                        </span>
                                        <span
                                            className={`flex-1 ${
                                                isUr
                                                    ? 'font-nastaliq text-xl sm:text-2xl leading-[2.3] text-right'
                                                    : 'text-sm sm:text-base font-bold'
                                            }`}
                                            dir={isUr ? 'rtl' : 'ltr'}
                                            lang={isUr ? 'ur' : 'en'}
                                        >
                                            {opt}
                                        </span>
                                        {selectedOption !== null && isCorrect && (
                                            <CheckCircle2 size={22} className="text-emerald-700 shrink-0" />
                                        )}
                                        {selectedOption !== null && isPicked && !isCorrect && (
                                            <XCircle size={22} className="text-rose-700 shrink-0" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Explanation + Helpful Bullet Points + Authentic Reference (ALWAYS shown after answering!) */}
                        {selectedOption !== null && (
                            <div
                                className={`rounded-2xl p-5 border-2 space-y-3 ${
                                    selectedOption === currentQ.correctIndex
                                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                        : 'bg-rose-50 border-rose-400 text-rose-950'
                                }`}
                            >
                                <p className={`flex items-center gap-2 ${isUr ? 'font-nastaliq text-2xl leading-[2.1]' : 'font-black text-sm'}`} lang={isUr ? 'ur' : 'en'}>
                                    {selectedOption === currentQ.correctIndex ? (
                                        <>
                                            <CheckCircle2 size={20} className="text-emerald-700 shrink-0" />
                                            <span>{isUr ? 'ماشاء اللہ! آپ کا جواب بالکل درست ہے' : 'Correct! Well done.'}</span>
                                        </>
                                    ) : (
                                        <>
                                            <XCircle size={20} className="text-rose-700 shrink-0" />
                                            <span>{isUr ? 'غلط جواب — درست جواب سبز رنگ میں نمایاں ہے' : 'Incorrect — the correct answer is highlighted in green above.'}</span>
                                        </>
                                    )}
                                </p>

                                <p
                                    className={`text-slate-800 ${
                                        isUr ? 'font-nastaliq text-xl leading-[2.35] text-right' : 'text-sm font-bold leading-relaxed'
                                    }`}
                                    lang={isUr ? 'ur' : 'en'}
                                >
                                    {isUr ? currentQ.explanationUr : currentQ.explanationEn}
                                </p>

                                {/* Structured Bullet Points so learners clearly grasp WHY the right answer is right */}
                                {(() => {
                                    const bullets = isUr ? currentQ.bulletsUr : currentQ.bulletsEn;
                                    if (!bullets || bullets.length === 0) return null;
                                    return (
                                        <div className={`rounded-xl p-4 border space-y-2 ${
                                            selectedOption === currentQ.correctIndex
                                                ? 'bg-white/80 border-emerald-200'
                                                : 'bg-white/90 border-rose-200'
                                        }`}>
                                            <p className={isUr ? 'font-nastaliq text-lg text-slate-900 text-right leading-[2]' : 'text-xs font-black uppercase text-slate-800 tracking-wide'} lang={isUr ? 'ur' : 'en'}>
                                                {isUr ? 'اہم وضاحتی نکات:' : 'Key Explanation Points:'}
                                            </p>
                                            <ul className={`space-y-1.5 text-slate-800 ${isUr ? 'font-nastaliq text-lg leading-[2.35] text-right pr-1' : 'text-xs sm:text-sm font-bold leading-relaxed'}`}>
                                                {bullets.map((b, bi) => (
                                                    <li key={bi} className="flex items-start gap-2">
                                                        <span className={`font-sans inline-block w-2 h-2 rounded-full shrink-0 ${
                                                            isUr ? 'mt-4' : 'mt-1.5'
                                                        } ${selectedOption === currentQ.correctIndex ? 'bg-emerald-600' : 'bg-rose-500'}`} />
                                                        <span lang={isUr ? 'ur' : 'en'}>{b}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    );
                                })()}

                                <p className="inline-flex items-center gap-1.5 text-xs font-black text-sky-900 bg-sky-100 border border-sky-300 px-3 py-1.5 rounded-full" dir="ltr">
                                    <BookOpen size={13} /> Reference: {currentQ.reference}
                                </p>
                            </div>
                        )}

                        {selectedOption !== null && (
                            <div className="flex justify-end pt-2">
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    className={`inline-flex items-center gap-2 px-7 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_4px_0_#047857] cursor-pointer ${
                                        isUr ? 'font-nastaliq text-xl leading-none py-3.5' : 'font-black text-sm'
                                    }`}
                                    lang={isUr ? 'ur' : 'en'}
                                >
                                    {currentIdx + 1 < questions.length
                                        ? isUr
                                            ? 'اگلا سوال ←'
                                            : 'Next Question →'
                                        : isUr
                                        ? 'نتیجہ دیکھیں'
                                        : 'Finish & See Score'}
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* STEP 3: QUIZ SUMMARY */}
                {quizLang !== null && finished && (
                    <div
                        className="bg-white rounded-[2.5rem] p-8 sm:p-12 border-4 border-white shadow-[0_12px_0_rgba(0,0,0,0.08)] text-center space-y-6"
                        dir={isUr ? 'rtl' : 'ltr'}
                    >
                        <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center ${passed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                            <Award size={44} />
                        </div>
                        <div className="space-y-2">
                            <h2 className={`text-slate-900 ${isUr ? 'font-nastaliq text-4xl leading-[2.2]' : 'text-3xl font-black'}`} lang={isUr ? 'ur' : 'en'}>
                                {passed
                                    ? isUr
                                        ? 'مبارک ہو! آپ نے کوئز پاس کر لیا'
                                        : 'Mubarak! You Passed This Event Exam!'
                                    : isUr
                                    ? 'اچھی کوشش! دوبارہ مطالعہ کر کے کوشش کریں'
                                    : 'Good Effort! Review & Retake to Pass'}
                            </h2>
                            <p className="text-4xl font-black text-emerald-700 tabular-nums" dir="ltr">
                                {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
                            </p>
                            <p className={`text-slate-600 ${isUr ? 'font-nastaliq text-xl leading-[2.3]' : 'text-sm font-bold'}`} lang={isUr ? 'ur' : 'en'}>
                                {passed
                                    ? isUr
                                        ? 'یہ واقعہ مکمل شدہ کے طور پر نشان زد ہو گیا ہے اور آپ کا اسلامی آئی کیو اسکور اپ ڈیٹ ہو گیا ہے۔'
                                        : 'This event is now marked as Read and your Islamic IQ score has increased!'
                                    : isUr
                                    ? 'پاس ہونے کے لیے کم از کم 70 فیصد (14/20) نمبر درکار ہیں۔'
                                    : 'Score at least 70% (14/20) to mark this event mastered.'}
                            </p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => handleRestart(quizLang)}
                                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full bg-amber-400 text-slate-900 shadow-[0_4px_0_#b45309] cursor-pointer ${
                                    isUr ? 'font-nastaliq text-xl leading-none py-3.5' : 'font-black text-sm'
                                }`}
                                lang={isUr ? 'ur' : 'en'}
                            >
                                <RotateCcw size={16} />
                                {isUr ? 'دوبارہ کوئز دیں' : 'Retake Quiz'}
                            </button>
                            <button
                                type="button"
                                onClick={() => handleRestart(quizLang === 'ur' ? 'en' : 'ur')}
                                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full bg-sky-600 text-white shadow-[0_4px_0_#0369a1] cursor-pointer ${
                                    quizLang === 'en' ? 'font-nastaliq text-xl leading-none py-3.5' : 'font-black text-sm'
                                }`}
                                lang={quizLang === 'en' ? 'ur' : 'en'}
                            >
                                <Globe size={16} />
                                {quizLang === 'ur' ? 'Switch to English' : 'اردو میں دوبارہ دیں'}
                            </button>
                            <button
                                type="button"
                                onClick={onClose}
                                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-900 text-white shadow-[0_4px_0_#0f172a] cursor-pointer ${
                                    isUr ? 'font-nastaliq text-xl leading-none py-3.5' : 'font-black text-sm'
                                }`}
                                lang={isUr ? 'ur' : 'en'}
                            >
                                {isUr ? 'واقعے پر واپس جائیں' : 'Back to Event'}
                            </button>
                        </div>
                    </div>
                )}
            </main>

            {/* In-App Exit Confirmation Popup — ALL Urdu rendered strictly in graceful Noto Nastaliq Urdu! */}
            {showExitConfirm && (
                <div className="fixed inset-0 z-[140] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-[2rem] max-w-md w-full p-6 sm:p-7 border-4 border-amber-300 shadow-2xl space-y-5 text-center">
                        <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-700 mx-auto flex items-center justify-center">
                            <AlertTriangle size={28} />
                        </div>
                        <h3
                            className={`text-slate-900 ${isUr ? 'font-nastaliq text-3xl leading-[2.2]' : 'text-xl font-black'}`}
                            lang={isUr ? 'ur' : 'en'}
                            dir={isUr ? 'rtl' : 'ltr'}
                        >
                            {isUr ? 'کیا آپ واقعی واپس جانا چاہتے ہیں؟' : 'Are you sure you want to leave?'}
                        </h3>
                        <p
                            className={`text-slate-600 ${isUr ? 'font-nastaliq text-xl leading-[2.3]' : 'text-sm font-bold'}`}
                            dir={isUr ? 'rtl' : 'ltr'}
                            lang={isUr ? 'ur' : 'en'}
                        >
                            {isUr
                                ? `آپ کا کوئز ابھی جاری ہے (سوال ${currentIdx + 1}/${questions.length})۔ اگر آپ واپس گئے تو موجودہ پیش رفت ختم ہو جائے گی۔`
                                : `Your 20-question quiz is in progress (Question ${currentIdx + 1}/${questions.length}). Leaving now will lose your current attempt.`}
                        </p>
                        <div className="flex flex-wrap justify-center gap-3 pt-1">
                            <button
                                type="button"
                                onClick={() => setShowExitConfirm(false)}
                                className={`px-6 py-2.5 rounded-full bg-emerald-600 text-white shadow-[0_3px_0_#047857] cursor-pointer ${
                                    isUr ? 'font-nastaliq text-xl leading-none py-3.5' : 'font-black text-xs sm:text-sm'
                                }`}
                                lang={isUr ? 'ur' : 'en'}
                            >
                                {isUr ? 'کوئز جاری رکھیں' : 'Continue Quiz'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setShowExitConfirm(false);
                                    onClose();
                                }}
                                className={`px-6 py-2.5 rounded-full bg-rose-600 text-white shadow-[0_3px_0_#be123c] cursor-pointer ${
                                    isUr ? 'font-nastaliq text-xl leading-none py-3.5' : 'font-black text-xs sm:text-sm'
                                }`}
                                lang={isUr ? 'ur' : 'en'}
                            >
                                {isUr ? 'جی ہاں، باہر نکلیں' : 'Yes, Leave Quiz'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
