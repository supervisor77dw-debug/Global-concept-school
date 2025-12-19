import React, { useMemo } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { getBadges } from './common/badges';
import { ArrowRightIcon } from './Icons';
import CertificateTab from '../tabs/CertificateTab';
import { useLanguage } from '../../contexts/LanguageContext';

interface BaliProfileTabProps {
  module: CityModule;
}

const BaliProfileTab: React.FC<BaliProfileTabProps> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id);
    const baliProgress = progress.baliProgress;

    const allBadges = getBadges();
    const earnedBadges = allBadges.filter(b => baliProgress?.badges.includes(b.id));

    const isPassed = useMemo(() => {
        if (!progress.quizAnswers || progress.quizScore === undefined) return false;
        const passPercent = module.baliDetails?.assessment.quiz.passPercent || 80;
        const quizItems = module.baliDetails?.assessment.quiz.items || 20;
        const requiredScore = Math.ceil(quizItems * (passPercent / 100));
        return progress.quizScore >= requiredScore;
        // In a real app, you would also check for reflection and homework completion
    }, [progress, module.baliDetails]);


    return (
        <div className="animate-fade-in space-y-10">
            <div>
                 <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">{t('bali.profile.progress')}</h2>
                 <div className="p-6 bg-stone-100 dark:bg-gray-700/50 rounded-lg flex justify-around items-center">
                    <div className="text-center">
                        <p className="text-4xl font-bold text-amber-600 dark:text-amber-400">{baliProgress?.streak || 0}</p>
                        <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">{t('bali.profile.streak')}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-4xl font-bold text-amber-600 dark:text-amber-400 capitalize">{baliProgress?.level || 'bronze'}</p>
                        <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">{t('bali.profile.level')}</p>
                    </div>
                 </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">{t('bali.profile.achievements')}</h2>
                <div className="p-6 bg-stone-100 dark:bg-gray-700/50 rounded-lg">
                    <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-4">{t('bali.profile.badges')}</h3>
                    {earnedBadges.length > 0 ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                            {earnedBadges.map(badge => (
                                <div key={badge.id} className="bg-white dark:bg-gray-700 rounded-lg p-3 text-center shadow-sm">
                                    <badge.icon className="w-10 h-10 text-amber-500 dark:text-amber-400 mx-auto" />
                                    <p className="text-xs font-semibold mt-2 text-gray-600 dark:text-gray-300">{badge.title}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 dark:text-gray-400 text-center py-4">{t('bali.profile.noBadges')}</p>
                    )}
                </div>
            </div>

            <div>
                 <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">{t('tabs.certificate')}</h2>
                 <div className="p-6 bg-stone-100 dark:bg-gray-700/50 rounded-lg">
                    <CertificateTab module={{...module, theme: t('certificate.bali.title')}} isUnlocked={isPassed} />
                 </div>
            </div>

            {isPassed && (
                <div>
                     <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">{t('bali.profile.nextSteps')}</h2>
                     <div className="bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-600 dark:to-gray-800 rounded-lg p-6 text-white flex justify-between items-center">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-amber-300 dark:text-amber-400">{t('bali.profile.nextModule')}</p>
                            <h3 className="text-xl font-bold">{t('modules.mailand.title')}</h3>
                            <p className="text-gray-300 dark:text-gray-400 mt-1">{t('bali.profile.nextModuleSubtitle')}</p>
                        </div>
                        <button className="bg-white text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center">
                            {t('bali.profile.explore')} <ArrowRightIcon className="w-5 h-5 ml-2" />
                        </button>
                     </div>
                </div>
            )}
        </div>
    );
};

export default BaliProfileTab;
