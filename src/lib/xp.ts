// XP & Level calculation utilities

/**
 * XP thresholds for each level.
 * Level 1: 0 XP, Level 2: 60 XP, Level 3: 150 XP, etc.
 * Growth factor increases each level.
 */
const LEVEL_THRESHOLDS = [
    0,    // Level 1
    60,   // Level 2
    150,  // Level 3
    300,  // Level 4
    500,  // Level 5
    750,  // Level 6
    1100, // Level 7
    1500, // Level 8
    2000, // Level 9
    2600, // Level 10
];

export function getLevelFromXP(xp: number): number {
    for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
        if (xp >= LEVEL_THRESHOLDS[i]) {
            return i + 1;
        }
    }
    return 1;
}

export function getXPForNextLevel(currentLevel: number): number {
    if (currentLevel >= LEVEL_THRESHOLDS.length) {
        // Beyond max defined level, each level requires 500 more XP
        return LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1] + (currentLevel - LEVEL_THRESHOLDS.length + 1) * 500;
    }
    return LEVEL_THRESHOLDS[currentLevel]; // currentLevel is 1-indexed, so [currentLevel] gives next threshold
}

export function getXPProgress(xp: number, level: number): number {
    const currentThreshold = LEVEL_THRESHOLDS[level - 1] || 0;
    const nextThreshold = getXPForNextLevel(level);
    const progress = ((xp - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
    return Math.min(Math.max(progress, 0), 100);
}

export function getLevelTitle(level: number): string {
    const titles: Record<number, string> = {
        1: 'Qallariq (Principiante)',
        2: 'Yachaq (Aprendiz)',
        3: 'Ñawpaq (Avanzado)',
        4: 'Hatun Yachaq (Experto)',
        5: 'Amawta (Sabio)',
        6: 'Hamawt\'a (Maestro)',
        7: 'Yachachiq (Profesor)',
        8: 'Apu Yachaq (Gran Sabio)',
        9: 'Inti Churin (Hijo del Sol)',
        10: 'Sapa Inka (El Supremo)',
    };
    return titles[level] || `Nivel ${level}`;
}
