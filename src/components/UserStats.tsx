'use client';

import { motion } from 'framer-motion';
import { getLevelTitle, getXPProgress, getXPForNextLevel } from '@/lib/xp';
import type { Profile, Streak } from '@/lib/types';

interface UserStatsProps {
    profile: Profile;
    streak: Streak | null;
    lessonsCompleted: number;
}

export default function UserStats({ profile, streak, lessonsCompleted }: UserStatsProps) {
    const xpProgress = getXPProgress(profile.xp, profile.level);
    const xpForNext = getXPForNextLevel(profile.level);
    const levelTitle = getLevelTitle(profile.level);

    const stats = [
        {
            icon: '🔥',
            label: 'Racha',
            value: streak?.current_streak ?? 0,
            unit: 'días',
            color: 'var(--color-streak)',
            bgColor: 'rgba(255, 150, 0, 0.12)',
        },
        {
            icon: '⚡',
            label: 'XP Total',
            value: profile.xp,
            unit: 'XP',
            color: 'var(--color-xp)',
            bgColor: 'rgba(255, 200, 0, 0.12)',
        },
        {
            icon: '💎',
            label: 'Gemas',
            value: profile.gems,
            unit: '',
            color: 'var(--color-gems)',
            bgColor: 'rgba(28, 176, 246, 0.12)',
        },
        {
            icon: '📚',
            label: 'Lecciones',
            value: lessonsCompleted,
            unit: '',
            color: 'var(--color-primary)',
            bgColor: 'rgba(88, 204, 2, 0.12)',
        },
    ];

    return (
        <div className="space-y-6">
            {/* Level Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="glass-card p-6"
            >
                <div className="flex items-center gap-4 mb-4">
                    <motion.div
                        className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black"
                        style={{
                            background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent-blue))',
                            boxShadow: 'var(--shadow-glow-green)',
                        }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                        {profile.level}
                    </motion.div>
                    <div>
                        <h3 className="text-lg font-bold">{levelTitle}</h3>
                        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                            Nivel {profile.level}
                        </p>
                    </div>
                </div>

                {/* XP Progress Bar */}
                <div className="mb-2">
                    <div className="flex justify-between text-xs font-bold mb-1">
                        <span style={{ color: 'var(--color-xp)' }}>{profile.xp} XP</span>
                        <span style={{ color: 'var(--color-text-muted)' }}>{xpForNext} XP</span>
                    </div>
                    <div className="progress-bar">
                        <motion.div
                            className="progress-bar-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${xpProgress}%` }}
                            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                        />
                    </div>
                </div>
                <p className="text-xs text-center" style={{ color: 'var(--color-text-muted)' }}>
                    {Math.round(xpForNext - profile.xp)} XP para el siguiente nivel
                </p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.1 * i }}
                        className="glass-card p-4 text-center cursor-default"
                        whileHover={{ y: -4, boxShadow: 'var(--shadow-md)' }}
                    >
                        <motion.span
                            className="text-3xl block mb-2"
                            whileHover={{ scale: 1.3, rotate: 10 }}
                        >
                            {stat.icon}
                        </motion.span>
                        <motion.p
                            className="text-2xl font-black"
                            style={{ color: stat.color }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                        >
                            {stat.value}
                            {stat.unit && (
                                <span className="text-xs font-bold ml-1" style={{ color: 'var(--color-text-muted)' }}>
                                    {stat.unit}
                                </span>
                            )}
                        </motion.p>
                        <p className="text-xs font-bold mt-1" style={{ color: 'var(--color-text-secondary)' }}>
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Streak Detail */}
            {streak && streak.current_streak > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="glass-card p-5 flex items-center gap-4"
                    style={{
                        background: 'linear-gradient(135deg, rgba(255,150,0,0.1), rgba(255,75,75,0.05))',
                        border: '1px solid rgba(255, 150, 0, 0.2)',
                    }}
                >
                    <motion.span
                        className="text-4xl"
                        animate={{
                            scale: [1, 1.2, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        🔥
                    </motion.span>
                    <div>
                        <p className="font-bold">
                            ¡{streak.current_streak} días de racha!
                        </p>
                        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                            Tu récord: {streak.longest_streak} días
                        </p>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
