'use client';

import { motion } from 'framer-motion';
import type { Achievement } from '@/lib/types';

interface AchievementCardProps {
    achievement: Achievement;
    unlocked: boolean;
    unlockedAt?: string | null;
    index: number;
}

export default function AchievementCard({
    achievement,
    unlocked,
    unlockedAt,
    index,
}: AchievementCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="glass-card p-4 flex items-center gap-4"
            style={{
                opacity: unlocked ? 1 : 0.45,
                filter: unlocked ? 'none' : 'grayscale(0.8)',
            }}
            whileHover={unlocked ? { y: -3, boxShadow: 'var(--shadow-md)' } : {}}
        >
            {/* Icon */}
            <motion.div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                style={{
                    background: unlocked
                        ? 'linear-gradient(135deg, rgba(255,200,0,0.15), rgba(206,130,255,0.1))'
                        : 'var(--color-bg-secondary)',
                }}
                whileHover={unlocked ? { scale: 1.1, rotate: 5 } : {}}
            >
                {achievement.icon}
            </motion.div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="font-bold text-sm">{achievement.title}</p>
                <p
                    className="text-xs mt-0.5"
                    style={{ color: 'var(--color-text-muted)' }}
                >
                    {achievement.description}
                </p>
                {unlocked && unlockedAt && (
                    <p
                        className="text-[10px] mt-1 font-semibold"
                        style={{ color: 'var(--color-primary)' }}
                    >
                        ✅ Desbloqueado {new Date(unlockedAt).toLocaleDateString('es')}
                    </p>
                )}
            </div>

            {/* XP badge */}
            <div
                className="flex-shrink-0 px-3 py-1 rounded-lg text-xs font-bold"
                style={{
                    background: unlocked
                        ? 'rgba(255, 200, 0, 0.12)'
                        : 'var(--color-bg-secondary)',
                    color: unlocked ? 'var(--color-xp)' : 'var(--color-text-muted)',
                }}
            >
                +{achievement.xp_reward} XP
            </div>
        </motion.div>
    );
}
