'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Exercise, MatchPairsAnswer } from '@/lib/types';

interface MatchPairsExerciseProps {
    exercise: Exercise;
    selectedAnswer: string | null;
    isChecked: boolean;
    isCorrect: boolean | null;
    onSelectAnswer: (answer: string) => void;
}

interface CardItem {
    id: string;
    text: string;
    side: 'left' | 'right';
    pairIndex: number;
}

export default function MatchPairsExercise({
    exercise,
    isChecked,
    onSelectAnswer,
}: MatchPairsExerciseProps) {
    const answer = exercise.correct_answer as MatchPairsAnswer;
    const pairs = answer.pairs;

    const [leftCards] = useState<CardItem[]>(() =>
        shuffleArray(
            pairs.map((pair, i) => ({
                id: `left-${i}`,
                text: pair[0],
                side: 'left' as const,
                pairIndex: i,
            }))
        )
    );

    const [rightCards] = useState<CardItem[]>(() =>
        shuffleArray(
            pairs.map((pair, i) => ({
                id: `right-${i}`,
                text: pair[1],
                side: 'right' as const,
                pairIndex: i,
            }))
        )
    );

    const [selectedLeft, setSelectedLeft] = useState<CardItem | null>(null);
    const [selectedRight, setSelectedRight] = useState<CardItem | null>(null);
    const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
    const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);

    const checkPairMatch = useCallback(() => {
        if (!selectedLeft || !selectedRight) return;

        if (selectedLeft.pairIndex === selectedRight.pairIndex) {
            // Correct match
            setMatchedPairs((prev) => [...prev, selectedLeft.pairIndex]);
            setSelectedLeft(null);
            setSelectedRight(null);
        } else {
            // Wrong match
            setWrongPair({ left: selectedLeft.id, right: selectedRight.id });
            setTimeout(() => {
                setWrongPair(null);
                setSelectedLeft(null);
                setSelectedRight(null);
            }, 600);
        }
    }, [selectedLeft, selectedRight]);

    useEffect(() => {
        if (selectedLeft && selectedRight) {
            checkPairMatch();
        }
    }, [selectedLeft, selectedRight, checkPairMatch]);

    // When all pairs are matched, send "correct" to parent
    useEffect(() => {
        if (matchedPairs.length === pairs.length && pairs.length > 0) {
            onSelectAnswer('correct');
        }
    }, [matchedPairs.length, pairs.length, onSelectAnswer]);

    const handleCardClick = (card: CardItem) => {
        if (isChecked || matchedPairs.includes(card.pairIndex)) return;

        if (card.side === 'left') {
            setSelectedLeft(selectedLeft?.id === card.id ? null : card);
        } else {
            setSelectedRight(selectedRight?.id === card.id ? null : card);
        }
    };

    const getCardStyle = (card: CardItem) => {
        const isMatched = matchedPairs.includes(card.pairIndex);
        const isSelectedItem =
            (card.side === 'left' && selectedLeft?.id === card.id) ||
            (card.side === 'right' && selectedRight?.id === card.id);
        const isWrong =
            wrongPair &&
            ((card.side === 'left' && wrongPair.left === card.id) ||
                (card.side === 'right' && wrongPair.right === card.id));

        if (isMatched) {
            return {
                border: '2px solid var(--color-primary)',
                background: 'rgba(88, 204, 2, 0.12)',
                color: 'var(--color-primary)',
                opacity: 0.7,
            };
        }
        if (isWrong) {
            return {
                border: '2px solid var(--color-accent-red)',
                background: 'rgba(255, 75, 75, 0.12)',
                color: 'var(--color-accent-red)',
            };
        }
        if (isSelectedItem) {
            return {
                border: '2px solid var(--color-accent-blue)',
                background: 'rgba(28, 176, 246, 0.1)',
                color: 'var(--color-accent-blue)',
            };
        }
        return {
            border: '2px solid var(--color-border)',
            background: 'transparent',
            color: 'var(--color-text-primary)',
        };
    };

    return (
        <div className="space-y-6">
            <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-bold"
                style={{ color: 'var(--color-text-muted)' }}
            >
                Empareja las palabras
            </motion.p>

            {/* Progress indicator */}
            <div className="flex items-center gap-2 justify-center">
                {pairs.map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-3 h-3 rounded-full"
                        style={{
                            background: matchedPairs.includes(i)
                                ? 'var(--color-primary)'
                                : 'var(--color-border)',
                        }}
                        animate={
                            matchedPairs.includes(i)
                                ? { scale: [1, 1.4, 1] }
                                : {}
                        }
                    />
                ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Left column — Quechua */}
                <div className="space-y-3">
                    <p
                        className="text-xs font-bold text-center mb-2"
                        style={{ color: 'var(--color-text-muted)' }}
                    >
                        🦙 Quechua
                    </p>
                    <AnimatePresence>
                        {leftCards.map((card, i) => (
                            <motion.button
                                key={card.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.08 }}
                                onClick={() => handleCardClick(card)}
                                disabled={matchedPairs.includes(card.pairIndex) || isChecked}
                                className="w-full p-4 rounded-xl font-semibold text-center transition-all duration-200"
                                style={{
                                    ...getCardStyle(card),
                                    cursor:
                                        matchedPairs.includes(card.pairIndex) || isChecked
                                            ? 'default'
                                            : 'pointer',
                                    fontFamily: 'inherit',
                                    fontSize: '14px',
                                }}
                                whileHover={
                                    !matchedPairs.includes(card.pairIndex) && !isChecked
                                        ? { scale: 1.03 }
                                        : {}
                                }
                                whileTap={
                                    !matchedPairs.includes(card.pairIndex) && !isChecked
                                        ? { scale: 0.97 }
                                        : {}
                                }
                            >
                                {card.text}
                                {matchedPairs.includes(card.pairIndex) && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="ml-2"
                                    >
                                        ✅
                                    </motion.span>
                                )}
                            </motion.button>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Right column — Español */}
                <div className="space-y-3">
                    <p
                        className="text-xs font-bold text-center mb-2"
                        style={{ color: 'var(--color-text-muted)' }}
                    >
                        🇪🇸 Español
                    </p>
                    <AnimatePresence>
                        {rightCards.map((card, i) => (
                            <motion.button
                                key={card.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.08 }}
                                onClick={() => handleCardClick(card)}
                                disabled={matchedPairs.includes(card.pairIndex) || isChecked}
                                className="w-full p-4 rounded-xl font-semibold text-center transition-all duration-200"
                                style={{
                                    ...getCardStyle(card),
                                    cursor:
                                        matchedPairs.includes(card.pairIndex) || isChecked
                                            ? 'default'
                                            : 'pointer',
                                    fontFamily: 'inherit',
                                    fontSize: '14px',
                                }}
                                whileHover={
                                    !matchedPairs.includes(card.pairIndex) && !isChecked
                                        ? { scale: 1.03 }
                                        : {}
                                }
                                whileTap={
                                    !matchedPairs.includes(card.pairIndex) && !isChecked
                                        ? { scale: 0.97 }
                                        : {}
                                }
                            >
                                {card.text}
                                {matchedPairs.includes(card.pairIndex) && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="ml-2"
                                    >
                                        ✅
                                    </motion.span>
                                )}
                            </motion.button>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

function shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}
