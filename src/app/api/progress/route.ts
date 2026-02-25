import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getLevelFromXP } from '@/lib/xp';

export async function POST(request: Request) {
    try {
        const supabase = await createClient();
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { lessonId, score, results } = body as {
            lessonId: string;
            score: number;
            results: { exerciseId: string; isCorrect: boolean; userAnswer: string }[];
        };

        if (!lessonId || score === undefined || !results) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const completed = score >= 70;

        // 1. Upsert user_progress
        const { error: progressError } = await supabase
            .from('user_progress')
            .upsert(
                {
                    user_id: user.id,
                    lesson_id: lessonId,
                    score,
                    completed,
                    completed_at: completed ? new Date().toISOString() : null,
                },
                { onConflict: 'user_id,lesson_id' }
            );

        if (progressError) {
            console.error('Progress error:', progressError);
            return NextResponse.json({ error: 'Failed to save progress' }, { status: 500 });
        }

        // 2. Save individual exercise results
        const exerciseResults = results.map((r) => ({
            user_id: user.id,
            exercise_id: r.exerciseId,
            is_correct: r.isCorrect,
            user_answer: r.userAnswer,
        }));

        const { error: resultsError } = await supabase
            .from('user_exercise_results')
            .insert(exerciseResults);

        if (resultsError) {
            console.error('Results error:', resultsError);
        }

        // 3. Get lesson XP reward
        const { data: lesson } = await supabase
            .from('lessons')
            .select('xp_reward')
            .eq('id', lessonId)
            .single();

        const xpReward = lesson?.xp_reward ?? 10;
        const actualXp = completed ? xpReward : Math.round(xpReward * 0.3);

        // 4. Update profile XP and level
        const { data: profile } = await supabase
            .from('profiles')
            .select('xp, level')
            .eq('id', user.id)
            .single();

        if (profile) {
            const newXp = profile.xp + actualXp;
            const newLevel = getLevelFromXP(newXp);

            await supabase
                .from('profiles')
                .update({ xp: newXp, level: newLevel })
                .eq('id', user.id);
        }

        // 5. Update streak
        const today = new Date().toISOString().split('T')[0];
        const { data: streak } = await supabase
            .from('streaks')
            .select('*')
            .eq('user_id', user.id)
            .single();

        if (streak) {
            const lastDate = streak.last_activity_date;
            const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

            let newStreak = streak.current_streak;

            if (lastDate === today) {
                // Already did activity today, no streak change
            } else if (lastDate === yesterday) {
                // Consecutive day
                newStreak = streak.current_streak + 1;
            } else {
                // Streak broken, start new
                newStreak = 1;
            }

            const longestStreak = Math.max(streak.longest_streak, newStreak);

            await supabase
                .from('streaks')
                .update({
                    current_streak: newStreak,
                    longest_streak: longestStreak,
                    last_activity_date: today,
                })
                .eq('user_id', user.id);
        }

        return NextResponse.json({
            success: true,
            xpEarned: actualXp,
            completed,
            score,
        });
    } catch (error) {
        console.error('Progress API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
