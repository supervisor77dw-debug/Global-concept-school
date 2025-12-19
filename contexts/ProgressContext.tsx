import React, { createContext, useState, useContext, useCallback, useMemo } from 'react';
import type { ModuleId, ModuleProgress, Homework } from '../types';
import { useModules } from '../hooks/useModules';

const initialHomework: Homework = {
    text: '',
    files: [],
    complete: false
};

const initialModuleProgress = (moduleId: ModuleId): ModuleProgress => ({
    passed: false,
    impulsesDone: [],
    ritualsDone: {},
    homework: { ...initialHomework },
    ...(moduleId === 'bali' && { baliProgress: { onboardingComplete: false, goals: [], baselineTest: {}, completedImpulseDays: [], streak: 0, lastImpulseDate: '', completedLibraryContentIds: [], journalEntries: [], visionBoard: { images: [] }, badges: [], level: 'bronze', coachingSessions: [], piqScore: undefined, piqLevelKey: undefined } }),
    ...(moduleId === 'mailand' && { mailandProgress: { onboardingComplete: false, looks: [], quizCompleted: false, badges: [] } }),
    ...(moduleId === 'kapstadt' && { kapstadtProgress: { onboardingComplete: false, goals: [], baselinePhotos: {selfie: null, work: null}, mediaAssets: [], assignments: {}, quizCompleted: false, badges: [] } }),
    ...(moduleId === 'ibiza' && { ibizaProgress: { onboardingComplete: false, preferences: null, dailyChoice: null, homework: [], challenges: [], energyScore: 50, postureScore: 60, flexibilityLog: [], badges: [] } }),
    ...(moduleId === 'tokio' && { tokioProgress: { onboardingComplete: false, preferences: null, dailyWaterIntake: 0, mealsLogged: [], scannedItems: [], badges: [] } }),
    ...(moduleId === 'new-york' && { newYorkProgress: { onboardingComplete: false, connectorLevel: 'Bronze', connectionsMade: [], introsSent: 0, pitchesPracticed: [], evidencePack: { submitted: false }, badges: [], awardUnlocked: false } }),
    ...(moduleId === 'los-angeles' && { losAngelesProgress: { onboardingComplete: false, archetype: null, scripts: [], visionMovies: [], awards: [], badges: [] } }),
    ...(moduleId === 'brussels' && { brusselsProgress: { onboardingComplete: false, passportProgress: 0, assignments: {}, networkingCallsAttended: 0, eventApplications: [], badges: [] } }),
    ...(moduleId === 'miami' && { miamiProgress: { onboardingComplete: false, planner: [], libraryCompleted: [], posts: [], communityEngagementScore: 0, badges: [] } }),
    ...(moduleId === 'warsaw' && { warsawProgress: { onboardingComplete: false, riteProgress: 0, labSubmissions: [], galaRSVP: false, badges: [] } }),
    ...(moduleId === 'dubai' && { dubaiProgress: { onboardingComplete: false, lessonsCompleted: [], assignments: {}, kpis: { employees: 0, revenuePerEmployee: 0, rebookRate: 0, occupancy: 0, newClients: 0}, quizCompleted: false, badges: [] } }),
    ...(moduleId === 'zuerich' && { zuerichProgress: { onboardingComplete: false, level: 'Bronze', kpis: { cashflow: 0, savingsRate: 0, reserves: 0, investRate: 0 }, accountRules: [], simulations: [], assignments: {}, quizCompleted: false, badges: [] } }),
    ...(moduleId === 'berlin' && { berlinProgress: { onboardingComplete: false, kpis: { revenue: 0, clients: 0, profit: 0 }, pricingStrategy: { basePrice: 0, packages: [] }, businessPlanStatus: 'pending', badges: [], addon: { level: 'Basic' } } }),
    ...(moduleId === 'frankfurt' && { frankfurtProgress: { onboardingComplete: false, keyState: { total: 14, submodulesDone: [], hasGoldKey: false }, assignments: {}, badges: [], sv: { kpiIndex: { score: 0, details: []}, loyalty: { points: 0, tier: 'classic', streakDays: 0}, serviceChecklists: {}, complaintSims: []} } }),
});


interface ProgressContextType {
    progress: Record<ModuleId, ModuleProgress>;
    getProgress: (id: ModuleId) => ModuleProgress;
    updateModuleProgress: (id: ModuleId, updates: Partial<ModuleProgress>) => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { modules } = useModules();
    const [progress, setProgress] = useState<Record<ModuleId, ModuleProgress>>(() => {
        try {
            const savedProgress = localStorage.getItem('progress');
            const parsed = savedProgress ? JSON.parse(savedProgress) : {};
            
            // Ensure all modules are initialized, merging saved data with initial structure
            modules.forEach(module => {
                const initial = initialModuleProgress(module.id);
                // Deep merge would be better, but this ensures no crashes on new properties
                parsed[module.id] = { ...initial, ...parsed[module.id] };
            });
            return parsed;

        } catch (error) {
            console.error('Failed to load progress from localStorage:', error);
        }
        
        // Initialize from scratch if loading fails
        const initial = modules.reduce((acc, module) => {
            acc[module.id] = initialModuleProgress(module.id);
            return acc;
        }, {} as Record<ModuleId, ModuleProgress>);
        return initial;
    });

    const updateModuleProgress = useCallback((id: ModuleId, updates: Partial<ModuleProgress>) => {
        setProgress(prev => {
            const currentModuleProgress = prev[id] || initialModuleProgress(id);
            const newModuleProgress = {
                ...currentModuleProgress,
                ...updates,
                // Deep merge for nested progress objects
                ...(updates.baliProgress && { baliProgress: { ...currentModuleProgress.baliProgress, ...updates.baliProgress } }),
                ...(updates.mailandProgress && { mailandProgress: { ...currentModuleProgress.mailandProgress, ...updates.mailandProgress } }),
                ...(updates.kapstadtProgress && { kapstadtProgress: { ...currentModuleProgress.kapstadtProgress, ...updates.kapstadtProgress } }),
                ...(updates.ibizaProgress && { ibizaProgress: { ...currentModuleProgress.ibizaProgress, ...updates.ibizaProgress } }),
                ...(updates.tokioProgress && { tokioProgress: { ...currentModuleProgress.tokioProgress, ...updates.tokioProgress } }),
                ...(updates.newYorkProgress && { newYorkProgress: { ...currentModuleProgress.newYorkProgress, ...updates.newYorkProgress } }),
                ...(updates.losAngelesProgress && { losAngelesProgress: { ...currentModuleProgress.losAngelesProgress, ...updates.losAngelesProgress } }),
                ...(updates.brusselsProgress && { brusselsProgress: { ...currentModuleProgress.brusselsProgress, ...updates.brusselsProgress } }),
                ...(updates.miamiProgress && { miamiProgress: { ...currentModuleProgress.miamiProgress, ...updates.miamiProgress } }),
                ...(updates.warsawProgress && { warsawProgress: { ...currentModuleProgress.warsawProgress, ...updates.warsawProgress } }),
                ...(updates.dubaiProgress && { dubaiProgress: { ...currentModuleProgress.dubaiProgress, ...updates.dubaiProgress } }),
                ...(updates.zuerichProgress && { zuerichProgress: { ...currentModuleProgress.zuerichProgress, ...updates.zuerichProgress } }),
                ...(updates.berlinProgress && { berlinProgress: { ...currentModuleProgress.berlinProgress, ...updates.berlinProgress } }),
                ...(updates.frankfurtProgress && { frankfurtProgress: { ...currentModuleProgress.frankfurtProgress, ...updates.frankfurtProgress } }),
            };

            const newProgress = { ...prev, [id]: newModuleProgress };
            
            try {
                localStorage.setItem('progress', JSON.stringify(newProgress));
            } catch (error) {
                console.error('Failed to save progress to localStorage:', error);
            }
            return newProgress;
        });
    }, []);

    const getProgress = useCallback((id: ModuleId): ModuleProgress => {
        return progress[id] || initialModuleProgress(id);
    }, [progress]);
    
    const value = useMemo(() => ({ progress, getProgress, updateModuleProgress }), [progress, getProgress, updateModuleProgress]);

    return (
        <ProgressContext.Provider value={value}>
            {children}
        </ProgressContext.Provider>
    );
};

export const useProgress = () => {
    const context = useContext(ProgressContext);
    if (context === undefined) {
        throw new Error('useProgress must be used within a ProgressProvider');
    }
    return context;
};