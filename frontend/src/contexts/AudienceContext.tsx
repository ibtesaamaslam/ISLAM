import React, { createContext, useContext, useState, useEffect } from 'react';

export type AudienceMode = 'kids' | 'adults';

interface AudienceContextValue {
    audience: AudienceMode;
    setAudience: (mode: AudienceMode) => void;
    toggleAudience: () => void;
    isKids: boolean;
    isAdults: boolean;
}

const AudienceContext = createContext<AudienceContextValue | undefined>(undefined);

export const useAudience = () => {
    const ctx = useContext(AudienceContext);
    if (!ctx) {
        throw new Error('useAudience must be used within an AudienceProvider');
    }
    return ctx;
};

export const AudienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [audience, setAudienceState] = useState<AudienceMode>(() => {
        try {
            const saved = localStorage.getItem('app_audience_mode');
            return saved === 'kids' || saved === 'adults' ? saved : 'adults';
        } catch {
            return 'adults';
        }
    });

    const setAudience = (mode: AudienceMode) => {
        setAudienceState(mode);
        try {
            localStorage.setItem('app_audience_mode', mode);
        } catch {}
    };

    const toggleAudience = () => {
        setAudience(audience === 'adults' ? 'kids' : 'adults');
    };

    useEffect(() => {
        document.documentElement.dataset.audience = audience;
    }, [audience]);

    return (
        <AudienceContext.Provider
            value={{
                audience,
                setAudience,
                toggleAudience,
                isKids: audience === 'kids',
                isAdults: audience === 'adults',
            }}
        >
            {children}
        </AudienceContext.Provider>
    );
};
