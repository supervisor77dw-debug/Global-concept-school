import React from 'react';
import type { ZurichFinanceLevel } from '../types';
import { useLanguage } from '../../../contexts/LanguageContext';
import { CrownIcon } from '../Icons';

interface LuxuryFinanceMirrorProps {
    level: ZurichFinanceLevel;
}

const levels: ZurichFinanceLevel[] = ['Bronze', 'Silver', 'Gold', 'Finance Crown'];

const LuxuryFinanceMirror: React.FC<LuxuryFinanceMirrorProps> = ({ level }) => {
    const { t } = useLanguage();
    const currentLevelIndex = levels.indexOf(level);
    
    const levelStyles = {
        'Bronze': { color: 'bg-yellow-700', shadow: 'shadow-yellow-700/20' },
        'Silver': { color: 'bg-gray-400', shadow: 'shadow-gray-400/20' },
        'Gold': { color: 'bg-amber-400', shadow: 'shadow-amber-400/20' },
        'Finance Crown': { color: 'bg-gradient-to-br from-amber-300 to-amber-500', shadow: 'shadow-amber-300/30' }
    };

    return (
        <div className="flex flex-col items-center">
            <div className={`relative w-64 h-80 rounded-t-full rounded-b-md border-8 border-gray-500 bg-gray-800 overflow-hidden shadow-2xl ${levelStyles[level].shadow}`}>
                <div className="absolute inset-0 bg-black opacity-30"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-gray-700/30 via-transparent to-gray-900/50"></div>
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Progress Bar */}
                <div className={`absolute bottom-0 left-0 right-0 ${levelStyles[level].color} transition-all duration-1000 ease-out`} style={{ height: `${(currentLevelIndex + 1) * 25}%` }}></div>

                {/* Crown for top level */}
                {level === 'Finance Crown' && (
                     <div className="absolute top-8 left-1/2 -translate-x-1/2 text-amber-300 animate-pulse" style={{filter: 'drop-shadow(0 0 10px #fcd34d)'}}>
                        <CrownIcon className="w-16 h-16" />
                    </div>
                )}
            </div>
             <div className="mt-4 text-center">
                <p className="text-gray-400 text-sm">{t('zuerich.home.level')}</p>
                <p className="text-2xl font-bold text-white">{level}</p>
            </div>
        </div>
    );
};

export default LuxuryFinanceMirror;