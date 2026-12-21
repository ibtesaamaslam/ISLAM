import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, XCircle, Award, RotateCcw, BookOpen, Loader2, ShieldAlert } from 'lucide-react';

export interface MasteryQuestion {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    reference: string;
    category?: string;
}

interface MasteryQuizModalProps {
    isOpen: boolean;
    onClose: () => void;
    quizTitle: string;
    quizSubtitle: string;
    badgeLabel?: string;
    passPercent?: number; // default 70
    // Static question list OR dynamic fetch config (50 hard questions in 2 parallel batches)
    staticQuestions?: MasteryQuestion[];
    fetchConfig?: {
        cacheKey: string;
        type: 'surah' | 'hadith_chapter';
        title: string;
        subtitle?: string;
        contextSnippet?: string;
        totalCount?: number; // default 50
    };
    onComplete: (score: number, total: number, passed: boolean) => void;
}

const PASS_DEFAULT = 70;

export const MasteryQuizModal: React.FC<MasteryQuizModalProps> = ({
    isOpen,
    onClose,
    quizTitle,
    quizSubtitle,
    badgeLabel = 'Hard Mastery Exam',
    passPercent = PASS_DEFAULT,
    staticQuestions,
    fetchConfig,
    onComplete,
}) => {
    const [questions, setQuestions] = useState<MasteryQuestion[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [currentIdx, setCurrentIdx] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

    const loadQuestions = useCallback(async (forceRefresh = false) => {
        setError('');
        setCurrentIdx(0);
        setSelectedOption(null);
        setScore(0);
        setFinished(false);

        if (staticQuestions && staticQuestions.length > 0) {
            setQuestions(staticQuestions);
            setLoading(false);
            return;
        }

        if (!fetchConfig) {
            setError('No quiz configuration provided.');
            return;
        }

        if (!forceRefresh) {
            try {
                const cachedRaw = localStorage.getItem(`mastery_quiz_${fetchConfig.cacheKey}`);
                if (cachedRaw) {
                    const cached = JSON.parse(cachedRaw);
                    if (Array.isArray(cached) && cached.length >= 20) {
                        setQuestions(cached);
                        setLoading(false);
                        return;
                    }
                }
            } catch {}
        }

        setLoading(true);
        setQuestions([]);

        try {
            // Fetch 2 parallel batches of 25 = 50 hard unique questions rapidly
            const totalTarget = fetchConfig.totalCount || 50;
            const perBatch = Math.min(25, Math.ceil(totalTarget / 2));

            const callBatch = (batchNum: 1 | 2) =>
                fetch('/api/mastery-quiz', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        type: fetchConfig.type,
                        title: fetchConfig.title,
                        subtitle: fetchConfig.subtitle,
                        contextSnippet: fetchConfig.contextSnippet,
                        batch: batchNum,
                        count: perBatch,
                    }),
                }).then(async (res) => {
                    const data = await res.json().catch(() => ({}));
                    if (!res.ok) throw new Error(data.error || 'Could not generate mastery questions.');
                    return Array.isArray(data.questions) ? (data.questions as MasteryQuestion[]) : [];
                });

            const [b1, b2] = await Promise.all([callBatch(1), callBatch(2)]);
            const combined = [...b1, ...b2].slice(0, totalTarget);

            if (combined.length === 0) {
                throw new Error('Could not prepare quiz questions right now.');
            }

            setQuestions(combined);
            try {
                localStorage.setItem(`mastery_quiz_${fetchConfig.cacheKey}`, JSON.stringify(combined));
            } catch {}
        } catch (err: any) {
            setError(err?.message || 'Unable to load quiz questions right now. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [staticQuestions, fetchConfig]);

    useEffect(() => {
        if (isOpen) {
            loadQuestions(false);
        }
    }, [isOpen, loadQuestions]);

    const currentQ = questions[currentIdx];

    const handleSelect = (optIdx: number) => {
        if (selectedOption !== null || !currentQ) return;
        setSelectedOption(optIdx);
        if (optIdx === currentQ.correctIndex) {
            setScore(s => s + 1);
        }
    };

    const handleNext = () => {
        if (currentIdx + 1 < questions.length) {
            setCurrentIdx(i => i + 1);
            setSelectedOption(null);
        } else {
            const total = questions.length;
            const percent = Math.round((score / Math.max(1, total)) * 100);
            const passed = percent >= passPercent;
            setFinished(true);
            onComplete(score, total, passed);
        }
    };

    const percentScore = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    const isPassed = percentScore >= passPercent;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[90] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.94, y: 16 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.94, y: 16 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-[2rem] border-4 border-white shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-8 space-y-5"
                    >
                        {/* Modal Header */}
                        <div className="flex items-start justify-between gap-3 border-b-2 border-slate-100 pb-4">
                            <div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 font-black text-[11px] uppercase tracking-wide">
                                    {badgeLabel}
                                </span>
                                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{quizTitle}</h2>
                                <p className="text-xs sm:text-sm font-bold text-slate-600">{quizSubtitle}</p>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer shrink-0"
                                aria-label="Close test"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Loading State */}
                        {loading && (
                            <div className="py-16 text-center space-y-4">
                                <Loader2 size={44} className="animate-spin text-emerald-600 mx-auto" />
                                <p className="text-lg font-black text-slate-900">
                                    Preparing {fetchConfig?.totalCount || 50} Hard Scholarly Questions...
                                </p>
                                <p className="text-xs font-bold text-slate-500 max-w-md mx-auto">
                                    Every question comes with verified references and explanations whether your answer is right or wrong.
                                </p>
                            </div>
                        )}

                        {/* Error State */}
                        {!loading && error && (
                            <div className="py-10 text-center space-y-4 bg-rose-50 rounded-3xl p-6 border-2 border-rose-200">
                                <ShieldAlert size={40} className="text-rose-600 mx-auto" />
                                <p className="text-base font-black text-rose-900">{error}</p>
                                <button
                                    type="button"
                                    onClick={() => loadQuestions(true)}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 text-white font-black text-xs cursor-pointer"
                                >
                                    <RotateCcw size={14} /> Retry Preparing Exam
                                </button>
                            </div>
                        )}

                        {/* Active Question */}
                        {!loading && !error && !finished && currentQ && (
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black">
                                    <div className="flex items-center gap-2">
                                        <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 tabular-nums">
                                            Question {currentIdx + 1} / {questions.length}
                                        </span>
                                        {currentQ.category && (
                                            <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-900">
                                                {currentQ.category}
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-emerald-700 tabular-nums">
                                        Score: {score} / {currentIdx + (selectedOption !== null ? 1 : 0)}
                                    </span>
                                </div>

                                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                                        style={{ width: `${((currentIdx + (selectedOption !== null ? 1 : 0)) / questions.length) * 100}%` }}
                                    />
                                </div>

                                <p className="text-lg sm:text-xl font-black text-slate-900 leading-snug pt-1">
                                    {currentQ.question}
                                </p>

                                <div className="space-y-2.5">
                                    {currentQ.options.map((opt, idx) => {
                                        const isPicked = selectedOption === idx;
                                        const isCorrectOpt = idx === currentQ.correctIndex;
                                        const answered = selectedOption !== null;

                                        let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-sky-500 hover:bg-sky-50/60';
                                        if (answered) {
                                            if (isCorrectOpt) {
                                                btnStyle = 'bg-emerald-100 border-emerald-600 text-emerald-950 ring-2 ring-emerald-200';
                                            } else if (isPicked) {
                                                btnStyle = 'bg-rose-100 border-rose-600 text-rose-950 ring-2 ring-rose-200';
                                            } else {
                                                btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                                            }
                                        }

                                        return (
                                            <button
                                                key={idx}
                                                type="button"
                                                disabled={answered}
                                                onClick={() => handleSelect(idx)}
                                                className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-sm transition-all flex items-center justify-between gap-3 ${
                                                    answered ? 'cursor-default' : 'cursor-pointer'
                                                } ${btnStyle}`}
                                            >
                                                <span className="flex items-start gap-2.5">
                                                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-black shrink-0 ${
                                                        answered && isCorrectOpt
                                                            ? 'bg-emerald-600 text-white'
                                                            : answered && isPicked
                                                                ? 'bg-rose-600 text-white'
                                                                : 'bg-white border border-slate-300 text-slate-700'
                                                    }`}>
                                                        {String.fromCharCode(65 + idx)}
                                                    </span>
                                                    <span>{opt}</span>
                                                </span>
                                                {answered && isCorrectOpt && (
                                                    <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
                                                )}
                                                {answered && isPicked && !isCorrectOpt && (
                                                    <XCircle size={20} className="text-rose-600 shrink-0" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* ALWAYS show Reference & Justification after answering (RIGHT OR WRONG!) */}
                                {selectedOption !== null && (
                                    <div
                                        className={`p-5 rounded-2xl border-2 space-y-2.5 ${
                                            selectedOption === currentQ.correctIndex
                                                ? 'bg-emerald-50 border-emerald-300'
                                                : 'bg-rose-50 border-rose-300'
                                        }`}
                                    >
                                        <p className={`text-sm font-black flex items-center gap-2 ${
                                            selectedOption === currentQ.correctIndex ? 'text-emerald-800' : 'text-rose-800'
                                        }`}>
                                            {selectedOption === currentQ.correctIndex ? (
                                                <><CheckCircle2 size={18} /> Correct Answer!</>
                                            ) : (
                                                <><XCircle size={18} /> Incorrect — Correct option is highlighted in green above.</>
                                            )}
                                        </p>

                                        <p className="text-sm font-bold text-slate-800 leading-relaxed">
                                            {currentQ.explanation}
                                        </p>

                                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-300 text-xs font-black text-slate-800">
                                            <BookOpen size={13} className="text-emerald-700" />
                                            <span>Reference: {currentQ.reference}</span>
                                        </div>

                                        <div className="pt-2">
                                            <button
                                                type="button"
                                                onClick={handleNext}
                                                className="px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-[0_3px_0_#065f46] cursor-pointer"
                                            >
                                                {currentIdx + 1 < questions.length ? 'Next Question →' : 'View Final Result'}
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Final Result */}
                        {!loading && !error && finished && (
                            <div className="text-center py-6 space-y-4">
                                <Award
                                    size={56}
                                    className={`mx-auto ${isPassed ? 'text-emerald-600' : 'text-amber-500'}`}
                                />
                                <h3 className="text-3xl font-black text-slate-900">
                                    {isPassed ? 'Masha’Allah! Mastery Passed ✓' : 'Keep Studying & Retake'}
                                </h3>
                                <div className="flex flex-wrap items-center justify-center gap-3">
                                    <span className={`px-4 py-2 rounded-full font-black text-sm tabular-nums ${
                                        isPassed ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
                                    }`}>
                                        Score: {score} / {questions.length} ({percentScore}%)
                                    </span>
                                    <span className="px-4 py-2 rounded-full bg-sky-100 text-sky-900 font-black text-sm">
                                        Pass Requirement: {passPercent}%
                                    </span>
                                </div>
                                <p className="text-sm font-bold text-slate-600 max-w-lg mx-auto">
                                    {isPassed
                                        ? 'Your completed checkmark tick has been saved and your real Islamic IQ score has increased based on your performance.'
                                        : `You need at least ${passPercent}% to earn the completed checkmark tick. Review the references and try again!`}
                                </p>
                                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => { setCurrentIdx(0); setSelectedOption(null); setScore(0); setFinished(false); }}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 text-white font-black text-sm cursor-pointer"
                                    >
                                        <RotateCcw size={15} /> Retake Exam
                                    </button>
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-sm cursor-pointer"
                                    >
                                        Done
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default MasteryQuizModal;
