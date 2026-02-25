// Path unlock logic — determines which units/lessons are accessible

import type { Unit, Lesson, UserProgress } from '@/lib/types';

export interface LessonWithStatus extends Lesson {
    status: 'locked' | 'active' | 'completed';
    progress: UserProgress | null;
}

export interface UnitWithStatus extends Unit {
    status: 'locked' | 'active' | 'completed';
    lessons: LessonWithStatus[];
    completedCount: number;
    totalCount: number;
}

/**
 * Determines unlock status for all units and lessons.
 * 
 * Rules:
 * - Unit 1 is always unlocked
 * - A unit unlocks when all lessons of the previous unit are completed
 * - Within a unit, the first lesson is always active (if unit is unlocked)
 * - A lesson unlocks when the previous lesson in the unit is completed
 * - A lesson is "completed" when user_progress.completed = true
 */
export function computePathStatus(
    units: Unit[],
    lessons: Lesson[],
    progress: UserProgress[]
): UnitWithStatus[] {
    const progressMap = new Map<string, UserProgress>();
    for (const p of progress) {
        progressMap.set(p.lesson_id, p);
    }

    const sortedUnits = [...units].sort((a, b) => a.order_index - b.order_index);
    const result: UnitWithStatus[] = [];
    let previousUnitComplete = true; // First unit is always unlocked

    for (const unit of sortedUnits) {
        const unitLessons = lessons
            .filter((l) => l.unit_id === unit.id)
            .sort((a, b) => a.order_index - b.order_index);

        const isUnitUnlocked = previousUnitComplete;
        let previousLessonComplete = true; // First lesson in unit is active if unit unlocked
        const lessonsWithStatus: LessonWithStatus[] = [];
        let completedCount = 0;

        for (const lesson of unitLessons) {
            const prog = progressMap.get(lesson.id) || null;
            const isCompleted = prog?.completed === true;

            let status: LessonWithStatus['status'];
            if (!isUnitUnlocked) {
                status = 'locked';
            } else if (isCompleted) {
                status = 'completed';
                completedCount++;
            } else if (previousLessonComplete) {
                status = 'active';
            } else {
                status = 'locked';
            }

            lessonsWithStatus.push({
                ...lesson,
                status,
                progress: prog,
            });

            previousLessonComplete = isCompleted;
        }

        const allComplete = unitLessons.length > 0 && completedCount === unitLessons.length;

        let unitStatus: UnitWithStatus['status'];
        if (!isUnitUnlocked) {
            unitStatus = 'locked';
        } else if (allComplete) {
            unitStatus = 'completed';
        } else {
            unitStatus = 'active';
        }

        result.push({
            ...unit,
            status: unitStatus,
            lessons: lessonsWithStatus,
            completedCount,
            totalCount: unitLessons.length,
        });

        previousUnitComplete = allComplete;
    }

    return result;
}
