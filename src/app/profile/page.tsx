'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import { getLevelTitle, getXPProgress, getXPForNextLevel } from '@/lib/xp';
import AchievementCard from '@/components/AchievementCard';
import type { Profile, Streak, Achievement, UserAchievement } from '@/lib/types';

interface ProfileData {
    profile: Profile | null;
    streak: Streak | null;
    achievements: Achievement[];
    userAchievements: UserAchievement[];
    lessonsCompleted: number;
    exercisesCorrect: number;
}

export default function ProfilePage() {
    const [data, setData] = useState<ProfileData>({
        profile: null,
        streak: null,
        achievements: [],
        userAchievements: [],
        lessonsCompleted: 0,
        exercisesCorrect: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const [profileRes, streakRes, achievementsRes, userAchRes, progressRes, exerciseRes] =
                await Promise.all([
                    supabase.from('profiles').select('*').eq('id', user.id).single(),
                    supabase.from('streaks').select('*').eq('user_id', user.id).single(),
                    supabase.from('achievements').select('*').order('xp_reward'),
                    supabase.from('user_achievements').select('*').eq('user_id', user.id),
                    supabase.from('user_progress').select('*').eq('user_id', user.id).eq('completed', true),
                    supabase.from('user_exercise_results').select('*').eq('user_id', user.id).eq('is_correct', true),
                ]);

            setData({
                profile: profileRes.data as Profile | null,
                streak: streakRes.data as Streak | null,
                achievements: (achievementsRes.data as Achievement[]) || [],
                userAchievements: (userAchRes.data as UserAchievement[]) || [],
                lessonsCompleted: progressRes.data?.length ?? 0,
                exercisesCorrect: exerciseRes.data?.length ?? 0,
            });
            setLoading(false);
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="text-4xl"
                >
                    🦙
                </motion.div>
            </div>
        );
    }

    if (!data.profile) {
        return (
            <div className="text-center py-20">
                <p style={{ color: 'var(--color-text-muted)' }}>Error al cargar el perfil.</p>
            </div>
        );
    }

    const { profile, streak, achievements, userAchievements } = data;
    const levelTitle = getLevelTitle(profile.level);
    const xpProgress = getXPProgress(profile.xp, profile.level);
    const xpForNext = getXPForNextLevel(profile.level);
    const unlockedIds = new Set(userAchievements.map((ua) => ua.achievement_id));

    const joinedDate = new Date(profile.created_at).toLocaleDateString('es', {
        year: 'numeric',
        month: 'long',
    });

    return (
        <div className="max-w-4xl mx-auto">
            {/* Profile Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8 mb-8"
                style={{
                    background: 'linear-gradient(135deg, rgba(88,204,2,0.06), rgba(206,130,255,0.06))',
                }}
            >
                <div className="flex items-center gap-6">
                    {/* Avatar */}
                    <motion.div
                        className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-black flex-shrink-0"
                        style={{
                            background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent-blue))',
                            boxShadow: 'var(--shadow-glow-green)',
                        }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                        {profile.full_name?.charAt(0)?.toUpperCase() || '🦙'}
                    </motion.div>

                    <div className="flex-1">
                        <h1 className="text-2xl font-black">
                            {profile.full_name || profile.username || 'Estudiante'}
                        </h1>
                        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                            @{profile.username || 'usuario'} · Miembro desde {joinedDate}
                        </p>
                        <div className="flex items-center gap-4 mt-3">
                            <span
                                className="px-3 py-1 rounded-lg text-xs font-bold"
                                style={{
                                    background: 'rgba(88,204,2,0.12)',
                                    color: 'var(--color-primary)',
                                }}
                            >
                                🏅 {levelTitle} — Nivel {profile.level}
                            </span>
                            <span
                                className="px-3 py-1 rounded-lg text-xs font-bold"
                                style={{
                                    background: 'rgba(255,150,0,0.12)',
                                    color: 'var(--color-streak)',
                                }}
                            >
                                🔥 Racha {streak?.current_streak ?? 0} días
                            </span>
                        </div>
                    </div>
                </div>

                {/* XP Bar */}
                <div className="mt-6">
                    <div className="flex justify-between text-xs font-bold mb-1">
                        <span style={{ color: 'var(--color-xp)' }}>{profile.xp} XP</span>
                        <span style={{ color: 'var(--color-text-muted)' }}>
                            {Math.round(xpForNext - profile.xp)} XP para Nivel {profile.level + 1}
                        </span>
                    </div>
                    <div className="progress-bar">
                        <motion.div
                            className="progress-bar-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${xpProgress}%` }}
                            transition={{ duration: 1, delay: 0.3 }}
                        />
                    </div>
                </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                    { icon: '⚡', label: 'XP Total', value: profile.xp, color: 'var(--color-xp)' },
                    { icon: '💎', label: 'Gemas', value: profile.gems, color: 'var(--color-gems)' },
                    { icon: '📚', label: 'Completadas', value: data.lessonsCompleted, color: 'var(--color-primary)' },
                    { icon: '✅', label: 'Correctas', value: data.exercisesCorrect, color: 'var(--color-accent-blue)' },
                ].map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                        className="glass-card p-4 text-center"
                        whileHover={{ y: -3 }}
                    >
                        <span className="text-2xl">{stat.icon}</span>
                        <p className="text-2xl font-black mt-1" style={{ color: stat.color }}>
                            {stat.value}
                        </p>
                        <p className="text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Achievements */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                    🏆 Logros
                    <span
                        className="text-sm font-bold px-2 py-0.5 rounded-lg"
                        style={{
                            background: 'rgba(255,200,0,0.12)',
                            color: 'var(--color-xp)',
                        }}
                    >
                        {userAchievements.length}/{achievements.length}
                    </span>
                </h2>

                <div className="grid gap-3">
                    {achievements.map((ach, i) => {
                        const ua = userAchievements.find((u) => u.achievement_id === ach.id);
                        return (
                            <AchievementCard
                                key={ach.id}
                                achievement={ach}
                                unlocked={unlockedIds.has(ach.id)}
                                unlockedAt={ua?.unlocked_at}
                                index={i}
                            />
                        );
                    })}
                </div>
            </motion.div>
        </div>
    );
}
