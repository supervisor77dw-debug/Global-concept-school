

import React from 'react';
import { useModules } from '../hooks/useModules';
import { useProgress } from '../contexts/ProgressContext';
import { useLanguage } from '../contexts/LanguageContext';
import type { ModuleId, CityModule, ModuleProgress } from '../types';

interface CertificatesViewProps {
    onOpenModule: (moduleId: ModuleId) => void;
}

type CertificateStatus = 'completed' | 'in_progress' | 'not_started';

const getModuleStatus = (progress: ModuleProgress, module: CityModule): { status: CertificateStatus, percentage: number } => {
    if (progress.passed) {
        return { status: 'completed', percentage: 100 };
    }

    const impulsesCompleted = progress.impulsesDone.length;
    const totalImpulses = module.impulses.length;
    
    // A simple progress metric: if any impulse is done, it's in progress.
    // FIX: Add explicit type to `count` to avoid TypeScript error.
    const hasStarted = impulsesCompleted > 0 || Object.values(progress.ritualsDone).some((count: number) => count > 0) || progress.homework.text || progress.quizScore !== undefined;

    if (hasStarted) {
        const percentage = totalImpulses > 0 ? (impulsesCompleted / totalImpulses) * 100 : 50; // 50% if started but no impulses
        return { status: 'in_progress', percentage };
    }

    return { status: 'not_started', percentage: 0 };
};


const CertificateItem: React.FC<{ module: CityModule, onOpenModule: (moduleId: ModuleId) => void }> = ({ module, onOpenModule }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id);
    const { status, percentage } = getModuleStatus(progress, module);

    const statusStyles: Record<CertificateStatus, { bg: string, text: string, labelKey: string }> = {
        completed: { bg: 'bg-green-500/10', text: 'text-green-400', labelKey: 'certificates.statusCompleted' },
        in_progress: { bg: 'bg-amber-500/10', text: 'text-amber-400', labelKey: 'certificates.statusInProgress' },
        not_started: { bg: 'bg-gray-500/10', text: 'text-gray-400', labelKey: 'certificates.statusNotStarted' },
    };

    const currentStyle = statusStyles[status];

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-5 flex flex-col md:flex-row md:items-center justify-between">
            <div className="flex-grow">
                <div className="flex items-center justify-between">
                    <h3 className="font-bold text-gray-800 dark:text-gray-200">{module.theme}</h3>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${currentStyle.bg} ${currentStyle.text}`}>
                        {t(currentStyle.labelKey)}
                    </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{module.city}</p>
                {status !== 'not_started' && (
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
                        <div className={`${status === 'completed' ? 'bg-green-500' : 'bg-amber-500'} h-2 rounded-full`} style={{ width: `${percentage}%` }}></div>
                    </div>
                )}
            </div>
            <button 
                onClick={() => onOpenModule(module.id)}
                className="mt-4 md:mt-0 md:ml-6 flex-shrink-0 bg-amber-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-amber-700 transition-colors"
            >
                {t('module.open')}
            </button>
        </div>
    );
};


const CertificatesView: React.FC<CertificatesViewProps> = ({ onOpenModule }) => {
    const { t } = useLanguage();
    const { modules } = useModules();

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-2">{t('certificates.viewTitle')}</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">{t('certificates.viewSubtitle')}</p>

            <div className="space-y-4">
                {modules.map(module => (
                    <CertificateItem key={module.id} module={module} onOpenModule={onOpenModule} />
                ))}
            </div>
        </div>
    );
};

export default CertificatesView;
