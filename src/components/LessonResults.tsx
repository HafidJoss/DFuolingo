'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Confetti from '@/components/Confetti';
import XPGain from '@/components/XPGain';
import type { ExerciseResult } from '@/lib/lessonEngine';

interface LessonResultsProps {
    score: number;
    correctCount: number;
    totalExercises: number;
    xpEarned: number;
    results: ExerciseResult[];
    onRetry: () => void;
}

export default function LessonResults({
    score,
    correctCount,
    totalExercises,
    xpEarned,
    onRetry,
}: LessonResultsProps) {
    const isPerfect = score === 100;
    const isPassing = score >= 70;

    const emoji = isPerfect ? '🌟' : isPassing ? '🎉' : '💪';
    const title = isPerfect
        ? '¡Puntuación Perfecta!'
        : isPassing
            ? '¡Lección Completada!'
            : '¡Sigue practicando!';
    const subtitle = isPerfect
        ? 'Eres increíble. ¡Sigue así!'
        : isPassing
            ? 'Buen trabajo. Vas por buen camino.'
            : 'No te rindas, cada intento te hace más fuerte.';

    const actualXp = isPassing ? xpEarned : Math.round(xpEarned * 0.3);

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <Confetti trigger={isPassing} />
            <XPGain amount={actualXp} trigger={true} />
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, type: 'spring' }}
                className="w-full max-w-md text-center"
            >
                {/* Emoji */}
                <motion.div
                    className="text-8xl mb-6"
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: isPerfect ? [0, -10, 10, -5, 5, 0] : [0],
                    }}
                    transition={{ duration: 1, delay: 0.3 }}
                >
                    {emoji}
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl font-black mb-2"
                >
                    {title}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mb-8"
                    style={{ color: 'var(--color-text-secondary)' }}
                >
                    {subtitle}
                </motion.p>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    {/* Score */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card p-4"
                    >
                        <motion.p
                            className="text-3xl font-black"
                            style={{
                                color: isPassing
                                    ? 'var(--color-primary)'
                                    : 'var(--color-accent-red)',
                            }}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.7, type: 'spring' }}
                        >
                            {score}%
                        </motion.p>
                        <p className="text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
                            Puntuación
                        </p>
                    </motion.div>

                    {/* Correct answers */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="glass-card p-4"
                    >
                        <motion.p
                            className="text-3xl font-black"
                            style={{ color: 'var(--color-accent-blue)' }}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.8, type: 'spring' }}
                        >
                            {correctCount}/{totalExercises}
                        </motion.p>
                        <p className="text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
                            Correctas
                        </p>
                    </motion.div>

                    {/* XP earned */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="glass-card p-4"
                    >
                        <motion.p
                            className="text-3xl font-black"
                            style={{ color: 'var(--color-xp)' }}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.9, type: 'spring' }}
                        >
                            +{actualXp}
                        </motion.p>
                        <p className="text-xs font-bold" style={{ color: 'var(--color-text-muted)' }}>
                            XP
                        </p>
                    </motion.div>
                </div>

                {/* Score bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mb-8"
                >
                    <div className="progress-bar h-5">
                        <motion.div
                            className="h-full rounded-full"
                            style={{
                                background: isPassing
                                    ? 'linear-gradient(90deg, var(--color-primary), var(--color-primary-light))'
                                    : 'linear-gradient(90deg, var(--color-accent-red), var(--color-accent))',
                            }}
                            initial={{ width: 0 }}
                            animate={{ width: `${score}%` }}
                            transition={{ duration: 1.2, delay: 1, ease: 'easeOut' }}
                        />
                    </div>
                    <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                        <span>0%</span>
                        <span
                            className="font-bold"
                            style={{ color: isPassing ? 'var(--color-primary)' : 'var(--color-accent-red)' }}
                        >
                            {isPassing ? '✅ Aprobado (≥70%)' : '❌ No aprobado (<70%)'}
                        </span>
                        <span>100%</span>
                    </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="space-y-3"
                >
                    <Link href="/learn" className="block">
                        <motion.button
                            className="btn-primary w-full py-4 text-base"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            Continuar
                        </motion.button>
                    </Link>

                    {!isPerfect && (
                        <motion.button
                            onClick={onRetry}
                            className="btn-secondary w-full py-3 text-sm"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            Intentar de nuevo
                        </motion.button>
                    )}
                </motion.div>
            </motion.div>
        </div>
    );
}
