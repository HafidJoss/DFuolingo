'use client';

import { useEffect, useState, useCallback, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
    createInitialState,
    lessonReducer,
    type LessonEngineState,
} from '@/lib/lessonEngine';
import TranslateExercise from '@/components/exercises/Translate';
import MatchPairsExercise from '@/components/exercises/MatchPairs';
import FillBlankExercise from '@/components/exercises/FillBlank';
import LessonResults from '@/components/LessonResults';
import type { Exercise, Lesson } from '@/lib/types';

interface LessonPageProps {
    params: Promise<{ id: string }>;
}

export default function LessonPage({ params }: LessonPageProps) {
    const { id: lessonId } = use(params);
    const router = useRouter();
    const [lesson, setLesson] = useState<Lesson | null>(null);
    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [state, setState] = useState<LessonEngineState | null>(null);

    // Fetch lesson & exercises
    useEffect(() => {
        const fetchLesson = async () => {
            const supabase = createClient();
            const [lessonRes, exercisesRes] = await Promise.all([
                supabase.from('lessons').select('*').eq('id', lessonId).single(),
                supabase
                    .from('exercises')
                    .select('*')
                    .eq('lesson_id', lessonId)
                    .order('order_index'),
            ]);

            if (lessonRes.data && exercisesRes.data) {
                const l = lessonRes.data as Lesson;
                const ex = exercisesRes.data as Exercise[];
                setLesson(l);
                setExercises(ex);
                setState(createInitialState(ex, l.xp_reward));
            }
            setLoading(false);
        };
        fetchLesson();
    }, [lessonId]);

    // Dispatch helper
    const act = useCallback(
        (action: Parameters<typeof lessonReducer>[1]) => {
            setState((prev) => (prev ? lessonReducer(prev, action) : prev));
        },
        []
    );

    const handleSelectAnswer = useCallback(
        (answer: string) => act({ type: 'SELECT_ANSWER', answer }),
        [act]
    );
    const handleCheck = useCallback(
        () => act({ type: 'CHECK_ANSWER' }),
        [act]
    );
    const handleNext = useCallback(
        () => act({ type: 'NEXT_EXERCISE' }),
        [act]
    );
    const handleRetry = useCallback(() => {
        if (exercises.length > 0 && lesson) {
            setState(createInitialState(exercises, lesson.xp_reward));
            setSaving(false);
        }
    }, [exercises, lesson]);

    // Save progress when reaching results
    useEffect(() => {
        if (state?.state === 'results' && !saving) {
            setSaving(true);
            fetch('/api/progress', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    lessonId,
                    score: state.score,
                    results: state.results,
                }),
            }).catch((err) => console.error('Failed to save progress:', err));
        }
    }, [state?.state, state?.score, state?.results, lessonId, saving]);

    // Loading
    if (loading || !state) {
        return (
            <div
                className="min-h-screen flex items-center justify-center"
                style={{ background: 'var(--color-bg)' }}
            >
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="text-5xl"
                >
                    🦙
                </motion.div>
            </div>
        );
    }

    // Results
    if (state.state === 'results') {
        return (
            <div style={{ background: 'var(--color-bg)' }}>
                <LessonResults
                    score={state.score}
                    correctCount={state.correctCount}
                    totalExercises={state.totalExercises}
                    xpEarned={state.xpEarned}
                    results={state.results}
                    onRetry={handleRetry}
                />
            </div>
        );
    }

    const currentExercise = state.exercises[state.currentIndex];
    const progress = (state.currentIndex / state.totalExercises) * 100;

    return (
        <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
            {/* Top Bar */}
            <div
                className="sticky top-0 z-50 px-4 py-3"
                style={{
                    background: 'var(--color-bg)',
                    borderBottom: '1px solid var(--color-border)',
                }}
            >
                <div className="max-w-2xl mx-auto flex items-center gap-4">
                    <motion.button
                        onClick={() => router.push('/learn')}
                        className="text-xl p-2 rounded-lg"
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--color-text-muted)',
                            cursor: 'pointer',
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        ✕
                    </motion.button>

                    <div className="flex-1 progress-bar h-4">
                        <motion.div
                            className="progress-bar-fill"
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                        />
                    </div>

                    <span
                        className="text-sm font-bold min-w-[50px] text-right"
                        style={{ color: 'var(--color-text-muted)' }}
                    >
                        {state.currentIndex + 1}/{state.totalExercises}
                    </span>
                </div>
            </div>

            {/* Exercise */}
            <div className="max-w-2xl mx-auto px-4 py-8 pb-40">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentExercise.id}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                    >
                        {currentExercise.type === 'translate' && (
                            <TranslateExercise
                                exercise={currentExercise}
                                selectedAnswer={state.selectedAnswer}
                                isChecked={state.state === 'feedback'}
                                isCorrect={state.isCurrentCorrect}
                                onSelectAnswer={handleSelectAnswer}
                            />
                        )}
                        {currentExercise.type === 'match_pairs' && (
                            <MatchPairsExercise
                                exercise={currentExercise}
                                selectedAnswer={state.selectedAnswer}
                                isChecked={state.state === 'feedback'}
                                isCorrect={state.isCurrentCorrect}
                                onSelectAnswer={handleSelectAnswer}
                            />
                        )}
                        {currentExercise.type === 'fill_blank' && (
                            <FillBlankExercise
                                exercise={currentExercise}
                                selectedAnswer={state.selectedAnswer}
                                isChecked={state.state === 'feedback'}
                                isCorrect={state.isCurrentCorrect}
                                onSelectAnswer={handleSelectAnswer}
                            />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Bottom Bar */}
            <div
                className="fixed bottom-0 left-0 right-0 px-4 py-4"
                style={{
                    background: 'var(--color-bg)',
                    borderTop: '1px solid var(--color-border)',
                }}
            >
                <div className="max-w-2xl mx-auto">
                    <AnimatePresence>
                        {state.state === 'feedback' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="mb-4 p-4 rounded-xl flex items-center gap-3"
                                style={{
                                    background: state.isCurrentCorrect
                                        ? 'rgba(88, 204, 2, 0.12)'
                                        : 'rgba(255, 75, 75, 0.12)',
                                    border: `1px solid ${state.isCurrentCorrect
                                            ? 'rgba(88, 204, 2, 0.3)'
                                            : 'rgba(255, 75, 75, 0.3)'
                                        }`,
                                }}
                            >
                                <motion.span
                                    className="text-3xl"
                                    animate={{ scale: [1, 1.3, 1] }}
                                    transition={{ duration: 0.4 }}
                                >
                                    {state.isCurrentCorrect ? '🎉' : '😅'}
                                </motion.span>
                                <div>
                                    <p
                                        className="font-bold"
                                        style={{
                                            color: state.isCurrentCorrect
                                                ? 'var(--color-primary)'
                                                : 'var(--color-accent-red)',
                                        }}
                                    >
                                        {state.isCurrentCorrect ? '¡Correcto!' : '¡Incorrecto!'}
                                    </p>
                                    {!state.isCurrentCorrect && (
                                        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                                            No te preocupes, sigue practicando.
                                        </p>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {state.state === 'exercising' && (
                        <motion.button
                            className="btn-primary w-full py-4 text-base"
                            onClick={handleCheck}
                            disabled={!state.selectedAnswer}
                            style={{ opacity: state.selectedAnswer ? 1 : 0.5 }}
                            whileHover={state.selectedAnswer ? { scale: 1.02 } : {}}
                            whileTap={state.selectedAnswer ? { scale: 0.98 } : {}}
                        >
                            Comprobar
                        </motion.button>
                    )}

                    {state.state === 'feedback' && (
                        <motion.button
                            className="btn-primary w-full py-4 text-base"
                            onClick={handleNext}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {state.currentIndex + 1 < state.totalExercises
                                ? 'Siguiente'
                                : 'Ver Resultados'}
                        </motion.button>
                    )}
                </div>
            </div>
        </div>
    );
}
