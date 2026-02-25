// Database type definitions for DFuolingo

export interface Profile {
    id: string;
    username: string | null;
    full_name: string | null;
    avatar_url: string | null;
    xp: number;
    level: number;
    gems: number;
    created_at: string;
}

export interface Unit {
    id: string;
    title_es: string;
    title_qu: string;
    description: string | null;
    icon: string;
    theme_color: string;
    order_index: number;
    created_at: string;
}

export interface Lesson {
    id: string;
    unit_id: string;
    title_es: string;
    title_qu: string;
    order_index: number;
    xp_reward: number;
    created_at: string;
}

export type ExerciseType = 'translate' | 'match_pairs' | 'listen_write' | 'fill_blank';

export interface TranslatePrompt {
    text: string;
    language: 'qu' | 'es';
    instruction: string;
}

export interface MatchPairsPrompt {
    instruction: string;
}

export interface ListenWritePrompt {
    audio_url: string;
    language: 'qu' | 'es';
}

export interface FillBlankPrompt {
    sentence: string;
    hint: string;
    language: 'qu' | 'es';
}

export interface TranslateAnswer {
    text: string;
}

export interface MatchPairsAnswer {
    pairs: [string, string][];
}

export interface Exercise {
    id: string;
    lesson_id: string;
    type: ExerciseType;
    prompt: TranslatePrompt | MatchPairsPrompt | ListenWritePrompt | FillBlankPrompt;
    correct_answer: TranslateAnswer | MatchPairsAnswer;
    options: string[] | null;
    order_index: number;
    created_at: string;
}

export interface UserProgress {
    id: string;
    user_id: string;
    lesson_id: string;
    score: number;
    completed: boolean;
    completed_at: string | null;
    created_at: string;
}

export interface UserExerciseResult {
    id: string;
    user_id: string;
    exercise_id: string;
    is_correct: boolean;
    user_answer: string | null;
    answered_at: string;
}

export interface Streak {
    id: string;
    user_id: string;
    current_streak: number;
    longest_streak: number;
    last_activity_date: string | null;
}

export interface Achievement {
    id: string;
    name: string;
    title: string;
    description: string;
    icon: string;
    xp_reward: number;
    condition_type: 'streak_days' | 'xp_total' | 'lessons_completed' | 'perfect_score';
    condition_value: number;
    created_at: string;
}

export interface UserAchievement {
    id: string;
    user_id: string;
    achievement_id: string;
    earned_at: string;
    unlocked_at: string;
}

// Extended types with relations
export interface UnitWithLessons extends Unit {
    lessons: Lesson[];
}

export interface LessonWithExercises extends Lesson {
    exercises: Exercise[];
}

export interface UnitWithProgress extends Unit {
    lessons: (Lesson & { progress: UserProgress | null })[];
    isUnlocked: boolean;
    completedLessons: number;
    totalLessons: number;
}
