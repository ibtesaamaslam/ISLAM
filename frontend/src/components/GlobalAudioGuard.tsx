import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { stopAllAppMedia } from '../utils/audioStopper';

/**
 * Stops ALL active audio/TTS across the entire app whenever:
 * 1. The user switches pages/routes (e.g. leaves Quran, Hadith, Learn, Duas, Bookmarks).
 * 2. The browser tab is hidden, minimized, reloaded, or closed.
 */
export default function GlobalAudioGuard() {
    const location = useLocation();
    const prevPathRef = useRef(location.pathname);

    useEffect(() => {
        if (prevPathRef.current !== location.pathname) {
            prevPathRef.current = location.pathname;
            stopAllAppMedia();
        }
    }, [location.pathname]);

    useEffect(() => {
        const handlePageHide = () => {
            stopAllAppMedia();
        };
        const handleVisibility = () => {
            if (document.hidden) {
                stopAllAppMedia();
            }
        };
        window.addEventListener('pagehide', handlePageHide);
        window.addEventListener('beforeunload', handlePageHide);
        document.addEventListener('visibilitychange', handleVisibility);
        return () => {
            window.removeEventListener('pagehide', handlePageHide);
            window.removeEventListener('beforeunload', handlePageHide);
            document.removeEventListener('visibilitychange', handleVisibility);
        };
    }, []);

    return null;
}
