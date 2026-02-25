'use client';

import { motion } from 'framer-motion';
import type { Exercise, TranslatePrompt } from '@/lib/types';

interface TranslateExerciseProps {
    exercise: Exercise;
    selectedAnswer: string | null;
    isChecked: boolean;
    isCorrect: boolean | null;
    onSelectAnswer: (answer: string) => void;
}

export default function TranslateExercise({
    exercise,
    selectedAnswer,
    isChecked,
    isCorrect,
    onSelectAnswer,
}: TranslateExerciseProps) {
    const prompt = exercise.prompt as TranslatePrompt;
    const options = exercise.options as string[];
    const correctAnswer = (exercise.correct_answer as { text: string }).text;

    return (
        <div className="space-y-8">
            {/* Instruction */}
            <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-bold"
                style={{ color: 'var(--color-text-muted)' }}
            >
                {prompt.instruction || 'Traduce esta frase'}
            </motion.p>

            {/* Prompt Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-6 flex items-center gap-4"
            >
                <span className="text-3xl">
                    {prompt.language === 'qu' ? '🦙' : '🇪🇸'}
                </span>
                <div>
                    <p className="text-xl font-bold">{prompt.text}</p>
                    <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                        {prompt.language === 'qu' ? 'Quechua Chanka' : 'Español'}
                    </p>
                </div>
            </motion.div>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {options.map((option, i) => {
                    const isSelected = selectedAnswer === option;
                    const isCorrectOption = option === correctAnswer;

                    let borderColor = 'var(--color-border)';
                    let bgColor = 'transparent';
                    let textColor = 'var(--color-text-primary)';

                    if (isChecked) {
                        if (isCorrectOption) {
                            borderColor = 'var(--color-primary)';
                            bgColor = 'rgba(88, 204, 2, 0.12)';
                            textColor = 'var(--color-primary)';
                        } else if (isSelected && !isCorrect) {
                            borderColor = 'var(--color-accent-red)';
                            bgColor = 'rgba(255, 75, 75, 0.12)';
                            textColor = 'var(--color-accent-red)';
                        }
                    } else if (isSelected) {
                        borderColor = 'var(--color-accent-blue)';
                        bgColor = 'rgba(28, 176, 246, 0.1)';
                        textColor = 'var(--color-accent-blue)';
                    }

                    return (
                        <motion.button
                            key={option}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            onClick={() => !isChecked && onSelectAnswer(option)}
                            disabled={isChecked}
                            className="p-4 rounded-xl text-left font-semibold transition-all duration-200"
                            style={{
                                border: `2px solid ${borderColor}`,
                                background: bgColor,
                                color: textColor,
                                cursor: isChecked ? 'default' : 'pointer',
                                fontFamily: 'inherit',
                                fontSize: '15px',
                            }}
                            whileHover={!isChecked ? { scale: 1.02, y: -2 } : {}}
                            whileTap={!isChecked ? { scale: 0.98 } : {}}
                        >
                            <span
                                className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold mr-3"
                                style={{
                                    background: 'var(--color-bg-secondary)',
                                    color: 'var(--color-text-muted)',
                                }}
                            >
                                {i + 1}
                            </span>
                            {option}

                            {/* Check/X indicator when checked */}
                            {isChecked && isCorrectOption && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="float-right text-lg"
                                >
                                    ✅
                                </motion.span>
                            )}
                            {isChecked && isSelected && !isCorrect && !isCorrectOption && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="float-right text-lg"
                                >
                                    ❌
                                </motion.span>
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}
