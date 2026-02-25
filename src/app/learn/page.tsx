'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import { computePathStatus, type UnitWithStatus, type LessonWithStatus } from '@/lib/pathLogic';
import PathNode from '@/components/path/PathNode';
import NodePopup from '@/components/path/NodePopup';
import type { Unit, Lesson, UserProgress } from '@/lib/types';

export default function LearnPage() {
    const [units, setUnits] = useState<UnitWithStatus[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedLesson, setSelectedLesson] = useState<LessonWithStatus | null>(null);

    useEffect(() => {
        const fetchPath = async () => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();

            const [unitsRes, lessonsRes, progressRes] = await Promise.all([
                supabase.from('units').select('*').order('order_index'),
                supabase.from('lessons').select('*').order('order_index'),
                user
                    ? supabase.from('user_progress').select('*').eq('user_id', user.id)
                    : Promise.resolve({ data: [] }),
            ]);

            const computed = computePathStatus(
                (unitsRes.data as Unit[]) || [],
                (lessonsRes.data as Lesson[]) || [],
                (progressRes.data as UserProgress[]) || []
            );

            setUnits(computed);
            setLoading(false);
        };

        fetchPath();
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

    let globalLessonIndex = 0;

    return (
        <div className="max-w-2xl mx-auto py-4">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-10"
            >
                <h1 className="text-3xl font-black mb-2">
                    <span className="gradient-text">Ñan</span> de Aprendizaje
                </h1>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    Completa lecciones para desbloquear nuevas unidades
                </p>
            </motion.div>

            {/* Units */}
            {units.map((unit, unitIdx) => (
                <motion.div
                    key={unit.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: unitIdx * 0.2 }}
                    className="mb-12"
                >
                    {/* Unit Header */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: unitIdx * 0.2 }}
                        className="glass-card p-4 mb-8 flex items-center gap-4"
                        style={{
                            borderLeft: `4px solid ${unit.status === 'locked' ? 'var(--color-border)' : unit.theme_color}`,
                            opacity: unit.status === 'locked' ? 0.5 : 1,
                        }}
                    >
                        <span
                            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                            style={{
                                background: unit.status === 'locked'
                                    ? 'var(--color-bg-secondary)'
                                    : `${unit.theme_color}20`,
                            }}
                        >
                            {unit.status === 'locked' ? '🔒' : unit.icon}
                        </span>
                        <div className="flex-1">
                            <h2 className="font-bold">
                                {unit.title_es}
                            </h2>
                            <p className="text-xs" style={{ color: unit.theme_color }}>
                                {unit.title_qu}
                            </p>
                        </div>
                        <div className="text-right">
                            <p
                                className="text-sm font-bold"
                                style={{
                                    color: unit.status === 'completed'
                                        ? 'var(--color-primary)'
                                        : 'var(--color-text-muted)',
                                }}
                            >
                                {unit.completedCount}/{unit.totalCount}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                                lecciones
                            </p>
                        </div>
                    </motion.div>

                    {/* Lessons Path */}
                    <div className="flex flex-col items-center gap-2">
                        {unit.lessons.map((lesson) => {
                            const idx = globalLessonIndex++;
                            return (
                                <PathNode
                                    key={lesson.id}
                                    lesson={lesson}
                                    index={idx}
                                    onClick={() => setSelectedLesson(lesson)}
                                />
                            );
                        })}
                    </div>
                </motion.div>
            ))}

            {/* Popup */}
            <NodePopup
                lesson={selectedLesson}
                onClose={() => setSelectedLesson(null)}
            />
        </div>
    );
}
