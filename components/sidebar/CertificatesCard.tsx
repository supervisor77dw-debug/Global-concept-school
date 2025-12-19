
import React from 'react';
import { useProgress } from '../../contexts/ProgressContext';
import { useModules } from '../../hooks/useModules';
import { useLanguage } from '../../contexts/LanguageContext';

const CertificatesCard: React.FC = () => {
    const { getProgress } = useProgress();
    const { modules } = useModules();
    const { t } = useLanguage();

    const completedModules = modules.filter(m => getProgress(m.id).passed);
    const certificateCount = completedModules.length;
    
    return (
        <div className="bg-gray-100 dark:bg-gray-700/50 rounded-lg p-4">
            <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300">{t('sidebar.certificatesCard.title')}</h3>
            <div className="flex items-center mt-2">
                 <svg className="w-8 h-8 text-amber-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                 <div>
                    <p className="font-bold text-lg text-gray-800 dark:text-gray-200">{certificateCount}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{t('sidebar.certificatesCard.earned')}</p>
                 </div>
            </div>
        </div>
    );
};

export default CertificatesCard;
