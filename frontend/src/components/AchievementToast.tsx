import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGamification } from '../contexts/GamificationContext';
import { Award, X } from 'lucide-react';

export const AchievementToast: React.FC = () => {
    const { notification, clearNotification } = useGamification();

    return (
        <AnimatePresence>
            {notification && (
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 24 }}
                    transition={{ duration: 0.2 }}
                    className="fixed bottom-20 right-4 z-[100] w-[calc(100%-2rem)] max-w-sm pointer-events-auto"
                >
                    <div className="bg-white border border-[#0F5132]/30 rounded-2xl p-4 shadow-lg flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#0F5132]/10 text-[#0F5132] flex items-center justify-center shrink-0">
                            <Award size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A16207]">
                                Milestone Unlocked
                            </p>
                            <h3 className="text-sm font-semibold text-[#111827] truncate">
                                {notification.title}
                            </h3>
                            <p className="text-xs text-[#4B5563] mt-0.5 line-clamp-2">
                                {notification.description}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={clearNotification}
                            className="text-[#9CA3AF] hover:text-[#111827] p-1 cursor-pointer shrink-0"
                            aria-label="Dismiss"
                        >
                            <X size={16} />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AchievementToast;
