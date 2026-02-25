'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Exercise, FillBlankPrompt } from '@/lib/types';

interface FillBlankExerciseProps {
    exercise: Exercise;
    selectedAnswer: string | null;
    isChecked: boolean;
    isCorrect: boolean | null;
    onSelectAnswer: (answer: string) => void;
}

export default function FillBlankExercise({
    exercise,
    selectedAnswer,
    isChecked,
    isCorrect,
    onSelectAnswer,
}: FillBlankExerciseProps) {
    const prompt = exercise.prompt as FillBlankPrompt;
    const options = exercise.options as string[];
    const correctAnswer = (exercise.correct_answer as { text: string }).text;
    const [typedAnswer, setTypedAnswer] = useState('');

    // Split sentence on blanks
    const parts = prompt.sentence.split('_____');

    const displayAnswer = selectedAnswer || typedAnswer || '_____';

    const getAnswerColor = () => {
        if (!isChecked) {
            return selectedAnswer
                ? 'var(--color-accent-blue)'
                : 'var(--color-text-muted)';
        }
        return isCorrect ? 'var(--color-primary)' : 'var(--color-accent-red)';
    };

    return (
        <div className="space-y-8">
            {/* Instruction */}
            <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-bold"
                style={{ color: 'var(--color-text-muted)' }}
            >
                Completa la frase
            </motion.p>

            {/* Sentence with blank */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-6"
            >
                <p className="text-xl font-bold leading-relaxed">
                    {parts[0]}
                    <motion.span
                        className="inline-block px-3 py-1 mx-1 rounded-lg font-black"
                        style={{
                            color: getAnswerColor(),
                            borderBottom: `3px solid ${getAnswerColor()}`,
                            minWidth: '80px',
                            textAlign: 'center',
                        }}
                        animate={
                            isChecked
                                ? isCorrect
                                    ? { scale: [1, 1.1, 1] }
                                    : { x: [0, -4, 4, -4, 4, 0] }
                                : {}
                        }
                        transition={{ duration: 0.4 }}
                    >
                        {displayAnswer}
                    </motion.span>
                    {parts[1] || ''}
                </p>
                {prompt.hint && (
                    <p className="text-sm mt-3" style={{ color: 'var(--color-text-muted)' }}>
                        💡 Pista: {prompt.hint}
                    </p>
                )}
            </motion.div>

            {/* Options or text input */}
            {options && options.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                    {options.map((option, i) => {
                        const isSelected = selectedAnswer === option;
                        const isCorrectOption = option.toLowerCase() === correctAnswer.toLowerCase();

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
                                className="p-4 rounded-xl font-semibold text-center transition-all duration-200"
                                style={{
                                    border: `2px solid ${borderColor}`,
                                    background: bgColor,
                                    color: textColor,
                                    cursor: isChecked ? 'default' : 'pointer',
                                    fontFamily: 'inherit',
                                    fontSize: '15px',
                                }}
                                whileHover={!isChecked ? { scale: 1.03 } : {}}
                                whileTap={!isChecked ? { scale: 0.97 } : {}}
                            >
                                {option}
                            </motion.button>
                        );
                    })}
                </div>
            ) : (
                /* Free text input fallback */
                <div>
                    <input
                        type="text"
                        value={typedAnswer}
                        onChange={(e) => {
                            setTypedAnswer(e.target.value);
                            onSelectAnswer(e.target.value);
                        }}
                        placeholder="Escribe tu respuesta..."
                        disabled={isChecked}
                        className="w-full px-4 py-3 rounded-xl text-white outline-none transition-all duration-200 text-lg"
                        style={{
                            background: 'var(--color-bg-secondary)',
                            border: `2px solid ${isChecked
                                    ? isCorrect
                                        ? 'var(--color-primary)'
                                        : 'var(--color-accent-red)'
                                    : 'var(--color-border)'
                                }`,
                            fontFamily: 'inherit',
                        }}
                    />
                    {isChecked && !isCorrect && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-sm mt-2 font-semibold"
                            style={{ color: 'var(--color-primary)' }}
                        >
                            Respuesta correcta: {correctAnswer}
                        </motion.p>
                    )}
                </div>
            )}

            {/* Correct answer reveal on wrong */}
            {isChecked && !isCorrect && options && options.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm font-semibold text-center"
                    style={{ color: 'var(--color-primary)' }}
                >
                    La respuesta correcta es: <strong>{correctAnswer}</strong>
                </motion.div>
            )}
        </div>
    );
}
