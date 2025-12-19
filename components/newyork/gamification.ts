
import type { NewYorkProgress, ConnectorLevel } from '../../types';

export const levels: ConnectorLevel[] = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Freedom Icon'];

export interface LevelRequirements {
    connections: number;
    pitches: number;
}

export const levelRequirements: Record<ConnectorLevel, LevelRequirements> = {
    'Bronze': { connections: 0, pitches: 0 },
    'Silver': { connections: 5, pitches: 1 },
    'Gold': { connections: 15, pitches: 3 },
    'Platinum': { connections: 30, pitches: 5 },
    'Freedom Icon': { connections: 50, pitches: 10 },
};

/**
 * Checks the user's progress for level-ups, new badges, and award unlocks.
 * @param currentProgress The user's current New York module progress.
 * @returns A partial progress object with any updates.
 */
export const checkNewYorkProgression = (currentProgress: NewYorkProgress): Partial<NewYorkProgress> => {
    const connections = currentProgress.connectionsMade.length;
    const pitches = currentProgress.pitchesPracticed.length;

    // 1. Check for Level Up
    let newLevel: ConnectorLevel = 'Bronze';
    for (const level of levels) {
        const reqs = levelRequirements[level];
        if (connections >= reqs.connections && pitches >= reqs.pitches) {
            newLevel = level;
        } else {
            break; 
        }
    }

    // 2. Check for new Badges
    const newBadges = [...currentProgress.badges];
    if (connections >= 30 && !newBadges.includes('top_connector')) {
        newBadges.push('top_connector');
    }
    if (pitches >= 5 && !newBadges.includes('master_pitcher')) {
        newBadges.push('master_pitcher');
    }
    if (newLevel === 'Freedom Icon' && !newBadges.includes('freedom_icon')) {
        newBadges.push('freedom_icon');
    }

    // 3. Check for Award unlock
    const awardUnlocked = newLevel === 'Freedom Icon';

    // 4. Build update object with only the changed values
    const updates: Partial<NewYorkProgress> = {};
    if (newLevel !== currentProgress.connectorLevel) {
        updates.connectorLevel = newLevel;
    }
    if (newBadges.length > currentProgress.badges.length) {
        updates.badges = newBadges;
    }
    if (awardUnlocked !== currentProgress.awardUnlocked) {
        updates.awardUnlocked = awardUnlocked;
    }

    return updates;
};
