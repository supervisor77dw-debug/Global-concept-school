
import React from 'react';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import KeyProgress from '../components/KeyProgress';

const FrankfurtHomeTab: React.FC = () => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress('frankfurt').frankfurtProgress;

    const submodulesDone = progress?.keyState.submodulesDone.length || 0;
    const totalSubmodules = progress?.keyState.total || 11;

    return (
        <div className="space-y-10 animate-fade-in">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-white mb-2">{t('frankfurt.home.progressTitle')}</h2>
                <p className="text-gray-400 max-w-xl mx-auto">{t('frankfurt.home.progressSubtitle')}</p>
            </div>
            
            <KeyProgress submodulesDone={submodulesDone} totalSubmodules={totalSubmodules} />

            <div className="text-center">
                 <p className="text-lg font-bold text-amber-300">
                    {t('frankfurt.home.completed', { done: String(submodulesDone), total: String(totalSubmodules) })}
                </p>
            </div>
        </div>
    );
};

export default FrankfurtHomeTab;
