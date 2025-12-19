import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

const MiniFinancePlanner: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div>
            <h3 className="text-lg font-bold text-white">{t('frankfurt.tools.finance.title')}</h3>
            <p className="text-gray-400 mt-2">{t('frankfurt.tools.finance.description')}</p>
            <button className="mt-4 bg-amber-400 text-black font-bold py-2 px-4 rounded-lg">
                {t('frankfurt.tools.finance.cta')}
            </button>
        </div>
    );
};

export default MiniFinancePlanner;
