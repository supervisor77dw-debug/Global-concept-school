import React, { useState } from 'react';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { getSubmodules, Submodule } from '../data/submodules';
import SubmoduleDetailView from '../views/SubmoduleDetailView';
import { CheckCircleIcon } from '../Icons';

const FrankfurtSubmodulesTab: React.FC = () => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t, language } = useLanguage();
    const progress = getProgress('frankfurt').frankfurtProgress;
    const [selectedSubmodule, setSelectedSubmodule] = useState<Submodule | null>(null);

    const submodules = getSubmodules(language);
    const submodulesDone = progress?.keyState.submodulesDone || [];

    const handleToggleDone = (submoduleId: number) => {
        if (!progress) return;
        const newDone = submodulesDone.includes(submoduleId)
            ? submodulesDone.filter(id => id !== submoduleId)
            : [...submodulesDone, submoduleId];
        
        const hasGoldKey = newDone.length >= submodules.length;

        updateModuleProgress('frankfurt', {
            frankfurtProgress: {
                ...progress,
                keyState: {
                    ...progress.keyState,
                    submodulesDone: newDone,
                    hasGoldKey,
                }
            }
        });
    };

    if (selectedSubmodule) {
        return <SubmoduleDetailView submodule={selectedSubmodule} onBack={() => setSelectedSubmodule(null)} />;
    }

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-2">{t('frankfurt.submodules.title')}</h2>
            <p className="text-gray-400 mb-6">{t('frankfurt.submodules.subtitle')}</p>
            <div className="space-y-4">
                {submodules.map((sub, index) => {
                    const isDone = submodulesDone.includes(sub.id);
                    return (
                        <div key={sub.id} className="bg-gray-800/50 border border-amber-300/10 rounded-lg p-4 flex justify-between items-center">
                            <div className="flex items-center">
                                <span className={`mr-4 font-bold text-2xl ${isDone ? 'text-amber-300' : 'text-gray-600'}`}>
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h3 className={`font-semibold ${isDone ? 'text-amber-300' : 'text-white'}`}>{sub.title}</h3>
                                    <p className="text-sm text-gray-400 line-clamp-1">{sub.description}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={() => setSelectedSubmodule(sub)}
                                    className="text-sm text-gray-300 hover:text-white"
                                >
                                    {t('frankfurt.submodules.view')}
                                </button>
                                <button onClick={() => handleToggleDone(sub.id)}>
                                    <CheckCircleIcon className={`w-8 h-8 transition-colors ${isDone ? 'text-amber-400' : 'text-gray-600 hover:text-gray-400'}`} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default FrankfurtSubmodulesTab;
