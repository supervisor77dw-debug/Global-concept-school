
import React, { useState, useEffect } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { levels, levelRequirements } from './gamification';
import { ConnectorIcon, LabIcon, AwardsIcon } from './Icons';

interface StatCardProps {
    label: string;
    value: string | number;
    icon: React.FC<{className?: string}>;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon: Icon }) => (
    <div className="bg-gray-800/50 border border-amber-400/10 rounded-lg p-5">
        <div className="flex items-center">
            <div className="p-2 bg-amber-500/10 rounded-full mr-4">
                <Icon className="w-6 h-6 text-amber-400" />
            </div>
            <div>
                <p className="text-sm text-gray-400">{label}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
            </div>
        </div>
    </div>
);

type DailyGoalType = 'connections' | 'pitches';
interface DailyGoal {
  date: string;
  type: DailyGoalType;
  target: number;
  startConnections: number;
  startPitches: number;
}

const NewYorkDashboardTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id).newYorkProgress;
    const [dailyGoal, setDailyGoal] = useState<DailyGoal | null>(null);

    useEffect(() => {
        if (!progress) return;

        const today = new Date().toISOString().split('T')[0];
        const savedGoalString = localStorage.getItem('nyDailyGoal');
        let activeGoal: DailyGoal | null = null;

        if (savedGoalString) {
            try {
                const savedGoal = JSON.parse(savedGoalString);
                if (savedGoal.date === today) {
                    activeGoal = savedGoal;
                }
            } catch (e) {
                console.error("Failed to parse daily goal from localStorage", e);
                localStorage.removeItem('nyDailyGoal');
            }
        }
        
        if (!activeGoal) {
            const goalTypes: DailyGoalType[] = ['connections', 'pitches'];
            const randomType = goalTypes[Math.floor(Math.random() * goalTypes.length)];
            const newGoal: DailyGoal = {
                date: today,
                type: randomType,
                target: randomType === 'connections' ? (Math.random() > 0.5 ? 2 : 1) : 1,
                startConnections: progress.connectionsMade.length,
                startPitches: progress.pitchesPracticed.length,
            };
            localStorage.setItem('nyDailyGoal', JSON.stringify(newGoal));
            activeGoal = newGoal;
        }
        setDailyGoal(activeGoal);
    }, [progress]);

    if (!progress) return <div>Loading...</div>;

    const { connectorLevel, connectionsMade, pitchesPracticed } = progress;
    const currentLevelIndex = levels.indexOf(connectorLevel);
    const nextLevel = currentLevelIndex < levels.length - 1 ? levels[currentLevelIndex + 1] : null;

    const connectionsCount = connectionsMade.length;
    const pitchesCount = pitchesPracticed.length;
    
    let progressPercentage = 100;
    let progressText = 'Max Level Reached';

    if (nextLevel) {
        const currentLevelReqs = levelRequirements[connectorLevel];
        const nextLevelReqs = levelRequirements[nextLevel];
        
        const connectionsNeeded = nextLevelReqs.connections - currentLevelReqs.connections;
        const pitchesNeeded = nextLevelReqs.pitches - currentLevelReqs.pitches;
        
        const connectionsProgress = connectionsNeeded > 0 ? ((connectionsCount - currentLevelReqs.connections) / connectionsNeeded) * 100 : 100;
        const pitchesProgress = pitchesNeeded > 0 ? ((pitchesCount - currentLevelReqs.pitches) / pitchesNeeded) * 100 : 100;

        progressPercentage = Math.min(connectionsProgress, pitchesProgress);
        progressText = `Next Level: ${nextLevel}`;
    }

    let currentTaskProgress = 0;
    let goalText = '';
    let isGoalCompleted = false;
    let goalProgressPercent = 0;

    if (dailyGoal) {
        if (dailyGoal.type === 'connections') {
            currentTaskProgress = Math.max(0, connectionsMade.length - dailyGoal.startConnections);
            goalText = t('ny.dashboard.dailyGoal.connections', { count: String(dailyGoal.target) });
        } else {
            currentTaskProgress = Math.max(0, pitchesPracticed.length - dailyGoal.startPitches);
            goalText = t('ny.dashboard.dailyGoal.pitches', { count: String(dailyGoal.target) });
        }
        isGoalCompleted = currentTaskProgress >= dailyGoal.target;
        goalProgressPercent = isGoalCompleted ? 100 : Math.floor((currentTaskProgress / dailyGoal.target) * 100);
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">{t('ny.dashboard.welcome')}</h2>
                <p className="text-gray-400 mt-1">{t('ny.dashboard.subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label={t('ny.dashboard.level')} value={connectorLevel} icon={AwardsIcon} />
                <StatCard label={t('ny.dashboard.connections')} value={connectionsCount} icon={ConnectorIcon} />
                <StatCard label={t('ny.dashboard.pitches')} value={pitchesCount} icon={LabIcon} />
            </div>
            
            <div>
                <h3 className="text-xl font-bold text-white mb-3">{progressText}</h3>
                 <div className="w-full bg-gray-700 rounded-full h-4">
                    <div className="bg-gradient-to-r from-amber-500 to-amber-400 h-4 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                </div>
                 {nextLevel && (
                    <div className="flex justify-between text-sm text-gray-400 mt-2">
                        <span>{levelRequirements[nextLevel].connections} {t('ny.dashboard.connections')} & {levelRequirements[nextLevel].pitches} {t('ny.dashboard.pitches')}</span>
                    </div>
                )}
            </div>
            
            {dailyGoal && (
                <div>
                    <h3 className="text-xl font-bold text-white mb-3">{t('ny.dashboard.dailyGoal.title')}</h3>
                    <div className="bg-gray-800/50 border border-amber-400/10 rounded-lg p-6">
                        <div className="flex justify-between items-center mb-2">
                            <p className="font-semibold text-gray-200">{goalText}</p>
                            <p className="font-bold text-amber-400">{isGoalCompleted ? t('ny.dashboard.dailyGoal.completed') : `${currentTaskProgress} / ${dailyGoal.target}`}</p>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2.5">
                            <div className={`h-2.5 rounded-full transition-all duration-500 ${isGoalCompleted ? 'bg-green-500' : 'bg-amber-500'}`} style={{ width: `${goalProgressPercent}%` }}></div>
                        </div>
                    </div>
                </div>
            )}

            <div>
                 <h3 className="text-xl font-bold text-white mb-3">{t('ny.dashboard.next_steps.title')}</h3>
                 <div className="bg-gray-800/50 border border-amber-400/10 rounded-lg p-6">
                    <p className="text-gray-300">{t('ny.dashboard.next_steps.desc')}</p>
                 </div>
            </div>
        </div>
    );
};

export default NewYorkDashboardTab;
