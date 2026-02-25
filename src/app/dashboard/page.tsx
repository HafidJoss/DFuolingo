'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import UserStats from '@/components/UserStats';
import type { Profile, Streak, Unit } from '@/lib/types';

interface DashboardData {
    profile: Profile | null;
    streak: Streak | null;
    units: Unit[];
    lessonsCompleted: number;
}

export default function DashboardPage() {
    const [data, setData] = useState<DashboardData>({
        profile: null,
        streak: null,
        units: [],
        lessonsCompleted: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) return;

            const [profileRes, streakRes, unitsRes, progressRes] = await Promise.all([
                supabase.from('profiles').select('*').eq('id', user.id).single(),
                supabase.from('streaks').select('*').eq('user_id', user.id).single(),
                supabase.from('units').select('*').order('order_index'),
                supabase
                    .from('user_progress')
                    .select('*')
                    .eq('user_id', user.id)
                    .eq('completed', true),
            ]);

            setData({
                profile: profileRes.data as Profile | null,
                streak: streakRes.data as Streak | null,
                units: (unitsRes.data as Unit[]) || [],
                lessonsCompleted: progressRes.data?.length ?? 0,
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

    const greetingHour = new Date().getHours();
    const greeting =
        greetingHour < 12
            ? 'Allin punchaw!' // Buenos días
            : greetingHour < 18
                ? 'Allin p\'unchaw!' // Buenas tardes
                : 'Allin tuta!'; // Buenas noches

    return (
        <div className="max-w-6xl mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
            >
                <h1 className="text-3xl font-black mb-1">
                    {greeting}{' '}
                    <span className="gradient-text">
                        {data.profile.full_name?.split(' ')[0] || 'Estudiante'}
                    </span>
                </h1>
                <p style={{ color: 'var(--color-text-muted)' }}>
                    ¿Listo para seguir aprendiendo Quechua?
                </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left: Stats */}
                <div className="lg:col-span-1">
                    <UserStats
                        profile={data.profile}
                        streak={data.streak}
                        lessonsCompleted={data.lessonsCompleted}
                    />
                </div>

                {/* Right: Quick actions + Units preview */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Continue Learning CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="glass-card p-8"
                        style={{
                            background: 'linear-gradient(135deg, rgba(88,204,2,0.08), rgba(28,176,246,0.08))',
                            border: '1px solid rgba(88,204,2,0.15)',
                        }}
                    >
                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <div>
                                <h2 className="text-xl font-bold mb-2">
                                    Continúa tu aprendizaje 📖
                                </h2>
                                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                                    Completa lecciones para ganar XP y mantener tu racha diaria.
                                </p>
                            </div>
                            <Link href="/learn">
                                <motion.button
                                    className="btn-primary px-8 py-3"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Aprender
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Units Preview */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <h2 className="text-lg font-bold mb-4">Unidades disponibles</h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {data.units.map((unit, i) => (
                                <motion.div
                                    key={unit.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.5 + i * 0.1 }}
                                    className="glass-card p-5 cursor-pointer"
                                    whileHover={{ y: -4, boxShadow: 'var(--shadow-md)' }}
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <span
                                            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                                            style={{ background: `${unit.theme_color}20` }}
                                        >
                                            {unit.icon}
                                        </span>
                                        <div>
                                            <p className="font-bold text-sm">{unit.title_es}</p>
                                            <p
                                                className="text-xs"
                                                style={{ color: unit.theme_color }}
                                            >
                                                {unit.title_qu}
                                            </p>
                                        </div>
                                    </div>
                                    <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                                        {unit.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Daily Goal */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="glass-card p-6"
                    >
                        <h3 className="font-bold mb-3 flex items-center gap-2">
                            🎯 Meta diaria
                        </h3>
                        <div className="progress-bar mb-2">
                            <motion.div
                                className="progress-bar-fill"
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min((data.lessonsCompleted / 3) * 100, 100)}%` }}
                                transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
                            />
                        </div>
                        <div className="flex justify-between text-xs" style={{ color: 'var(--color-text-muted)' }}>
                            <span>Completa 3 lecciones hoy</span>
                            <span style={{ color: 'var(--color-primary)' }}>
                                {Math.min(data.lessonsCompleted, 3)}/3
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
