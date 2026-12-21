import React from 'react';
import { Play, Sparkles, Square } from 'lucide-react';

interface PlayExplainBarProps {
    onPlay?: () => void;
    isPlaying?: boolean;
    onPlayUrdu?: () => void;
    isPlayingUrdu?: boolean;
    onPlayEnglish?: () => void;
    isPlayingEnglish?: boolean;
    onExplain?: () => void;
    isExplaining?: boolean;
    className?: string;
    playLabel?: string;
    stopLabel?: string;
    explainLabel?: string;
    disabled?: boolean;
}

export const PlayExplainBar: React.FC<PlayExplainBarProps> = ({
    onPlay,
    isPlaying = false,
    onPlayUrdu,
    isPlayingUrdu = false,
    onPlayEnglish,
    isPlayingEnglish = false,
    onExplain,
    isExplaining = false,
    className = '',
    playLabel = 'Play',
    stopLabel = 'Stop',
    explainLabel = 'Explain',
    disabled = false,
}) => {
    const showSplitButtons = Boolean(onPlayUrdu || onPlayEnglish);

    return (
        <div className={`inline-flex flex-wrap items-center gap-1.5 sm:gap-2 ${className}`}>
            {showSplitButtons ? (
                <>
                    {onPlayUrdu && (
                        <button
                            type="button"
                            onClick={onPlayUrdu}
                            disabled={disabled}
                            className={`px-3 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 transition-all shadow-xs border-2 cursor-pointer select-none ${
                                isPlayingUrdu
                                    ? 'bg-emerald-600 text-white border-emerald-700'
                                    : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                            } disabled:opacity-40`}
                            title="Reads Arabic first, then Urdu"
                        >
                            {isPlayingUrdu ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                            <span>{isPlayingUrdu ? 'Stop Urdu' : 'Play Urdu'}</span>
                        </button>
                    )}

                    {onPlayEnglish && (
                        <button
                            type="button"
                            onClick={onPlayEnglish}
                            disabled={disabled}
                            className={`px-3 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 transition-all shadow-xs border-2 cursor-pointer select-none ${
                                isPlayingEnglish
                                    ? 'bg-sky-600 text-white border-sky-700'
                                    : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
                            } disabled:opacity-40`}
                            title="Reads Arabic first, then English documentary narrator"
                        >
                            {isPlayingEnglish ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}
                            <span>{isPlayingEnglish ? 'Stop English' : 'Play English'}</span>
                        </button>
                    )}
                </>
            ) : (
                onPlay && (
                    <button
                        type="button"
                        onClick={onPlay}
                        disabled={disabled}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 transition-all shadow-xs border-2 cursor-pointer select-none ${
                            isPlaying
                                ? 'bg-sky-500 text-white border-sky-600'
                                : 'bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100'
                        } disabled:opacity-40`}
                    >
                        {isPlaying ? <Square size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
                        <span>{isPlaying ? stopLabel : playLabel}</span>
                    </button>
                )
            )}

            {onExplain && (
                <button
                    type="button"
                    onClick={onExplain}
                    disabled={disabled}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 transition-all shadow-xs border-2 cursor-pointer select-none ${
                        isExplaining
                            ? 'bg-amber-500 text-white border-amber-600'
                            : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                    } disabled:opacity-40`}
                >
                    <Sparkles size={13} className={isExplaining ? 'fill-white text-white' : 'text-amber-500 fill-amber-500'} />
                    <span>{explainLabel}</span>
                </button>
            )}
        </div>
    );
};

export default PlayExplainBar;
