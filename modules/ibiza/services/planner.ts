import type { IbizaPlanPrefs, IbizaWorkout, IbizaSetting } from '../types';

interface PlannerInput extends IbizaPlanPrefs {
    settingToday: IbizaSetting;
}

let cachedWorkouts: IbizaWorkout[] | null = null;

async function fetchWorkouts(): Promise<IbizaWorkout[]> {
    if (cachedWorkouts) {
        return cachedWorkouts;
    }
    try {
        const response = await fetch('/modules/ibiza/data/workouts.json');
        if (!response.ok) {
            console.error("Failed to fetch workouts data:", response.statusText);
            return [];
        }
        const data: IbizaWorkout[] = await response.json();
        cachedWorkouts = data;
        return data;
    } catch (error) {
        console.error("Error fetching or parsing workouts.json:", error);
        return [];
    }
}

// Mock AI Planner Service - now async
export const getDailyWorkout = async (input: PlannerInput): Promise<IbizaWorkout | null> => {
    const allWorkouts = await fetchWorkouts();

    if (allWorkouts.length === 0) {
        return null;
    }

    // Filter by the chosen setting for the day
    let possibleWorkouts = allWorkouts.filter(w => w.setting.includes(input.settingToday));

    if (possibleWorkouts.length === 0) {
        // Fallback to any "home" workout if no specific match
        possibleWorkouts = allWorkouts.filter(w => w.setting.includes("home"));
        if (possibleWorkouts.length === 0) {
            // Absolute fallback to the first workout if no home workout exists
            return allWorkouts[0];
        }
    }
    
    // Simple logic: pick a random workout from the possible options
    const randomIndex = Math.floor(Math.random() * possibleWorkouts.length);
    return possibleWorkouts[randomIndex];
};