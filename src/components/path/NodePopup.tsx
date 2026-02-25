'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import type { LessonWithStatus } from '@/lib/pathLogic';

interface NodePopupProps {
    lesson: LessonWithStatus | null;
    onClose: () => void;
}

export default function NodePopup({ lesson, onClose }: NodePopupProps) {
    if (!lesson) return null;

    const isCompleted = lesson.status === 'completed';
    const score = lesson.progress?.score ?? 0;

    return (
        <AnimatePresence>
            {lesson && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40"
                        style={{ background: 'rgba(0,0,0,0.5)' }}
                        onClick={onClose}
                    />

                    {/* Popup */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        className="fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px]"
                    >
                        <div
                            className="glass-card p-6 text-center"
                            style={{
                                background: 'var(--color-bg-elevated)',
                                border: '1px solid var(--color-border)',
                            }}
                        >
                            {/* Close */}
                            <motion.button
                                onClick={onClose}
                                className="absolute top-3 right-3 text-lg p-1"
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--color-text-muted)',
                                    cursor: 'pointer',
                                }}
                                whileHover={{ scale: 1.2, rotate: 90 }}
                            >
                                ✕
                            </motion.button>

                            {/* Icon */}
                            <motion.div
                                className="text-5xl mb-3"
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                {isCompleted ? '⭐' : '📖'}
                            </motion.div>

                            {/* Title */}
                            <h3 className="text-lg font-black mb-1">{lesson.title_es}</h3>
                            <p className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-muted)' }}>
                                {lesson.title_qu}
                            </p>

                            {/* Stats */}
                            <div className="flex justify-center gap-6 mb-5">
                                <div className="text-center">
                                    <p className="text-xl font-black" style={{ color: 'var(--color-xp)' }}>
                                        +{lesson.xp_reward}
                                    </p>
                                    <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>XP</p>
                                </div>
                                {isCompleted && (
                                    <div className="text-center">
                                        <p
                                            className="text-xl font-black"
                                            style={{
                                                color: score >= 70 ? 'var(--color-primary)' : 'var(--color-accent-red)',
                                            }}
                                        >
                                            {score}%
                                        </p>
                                        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Mejor</p>
                                    </div>
                                )}
                            </div>

                            {/* Action */}
                            <Link href={`/lesson/${lesson.id}`}>
                                <motion.button
                                    className="btn-primary w-full py-3"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    {isCompleted ? 'Practicar de nuevo' : 'Iniciar lección'}
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
