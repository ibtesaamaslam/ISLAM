import React from 'react';
import { Play, Sparkles, Square } from 'lucide-react';

interface PlayExplainBarProps {
    onPlay: () => void;
    isPlaying?: boolean;
    onExplain: () => void;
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
    onExplain,
    isExplaining = false,
    className = '',
    playLabel = 'Play',
    stopLabel = 'Stop',
    explainLabel = 'Explain',
    disabled = false,
}) => {
    return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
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
        </div>
    );
};

export default PlayExplainBar;
