'use client';

import { motion } from 'framer-motion';
import type { LessonWithStatus } from '@/lib/pathLogic';

interface PathNodeProps {
    lesson: LessonWithStatus;
    index: number;
    onClick: () => void;
}

export default function PathNode({ lesson, index, onClick }: PathNodeProps) {
    const isLocked = lesson.status === 'locked';
    const isActive = lesson.status === 'active';
    const isCompleted = lesson.status === 'completed';

    // Zigzag offset for the path
    const xOffset = (index % 3 === 0) ? 0 : (index % 3 === 1) ? 60 : -60;

    const getNodeStyle = () => {
        if (isCompleted) {
            return {
                background: 'var(--color-primary)',
                border: '4px solid var(--color-primary-dark)',
                boxShadow: 'var(--shadow-glow-green)',
                color: '#fff',
                cursor: 'pointer',
            };
        }
        if (isActive) {
            return {
                background: 'linear-gradient(135deg, var(--color-accent-blue), var(--color-secondary))',
                border: '4px solid var(--color-accent-blue)',
                boxShadow: 'var(--shadow-glow-blue)',
                color: '#fff',
                cursor: 'pointer',
            };
        }
        return {
            background: 'var(--color-bg-card)',
            border: '4px solid var(--color-border)',
            boxShadow: 'none',
            color: 'var(--color-text-muted)',
            cursor: 'default',
        };
    };

    const nodeStyle = getNodeStyle();

    return (
        <motion.div
            className="flex flex-col items-center"
            style={{ marginLeft: `${xOffset}px` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
        >
            {/* Connector line (except first) */}
            {index > 0 && (
                <motion.div
                    className="w-1 h-8 mb-1 rounded-full"
                    style={{
                        background: isLocked
                            ? 'var(--color-border)'
                            : 'var(--color-primary)',
                    }}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: index * 0.1 - 0.05 }}
                />
            )}

            {/* Node circle */}
            <motion.button
                onClick={() => !isLocked && onClick()}
                disabled={isLocked}
                className="relative w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black"
                style={{
                    ...nodeStyle,
                    fontFamily: 'inherit',
                }}
                whileHover={!isLocked ? { scale: 1.15, y: -4 } : {}}
                whileTap={!isLocked ? { scale: 0.95 } : {}}
                animate={
                    isActive
                        ? {
                            scale: [1, 1.05, 1],
                            transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                        }
                        : {}
                }
            >
                {isCompleted && '⭐'}
                {isActive && '▶'}
                {isLocked && '🔒'}

                {/* Active pulse ring */}
                {isActive && (
                    <motion.div
                        className="absolute inset-[-6px] rounded-full"
                        style={{
                            border: '2px solid var(--color-accent-blue)',
                            opacity: 0.4,
                        }}
                        animate={{
                            scale: [1, 1.3],
                            opacity: [0.4, 0],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: 'easeOut',
                        }}
                    />
                )}
            </motion.button>

            {/* Label */}
            <motion.p
                className="mt-2 text-xs font-bold text-center max-w-[120px]"
                style={{
                    color: isLocked ? 'var(--color-text-muted)' : 'var(--color-text-secondary)',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.1 }}
            >
                {lesson.title_es}
            </motion.p>
            <motion.p
                className="text-[10px] text-center"
                style={{ color: isLocked ? 'var(--color-border)' : 'var(--color-text-muted)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.15 }}
            >
                {lesson.title_qu}
            </motion.p>
        </motion.div>
    );
}
