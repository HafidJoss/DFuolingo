// Lesson Engine — State machine for exercise flow

import type { Exercise } from '@/lib/types';

export type LessonState =
    | 'loading'
    | 'exercising'
    | 'checking'
    | 'feedback'
    | 'results';

export interface ExerciseResult {
    exerciseId: string;
    isCorrect: boolean;
    userAnswer: string;
}

export interface LessonEngineState {
    exercises: Exercise[];
    currentIndex: number;
    state: LessonState;
    results: ExerciseResult[];
    selectedAnswer: string | null;
    isCurrentCorrect: boolean | null;
    // Computed
    totalExercises: number;
    correctCount: number;
    score: number; // 0-100
    xpEarned: number;
}

export function createInitialState(exercises: Exercise[], xpReward: number): LessonEngineState {
    return {
        exercises,
        currentIndex: 0,
        state: 'exercising',
        results: [],
        selectedAnswer: null,
        isCurrentCorrect: null,
        totalExercises: exercises.length,
        correctCount: 0,
        score: 0,
        xpEarned: xpReward,
    };
}

export type LessonAction =
    | { type: 'SELECT_ANSWER'; answer: string }
    | { type: 'CHECK_ANSWER' }
    | { type: 'NEXT_EXERCISE' }
    | { type: 'FINISH_LESSON' };

function normalizeAnswer(answer: string): string {
    return answer
        .toLowerCase()
        .trim()
        .replace(/[¿¡.,!?;:'"]/g, '')
        .replace(/\s+/g, ' ');
}

function checkAnswer(exercise: Exercise, userAnswer: string): boolean {
    if (exercise.type === 'match_pairs') {
        // Match pairs are checked differently (handled in component)
        return userAnswer === 'correct';
    }

    const correctAnswer = (exercise.correct_answer as { text: string }).text;
    return normalizeAnswer(userAnswer) === normalizeAnswer(correctAnswer);
}

export function lessonReducer(
    state: LessonEngineState,
    action: LessonAction
): LessonEngineState {
    switch (action.type) {
        case 'SELECT_ANSWER': {
            if (state.state !== 'exercising') return state;
            return {
                ...state,
                selectedAnswer: action.answer,
            };
        }

        case 'CHECK_ANSWER': {
            if (state.state !== 'exercising' || state.selectedAnswer === null) return state;

            const currentExercise = state.exercises[state.currentIndex];
            const isCorrect = checkAnswer(currentExercise, state.selectedAnswer);

            const newResults = [
                ...state.results,
                {
                    exerciseId: currentExercise.id,
                    isCorrect,
                    userAnswer: state.selectedAnswer,
                },
            ];

            const correctCount = newResults.filter((r) => r.isCorrect).length;
            const score = Math.round((correctCount / state.totalExercises) * 100);

            return {
                ...state,
                state: 'feedback',
                isCurrentCorrect: isCorrect,
                results: newResults,
                correctCount,
                score,
            };
        }

        case 'NEXT_EXERCISE': {
            if (state.state !== 'feedback') return state;

            const nextIndex = state.currentIndex + 1;
            const isLastExercise = nextIndex >= state.totalExercises;

            if (isLastExercise) {
                return {
                    ...state,
                    state: 'results',
                };
            }

            return {
                ...state,
                currentIndex: nextIndex,
                state: 'exercising',
                selectedAnswer: null,
                isCurrentCorrect: null,
            };
        }

        case 'FINISH_LESSON': {
            return {
                ...state,
                state: 'results',
            };
        }

        default:
            return state;
    }
}
