import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { CrownIcon } from '../Icons';

const FinanceCrownAward: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="w-full max-w-sm rounded-xl text-center p-8 bg-gradient-to-br from-gray-800 to-black border border-amber-300/30 shadow-2xl shadow-amber-500/10">
            <div className="relative inline-block">
                <div style={{filter: 'drop-shadow(0 0 15px #fcd34d)'}}>
                    <CrownIcon className="w-24 h-24 text-amber-300" />
                </div>
                <div className="absolute inset-0 animate-ping rounded-full bg-amber-400 opacity-20"></div>
            </div>
            <h3 className="text-2xl font-bold text-white mt-4">{t('zuerich.certificate.award')}</h3>
            <p className="text-gray-400 mt-1">Sie haben die höchste Stufe der finanziellen Meisterschaft erreicht.</p>
        </div>
    );
};

export default FinanceCrownAward;
